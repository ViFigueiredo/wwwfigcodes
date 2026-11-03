/**
 * Fonte única da verdade sobre as variáveis públicas exigidas no BUILD.
 * Usado pelo guard do `vite.config.ts` e pelo diagnóstico em runtime.
 */

export const REQUIRED_PUBLIC_ENV = ["VITE_SUPABASE_URL", "VITE_SUPABASE_ANON_KEY"] as const;

export type RequiredPublicEnv = (typeof REQUIRED_PUBLIC_ENV)[number];

export function missingPublicEnv(source: Record<string, unknown>): RequiredPublicEnv[] {
  return REQUIRED_PUBLIC_ENV.filter((key) => {
    const value = source[key];
    return typeof value !== "string" || value.trim().length === 0;
  });
}

export const PUBLIC_ENV_BUILD_HINT =
  "Configure na Cloudflare em Settings > Build > Variables and Secrets " +
  "(ou no .env local) e refaça o build. Para publicar um bundle sem Supabase, " +
  "defina ALLOW_MISSING_PUBLIC_ENV=1.";
