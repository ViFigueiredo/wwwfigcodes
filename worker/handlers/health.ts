import { jsonResponse, type ResponseContext } from "../http";

export interface VersionMetadata {
  id?: string;
}

/** Somente o núcleo necessário para servir o app (auth/validação de token). */
interface HealthEnv {
  ENVIRONMENT?: string;
  SUPABASE_URL?: string;
  SUPABASE_ANON_KEY?: string;
}

export function handleHealth(
  env: HealthEnv,
  context: ResponseContext,
  version?: VersionMetadata,
): Response {
  const configured = Boolean(env.SUPABASE_URL && env.SUPABASE_ANON_KEY);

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
