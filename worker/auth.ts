import type { AppEnv } from "./env";

export type AuthOutcome =
  | { ok: true; userId: string }
  | { ok: false; reason: "unauthorized" | "forbidden" | "identity_unavailable" };

const AUTH_TIMEOUT_MS = 5_000;
const BEARER_PATTERN = /^Bearer\s+(\S+)$/i;

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(AUTH_TIMEOUT_MS) });
}

/**
 * Verifica o access token do Supabase e exige `role = admin` no perfil.
 *
 * A autoridade é o próprio token do usuário: a leitura de `profiles` acontece
 * sob RLS, sem service_role e sem confiar em nada enviado pelo cliente além do
 * token. Qualquer falha de leitura nega acesso (fail-closed).
 */
export async function authenticateAdmin(request: Request, env: AppEnv): Promise<AuthOutcome> {
  const header = request.headers.get("authorization");
  const match = header ? BEARER_PATTERN.exec(header.trim()) : null;
  if (!match) return { ok: false, reason: "unauthorized" };

  const token = match[1];
  const authHeaders = {
    apikey: env.SUPABASE_ANON_KEY,
    authorization: `Bearer ${token}`,
  };

  let userResponse: Response;
  try {
    userResponse = await fetchWithTimeout(`${env.SUPABASE_URL}/auth/v1/user`, {
      method: "GET",
      headers: authHeaders,
    });
  } catch {
    // Provedor inalcançável/instável não é "token inválido": é indisponibilidade.
    return { ok: false, reason: "identity_unavailable" };
  }

  if (userResponse.status === 401 || userResponse.status === 403) {
    return { ok: false, reason: "unauthorized" };
  }

  // 410 (projeto removido), 5xx, 429 etc: nunca mascarar como credencial inválida.
  if (!userResponse.ok) return { ok: false, reason: "identity_unavailable" };

  const user = (await userResponse.json().catch(() => null)) as { id?: unknown } | null;
  const userId = typeof user?.id === "string" ? user.id : null;
  if (!userId) return { ok: false, reason: "unauthorized" };

  let profileResponse: Response;
  try {
    profileResponse = await fetchWithTimeout(
      `${env.SUPABASE_URL}/rest/v1/profiles?select=role&id=eq.${encodeURIComponent(userId)}&limit=1`,
      { method: "GET", headers: authHeaders },
    );
  } catch {
    return { ok: false, reason: "identity_unavailable" };
  }

  if (!profileResponse.ok) {
    return {
      ok: false,
      reason: profileResponse.status >= 500 ? "identity_unavailable" : "forbidden",
    };
  }

  const profiles = (await profileResponse.json().catch(() => null)) as Array<{ role?: unknown }> | null;
  const role = Array.isArray(profiles) && profiles.length === 1 ? profiles[0]?.role : undefined;

  if (role !== "admin") return { ok: false, reason: "forbidden" };

  return { ok: true, userId };
}
