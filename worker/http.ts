/**
 * Helpers de resposta HTTP.
 * Toda resposta de /api/* carrega os headers de segurança aplicados
 * manualmente, porque `_headers` não se aplica a respostas do Worker.
 */

export const SECURITY_HEADERS: Readonly<Record<string, string>> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Cross-Origin-Resource-Policy": "same-origin",
};

export type ErrorCode =
  | "not_found"
  | "method_not_allowed"
  | "unauthorized"
  | "identity_unavailable"
  | "forbidden"
  | "rate_limited"
  | "server_misconfigured"
  | "upstream_error"
  | "upstream_timeout"
  | "internal_error";

const MESSAGES: Record<ErrorCode, string> = {
  not_found: "Recurso não encontrado.",
  method_not_allowed: "Método não permitido.",
  unauthorized: "Autenticação necessária.",
  identity_unavailable: "Serviço de autenticação temporariamente indisponível.",
  forbidden: "Acesso negado.",
  rate_limited: "Muitas requisições. Tente novamente em instantes.",
  server_misconfigured: "Serviço temporariamente indisponível.",
  upstream_error: "Falha ao consultar o serviço de clientes.",
  upstream_timeout: "O serviço de clientes demorou demais para responder.",
  internal_error: "Erro interno.",
};

const STATUS_BY_CODE: Record<ErrorCode, number> = {
  not_found: 404,
  method_not_allowed: 405,
  unauthorized: 401,
  identity_unavailable: 503,
  forbidden: 403,
  rate_limited: 429,
  server_misconfigured: 503,
  upstream_error: 502,
  upstream_timeout: 504,
  internal_error: 500,
};

export interface ResponseContext {
  requestId: string;
  origin: string | null;
  allowedOrigins: readonly string[];
}

function applyCors(headers: Headers, context: ResponseContext): void {
  if (!context.origin) return;

  headers.append("vary", "Origin");

  if (context.allowedOrigins.includes(context.origin)) {
    headers.set("access-control-allow-origin", context.origin);
  }
}

export function jsonResponse(
  body: unknown,
  context: ResponseContext,
  init: { status?: number; headers?: Record<string, string> } = {},
): Response {
  const headers = new Headers({
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-request-id": context.requestId,
    ...SECURITY_HEADERS,
    ...init.headers,
  });

  applyCors(headers, context);

  return new Response(JSON.stringify(body), { status: init.status ?? 200, headers });
}

export function problemResponse(
  code: ErrorCode,
  context: ResponseContext,
  init: { headers?: Record<string, string> } = {},
): Response {
  return jsonResponse(
    { error: { code, message: MESSAGES[code], requestId: context.requestId } },
    context,
    { status: STATUS_BY_CODE[code], headers: init.headers },
  );
}

export function preflightResponse(context: ResponseContext): Response {
  const headers = new Headers({
    "x-request-id": context.requestId,
    "cache-control": "no-store",
    "access-control-allow-methods": "GET, OPTIONS",
    "access-control-allow-headers": "authorization, content-type",
    "access-control-max-age": "600",
    ...SECURITY_HEADERS,
  });

  applyCors(headers, context);

  return new Response(null, { status: 204, headers });
}

export function requestId(): string {
  return crypto.randomUUID();
}
