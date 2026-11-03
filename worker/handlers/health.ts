import type { AppEnv } from "../env";
import { jsonResponse, type ResponseContext } from "../http";

export interface VersionMetadata {
  id?: string;
}

export function handleHealth(
  env: AppEnv,
  context: ResponseContext,
  version?: VersionMetadata,
): Response {
  return jsonResponse(
    {
      status: "ok",
      environment: env.ENVIRONMENT,
      version: version?.id ?? "dev",
      timestamp: new Date().toISOString(),
    },
    context,
  );
}
