import { parseAllowedOrigins, parseEnv, type AppEnv } from "./env";
import { handleHealth } from "./handlers/health";
import { problemResponse, preflightResponse, requestId, type ResponseContext } from "./http";
import { allowHeader, matchRoute } from "./router";

const API_PREFIX = "/api/";

let memoized: AppEnv | null = null;

function resolveEnv(raw: Record<string, unknown>): AppEnv {
  if (memoized) return memoized;
  memoized = parseEnv(raw);
  return memoized;
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const id = requestId();
    const url = new URL(request.url);

    // Todo o resto é asset estático — a borda serve direto, sem invocar o Worker.
    if (!url.pathname.startsWith(API_PREFIX)) {
      return env.ASSETS.fetch(request);
    }

    const startedAt = performance.now();
    const baseContext: ResponseContext = {
      requestId: id,
      origin: request.headers.get("origin"),
      allowedOrigins: parseAllowedOrigins(env.ALLOWED_ORIGINS),
    };

    const log = (response: Response) =>
      ctx.waitUntil(
        Promise.resolve().then(() =>
          console.log(
            JSON.stringify({
              level: response.status >= 500 ? "error" : "info",
              requestId: id,
              route: url.pathname,
              method: request.method,
              status: response.status,
              durationMs: Math.round(performance.now() - startedAt),
              cfRay: request.headers.get("cf-ray"),
            }),
          ),
        ),
      );

    // 404/405 e o probe de saúde não dependem da configuração completa: sem isso
    // um secret ausente transformaria qualquer rota em 500, escondendo a causa.
    const route = matchRoute(url.pathname);
    if (!route) {
      const response = problemResponse("not_found", baseContext);
      log(response);
      return response;
    }

    if (request.method === "OPTIONS") {
      const response = preflightResponse(baseContext);
      log(response);
      return response;
    }

    if (!route.methods.includes(request.method)) {
      const response = problemResponse("method_not_allowed", baseContext, {
        headers: { allow: allowHeader(route) },
      });
      log(response);
      return response;
    }

    let appEnv: AppEnv | null = null;
    if (route.needsValidatedEnv) {
      try {
        appEnv = resolveEnv(env as unknown as Record<string, unknown>);
      } catch (error) {
        // Nomes das chaves inválidas apenas no log do operador, nunca na resposta.
        ctx.waitUntil(
          Promise.resolve().then(() =>
            console.error(
              JSON.stringify({
                level: "error",
                requestId: id,
                route: url.pathname,
                code: "server_misconfigured",
                detail: (error as Error).message,
              }),
            ),
          ),
        );
        const response = problemResponse("server_misconfigured", baseContext);
        log(response);
        return response;
      }
    }

    let response: Response;
    try {
      response = await route.handle({ env: appEnv, rawEnv: env, request, response: baseContext });
    } catch {
      response = problemResponse("internal_error", baseContext);
    }

    log(response);
    return response;
  },
} satisfies ExportedHandler<Env>;
