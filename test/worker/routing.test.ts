import { describe, it, expect } from "vitest";
import { SELF } from "cloudflare:test";

const BASE = "https://app.test";

async function errorOf(res: Response): Promise<{ code: string; message: string; requestId: string }> {
  const body = (await res.json()) as { error?: { code: string; message: string; requestId: string } };
  expect(body.error).toBeDefined();
  return body.error!;
}

describe("roteamento da API", () => {
  it("rota desconhecida retorna 404 not_found", async () => {
    const res = await SELF.fetch(`${BASE}/api/desconhecido`);
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toMatch(/application\/json/);
    expect((await errorOf(res)).code).toBe("not_found");
  });

  it("método não permitido retorna 405 com header Allow", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`, { method: "POST" });
    expect(res.status).toBe(405);
    expect(res.headers.get("allow")).toContain("GET");
    expect((await errorOf(res)).code).toBe("method_not_allowed");
  });

  it("DELETE em /api/clientes retorna 405", async () => {
    const res = await SELF.fetch(`${BASE}/api/clientes`, { method: "DELETE" });
    expect(res.status).toBe(405);
    expect((await errorOf(res)).code).toBe("method_not_allowed");
  });

  it("aplica headers de segurança e no-store em toda resposta de API", async () => {
    for (const path of ["/api/health", "/api/desconhecido"]) {
      const res = await SELF.fetch(`${BASE}${path}`);
      expect(res.headers.get("x-content-type-options")).toBe("nosniff");
      expect(res.headers.get("cache-control")).toContain("no-store");
    }
  });

  it("correlaciona requestId entre header e corpo do erro", async () => {
    const res = await SELF.fetch(`${BASE}/api/desconhecido`);
    const body = (await res.json()) as { error: { requestId: string } };

    expect(typeof body.error.requestId).toBe("string");
    expect(body.error.requestId.length).toBeGreaterThan(0);
    expect(res.headers.get("x-request-id")).toBe(body.error.requestId);
  });

  it("não vaza stack trace nem detalhes internos nas respostas de erro", async () => {
    const responses = [
      await SELF.fetch(`${BASE}/api/desconhecido`),
      await SELF.fetch(`${BASE}/api/health`, { method: "POST" }),
      await SELF.fetch(`${BASE}/api/clientes`),
    ];

    for (const res of responses) {
      const raw = await res.text();
      expect(raw).not.toMatch(/at .*:\d+:\d+/);
      expect(raw.toLowerCase()).not.toContain("supabase");
      expect(raw.toLowerCase()).not.toContain("workerd");
      expect(raw).not.toContain("Error:");
    }
  });
});
