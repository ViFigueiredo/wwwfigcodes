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

export interface VerifyTurnstileInput {
  secret: string;
  token: string;
  remoteIp: string | null;
  /** Ação esperada (atributo `action` do widget). */
  expectedAction: string;
  /** Hostnames de front-end autorizados (sem localhost em produção). */
  expectedHostnames: readonly string[];
}

export async function verifyTurnstile(input: VerifyTurnstileInput): Promise<BotCheckResult> {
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
    return "unavailable";
  }

  if (!response.ok) return "unavailable";

  const payload = (await response.json().catch(() => null)) as
    | { success?: unknown; action?: unknown; hostname?: unknown }
    | null;

  if (payload?.success !== true) return "invalid";

  // Sem os dois campos não há como distinguir um token de outro formulário
  // ou de outro host: tratamos como rejeição.
  if (typeof payload.action !== "string" || typeof payload.hostname !== "string") {
    return "invalid";
  }

  if (payload.action !== expectedAction) return "invalid";
  if (!expectedHostnames.includes(payload.hostname)) return "invalid";

  return "ok";
}
