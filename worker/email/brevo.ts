/**
 * Adapter de e-mail transacional (Brevo).
 *
 * Isolado de propósito: trocar de provedor significa substituir este arquivo,
 * não o handler. Nenhuma resposta do provedor é propagada ao cliente.
 */

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";
const TIMEOUT_MS = 8_000;
const SENDER_NAME = "Figcodes";

export interface EmailPayload {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
}

/** Remove CR/LF para impedir injeção de header via nome do visitante. */
export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").slice(0, 120).trim();
}

async function send(apiKey: string, payload: EmailPayload, from: string): Promise<boolean> {
  try {
    const response = await fetch(BREVO_ENDPOINT, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: { name: SENDER_NAME, email: from },
        to: [{ email: payload.to }],
        ...(payload.replyTo ? { replyTo: { email: payload.replyTo } } : {}),
        subject: payload.subject,
        textContent: payload.text,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    return response.ok;
  } catch {
    return false;
  }
}

export interface ContactEmailInput {
  apiKey: string;
  from: string;
  to: string;
  name: string;
  email: string;
  message: string;
  personType: "pf" | "pj";
  /** Código de quem indicou, quando o visitante veio por um link de indicação. */
  referral?: string;
}

/**
 * Notificação ao time é obrigatória; a confirmação ao visitante é best-effort
 * (evita devolver erro depois de já ter notificado o time, o que geraria
 * reenvio duplicado pelo visitante).
 */
export async function sendContactEmails(input: ContactEmailInput): Promise<boolean> {
  const kind = input.personType === "pf" ? "Pessoa Física" : "Pessoa Jurídica";

  const notified = await send(
    input.apiKey,
    {
      to: input.to,
      replyTo: input.email,
      subject: `Nova mensagem de contato — ${sanitizeHeaderValue(input.name)}${
        input.referral ? ` (indicado por ${input.referral})` : ""
      }`,
      text: [
        "Nova mensagem do formulário de contato do site:",
        "",
        `Nome: ${input.name}`,
        `E-mail: ${input.email}`,
        `Tipo: ${kind}`,
        ...(input.referral ? [`Indicado por: ${input.referral}`] : []),
        "",
        "Mensagem:",
        input.message,
      ].join("\n"),
    },
    input.from,
  );

  if (!notified) return false;

  await send(
    input.apiKey,
    {
      to: input.email,
      replyTo: input.to,
      subject: "Recebemos sua mensagem — Figcodes",
      text: [
        `Olá ${input.name},`,
        "",
        "Obrigado por entrar em contato com a Figcodes!",
        "Recebemos sua mensagem e nossa equipe responderá em breve.",
        "",
        "Resumo da sua mensagem:",
        "--------------------------------",
        input.message,
        "--------------------------------",
        "",
        "Atenciosamente,",
        "Equipe Figcodes",
      ].join("\n"),
    },
    input.from,
  );

  return true;
}

/* ------------------------------------------------------------------ */
/* Readiness: sondagem barata da credencial (sem enviar e-mail).       */
/* ------------------------------------------------------------------ */

const PROBE_URL = "https://api.brevo.com/v3/account";
const PROBE_TIMEOUT_MS = 3_000;
const PROBE_TTL_MS = 30_000;

let probeCache: { at: number; ok: boolean } | null = null;

/** Apenas para testes: limpa o cache da sondagem. */
export function resetEmailProbeCache(): void {
  probeCache = null;
}

/**
 * Valida a credencial consultando a conta (não envia mensagem).
 * Cache de 30s por isolate: `/api/health?deep=1` é público e não pode virar
 * amplificador de tráfego contra o provedor.
 */
export async function probeEmailProvider(apiKey: string): Promise<boolean> {
  const now = Date.now();
  if (probeCache && now - probeCache.at < PROBE_TTL_MS) return probeCache.ok;

  let ok = false;
  try {
    const response = await fetch(PROBE_URL, {
      method: "GET",
      headers: { "api-key": apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
    });
    ok = response.ok;
  } catch {
    ok = false;
  }

  probeCache = { at: now, ok };
  return ok;
}
