import { jsonResponse, type ResponseContext } from "../http";

/**
 * Configuração pública do front-end. Hoje só o sitekey do Turnstile — que é
 * público por natureza. Manter isso na borda evita variável de build.
 */
export function handleConfig(env: unknown, context: ResponseContext): Response {
  // Binding opcional: não está no `Env` gerado quando não configurado.
  const raw = env as { TURNSTILE_SITE_KEY?: unknown };
  const siteKey =
    typeof raw.TURNSTILE_SITE_KEY === "string" && raw.TURNSTILE_SITE_KEY.trim().length > 0
      ? raw.TURNSTILE_SITE_KEY
      : null;

  return jsonResponse(
    { turnstileSiteKey: siteKey },
    context,
    { headers: { "cache-control": "public, max-age=300" } },
  );
}
