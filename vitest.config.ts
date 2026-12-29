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
                BREVO_API_KEY: "test-brevo-key",
                CONTACT_TO: "contato@figcodes.test",
                CONTACT_FROM: "site@figcodes.test",
                TURNSTILE_SITE_KEY: "test-site-key",
                ADMIN_TOKEN: "admin-token-for-tests",
              },
              d1Databases: ["DB"],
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
