import { parseEnv, type AppEnv } from "./env";
import { problemResponse, requestId, type ResponseContext } from "./http";
import { routeApi } from "./router";

const API_PREFIX = "/api/";

let memoized: AppEnv | null = null;

function resolveEnv(raw: Record<string, unknown>): AppEnv {
  if (memoized) return memoized;
  memoized = parseEnv(raw);
  return memoized;
}

function responseContext(env: AppEnv, id: string, request: Request): ResponseContext {
  return {
    requestId: id,
    origin: request.headers.get("origin"),
    allowedOrigins: env.ALLOWED_ORIGINS,
  };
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

    let appEnv: AppEnv;
    try {
      appEnv = resolveEnv(env as unknown as Record<string, unknown>);
    } catch (error) {
      const code = (error as { name?: string }).name === "EnvConfigError" ? "server_misconfigured" : "internal_error";
      // Nomes das chaves inválidas apenas no log do operador, nunca na resposta.
      ctx.waitUntil(
        Promise.resolve().then(() =>
          console.error(
            JSON.stringify({
              level: "error",
              requestId: id,
              route: url.pathname,
              code,
              detail: (error as Error).message,
            }),
          ),
        ),
      );
      return problemResponse(code, { requestId: id, origin: null, allowedOrigins: [] });
    }

    const context = responseContext(appEnv, id, request);

    let response: Response;
    try {
      response = await routeApi({ env: appEnv, request, response: context, version: env.CF_VERSION_METADATA });
    } catch {
      response = problemResponse("internal_error", context);
    }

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

    return response;
  },
} satisfies ExportedHandler<Env>;
