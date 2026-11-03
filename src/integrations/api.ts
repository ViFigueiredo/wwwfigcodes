/**
 * Cliente da API de borda (`/api/*`).
 *
 * Único consumidor hoje: o formulário de contato. O envio acontece no Worker,
 * então nenhuma credencial de e-mail (ou backend) existe no bundle.
 */

export type PersonType = "pf" | "pj";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  personType: PersonType;
  /** Honeypot: sempre vazio para humanos. */
  website?: string;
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

const FALLBACK_MESSAGE = "Não foi possível enviar sua mensagem. Tente novamente mais tarde.";

interface ErrorBody {
  error?: { code?: unknown; message?: unknown };
}

export async function sendContactMessage(payload: ContactMessage): Promise<void> {
  let response: Response;

  try {
    response = await fetch("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiError("network_error", FALLBACK_MESSAGE, 0);
  }

  if (response.status === 202) return;

  const body = (await response.json().catch(() => null)) as ErrorBody | null;
  const code = typeof body?.error?.code === "string" ? body.error.code : "unknown";
  const message = typeof body?.error?.message === "string" ? body.error.message : FALLBACK_MESSAGE;

  throw new ApiError(code, message, response.status);
}
