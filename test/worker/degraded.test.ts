import { describe, it, expect } from "vitest";
import { handleHealth } from "../../worker/handlers/health";
import { handleClientes } from "../../worker/handlers/clientes";
import type { AppEnv } from "../../worker/env";

const CONTEXT = { requestId: "req-1", origin: null, allowedOrigins: [] as string[] };

const FULL_ENV: AppEnv = {
  ENVIRONMENT: "test",
  ALLOWED_ORIGINS: [],
  SUPABASE_URL: "https://supabase.test",
  SUPABASE_ANON_KEY: "anon-secret-value",
  CLIENTES_WEBHOOK_URL: "https://upstream.test/clients",
  CLIENTES_CACHE_TTL_SECONDS: 0,
};

describe("estado degradado", () => {
  it("health responde 200 quando o núcleo está configurado", async () => {
    const res = handleHealth(FULL_ENV as never, CONTEXT);
    expect(res.status).toBe(200);
    expect(((await res.json()) as { status: string }).status).toBe("ok");
  });

  it("health responde 503 degraded quando falta configuração do núcleo, sem vazar valores", async () => {
    const broken = { ...FULL_ENV, SUPABASE_ANON_KEY: "" } as never;
    const res = handleHealth(broken, CONTEXT);
    const raw = await res.text();

    expect(res.status).toBe(503);
    expect(JSON.parse(raw).status).toBe("degraded");
    expect(raw).not.toContain("anon-secret-value");
    expect(raw).not.toContain("supabase.test");
  });

  it("clientes falha em 503 sem CLIENTES_WEBHOOK_URL, sem chamar upstream nem autenticar", async () => {
    const envWithoutWebhook: AppEnv = { ...FULL_ENV, CLIENTES_WEBHOOK_URL: null };
    const res = await handleClientes(
      new Request("https://app.test/api/clientes"),
      envWithoutWebhook,
      CONTEXT,
    );

    expect(res.status).toBe(503);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("server_misconfigured");
  });

  it("clientes sem token continua 401 quando o proxy está configurado", async () => {
    const res = await handleClientes(
      new Request("https://app.test/api/clientes"),
      FULL_ENV,
      CONTEXT,
    );
    expect(res.status).toBe(401);
  });
});
