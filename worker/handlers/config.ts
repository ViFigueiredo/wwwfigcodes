import { jsonResponse, type ResponseContext } from "../http";

/**
 * Configuração pública do front-end. Hoje só o sitekey do Turnstile — que é
 * público por natureza. Manter isso na borda evita variável de build.
 */
const TURNSTILE_MODES = ["managed", "non-interactive", "invisible"] as const;

export function handleConfig(env: unknown, context: ResponseContext): Response {
  // Bindings opcionais: não estão no `Env` gerado quando não configurados.
  const raw = env as { TURNSTILE_SITE_KEY?: unknown; TURNSTILE_MODE?: unknown };
  const siteKey =
    typeof raw.TURNSTILE_SITE_KEY === "string" && raw.TURNSTILE_SITE_KEY.trim().length > 0
      ? raw.TURNSTILE_SITE_KEY
      : null;
  const mode =
    typeof raw.TURNSTILE_MODE === "string" &&
    (TURNSTILE_MODES as readonly string[]).includes(raw.TURNSTILE_MODE)
      ? raw.TURNSTILE_MODE
      : null;

  return jsonResponse(
    { turnstileSiteKey: siteKey, turnstileMode: mode },
    context,
    { headers: { "cache-control": "public, max-age=300" } },
  );
}
