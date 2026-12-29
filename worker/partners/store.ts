/** Acesso ao D1 do programa de indicação e cálculo do desconto. */

export type ReferralStatus = "contato" | "fechou" | "pagou" | "descartado";
export const STATUSES: readonly ReferralStatus[] = ["contato", "fechou", "pagou", "descartado"];

export interface Settings {
  discountPct: number;
  capPct: number;
}

export interface PartnerRow {
  id: number;
  name: string;
  code: string;
  plan_cents: number;
  active: number;
}

export interface ReferralRow {
  id: number;
  partner_id: number;
  referred_name: string;
  status: ReferralStatus;
  monthly_cents: number;
  source: "manual" | "site";
  created_at: string;
  updated_at: string;
}

export interface Summary {
  paying: number;
  discountPct: number;
  discountCents: number;
}

/** Desconto = plano × min(indicados pagando × pct, teto)%. Inteiro em centavos. */
export function computeDiscount(planCents: number, paying: number, settings: Settings): Summary {
  const effectivePct = Math.min(paying * settings.discountPct, settings.capPct);
  return {
    paying,
    discountPct: effectivePct,
    discountCents: Math.round((planCents * effectivePct) / 100),
  };
}

export async function getSettings(db: D1Database): Promise<Settings> {
  const { results } = await db.prepare("SELECT key, value FROM settings").all<{ key: string; value: string }>();
  const map = new Map(results.map((row) => [row.key, Number(row.value)]));
  return { discountPct: map.get("discount_pct") ?? 10, capPct: map.get("cap_pct") ?? 50 };
}

export async function setSettings(db: D1Database, settings: Settings): Promise<void> {
  await db.batch([
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('discount_pct', ?)").bind(String(settings.discountPct)),
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('cap_pct', ?)").bind(String(settings.capPct)),
  ]);
}

export async function findPartnerByTokenHash(db: D1Database, hash: string): Promise<PartnerRow | null> {
  return db
    .prepare("SELECT id, name, code, plan_cents, active FROM partners WHERE token_hash = ? AND active = 1")
    .bind(hash)
    .first<PartnerRow>();
}

export async function findPartnerByCode(db: D1Database, code: string): Promise<PartnerRow | null> {
  return db
    .prepare("SELECT id, name, code, plan_cents, active FROM partners WHERE code = ? AND active = 1")
    .bind(code)
    .first<PartnerRow>();
}

export async function listReferrals(db: D1Database, partnerId?: number): Promise<ReferralRow[]> {
  const base = "SELECT id, partner_id, referred_name, status, monthly_cents, source, created_at, updated_at FROM referrals";
  const stmt = partnerId === undefined
    ? db.prepare(`${base} ORDER BY id DESC LIMIT 500`)
    : db.prepare(`${base} WHERE partner_id = ? ORDER BY id DESC LIMIT 500`).bind(partnerId);
  const { results } = await stmt.all<ReferralRow>();
  return results;
}

export async function payingCounts(db: D1Database): Promise<Map<number, number>> {
  const { results } = await db
    .prepare("SELECT partner_id, COUNT(*) AS n FROM referrals WHERE status = 'pagou' GROUP BY partner_id")
    .all<{ partner_id: number; n: number }>();
  return new Map(results.map((row) => [row.partner_id, row.n]));
}

export async function addReferral(
  db: D1Database,
  input: { partnerId: number; referredName: string; status?: ReferralStatus; monthlyCents?: number; source: "manual" | "site" },
): Promise<void> {
  await db
    .prepare("INSERT INTO referrals (partner_id, referred_name, status, monthly_cents, source) VALUES (?, ?, ?, ?, ?)")
    .bind(input.partnerId, input.referredName, input.status ?? "contato", input.monthlyCents ?? 0, input.source)
    .run();
}
