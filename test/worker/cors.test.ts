import { describe, it, expect } from "vitest";
import { SELF } from "cloudflare:test";

const BASE = "https://app.test";
const ALLOWED = "https://app.test";
const DENIED = "https://evil.test";

describe("CORS", () => {
  it("preflight de origem permitida retorna 204 com ACAO da origem exata", async () => {
    const res = await SELF.fetch(`${BASE}/api/contact`, {
      method: "OPTIONS",
      headers: {
        Origin: ALLOWED,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
    });

    expect(res.status).toBe(204);
    expect(res.headers.get("access-control-allow-origin")).toBe(ALLOWED);
    expect(res.headers.get("access-control-allow-methods")).toContain("POST");
  });

  it("preflight de origem não permitida não recebe ACAO", async () => {
    const res = await SELF.fetch(`${BASE}/api/contact`, {
      method: "OPTIONS",
      headers: { Origin: DENIED, "Access-Control-Request-Method": "POST" },
    });

    expect(res.status).toBeLessThan(500);
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("requisição simples de origem permitida ecoa a origem e varia por Origin", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`, { headers: { Origin: ALLOWED } });

    expect(res.headers.get("access-control-allow-origin")).toBe(ALLOWED);
    expect(res.headers.get("vary") ?? "").toContain("Origin");
  });

  it("requisição de origem não permitida não recebe ACAO", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`, { headers: { Origin: DENIED } });
    expect(res.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("nunca responde com ACAO curinga", async () => {
    for (const origin of [ALLOWED, DENIED]) {
      const res = await SELF.fetch(`${BASE}/api/health`, { headers: { Origin: origin } });
      expect(res.headers.get("access-control-allow-origin")).not.toBe("*");
    }
  });
});
