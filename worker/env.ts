import { z } from "zod";

/**
 * Validação de configuração do Worker.
 * Falha cedo (fail-fast) com erro sanitizado: a mensagem lista apenas os
 * nomes das chaves inválidas, nunca os valores recebidos.
 *
 * `CLIENTES_WEBHOOK_URL` NÃO é exigido no boot: é dependência apenas da rota
 * `/api/clientes`. Um probe de liveness (`/api/health`) não pode falhar porque
 * um secret de proxy está ausente.
 */
export class EnvConfigError extends Error {
  readonly code = "server_misconfigured" as const;

  constructor(readonly invalidKeys: string[]) {
    super(`Configuração inválida ou ausente: ${invalidKeys.join(", ")}`);
    this.name = "EnvConfigError";
  }
}

export const DEFAULT_CACHE_TTL_SECONDS = 60;

const RawEnvSchema = z.object({
  ENVIRONMENT: z.string().min(1).default("production"),
  ALLOWED_ORIGINS: z.string().default(""),
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),
  CLIENTES_WEBHOOK_URL: z.string().url().optional(),
  CLIENTES_CACHE_TTL_SECONDS: z.coerce
    .number()
    .int()
    .min(0)
    .max(3600)
    .default(DEFAULT_CACHE_TTL_SECONDS),
});

export interface AppEnv {
  ENVIRONMENT: string;
  ALLOWED_ORIGINS: string[];
  SUPABASE_URL: string;
  SUPABASE_ANON_KEY: string;
  CLIENTES_WEBHOOK_URL: string | null;
  CLIENTES_CACHE_TTL_SECONDS: number;
}

export function parseAllowedOrigins(value: unknown): string[] {
  if (typeof value !== "string") return [];
  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export function parseEnv(raw: Record<string, unknown>): AppEnv {
  const parsed = RawEnvSchema.safeParse(raw);

  if (!parsed.success) {
    const invalidKeys = [
      ...new Set(parsed.error.issues.map((issue) => (issue.path.length ? issue.path.join(".") : "env"))),
    ];
    throw new EnvConfigError(invalidKeys);
  }

  return {
    ...parsed.data,
    ALLOWED_ORIGINS: parseAllowedOrigins(parsed.data.ALLOWED_ORIGINS),
    CLIENTES_WEBHOOK_URL: parsed.data.CLIENTES_WEBHOOK_URL ?? null,
  };
}
