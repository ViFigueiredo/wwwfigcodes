import type { AppEnv } from "./env";
import { handleConfig } from "./handlers/config";
import { handleContact } from "./handlers/contact";
import { handleHealth } from "./handlers/health";
import { handleAdmin, handlePartnerMe, type PartnerEnv } from "./handlers/partners";
import type { ResponseContext } from "./http";

export interface RouteContext {
  request: Request;
  response: ResponseContext;
  /** `null` quando a rota não exige configuração validada (probes). */
  env: AppEnv | null;
  rawEnv: Env;
}

export interface Route {
  readonly path: string;
  readonly methods: readonly string[];
  /** Rotas que dispensam validação completa de env (probes de liveness). */
  readonly needsValidatedEnv: boolean;
  readonly handle: (context: RouteContext) => Promise<Response> | Response;
}

const ADMIN_PATHS: readonly (readonly [string, readonly string[]])[] = [
  ["/api/admin/partners", ["GET", "POST"]],
  ["/api/admin/partners/update", ["POST"]],
  ["/api/admin/partners/rotate", ["POST"]],
  ["/api/admin/referrals", ["GET", "POST"]],
  ["/api/admin/referrals/update", ["POST"]],
  ["/api/admin/settings", ["GET", "POST"]],
];

const ROUTES: readonly Route[] = [
  {
    path: "/api/health",
    methods: ["GET"],
    needsValidatedEnv: false,
    handle: ({ request, rawEnv, response }) =>
      handleHealth(rawEnv, response, rawEnv.CF_VERSION_METADATA, request),
  },
  {
    path: "/api/config",
    methods: ["GET"],
    needsValidatedEnv: false,
    handle: ({ rawEnv, response }) => handleConfig(rawEnv, response),
  },
  {
    path: "/api/contact",
    methods: ["POST"],
    needsValidatedEnv: true,
    handle: ({ request, env, rawEnv, response }) => {
      if (!env) throw new Error("/api/contact exige configuração validada");
      return handleContact(request, env, response, (rawEnv as PartnerEnv).DB);
    },
  },
  {
    path: "/api/partner/me",
    methods: ["GET"],
    needsValidatedEnv: false,
    handle: ({ request, rawEnv, response }) => handlePartnerMe(request, rawEnv as PartnerEnv, response),
  },
  ...ADMIN_PATHS.map(
    ([path, methods]): Route => ({
      path,
      methods,
      needsValidatedEnv: false,
      handle: ({ request, rawEnv, response }) => handleAdmin(request, rawEnv as PartnerEnv, response),
    }),
  ),
];

export function matchRoute(pathname: string): Route | null {
  return ROUTES.find((route) => route.path === pathname) ?? null;
}

export function allowHeader(route: Route): string {
  return [...route.methods, "OPTIONS"].join(", ");
}
