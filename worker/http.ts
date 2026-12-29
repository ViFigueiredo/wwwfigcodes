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
  | "invalid_payload"
  | "unsupported_media_type"
  | "payload_too_large"
  | "bot_check_failed"
  | "rate_limited"
  | "server_misconfigured"
  | "email_delivery_failed"
  | "unauthorized"
  | "conflict"
  | "internal_error";

const MESSAGES: Record<ErrorCode, string> = {
  not_found: "Recurso não encontrado.",
  method_not_allowed: "Método não permitido.",
  invalid_payload: "Dados inválidos.",
  unsupported_media_type: "Formato de conteúdo não suportado.",
  payload_too_large: "Conteúdo grande demais.",
  bot_check_failed: "Não foi possível validar a verificação anti-bot. Tente novamente.",
  rate_limited: "Muitas requisições. Tente novamente em instantes.",
  server_misconfigured: "Serviço temporariamente indisponível.",
  email_delivery_failed: "Não foi possível enviar a mensagem agora.",
  unauthorized: "Acesso não autorizado.",
  conflict: "Já existe um registro com esses dados.",
  internal_error: "Erro interno.",
};

const STATUS_BY_CODE: Record<ErrorCode, number> = {
  not_found: 404,
  method_not_allowed: 405,
  invalid_payload: 400,
  unsupported_media_type: 415,
  payload_too_large: 413,
  bot_check_failed: 400,
  rate_limited: 429,
  server_misconfigured: 503,
  email_delivery_failed: 502,
  unauthorized: 401,
  conflict: 409,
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
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "access-control-max-age": "600",
    ...SECURITY_HEADERS,
  });

  applyCors(headers, context);

  return new Response(null, { status: 204, headers });
}

export function requestId(): string {
  return crypto.randomUUID();
}
