import { supabase } from "./supabase/client";

/**
 * Cliente da API de borda (`/api/*`).
 *
 * O endpoint interno de clientes não é mais exposto ao bundle: o navegador
 * fala com o Worker na mesma origem e o Worker guarda a URL real como secret.
 */

export interface ExternalClient {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  cpfCnpj: string | null;
}

export class ApiError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface ClientsPayload {
  clients?: unknown;
  count?: unknown;
}

function isExternalClient(value: unknown): value is ExternalClient {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "string" && candidate.id.length > 0;
}

function parseErrorBody(body: unknown): { code: string; message: string } {
  if (typeof body === "object" && body !== null && "error" in body) {
    const error = (body as { error?: { code?: unknown; message?: unknown } }).error;
    if (typeof error?.code === "string") {
      return {
        code: error.code,
        message: typeof error.message === "string" ? error.message : "Falha na requisição.",
      };
    }
  }
  return { code: "unknown", message: "Falha na requisição." };
}

async function bearerToken(): Promise<string> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) {
    throw new ApiError("unauthorized", "Sessão expirada. Faça login novamente.", 401);
  }
  return token;
}

export async function fetchClients(): Promise<ExternalClient[]> {
  const token = await bearerToken();

  let response: Response;
  try {
    response = await fetch("/api/clientes", {
      method: "GET",
      headers: { authorization: `Bearer ${token}`, accept: "application/json" },
      credentials: "omit",
      cache: "no-store",
    });
  } catch {
    throw new ApiError("network_error", "Não foi possível falar com o servidor.", 0);
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const { code, message } = parseErrorBody(body);
    throw new ApiError(code, message, response.status);
  }

  const payload = body as ClientsPayload;
  const clients = Array.isArray(payload.clients) ? payload.clients.filter(isExternalClient) : [];

  return clients;
}
