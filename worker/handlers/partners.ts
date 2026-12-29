import { z } from "zod";
import { createRateLimiter } from "../rate-limit";
import { jsonResponse, problemResponse, type ResponseContext } from "../http";
import { bearerToken, generateCode, generateToken, safeEqual, sha256Hex } from "../partners/crypto";
import { ensureSchema } from "../partners/schema";
import {
  STATUSES,
  addReferral,
  computeDiscount,
  findPartnerByCode,
  findPartnerByTokenHash,
  getSettings,
  listReferrals,
  payingCounts,
  setSettings,
  type PartnerRow,
} from "../partners/store";

/** Bindings opcionais do programa de indicação (ver docs/specs/painel-parceiros.md). */
export interface PartnerEnv {
  DB?: D1Database;
  ADMIN_TOKEN?: string;
}

const MAX_BODY_BYTES = 8 * 1024;
/** 15 credenciais erradas por 10 min por IP; depois disso, 429. */
const isAuthLimited = createRateLimiter({ windowMs: 10 * 60_000, max: 15 });

const toReal = (cents: number) => cents / 100;

async function readJson(request: Request): Promise<unknown | null> {
  if (!(request.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return null;
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function unauthorized(request: Request, context: ResponseContext): Response {
  if (isAuthLimited(request.headers.get("cf-connecting-ip"))) return problemResponse("rate_limited", context);
  return problemResponse("unauthorized", context, { headers: { "www-authenticate": "Bearer" } });
}

/* ------------------------------ parceiro ------------------------------ */

export async function handlePartnerMe(request: Request, env: PartnerEnv, context: ResponseContext): Promise<Response> {
  if (!env.DB) return problemResponse("server_misconfigured", context);

  await ensureSchema(env.DB);

  const token = bearerToken(request);
  if (!token) return unauthorized(request, context);

  const partner = await findPartnerByTokenHash(env.DB, await sha256Hex(token));
  if (!partner) return unauthorized(request, context);

  const [settings, referrals, counts] = await Promise.all([
    getSettings(env.DB),
    listReferrals(env.DB, partner.id),
    payingCounts(env.DB),
  ]);
  const summary = computeDiscount(partner.plan_cents, counts.get(partner.id) ?? 0, settings);

  return jsonResponse(
    {
      partner: { name: partner.name, code: partner.code, plan: toReal(partner.plan_cents) },
      rules: settings,
      summary: {
        paying: summary.paying,
        discountPct: summary.discountPct,
        discount: toReal(summary.discountCents),
        total: referrals.filter((r) => r.status !== "descartado").length,
      },
      referrals: referrals.map((r) => ({
        id: r.id,
        name: r.referred_name,
        status: r.status,
        createdAt: r.created_at,
      })),
    },
    context,
  );
}

/* -------------------------------- admin -------------------------------- */

const StatusSchema = z.enum(STATUSES as unknown as [string, ...string[]]);
const CentsSchema = z.number().int().min(0).max(100_000_000);
const CodeSchema = z.string().trim().toLowerCase().regex(/^[a-z0-9][a-z0-9_-]{0,31}$/);

const CreatePartner = z.object({ name: z.string().trim().min(2).max(80), planCents: CentsSchema, code: CodeSchema.optional() });
const UpdatePartner = z.object({ id: z.number().int().positive(), planCents: CentsSchema.optional(), active: z.boolean().optional() });
const Rotate = z.object({ id: z.number().int().positive() });
const CreateReferral = z.object({
  code: CodeSchema,
  referredName: z.string().trim().min(2).max(120),
  status: StatusSchema.optional(),
  monthlyCents: CentsSchema.optional(),
});
const UpdateReferral = z.object({
  id: z.number().int().positive(),
  status: StatusSchema.optional(),
  monthlyCents: CentsSchema.optional(),
  referredName: z.string().trim().min(2).max(120).optional(),
});
const SettingsSchema = z.object({ discountPct: z.number().min(0).max(100), capPct: z.number().min(0).max(100) });

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Error && /UNIQUE/i.test(error.message);
}

async function partnersView(db: D1Database) {
  const [settings, counts, { results }] = await Promise.all([
    getSettings(db),
    payingCounts(db),
    db.prepare("SELECT id, name, code, plan_cents, active FROM partners ORDER BY name").all<PartnerRow>(),
  ]);
  return results.map((p) => {
    const s = computeDiscount(p.plan_cents, counts.get(p.id) ?? 0, settings);
    return {
      id: p.id,
      name: p.name,
      code: p.code,
      plan: toReal(p.plan_cents),
      active: p.active === 1,
      paying: s.paying,
      discount: toReal(s.discountCents),
    };
  });
}

export async function handleAdmin(request: Request, env: PartnerEnv, context: ResponseContext): Promise<Response> {
  if (!env.DB || !env.ADMIN_TOKEN) return problemResponse("server_misconfigured", context);

  await ensureSchema(env.DB);

  const token = bearerToken(request);
  if (!token || !(await safeEqual(token, env.ADMIN_TOKEN))) return unauthorized(request, context);

  const db = env.DB;
  const { pathname } = new URL(request.url);
  const isPost = request.method === "POST";

  if (pathname === "/api/admin/partners" && !isPost) {
    return jsonResponse({ partners: await partnersView(db) }, context);
  }

  if (pathname === "/api/admin/referrals" && !isPost) {
    const [referrals, { results: partners }] = await Promise.all([
      listReferrals(db),
      db.prepare("SELECT id, name, code FROM partners").all<{ id: number; name: string; code: string }>(),
    ]);
    const byId = new Map(partners.map((p) => [p.id, p]));
    return jsonResponse(
      {
        referrals: referrals.map((r) => ({
          id: r.id,
          partner: byId.get(r.partner_id)?.name ?? "?",
          code: byId.get(r.partner_id)?.code ?? "",
          name: r.referred_name,
          status: r.status,
          monthly: toReal(r.monthly_cents),
          source: r.source,
          createdAt: r.created_at,
        })),
      },
      context,
    );
  }

  if (pathname === "/api/admin/settings" && !isPost) {
    return jsonResponse({ settings: await getSettings(db) }, context);
  }

  // A partir daqui, apenas POST com JSON.
  const body = await readJson(request);
  if (body === null) return problemResponse("invalid_payload", context);

  switch (pathname) {
    case "/api/admin/partners": {
      const parsed = CreatePartner.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      const { name, planCents } = parsed.data;
      const code = parsed.data.code ?? generateCode(name);
      const accessToken = generateToken();
      try {
        await db
          .prepare("INSERT INTO partners (name, code, plan_cents, token_hash) VALUES (?, ?, ?, ?)")
          .bind(name, code, planCents, await sha256Hex(accessToken))
          .run();
      } catch (error) {
        if (isUniqueViolation(error)) return problemResponse("conflict", context);
        throw error;
      }
      // O token só existe em claro nesta resposta; o banco guarda apenas o hash.
      return jsonResponse({ code, token: accessToken }, context, { status: 201 });
    }

    case "/api/admin/partners/update": {
      const parsed = UpdatePartner.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      const { id, planCents, active } = parsed.data;
      await db
        .prepare("UPDATE partners SET plan_cents = COALESCE(?, plan_cents), active = COALESCE(?, active) WHERE id = ?")
        .bind(planCents ?? null, active === undefined ? null : active ? 1 : 0, id)
        .run();
      return jsonResponse({ status: "ok" }, context);
    }

    case "/api/admin/partners/rotate": {
      const parsed = Rotate.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      const accessToken = generateToken();
      const result = await db
        .prepare("UPDATE partners SET token_hash = ? WHERE id = ?")
        .bind(await sha256Hex(accessToken), parsed.data.id)
        .run();
      if (!result.meta.changes) return problemResponse("not_found", context);
      return jsonResponse({ token: accessToken }, context);
    }

    case "/api/admin/referrals": {
      const parsed = CreateReferral.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      const partner = await findPartnerByCode(db, parsed.data.code);
      if (!partner) return problemResponse("not_found", context);
      await addReferral(db, {
        partnerId: partner.id,
        referredName: parsed.data.referredName,
        status: parsed.data.status as never,
        monthlyCents: parsed.data.monthlyCents,
        source: "manual",
      });
      return jsonResponse({ status: "ok" }, context, { status: 201 });
    }

    case "/api/admin/referrals/update": {
      const parsed = UpdateReferral.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      const { id, status, monthlyCents, referredName } = parsed.data;
      const result = await db
        .prepare(
          "UPDATE referrals SET status = COALESCE(?, status), monthly_cents = COALESCE(?, monthly_cents), referred_name = COALESCE(?, referred_name), updated_at = datetime('now') WHERE id = ?",
        )
        .bind(status ?? null, monthlyCents ?? null, referredName ?? null, id)
        .run();
      if (!result.meta.changes) return problemResponse("not_found", context);
      return jsonResponse({ status: "ok" }, context);
    }

    case "/api/admin/settings": {
      const parsed = SettingsSchema.safeParse(body);
      if (!parsed.success) return problemResponse("invalid_payload", context);
      await setSettings(db, parsed.data);
      return jsonResponse({ settings: parsed.data }, context);
    }

    default:
      return problemResponse("not_found", context);
  }
}
