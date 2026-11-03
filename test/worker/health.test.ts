import { describe, it, expect } from "vitest";
import { SELF } from "cloudflare:test";

const BASE = "https://app.test";

describe("GET /api/health", () => {
  it("responde 200 com corpo JSON de status", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`);

    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toMatch(/application\/json/);

    const body = (await res.json()) as Record<string, unknown>;
    expect(body.status).toBe("ok");
    expect(body.environment).toBe("test");
    // `CF_VERSION_METADATA` é fornecido pelo Miniflare em teste; localmente cai para "dev".
    expect(typeof body.version).toBe("string");
    expect((body.version as string).length).toBeGreaterThan(0);
    expect(typeof body.timestamp).toBe("string");
    expect(Number.isNaN(Date.parse(body.timestamp as string))).toBe(false);
  });

  it("não é cacheável", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`);
    expect(res.headers.get("cache-control")).toContain("no-store");
  });

  it("não vaza bindings nem segredos", async () => {
    const res = await SELF.fetch(`${BASE}/api/health`);
    const raw = await res.text();

    expect(raw).not.toContain("test-anon-key");
    expect(raw).not.toContain("upstream.test");
    expect(raw).not.toContain("supabase.test");
  });
});
