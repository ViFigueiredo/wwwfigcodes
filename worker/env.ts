import { z } from "zod";

/**
 * Validação de configuração do Worker.
 *
 * Só falha (fail-fast) quando um valor PRESENTE é inválido. As variáveis de
 * e-mail são opcionais no boot e validadas pela rota que as usa, para que
 * `/api/health` e 404/405 nunca dependam de configuração de feature.
 */
export class EnvConfigError extends Error {
  readonly code = "server_misconfigured" as const;

  constructor(readonly invalidKeys: string[]) {
    super(`Configuração inválida: ${invalidKeys.join(", ")}`);
    this.name = "EnvConfigError";
  }
}

const RawEnvSchema = z.object({
  ENVIRONMENT: z.string().min(1).default("production"),
  ALLOWED_ORIGINS: z.string().default(""),
  BREVO_API_KEY: z.string().min(1).optional(),
  CONTACT_TO: z.string().email().optional(),
  CONTACT_FROM: z.string().email().optional(),
  TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
  TURNSTILE_HOSTNAMES: z.string().optional(),
});

export interface AppEnv {
  ENVIRONMENT: string;
  ALLOWED_ORIGINS: string[];
  BREVO_API_KEY: string | null;
  CONTACT_TO: string | null;
  CONTACT_FROM: string | null;
  TURNSTILE_SITE_KEY: string | null;
  TURNSTILE_SECRET_KEY: string | null;
  /** Hostnames aceitos no resultado do siteverify (allowlist de front-end). */
  TURNSTILE_HOSTNAMES: string[];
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
    ENVIRONMENT: parsed.data.ENVIRONMENT,
    ALLOWED_ORIGINS: parseAllowedOrigins(parsed.data.ALLOWED_ORIGINS),
    BREVO_API_KEY: parsed.data.BREVO_API_KEY ?? null,
    CONTACT_TO: parsed.data.CONTACT_TO ?? null,
    CONTACT_FROM: parsed.data.CONTACT_FROM ?? null,
    TURNSTILE_SITE_KEY: parsed.data.TURNSTILE_SITE_KEY ?? null,
    TURNSTILE_SECRET_KEY: parsed.data.TURNSTILE_SECRET_KEY ?? null,
    TURNSTILE_HOSTNAMES: parseAllowedOrigins(parsed.data.TURNSTILE_HOSTNAMES),
  };
}

/** Verdadeiro quando o Worker tem tudo para enviar e-mail. */
export function hasEmailConfig(env: {
  BREVO_API_KEY?: unknown;
  CONTACT_TO?: unknown;
  CONTACT_FROM?: unknown;
}): boolean {
  return Boolean(env.BREVO_API_KEY && env.CONTACT_TO && env.CONTACT_FROM);
}
