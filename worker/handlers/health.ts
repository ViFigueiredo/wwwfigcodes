import { hasEmailConfig } from "../env";
import { probeEmailProvider } from "../email/brevo";
import { jsonResponse, type ResponseContext } from "../http";

export interface VersionMetadata {
  id?: string;
}

interface HealthEnv {
  ENVIRONMENT?: string;
  BREVO_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

type Checks = { email: "ok" | "missing_config" | "unavailable" };

export function isDeepRequest(request?: Request): boolean {
  if (!request) return false;
  const value = new URL(request.url).searchParams.get("deep");
  return value === "1" || value === "true";
}

/**
 * Liveness (padrão) e readiness (`?deep=1`).
 *
 * - Liveness: apenas verifica se a configuração de e-mail existe. Nunca faz
 *   chamada externa — um probe não pode gerar tráfego para terceiros.
 * - Readiness: valida a credencial na Brevo (cache de 30s) e reporta em `checks`.
 */
export async function handleHealth(
  env: HealthEnv,
  context: ResponseContext,
  version?: VersionMetadata,
  request?: Request,
): Promise<Response> {
  const configured = hasEmailConfig(env);
  const deep = isDeepRequest(request);

  let healthy = configured;
  let checks: Checks | undefined;

  if (deep) {
    let email: Checks["email"] = configured ? "ok" : "missing_config";

    if (configured && env.BREVO_API_KEY) {
      const reachable = await probeEmailProvider(env.BREVO_API_KEY);
      email = reachable ? "ok" : "unavailable";
      healthy = reachable;
    } else {
      healthy = false;
    }

    checks = { email };
  }

  return jsonResponse(
    {
      status: healthy ? "ok" : "degraded",
      environment: env.ENVIRONMENT ?? "unknown",
      version: version?.id ?? "dev",
      timestamp: new Date().toISOString(),
      ...(checks ? { checks } : {}),
    },
    context,
    { status: healthy ? 200 : 503 },
  );
}
