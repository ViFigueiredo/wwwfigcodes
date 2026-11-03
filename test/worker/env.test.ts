import { describe, it, expect } from "vitest";
import { parseEnv, EnvConfigError } from "../../worker/env";

const VALID = {
  ENVIRONMENT: "production",
  ALLOWED_ORIGINS: " https://a.test , ,https://b.test ",
  SUPABASE_URL: "https://supabase.test",
  SUPABASE_ANON_KEY: "anon-key-value",
  CLIENTES_WEBHOOK_URL: "https://upstream.test/clients",
  CLIENTES_CACHE_TTL_SECONDS: "60",
};

describe("parseEnv", () => {
  it("normaliza ALLOWED_ORIGINS em lista sem vazios", () => {
    const parsed = parseEnv(VALID);

    expect(parsed.ALLOWED_ORIGINS).toEqual(["https://a.test", "https://b.test"]);
    expect(parsed.SUPABASE_URL).toBe("https://supabase.test");
    expect(parsed.CLIENTES_CACHE_TTL_SECONDS).toBe(60);
  });

  it("aplica default de TTL quando ausente", () => {
    const { CLIENTES_CACHE_TTL_SECONDS, ...withoutTtl } = VALID;
    const parsed = parseEnv(withoutTtl);
    expect(parsed.CLIENTES_CACHE_TTL_SECONDS).toBe(60);
  });

  it("rejeita configuração sem SUPABASE_URL", () => {
    const { SUPABASE_URL, ...incomplete } = VALID;

    expect(() => parseEnv(incomplete)).toThrowError(EnvConfigError);
    try {
      parseEnv(incomplete);
    } catch (error) {
      expect((error as EnvConfigError).code).toBe("server_misconfigured");
    }
  });

  it("rejeita SUPABASE_URL que não é URL", () => {
    expect(() => parseEnv({ ...VALID, SUPABASE_URL: "nope" })).toThrowError(EnvConfigError);
  });

  it("aceita ausência de CLIENTES_WEBHOOK_URL (validado por rota, não no boot)", () => {
    const { CLIENTES_WEBHOOK_URL, ...withoutWebhook } = VALID;
    expect(parseEnv(withoutWebhook).CLIENTES_WEBHOOK_URL).toBeNull();
  });

  it("não inclui valores recebidos na mensagem de erro", () => {
    const secret = VALID.SUPABASE_ANON_KEY;

    try {
      parseEnv({ ...VALID, SUPABASE_URL: "nope" });
      throw new Error("parseEnv deveria ter lançado");
    } catch (error) {
      expect((error as Error).message).not.toContain(secret);
    }
  });
});
