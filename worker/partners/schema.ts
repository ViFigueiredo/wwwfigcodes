/**
 * Cria as tabelas do programa de indicação se ainda não existirem.
 * Espelha migrations/0001_partners.sql (ambos idempotentes), para o deploy não
 * depender de um passo manual de migration. Roda no máximo uma vez por isolate.
 */
const STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS partners (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, code TEXT NOT NULL UNIQUE, plan_cents INTEGER NOT NULL DEFAULT 0 CHECK (plan_cents >= 0), token_hash TEXT NOT NULL UNIQUE, active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)), created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS referrals (id INTEGER PRIMARY KEY AUTOINCREMENT, partner_id INTEGER NOT NULL REFERENCES partners (id), referred_name TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'contato' CHECK (status IN ('contato', 'fechou', 'pagou', 'descartado')), monthly_cents INTEGER NOT NULL DEFAULT 0 CHECK (monthly_cents >= 0), source TEXT NOT NULL DEFAULT 'manual' CHECK (source IN ('manual', 'site')), created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE INDEX IF NOT EXISTS referrals_partner_idx ON referrals (partner_id)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `INSERT OR IGNORE INTO settings (key, value) VALUES ('discount_pct', '10'), ('cap_pct', '50')`,
];

let ready: Promise<void> | null = null;

export function ensureSchema(db: D1Database): Promise<void> {
  if (!ready) {
    ready = db
      .batch(STATEMENTS.map((sql) => db.prepare(sql)))
      .then(() => undefined)
      .catch((error) => {
        ready = null; // tenta de novo na próxima chamada
        throw error;
      });
  }
  return ready;
}
