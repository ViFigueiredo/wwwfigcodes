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

export async function verifyTurnstile(
  secret: string,
  token: string,
  remoteIp: string | null,
): Promise<BotCheckResult> {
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

  const payload = (await response.json().catch(() => null)) as { success?: unknown } | null;
  return payload?.success === true ? "ok" : "invalid";
}
