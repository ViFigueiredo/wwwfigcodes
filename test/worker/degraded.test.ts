import { describe, it, expect, afterEach, vi } from "vitest";
import { handleHealth } from "../../worker/handlers/health";
import { resetEmailProbeCache } from "../../worker/email/brevo";

const CONTEXT = { requestId: "req-1", origin: null, allowedOrigins: [] as string[] };

const CONFIGURED = {
  ENVIRONMENT: "test",
  BREVO_API_KEY: "test-brevo-key",
  CONTACT_TO: "contato@figcodes.test",
  CONTACT_FROM: "site@figcodes.test",
};

interface HealthBody {
  status: string;
  environment?: string;
  version?: string;
  timestamp?: string;
  checks?: { email: string };
}

const json = (res: Response) => res.json() as Promise<HealthBody>;
const deepRequest = () => new Request("https://app.test/api/health?deep=1");

afterEach(() => {
  vi.unstubAllGlobals();
  resetEmailProbeCache();
});

describe("health — liveness (sem deep)", () => {
  it("responde 200 quando o envio de e-mail está configurado", async () => {
    const res = await handleHealth(CONFIGURED, CONTEXT);

    expect(res.status).toBe(200);
    expect((await json(res)).status).toBe("ok");
  });

  it("responde 503 degraded sem configuração de e-mail", async () => {
    const res = await handleHealth({ ENVIRONMENT: "test" }, CONTEXT);

    expect(res.status).toBe(503);
    expect((await json(res)).status).toBe("degraded");
  });

  it("não faz chamada externa por padrão", async () => {
    const spy = vi.fn();
    vi.stubGlobal("fetch", spy);

    await handleHealth(CONFIGURED, CONTEXT);
    await handleHealth({ ENVIRONMENT: "test" }, CONTEXT);

    expect(spy).not.toHaveBeenCalled();
  });

  it("não vaza valores de configuração", async () => {
    const raw = await (await handleHealth({ ENVIRONMENT: "test" }, CONTEXT)).text();
    expect(raw).not.toContain("test-brevo-key");
    expect(raw).not.toContain("figcodes.test");
  });
});

describe("health — readiness (?deep=1)", () => {
  it("200 com checks.email=ok quando a Brevo responde", async () => {
    const spy = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", spy);

    const res = await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest());
    const body = await json(res);

    expect(res.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.checks?.email).toBe("ok");
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("503 degraded com checks.email=unavailable quando a Brevo rejeita a chave", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 401 })));

    const res = await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest());
    const body = await json(res);

    expect(res.status).toBe(503);
    expect(body.status).toBe("degraded");
    expect(body.checks?.email).toBe("unavailable");
  });

  it("503 degraded quando a Brevo não responde", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => {
      throw new DOMException("aborted", "AbortError");
    }));

    const res = await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest());
    expect(res.status).toBe(503);
    expect((await json(res)).checks?.email).toBe("unavailable");
  });

  it("cacheia a sondagem (2 chamadas deep = 1 request ao provedor)", async () => {
    const spy = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", spy);

    await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest());
    await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest());

    expect(spy).toHaveBeenCalledTimes(1);
  });

  it("não vaza a chave na resposta", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 200 })));

    const raw = await (await handleHealth(CONFIGURED, CONTEXT, undefined, deepRequest())).text();
    expect(raw).not.toContain("test-brevo-key");
  });

  it("deep sem configuração não chama o provedor", async () => {
    const spy = vi.fn();
    vi.stubGlobal("fetch", spy);

    const res = await handleHealth({ ENVIRONMENT: "test" }, CONTEXT, undefined, deepRequest());

    expect(res.status).toBe(503);
    expect(spy).not.toHaveBeenCalled();
  });
});
