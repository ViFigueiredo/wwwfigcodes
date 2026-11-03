import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { SELF } from "cloudflare:test";

const BASE = "https://app.test";
const AUTH_URL = "https://supabase.test/auth/v1/user";
const PROFILE_URL_PREFIX = "https://supabase.test/rest/v1/profiles";
const UPSTREAM_URL = "https://upstream.test/clients";

type Call = { url: string; init?: RequestInit };

const ADMIN_TOKEN = "admin-token";
const USER_TOKEN = "user-token";
const BAD_TOKEN = "bad-token";

const SAMPLE_CLIENTS = [
  {
    id: "cus_1",
    name: "ACME",
    email: "a@acme.com",
    phone: "+558199999999",
    cpfCnpj: "12345678900",
    // campos que NÃO podem vazar para o cliente:
    cpf: "00000000000",
    address: "Rua Secreta, 1",
    asaas_api_key: "chave-secreta",
  },
];

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function installFetchMock(options: {
  authStatus?: number;
  role?: string;
  profileStatus?: number;
  upstream?: () => Promise<Response>;
}): Call[] {
  const calls: Call[] = [];

  vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    calls.push({ url, init });

    if (url.startsWith(AUTH_URL)) {
      const status = options.authStatus ?? 200;
      if (status !== 200) return json({ message: "invalid token" }, status);
      return json({ id: "user-1", email: "admin@figcodes.test" });
    }

    if (url.startsWith(PROFILE_URL_PREFIX)) {
      const status = options.profileStatus ?? 200;
      if (status !== 200) return json({ message: "denied" }, status);
      return json([{ role: options.role ?? "admin" }]);
    }

    if (url.startsWith(UPSTREAM_URL)) {
      if (options.upstream) return options.upstream();
      return json({ data: SAMPLE_CLIENTS });
    }

    return json({ message: "unexpected upstream" }, 599);
  });

  return calls;
}

function authHeader(token: string): HeadersInit {
  return { Authorization: `Bearer ${token}` };
}

describe("GET /api/clientes — autenticação", () => {
  beforeEach(() => {
    vi.unstubAllGlobals();
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("sem Authorization retorna 401 e não chama upstream", async () => {
    const calls = installFetchMock({});
    const res = await SELF.fetch(`${BASE}/api/clientes`);

    expect(res.status).toBe(401);
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("unauthorized");
    expect(calls.some((c) => c.url.startsWith(UPSTREAM_URL))).toBe(false);
  });

  it("esquema de autorização não-Bearer retorna 401", async () => {
    const calls = installFetchMock({});
    const res = await SELF.fetch(`${BASE}/api/clientes`, {
      headers: { Authorization: "Basic abc" },
    });

    expect(res.status).toBe(401);
    expect(calls.length).toBe(0);
  });

  it("identidade indisponível (410 Project removed) retorna 503, não 401", async () => {
    installFetchMock({ authStatus: 410 });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader("qualquer") });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(503);
    expect(body.error.code).toBe("identity_unavailable");
  });

  it("falha de rede ao validar o token retorna 503, não 401", async () => {
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("network down");
    });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader("qualquer") });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(503);
    expect(body.error.code).toBe("identity_unavailable");
  });

  it("token inválido no Supabase retorna 401", async () => {
    installFetchMock({ authStatus: 401 });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(BAD_TOKEN) });

    expect(res.status).toBe(401);
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("unauthorized");
  });
});

describe("GET /api/clientes — autorização", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("usuário autenticado sem role admin recebe 403", async () => {
    installFetchMock({ role: "user" });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(USER_TOKEN) });

    expect(res.status).toBe(403);
    const body = (await res.json()) as { error: { code: string } };
    expect(body.error.code).toBe("forbidden");
  });

  it("erro 5xx ao ler o perfil nega acesso reportando indisponibilidade (fail-closed)", async () => {
    installFetchMock({ profileStatus: 500 });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(USER_TOKEN) });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(503);
    expect(body.error.code).toBe("identity_unavailable");
  });

  it("perfil negado pelo RLS (403) retorna forbidden", async () => {
    installFetchMock({ profileStatus: 403 });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(USER_TOKEN) });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(403);
    expect(body.error.code).toBe("forbidden");
  });
});

describe("GET /api/clientes — sucesso", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("admin recebe lista minimizada de PII", async () => {
    installFetchMock({ role: "admin" });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });

    expect(res.status).toBe(200);
    const body = (await res.json()) as { clients: Record<string, unknown>[]; count: number; cached: boolean };

    expect(Array.isArray(body.clients)).toBe(true);
    expect(body.count).toBe(1);
    expect(body.cached).toBe(false);

    const [client] = body.clients;
    expect(Object.keys(client).sort()).toEqual(["cpfCnpj", "email", "id", "name", "phone"]);
    expect(JSON.stringify(body)).not.toContain("chave-secreta");
    expect(JSON.stringify(body)).not.toContain("Rua Secreta");
  });

  it("resposta é privada e não cacheável", async () => {
    installFetchMock({ role: "admin" });
    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });

    const cacheControl = res.headers.get("cache-control") ?? "";
    expect(cacheControl).toContain("no-store");
    expect(cacheControl).not.toContain("public");
  });

  it("limita o payload a 500 clientes", async () => {
    const many = Array.from({ length: 600 }, (_, i) => ({
      id: `cus_${i}`,
      name: `Cliente ${i}`,
      email: `c${i}@x.com`,
      phone: null,
      cpfCnpj: null,
    }));
    installFetchMock({ role: "admin", upstream: async () => json({ data: many }) });

    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });
    const body = (await res.json()) as { clients: unknown[] };

    expect(res.status).toBe(200);
    expect(body.clients.length).toBeLessThanOrEqual(500);
  });
});

describe("GET /api/clientes — falhas do upstream", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("erro 500 do upstream vira 502 sanitizado", async () => {
    installFetchMock({
      role: "admin",
      upstream: async () => json({ secret: "leak-me" }, 500),
    });

    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });
    const raw = await res.text();

    expect(res.status).toBe(502);
    expect(JSON.parse(raw).error.code).toBe("upstream_error");
    expect(raw).not.toContain("leak-me");
  });

  it("timeout do upstream vira 504", async () => {
    installFetchMock({
      role: "admin",
      upstream: async () => {
        throw new DOMException("The operation was aborted.", "AbortError");
      },
    });

    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(504);
    expect(body.error.code).toBe("upstream_timeout");
  });

  it("payload inválido do upstream vira 502", async () => {
    installFetchMock({
      role: "admin",
      upstream: async () => json({ foo: "bar" }),
    });

    const res = await SELF.fetch(`${BASE}/api/clientes`, { headers: authHeader(ADMIN_TOKEN) });
    const body = (await res.json()) as { error: { code: string } };

    expect(res.status).toBe(502);
    expect(body.error.code).toBe("upstream_error");
  });
});
