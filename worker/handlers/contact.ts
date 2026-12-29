import { z } from "zod";
import type { AppEnv } from "../env";
import { hasEmailConfig } from "../env";
import { createRateLimiter } from "../rate-limit";
import { sendContactEmails } from "../email/brevo";
import { verifyTurnstile } from "../bot/turnstile";
import { jsonResponse, problemResponse, type ResponseContext } from "../http";
import { ensureSchema } from "../partners/schema";
import { addReferral, findPartnerByCode } from "../partners/store";

const MAX_BODY_BYTES = 16 * 1024;
/** Ação estável do widget; 1-32 chars [A-Za-z0-9_-]. */
const TURNSTILE_ACTION = "contact";
const RATE_LIMIT_HEADER = "600";

/** 5 envios por 10 minutos por IP — bem abaixo do limite geral da API. */
const isRateLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 5 });

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(4000),
  personType: z.enum(["pf", "pj"]),
  /** Código de indicação (?ref=); só caracteres seguros. */
  referral: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9][a-z0-9_-]{0,31}$/)
    .optional(),
  /** Honeypot: humanos deixam vazio; robôs preenchem. */
  website: z.string().max(200).optional().default(""),
  turnstileToken: z.string().max(2048).optional(),
});

export async function handleContact(
  request: Request,
  env: AppEnv,
  context: ResponseContext,
  db?: D1Database,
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

  const { name, email, message, personType, referral, website, turnstileToken } = parsed.data;

  // Honeypot: resposta idêntica ao sucesso, sem revelar a detecção.
  if (website.trim().length > 0) {
    return jsonResponse({ status: "accepted" }, context, { status: 202 });
  }

  // Rate limit antes do Turnstile: limita também chamadas ao siteverify.
  const clientIp = request.headers.get("cf-connecting-ip");
  if (isRateLimited(clientIp)) {
    return problemResponse("rate_limited", context, {
      headers: { "retry-after": RATE_LIMIT_HEADER },
    });
  }

  if (!hasEmailConfig(env) || !env.BREVO_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    return problemResponse("server_misconfigured", context);
  }

  if (env.TURNSTILE_SECRET_KEY) {
    // Allowlist ausente: falha explícita em vez de aceitar qualquer hostname.
    if (env.TURNSTILE_HOSTNAMES.length === 0) {
      return problemResponse("server_misconfigured", context);
    }

    const token = turnstileToken?.trim();
    if (!token) {
      console.log(
        JSON.stringify({
          level: "warn",
          event: "turnstile_verify",
          result: "missing_token",
          requestId: context.requestId,
        }),
      );
      return problemResponse("bot_check_failed", context);
    }

    const { result: check, codes } = await verifyTurnstile({
      secret: env.TURNSTILE_SECRET_KEY,
      token,
      remoteIp: clientIp,
      expectedAction: TURNSTILE_ACTION,
      expectedHostnames: env.TURNSTILE_HOSTNAMES,
    });
    // Auditoria sem PII: prova que o siteverify foi chamado e o que respondeu.
    console.log(
      JSON.stringify({
        level: check === "ok" ? "info" : "warn",
        event: "turnstile_verify",
        result: check,
        codes,
        requestId: context.requestId,
      }),
    );

    if (check === "invalid") return problemResponse("bot_check_failed", context);
    // "unavailable": fail-open consciente — ver docs/specs/contact-endpoint.md §8.3.
  }

  const delivered = await sendContactEmails({
    apiKey: env.BREVO_API_KEY,
    from: env.CONTACT_FROM,
    to: env.CONTACT_TO,
    name,
    email,
    message,
    personType,
    referral,
  });

  if (!delivered) return problemResponse("email_delivery_failed", context);

  // Programa de indicação: registra o contato como "contato" (melhor esforço, nunca falha o envio).
  if (db && referral) {
    try {
      await ensureSchema(db);
      const partner = await findPartnerByCode(db, referral);
      if (partner) await addReferral(db, { partnerId: partner.id, referredName: name, source: "site" });
    } catch {
      /* o e-mail já foi entregue; o registro pode ser feito à mão no painel */
    }
  }

  return jsonResponse({ status: "accepted" }, context, { status: 202 });
}
