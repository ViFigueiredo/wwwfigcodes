import type { AppEnv } from "./env";
import { handleClientes } from "./handlers/clientes";
import { handleHealth } from "./handlers/health";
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

const ROUTES: readonly Route[] = [
  {
    path: "/api/health",
    methods: ["GET"],
    needsValidatedEnv: false,
    handle: ({ rawEnv, response }) => handleHealth(rawEnv, response, rawEnv.CF_VERSION_METADATA),
  },
  {
    path: "/api/clientes",
    methods: ["GET"],
    needsValidatedEnv: true,
    handle: ({ request, env, response }) => {
      if (!env) throw new Error("/api/clientes exige configuração validada");
      return handleClientes(request, env, response);
    },
  },
];

export function matchRoute(pathname: string): Route | null {
  return ROUTES.find((route) => route.path === pathname) ?? null;
}

export function allowHeader(route: Route): string {
  return [...route.methods, "OPTIONS"].join(", ");
}
