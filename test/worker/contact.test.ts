import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { SELF } from "cloudflare:test";
import { handleContact } from "../../worker/handlers/contact";
import type { AppEnv } from "../../worker/env";

const BASE = "https://app.test";
const BREVO = "https://api.brevo.com/v3/smtp/email";
const CONTEXT = { requestId: "req-1", origin: null, allowedOrigins: [] as string[] };

const FULL_ENV: AppEnv = {
  ENVIRONMENT: "test",
  ALLOWED_ORIGINS: [],
  BREVO_API_KEY: "test-brevo-key",
  CONTACT_TO: "contato@figcodes.test",
  CONTACT_FROM: "site@figcodes.test",
  TURNSTILE_SITE_KEY: null,
  TURNSTILE_SECRET_KEY: null,
  TURNSTILE_HOSTNAMES: [],
};

const VALID = {
  name: "Ana Souza",
  email: "ana@exemplo.com",
  message: "Gostaria de saber mais sobre automacao.",
  personType: "pf",
};

interface BrevoPayload {
  sender: { email: string; name: string };
  to: { email: string }[];
  replyTo?: { email: string };
  subject: string;
  textContent: string;
}

type Call = { url: string; body: BrevoPayload; headers: Record<string, string> };

function mockBrevo(status = 201): { calls: Call[]; restore: () => void } {
  const calls: Call[] = [];
  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    const headers = Object.fromEntries(new Headers(init?.headers as HeadersInit).entries());
    calls.push({
      url,
      body: (init?.body ? JSON.parse(String(init.body)) : null) as BrevoPayload,
      headers,
    });
    return new Response(JSON.stringify({ messageId: "x" }), {
      status,
      headers: { "content-type": "application/json" },
    });
  });
  return { calls, restore: () => vi.unstubAllGlobals() };
}

function post(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json", "cf-connecting-ip": crypto.randomUUID(), ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("POST /api/contact — sucesso", () => {
  let mock: ReturnType<typeof mockBrevo>;
  beforeEach(() => { mock = mockBrevo(); });
  afterEach(() => { mock.restore(); vi.unstubAllGlobals(); });

  it("aceita payload válido e envia dois e-mails (admin + confirmação)", async () => {
    const res = await SELF.fetch(post(VALID));
    const body = (await res.json()) as { status: string };

    expect(res.status).toBe(202);
    expect(body.status).toBe("accepted");
    expect(mock.calls.length).toBe(2);
    expect(mock.calls.every((c) => c.url === BREVO)).toBe(true);

    const [admin, confirmation] = mock.calls;
    expect(admin.headers["api-key"]).toBe("test-brevo-key");
    expect(admin.body.to[0].email).toBe("contato@figcodes.test");
    expect(admin.body.replyTo?.email).toBe("ana@exemplo.com");
    expect(admin.body.sender.email).toBe("site@figcodes.test");
    expect(admin.body.textContent).toContain("Gostaria de saber");

    expect(confirmation.body.to[0].email).toBe("ana@exemplo.com");
    expect(confirmation.body.subject).not.toMatch(/[\r\n]/);
  });

  it("inclui quem indicou no e-mail ao time, sem vazar para a confirmação", async () => {
    const res = await SELF.fetch(post({ ...VALID, referral: "dna" }));
    expect(res.status).toBe(202);
    const [admin, confirmation] = mock.calls;
    expect(admin.body.subject).toContain("indicado por dna");
    expect(admin.body.textContent).toContain("Indicado por: dna");
    expect(confirmation.body.textContent).not.toContain("dna");
  });

  it("rejeita código de indicação com caracteres inválidos", async () => {
    const res = await SELF.fetch(post({ ...VALID, referral: "x\r\nBcc: a@b.c" }));
    expect(res.status).toBe(400);
  });

  it("não devolve PII na resposta", async () => {
    const res = await SELF.fetch(post(VALID));
    const raw = await res.text();

    expect(res.headers.get("cache-control")).toContain("no-store");
    expect(raw).not.toContain("Ana Souza");
    expect(raw).not.toContain("ana@exemplo.com");
    expect(raw).not.toContain("Gostaria");
  });
});

describe("POST /api/contact — validação", () => {
  let mock: ReturnType<typeof mockBrevo>;
  beforeEach(() => { mock = mockBrevo(); });
  afterEach(() => { mock.restore(); vi.unstubAllGlobals(); });

  it("rejeita payload incompleto com 400 sem listar campos", async () => {
    const res = await SELF.fetch(post({ name: "Ana" }));
    const raw = await res.text();

    expect(res.status).toBe(400);
    const parsed = JSON.parse(raw);
    expect(parsed.error.code).toBe("invalid_payload");
    expect(parsed.error.message).toBe("Dados inválidos.");
    // Não enumera as regras de validação (nem os campos ausentes).
    expect(raw).not.toContain("personType");
    expect(raw).not.toContain("min(");
    expect(mock.calls.length).toBe(0);
  });

  it("rejeita e-mail inválido", async () => {
    const res = await SELF.fetch(post({ ...VALID, email: "nao-e-email" }));
    expect(res.status).toBe(400);
  });

  it("rejeita mensagem curta demais", async () => {
    const res = await SELF.fetch(post({ ...VALID, message: "oi" }));
    expect(res.status).toBe(400);
  });

  it("rejeita personType fora do enum", async () => {
    const res = await SELF.fetch(post({ ...VALID, personType: "xx" }));
    expect(res.status).toBe(400);
  });

  it("rejeita Content-Type não-JSON com 415", async () => {
    const res = await SELF.fetch(
      new Request(`${BASE}/api/contact`, {
        method: "POST",
        headers: { "content-type": "text/plain", "cf-connecting-ip": crypto.randomUUID() },
        body: JSON.stringify(VALID),
      }),
    );
    expect(res.status).toBe(415);
    expect(mock.calls.length).toBe(0);
  });

  it("rejeita corpo maior que 16 KB com 413", async () => {
    const res = await SELF.fetch(post({ ...VALID, message: "x".repeat(20_000) }));
    expect(res.status).toBe(413);
    expect(mock.calls.length).toBe(0);
  });
});

describe("POST /api/contact — anti-spam", () => {
  let mock: ReturnType<typeof mockBrevo>;
  beforeEach(() => { mock = mockBrevo(); });
  afterEach(() => { mock.restore(); vi.unstubAllGlobals(); });

  it("honeypot preenchido responde 202 sem chamar o provider", async () => {
    const res = await SELF.fetch(post({ ...VALID, website: "http://spam.example" }));

    expect(res.status).toBe(202);
    expect(mock.calls.length).toBe(0);
  });

  it("6º envio do mesmo IP em 10 min retorna 429 com Retry-After", async () => {
    const ip = "203.0.113.77";
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) {
      const res = await SELF.fetch(post(VALID, { "cf-connecting-ip": ip }));
      statuses.push(res.status);
      if (i === 5) expect(res.headers.get("retry-after")).toBeTruthy();
    }

    expect(statuses.slice(0, 5)).toEqual([202, 202, 202, 202, 202]);
    expect(statuses[5]).toBe(429);
  });
});

describe("POST /api/contact — configuração e falhas do provider", () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  it("sem BREVO_API_KEY retorna 503 server_misconfigured", async () => {
    const res = await handleContact(
      new Request(`${BASE}/api/contact`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(VALID),
      }),
      { ...FULL_ENV, BREVO_API_KEY: null },
      CONTEXT,
    );

    expect(res.status).toBe(503);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("server_misconfigured");
  });

  it("erro do provider vira 502 sanitizado", async () => {
    vi.stubGlobal("fetch", async () =>
      new Response(JSON.stringify({ message: "invalid api key sk-secret" }), { status: 500 }),
    );

    const res = await SELF.fetch(post(VALID));
    const raw = await res.text();

    expect(res.status).toBe(502);
    expect(JSON.parse(raw).error.code).toBe("email_delivery_failed");
    expect(raw).not.toContain("sk-secret");
    expect(raw).not.toContain("invalid api key");
  });

  it("timeout do provider vira 502 sanitizado", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new DOMException("aborted", "AbortError");
    });

    const res = await SELF.fetch(post(VALID));
    expect(res.status).toBe(502);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("email_delivery_failed");
  });
});

describe("métodos e roteamento", () => {
  it("GET /api/contact retorna 405 com Allow", async () => {
    const res = await SELF.fetch(`${BASE}/api/contact`, { method: "GET" });

    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toContain("POST");
  });

  it("/api/clientes não existe mais", async () => {
    const res = await SELF.fetch(`${BASE}/api/clientes`);
    expect(res.status).toBe(404);
  });
});
