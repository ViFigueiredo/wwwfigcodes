import { describe, it, expect, afterEach, vi } from "vitest";
import { SELF } from "cloudflare:test";
import { handleContact } from "../../worker/handlers/contact";
import { handleConfig } from "../../worker/handlers/config";
import type { AppEnv } from "../../worker/env";

const BASE = "https://app.test";
const VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const CONTEXT = { requestId: "req-1", origin: null, allowedOrigins: [] as string[] };

const BASE_ENV: AppEnv = {
  ENVIRONMENT: "test",
  ALLOWED_ORIGINS: [],
  BREVO_API_KEY: "test-brevo-key",
  CONTACT_TO: "contato@figcodes.test",
  CONTACT_FROM: "site@figcodes.test",
  TURNSTILE_SITE_KEY: "test-site-key",
  TURNSTILE_SECRET_KEY: "test-turnstile-secret",
  TURNSTILE_HOSTNAMES: ["www.figcodes.tech", "figcodes.tech"],
};

const VALID = {
  name: "Ana Souza",
  email: "ana@exemplo.com",
  message: "Gostaria de saber mais sobre automacao.",
  personType: "pf" as const,
};

interface VerifyCall { url: string; body: string }

function mockNetworks(verifyResponse: () => Response): VerifyCall[] {
  const calls: VerifyCall[] = [];
  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    if (url.startsWith(VERIFY)) {
      calls.push({ url, body: String(init?.body ?? "") });
      return verifyResponse();
    }
    return new Response("{}", { status: 201 }); // Brevo
  });
  return calls;
}

const SITEVERIFY_OK = { success: true, action: "contact", hostname: "www.figcodes.tech" };

const contactRequest = (payload: Record<string, unknown>) =>
  new Request(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": crypto.randomUUID() },
    body: JSON.stringify({ ...VALID, ...payload }),
  });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("GET /api/config", () => {
  it("devolve o sitekey configurado", async () => {
    const res = await SELF.fetch(`${BASE}/api/config`);

    expect(res.status).toBe(200);
    expect((await res.json()) as { turnstileSiteKey: string }).toMatchObject({
      turnstileSiteKey: "test-site-key",
    });
    expect(res.headers.get("cache-control")).toContain("max-age=300");
  });

  it("devolve null quando não configurado", async () => {
    const res = handleConfig({}, CONTEXT);
    const body = (await res.json()) as { turnstileSiteKey: unknown };

    expect(res.status).toBe(200);
    expect(body.turnstileSiteKey).toBeNull();
  });

  it("expõe o modo quando válido", async () => {
    const res = handleConfig({ TURNSTILE_SITE_KEY: "k", TURNSTILE_MODE: "invisible" }, CONTEXT);
    expect(((await res.json()) as { turnstileMode: unknown }).turnstileMode).toBe("invisible");
  });

  it("descarta modo desconhecido", async () => {
    const res = handleConfig({ TURNSTILE_SITE_KEY: "k", TURNSTILE_MODE: "hacker" }, CONTEXT);
    expect(((await res.json()) as { turnstileMode: unknown }).turnstileMode).toBeNull();
  });

  it("ignora sitekey vazio ou só com espaços", async () => {
    const res = handleConfig({ TURNSTILE_SITE_KEY: "   " }, CONTEXT);
    expect(((await res.json()) as { turnstileSiteKey: unknown }).turnstileSiteKey).toBeNull();
  });
});

describe("Turnstile no /api/contact", () => {
  it("sem TURNSTILE_SECRET_KEY ignora o token e não chama o siteverify", async () => {
    const calls = mockNetworks(() => new Response(JSON.stringify(SITEVERIFY_OK)));

    const res = await handleContact(
      contactRequest({}),
      { ...BASE_ENV, TURNSTILE_SECRET_KEY: null },
      CONTEXT,
    );

    expect(res.status).toBe(202);
    expect(calls.length).toBe(0);
  });

  it("com secret e token ausente retorna 400 bot_check_failed sem enviar", async () => {
    const calls = mockNetworks(() => new Response(JSON.stringify(SITEVERIFY_OK)));

    const res = await handleContact(contactRequest({}), BASE_ENV, CONTEXT);
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(400);
    expect(body.error.code).toBe("bot_check_failed");
    expect(calls.length).toBe(0);
  });

  it("com secret e success:false retorna 400 bot_check_failed", async () => {
    mockNetworks(() => new Response(JSON.stringify({ success: false })));

    const res = await handleContact(
      contactRequest({ turnstileToken: "token-invalido" }),
      BASE_ENV,
      CONTEXT,
    );
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(400);
    expect(body.error.code).toBe("bot_check_failed");
  });

  it("com secret e success:true envia normalmente", async () => {
    const calls = mockNetworks(() => new Response(JSON.stringify(SITEVERIFY_OK)));

    const res = await handleContact(
      contactRequest({ turnstileToken: "token-valido" }),
      BASE_ENV,
      CONTEXT,
    );

    expect(res.status).toBe(202);
    expect(calls.length).toBe(1);
    expect(calls[0].body).toContain("response=token-valido");
    expect(calls[0].body).not.toContain("test-brevo-key");
  });

  it("rejeita quando a action do token não é a esperada", async () => {
    mockNetworks(() =>
      new Response(JSON.stringify({ ...SITEVERIFY_OK, action: "login" })),
    );

    const res = await handleContact(
      contactRequest({ turnstileToken: "token" }),
      BASE_ENV,
      CONTEXT,
    );

    expect(res.status).toBe(400);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("bot_check_failed");
  });

  it("rejeita hostname fora da allowlist", async () => {
    mockNetworks(() =>
      new Response(JSON.stringify({ ...SITEVERIFY_OK, hostname: "evil.test" })),
    );

    const res = await handleContact(
      contactRequest({ turnstileToken: "token" }),
      BASE_ENV,
      CONTEXT,
    );

    expect(res.status).toBe(400);
  });

  it("rejeita quando o siteverify não devolve action/hostname", async () => {
    mockNetworks(() => new Response(JSON.stringify({ success: true })));

    const res = await handleContact(
      contactRequest({ turnstileToken: "token" }),
      BASE_ENV,
      CONTEXT,
    );

    expect(res.status).toBe(400);
  });

  it("allowlist vazia falha explícita em vez de aceitar qualquer host", async () => {
    const calls = mockNetworks(() => new Response(JSON.stringify(SITEVERIFY_OK)));

    const res = await handleContact(
      contactRequest({ turnstileToken: "token" }),
      { ...BASE_ENV, TURNSTILE_HOSTNAMES: [] },
      CONTEXT,
    );

    expect(res.status).toBe(503);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("server_misconfigured");
    expect(calls.length).toBe(0);
  });

  it("fail-open: siteverify indisponível não bloqueia o contato", async () => {
    vi.stubGlobal("fetch", async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url.startsWith(VERIFY)) throw new DOMException("aborted", "AbortError");
      return new Response("{}", { status: 201 });
    });

    const res = await handleContact(
      contactRequest({ turnstileToken: "token" }),
      BASE_ENV,
      CONTEXT,
    );

    expect(res.status).toBe(202);
  });

  it("não vaza o secret do Turnstile na resposta", async () => {
    mockNetworks(() => new Response(JSON.stringify({ success: false })));

    const raw = await (
      await handleContact(contactRequest({ turnstileToken: "x" }), BASE_ENV, CONTEXT)
    ).text();

    expect(raw).not.toContain("test-turnstile-secret");
  });
});
