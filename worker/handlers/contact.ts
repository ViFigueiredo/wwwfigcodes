import { z } from "zod";
import type { AppEnv } from "../env";
import { hasEmailConfig } from "../env";
import { createRateLimiter } from "../rate-limit";
import { sendContactEmails } from "../email/brevo";
import { jsonResponse, problemResponse, type ResponseContext } from "../http";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_HEADER = "600";

/** 5 envios por 10 minutos por IP — bem abaixo do limite geral da API. */
const isRateLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 5 });

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(4000),
  personType: z.enum(["pf", "pj"]),
  /** Honeypot: humanos deixam vazio; robôs preenchem. */
  website: z.string().max(200).optional().default(""),
});

export async function handleContact(
  request: Request,
  env: AppEnv,
  context: ResponseContext,
): Promise<Response> {
  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return problemResponse("unsupported_media_type", context);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return problemResponse("payload_too_large", context);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return problemResponse("payload_too_large", context);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return problemResponse("invalid_payload", context);
  }

  const parsed = ContactSchema.safeParse(payload);
  // Não devolvemos detalhes de campo: evita mapear regras para quem sonda.
  if (!parsed.success) return problemResponse("invalid_payload", context);

  const { name, email, message, personType, website } = parsed.data;

  // Honeypot: resposta idêntica ao sucesso, sem revelar a detecção.
  if (website.trim().length > 0) {
    return jsonResponse({ status: "accepted" }, context, { status: 202 });
  }

  if (!hasEmailConfig(env) || !env.BREVO_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return problemResponse("server_misconfigured", context);
  }

  if (isRateLimited(request.headers.get("cf-connecting-ip"))) {
    return problemResponse("rate_limited", context, {
      headers: { "retry-after": RATE_LIMIT_HEADER },
    });
  }

  const delivered = await sendContactEmails({
    apiKey: env.BREVO_API_KEY,
    from: env.CONTACT_FROM,
    to: env.CONTACT_TO,
    name,
    email,
    message,
    personType,
  });

  if (!delivered) return problemResponse("email_delivery_failed", context);

  return jsonResponse({ status: "accepted" }, context, { status: 202 });
}
