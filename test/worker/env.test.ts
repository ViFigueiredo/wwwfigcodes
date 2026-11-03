import { describe, it, expect } from "vitest";
import { parseEnv, EnvConfigError } from "../../worker/env";

const VALID = {
  ENVIRONMENT: "production",
  ALLOWED_ORIGINS: " https://a.test , ,https://b.test ",
  BREVO_API_KEY: "brevo-key",
  CONTACT_TO: "contato@figcodes.test",
  CONTACT_FROM: "site@figcodes.test",
};

describe("parseEnv", () => {
  it("normaliza ALLOWED_ORIGINS em lista sem vazios", () => {
    const parsed = parseEnv(VALID);
    expect(parsed.ALLOWED_ORIGINS).toEqual(["https://a.test", "https://b.test"]);
    expect(parsed.CONTACT_TO).toBe("contato@figcodes.test");
  });

  it("aceita ausência das variáveis de e-mail (validadas na rota)", () => {
    const { BREVO_API_KEY, CONTACT_TO, CONTACT_FROM, ...rest } = VALID;
    const parsed = parseEnv(rest);

    expect(parsed.BREVO_API_KEY).toBeNull();
    expect(parsed.CONTACT_TO).toBeNull();
    expect(parsed.CONTACT_FROM).toBeNull();
  });

  it("rejeita CONTACT_TO que não é e-mail", () => {
    expect(() => parseEnv({ ...VALID, CONTACT_TO: "nao-e-email" })).toThrowError(EnvConfigError);
  });

  it("expõe código estável no erro e não vaza valores", () => {
    try {
      parseEnv({ ...VALID, CONTACT_FROM: "invalido" });
      throw new Error("parseEnv deveria ter lançado");
    } catch (error) {
      expect((error as EnvConfigError).code).toBe("server_misconfigured");
      expect((error as Error).message).not.toContain("brevo-key");
    }
  });
});
