import { hasEmailConfig } from "../env";
import { jsonResponse, type ResponseContext } from "../http";

export interface VersionMetadata {
  id?: string;
}

/**
 * Liveness + readiness do único recurso de servidor (envio de contato).
 * Não depende de validação completa de env para nunca mascarar a causa.
 */
interface HealthEnv {
  ENVIRONMENT?: string;
  BREVO_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
}

export function handleHealth(
  env: HealthEnv,
  context: ResponseContext,
  version?: VersionMetadata,
): Response {
  const configured = hasEmailConfig(env);

  return jsonResponse(
    {
      status: configured ? "ok" : "degraded",
      environment: env.ENVIRONMENT ?? "unknown",
      version: version?.id ?? "dev",
      timestamp: new Date().toISOString(),
    },
    context,
    { status: configured ? 200 : 503 },
  );
}
