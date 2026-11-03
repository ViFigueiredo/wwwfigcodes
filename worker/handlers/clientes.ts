import { z } from "zod";
import type { AppEnv } from "../env";
import { authenticateAdmin } from "../auth";
import { isRateLimited } from "../rate-limit";
import { jsonResponse, problemResponse, type ResponseContext } from "../http";

const UPSTREAM_TIMEOUT_MS = 8_000;
const MAX_CLIENTS = 500;
const CACHE_KEY_SUFFIX = "#api-clientes";

/** Campos efetivamente usados pela UI — todo o resto é descartado (PII minimizada). */
const ClientSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().nullish(),
    email: z.string().nullish(),
    phone: z.string().nullish(),
    cpfCnpj: z.string().nullish(),
  })
  .passthrough();

const UpstreamSchema = z.union([
  z.object({ data: z.array(z.unknown()) }),
  z.array(z.unknown()),
]);

export interface PublicClient {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  cpfCnpj: string | null;
}

type UpstreamOutcome =
  | { ok: true; clients: PublicClient[] }
  | { ok: false; reason: "upstream_error" | "upstream_timeout" };

/** Coalescência por isolate: evita fan-out duplicado ao upstream. */
const inFlight = new Map<string, Promise<UpstreamOutcome>>();

function minimize(raw: unknown): PublicClient | null {
  const parsed = ClientSchema.safeParse(raw);
  if (!parsed.success) return null;

  const client = parsed.data;
  return {
    id: client.id,
    name: client.name ?? null,
    email: client.email ?? null,
    phone: client.phone ?? null,
    cpfCnpj: client.cpfCnpj ?? null,
  };
}

function extractItems(payload: unknown): unknown[] | null {
  const parsed = UpstreamSchema.safeParse(payload);
  if (!parsed.success) return null;
  return Array.isArray(parsed.data) ? parsed.data : parsed.data.data;
}

async function loadFromUpstream(webhookUrl: string, signal: AbortSignal): Promise<UpstreamOutcome> {
  let response: Response;
  try {
    response = await fetch(webhookUrl, {
      method: "GET",
      headers: { accept: "application/json" },
      signal,
    });
  } catch (error) {
    const aborted =
      signal.aborted ||
      (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError"));
    return { ok: false, reason: aborted ? "upstream_timeout" : "upstream_error" };
  }

  if (!response.ok) return { ok: false, reason: "upstream_error" };

  const payload = await response.json().catch(() => null);
  const items = extractItems(payload);
  if (!items) return { ok: false, reason: "upstream_error" };

  const clients: PublicClient[] = [];
  for (const item of items.slice(0, MAX_CLIENTS)) {
    const client = minimize(item);
    if (client) clients.push(client);
  }

  return { ok: true, clients };
}

function coalescedOutcome(env: AppEnv, cacheKey: string, request: Request): Promise<UpstreamOutcome> {
  const existing = inFlight.get(cacheKey);
  if (existing) return existing;

  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)]);
  const pending = loadFromUpstream(env.CLIENTES_WEBHOOK_URL!, signal).finally(() => inFlight.delete(cacheKey));

  inFlight.set(cacheKey, pending);
  return pending;
}

async function readCache(cacheKey: string): Promise<PublicClient[] | null> {
  try {
    const hit = await caches.default.match(new Request(cacheKey));
    if (!hit) return null;
    const payload = (await hit.json()) as { clients?: unknown };
    const parsed = z.array(ClientSchema).safeParse(payload.clients);
    return parsed.success ? parsed.data.map((item) => minimize(item)!) : null;
  } catch {
    return null;
  }
}

function writeCache(cacheKey: string, clients: PublicClient[], ttlSeconds: number): void {
  if (ttlSeconds <= 0) return;

  const body = JSON.stringify({ clients });
  void caches.default
    .put(
      new Request(cacheKey),
      new Response(body, {
        headers: {
          "content-type": "application/json",
          "cache-control": `max-age=${ttlSeconds}`,
        },
      }),
    )
    .catch(() => undefined);
}

export async function handleClientes(
  request: Request,
  env: AppEnv,
  context: ResponseContext,
): Promise<Response> {
  // Sem o proxy configurado não há o que servir: falha antes de gastar
  // uma ida ao Supabase para validar token.
  if (!env.CLIENTES_WEBHOOK_URL) return problemResponse("server_misconfigured", context);

  const auth = await authenticateAdmin(request, env);
  if (!auth.ok) return problemResponse(auth.reason, context);

  const clientKey = request.headers.get("cf-connecting-ip");
  if (isRateLimited(clientKey)) {
    return problemResponse("rate_limited", context, { headers: { "retry-after": "60" } });
  }

  const cacheKey = `${new URL(request.url).origin}/api/clientes${CACHE_KEY_SUFFIX}`;
  const ttl = env.CLIENTES_CACHE_TTL_SECONDS;

  if (ttl > 0) {
    const cached = await readCache(cacheKey);
    if (cached) {
      return jsonResponse({ clients: cached, count: cached.length, cached: true }, context);
    }
  }

  const outcome = await coalescedOutcome(env, cacheKey, request);

  if (!outcome.ok) return problemResponse(outcome.reason, context);

  writeCache(cacheKey, outcome.clients, ttl);

  return jsonResponse(
    { clients: outcome.clients, count: outcome.clients.length, cached: false },
    context,
  );
}
