import { describe, it, expect, beforeAll } from "vitest";
import { SELF, env } from "cloudflare:test";
import migration from "../../migrations/0001_partners.sql?raw";
import { computeDiscount } from "../../worker/partners/store";
import { generateCode } from "../../worker/partners/crypto";

const BASE = "https://app.test";
const ADMIN = { authorization: "Bearer admin-token-for-tests" };

function call(path: string, init: { method?: string; headers?: Record<string, string>; body?: unknown } = {}) {
  return SELF.fetch(`${BASE}${path}`, {
    method: init.method ?? (init.body ? "POST" : "GET"),
    headers: {
      "cf-connecting-ip": crypto.randomUUID(),
      ...(init.body ? { "content-type": "application/json" } : {}),
      ...init.headers,
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
}

beforeAll(async () => {
  const db = (env as unknown as { DB: D1Database }).DB;
  const statements = migration
    .replace(/--.*$/gm, "")
    .split(";")
    .map((s) => s.trim())
    .filter(Boolean);
  for (const sql of statements) await db.prepare(sql).run();
});

describe("cálculo do desconto", () => {
  const rules = { discountPct: 10, capPct: 50 };
  it("10% por indicado pagando", () => {
    expect(computeDiscount(89000, 2, rules)).toEqual({ paying: 2, discountPct: 20, discountCents: 17800 });
  });
  it("respeita o teto", () => {
    expect(computeDiscount(100000, 9, rules).discountPct).toBe(50);
    expect(computeDiscount(100000, 9, rules).discountCents).toBe(50000);
  });
  it("sem indicados, sem desconto", () => {
    expect(computeDiscount(89000, 0, rules).discountCents).toBe(0);
  });
});

describe("código de indicação", () => {
  it("gera slug + sufixo aleatório", () => {
    expect(generateCode("Conexão Co.")).toMatch(/^conexao-co-[a-z0-9]{4}$/);
  });
});

describe("autenticação", () => {
  it("admin sem token → 401", async () => {
    const res = await call("/api/admin/partners");
    expect(res.status).toBe(401);
  });
  it("admin com token errado → 401", async () => {
    const res = await call("/api/admin/partners", { headers: { authorization: "Bearer errado-errado" } });
    expect(res.status).toBe(401);
  });
  it("parceiro sem token ou com token inválido → 401", async () => {
    expect((await call("/api/partner/me")).status).toBe(401);
    expect((await call("/api/partner/me", { headers: { authorization: "Bearer nao-existe-123" } })).status).toBe(401);
  });
  it("o token do admin não abre o painel de parceiro", async () => {
    expect((await call("/api/partner/me", { headers: ADMIN })).status).toBe(401);
  });
});

describe("fluxo completo", () => {
  it("cria parceiro, registra indicações e calcula o desconto", async () => {
    const created = await call("/api/admin/partners", { headers: ADMIN, body: { name: "DNA Teste", planCents: 89000, code: "dna-test" } });
    expect(created.status).toBe(201);
    const { token } = (await created.json()) as { code: string; token: string };
    expect(token.length).toBeGreaterThanOrEqual(30);

    // código duplicado → 409
    const dup = await call("/api/admin/partners", { headers: ADMIN, body: { name: "Outro", planCents: 100, code: "dna-test" } });
    expect(dup.status).toBe(409);

    // o banco guarda só o hash do token
    const db = (env as unknown as { DB: D1Database }).DB;
    const row = await db.prepare("SELECT token_hash FROM partners WHERE code = 'dna-test'").first<{ token_hash: string }>();
    expect(row?.token_hash).not.toContain(token);

    for (const [name, status] of [["Empresa A", "pagou"], ["Empresa B", "pagou"], ["Empresa C", "contato"]]) {
      const r = await call("/api/admin/referrals", { headers: ADMIN, body: { code: "dna-test", referredName: name, status, monthlyCents: 89000 } });
      expect(r.status).toBe(201);
    }

    const me = await call("/api/partner/me", { headers: { authorization: `Bearer ${token}` } });
    expect(me.status).toBe(200);
    const body = (await me.json()) as {
      partner: { name: string; plan: number };
      summary: { paying: number; discount: number; total: number };
      referrals: { name: string }[];
    };
    expect(body.partner.plan).toBe(890);
    expect(body.summary).toMatchObject({ paying: 2, discount: 178, total: 3 });
    expect(body.referrals).toHaveLength(3);
    expect(JSON.stringify(body)).not.toContain("token_hash");
  });

  it("parceiro só enxerga as próprias indicações", async () => {
    const a = await call("/api/admin/partners", { headers: ADMIN, body: { name: "Parceiro X", planCents: 50000 } });
    const { token, code } = (await a.json()) as { token: string; code: string };
    expect(code).toMatch(/^parceiro-x-[a-z0-9]{4}$/);
    const me = await call("/api/partner/me", { headers: { authorization: `Bearer ${token}` } });
    const body = (await me.json()) as { referrals: unknown[]; summary: { paying: number } };
    expect(body.referrals).toHaveLength(0);
    expect(body.summary.paying).toBe(0);
  });

  it("atualizar status muda o desconto; rotacionar o token invalida o antigo", async () => {
    const a = await call("/api/admin/partners", { headers: ADMIN, body: { name: "Rot", planCents: 100000, code: "rot-test" } });
    const { token } = (await a.json()) as { token: string };
    await call("/api/admin/referrals", { headers: ADMIN, body: { code: "rot-test", referredName: "Novo Cliente" } });
    const list = (await (await call("/api/admin/referrals", { headers: ADMIN })).json()) as { referrals: { id: number; code: string }[] };
    const id = list.referrals.find((r) => r.code === "rot-test")!.id;
    expect((await call("/api/admin/referrals/update", { headers: ADMIN, body: { id, status: "pagou" } })).status).toBe(200);

    const before = (await (await call("/api/partner/me", { headers: { authorization: `Bearer ${token}` } })).json()) as { summary: { discount: number } };
    expect(before.summary.discount).toBe(100);

    const rotated = await call("/api/admin/partners/rotate", { headers: ADMIN, body: { id: (await db().prepare("SELECT id FROM partners WHERE code='rot-test'").first<{ id: number }>())!.id } });
    const { token: fresh } = (await rotated.json()) as { token: string };
    expect((await call("/api/partner/me", { headers: { authorization: `Bearer ${token}` } })).status).toBe(401);
    expect((await call("/api/partner/me", { headers: { authorization: `Bearer ${fresh}` } })).status).toBe(200);
  });

  it("rejeita status e valores inválidos", async () => {
    expect((await call("/api/admin/referrals", { headers: ADMIN, body: { code: "dna-test", referredName: "X Y", status: "hack" } })).status).toBe(400);
    expect((await call("/api/admin/partners", { headers: ADMIN, body: { name: "Neg", planCents: -5 } })).status).toBe(400);
    expect((await call("/api/admin/referrals", { headers: ADMIN, body: { code: "nao-existe", referredName: "Fulano" } })).status).toBe(404);
  });

  it("contato pelo site com ?ref= cria indicação 'contato'", async () => {
    // Brevo é mockado só no teste de contato; aqui testamos o registro direto via handler com fetch stub.
    const original = globalThis.fetch;
    globalThis.fetch = (async () => new Response("{}", { status: 201 })) as typeof fetch;
    try {
      const res = await call("/api/contact", {
        body: { name: "Lead do Site", email: "lead@exemplo.com", message: "Quero automatizar meu atendimento.", personType: "pj", referral: "dna-test" },
      });
      expect(res.status).toBe(202);
    } finally {
      globalThis.fetch = original;
    }
    const row = await db().prepare("SELECT status, source FROM referrals WHERE referred_name = 'Lead do Site'").first<{ status: string; source: string }>();
    expect(row).toEqual({ status: "contato", source: "site" });
  });
});

function db(): D1Database {
  return (env as unknown as { DB: D1Database }).DB;
}
