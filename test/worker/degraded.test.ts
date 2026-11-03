import { describe, it, expect } from "vitest";
import { handleHealth } from "../../worker/handlers/health";

const CONTEXT = { requestId: "req-1", origin: null, allowedOrigins: [] as string[] };

const CONFIGURED = {
  ENVIRONMENT: "test",
  BREVO_API_KEY: "test-brevo-key",
  CONTACT_TO: "contato@figcodes.test",
  CONTACT_FROM: "site@figcodes.test",
};

const json = (res: Response) => res.json() as Promise<Record<string, unknown>>;

describe("health — liveness vs configuração", () => {
  it("responde 200 quando o envio de e-mail está configurado", async () => {
    const res = handleHealth(CONFIGURED, CONTEXT);

    expect(res.status).toBe(200);
    expect((await json(res)).status).toBe("ok");
  });

  it("responde 503 degraded sem configuração de e-mail", async () => {
    const res = handleHealth({ ENVIRONMENT: "test" }, CONTEXT);

    expect(res.status).toBe(503);
    expect((await json(res)).status).toBe("degraded");
  });

  it("não vaza valores de configuração", async () => {
    const raw = await handleHealth({ ENVIRONMENT: "test" }, CONTEXT).text();
    expect(raw).not.toContain("test-brevo-key");
    expect(raw).not.toContain("figcodes.test");
  });
});
