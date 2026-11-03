import { defineConfig } from "vitest/config";
import { cloudflareTest } from "@cloudflare/vitest-plugin";

/**
 * Dois projetos:
 * - `worker`: testes de contrato da API executando no runtime real (workerd).
 * - `config`: asserções estáticas sobre artefatos de deploy (wrangler, headers, env).
 *
 * Contratos: docs/specs/cloudflare-workers.md
 */
export default defineConfig({
  test: {
    projects: [
      {
        plugins: [
          cloudflareTest({
            wrangler: { configPath: "./wrangler.jsonc" },
            miniflare: {
              bindings: {
                ENVIRONMENT: "test",
                ALLOWED_ORIGINS: "https://app.test",
                SUPABASE_URL: "https://supabase.test",
                SUPABASE_ANON_KEY: "test-anon-key",
                CLIENTES_WEBHOOK_URL: "https://upstream.test/clients",
                // Cache de borda desabilitado nos testes (determinismo).
                CLIENTES_CACHE_TTL_SECONDS: "0",
              },
            },
          }),
        ],
        test: {
          name: "worker",
          include: ["test/worker/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "config",
          include: ["test/config/**/*.test.ts"],
          environment: "node",
        },
      },
    ],
  },
});
