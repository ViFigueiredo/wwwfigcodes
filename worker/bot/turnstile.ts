/**
 * Cloudflare Turnstile — verificação server-side.
 *
 * `invalid`  => token rejeitado pelo Cloudflare (bloqueia o envio).
 * `unavailable` => não foi possível verificar (timeout/erro de rede).
 *                  O chamador decide; aqui o handler é fail-open para não
 *                  derrubar o canal de contato por indisponibilidade de terceiro.
 */

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TIMEOUT_MS = 5_000;

export type BotCheckResult = "ok" | "invalid" | "unavailable";

export interface BotCheckOutcome {
  result: BotCheckResult;
  /** `error-codes` do siteverify (categorias, nunca o token). */
  codes: string[];
}

export interface VerifyTurnstileInput {
  secret: string;
  token: string;
  remoteIp: string | null;
  /** Ação esperada (atributo `action` do widget). */
  expectedAction: string;
  /** Hostnames de front-end autorizados (sem localhost em produção). */
  expectedHostnames: readonly string[];
}

export async function verifyTurnstile(input: VerifyTurnstileInput): Promise<BotCheckOutcome> {
  const { secret, token, remoteIp, expectedAction, expectedHostnames } = input;

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  let response: Response;
  try {
    response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    return { result: "unavailable", codes: [] };
  }

  if (!response.ok) return { result: "unavailable", codes: [] };

  const payload = (await response.json().catch(() => null)) as
    | { success?: unknown; action?: unknown; hostname?: unknown; "error-codes"?: unknown }
    | null;

  const codes = Array.isArray(payload?.["error-codes"])
    ? (payload!["error-codes"] as unknown[]).filter((c): c is string => typeof c === "string").slice(0, 5)
    : [];

  if (payload?.success !== true) return { result: "invalid", codes };

  // Sem os dois campos não há como distinguir um token de outro formulário
  // ou de outro host: tratamos como rejeição.
  if (typeof payload.action !== "string" || typeof payload.hostname !== "string") {
    return { result: "invalid", codes: ["missing-action-or-hostname"] };
  }

  if (payload.action !== expectedAction) return { result: "invalid", codes: ["action-mismatch"] };
  if (!expectedHostnames.includes(payload.hostname)) return { result: "invalid", codes: ["hostname-mismatch"] };

  return { result: "ok", codes };
}
