import type { AppEnv } from "./env";
import { handleClientes } from "./handlers/clientes";
import { handleHealth, type VersionMetadata } from "./handlers/health";
import { preflightResponse, problemResponse, type ResponseContext } from "./http";

export interface RouteContext {
  env: AppEnv;
  request: Request;
  response: ResponseContext;
  version?: VersionMetadata;
}

interface Route {
  readonly path: string;
  readonly methods: readonly string[];
  readonly handle: (context: RouteContext) => Promise<Response> | Response;
}

const ROUTES: readonly Route[] = [
  {
    path: "/api/health",
    methods: ["GET"],
    handle: ({ env, response, version }) => handleHealth(env, response, version),
  },
  {
    path: "/api/clientes",
    methods: ["GET"],
    handle: ({ request, env, response }) => handleClientes(request, env, response),
  },
];

export function routeApi(context: RouteContext): Promise<Response> | Response {
  const { pathname } = new URL(context.request.url);

  if (context.request.method === "OPTIONS") {
    return preflightResponse(context.response);
  }

  const route = ROUTES.find((candidate) => candidate.path === pathname);

  if (!route) return problemResponse("not_found", context.response);

  if (!route.methods.includes(context.request.method)) {
    return problemResponse("method_not_allowed", context.response, {
      headers: { allow: [...route.methods, "OPTIONS"].join(", ") },
    });
  }

  return route.handle(context);
}
