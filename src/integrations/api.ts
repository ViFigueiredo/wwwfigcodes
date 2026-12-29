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
  /** Código de quem indicou (link ?ref=), quando houver. */
  referral?: string;
  /** Honeypot: sempre vazio para humanos. */
  website?: string;
  /** Token do Cloudflare Turnstile, quando a verificação está habilitada. */
  turnstileToken?: string;
}

export type TurnstileMode = "managed" | "non-interactive" | "invisible";

export interface PublicConfig {
  turnstileSiteKey: string | null;
  turnstileMode: TurnstileMode | null;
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

/** Configuração pública da borda (sitekey do Turnstile, quando habilitado). */
export async function fetchPublicConfig(): Promise<PublicConfig> {
  try {
    const response = await fetch("/api/config", {
      headers: { accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) return { turnstileSiteKey: null, turnstileMode: null };

    const body = (await response.json()) as Partial<PublicConfig>;
    const modes = ["managed", "non-interactive", "invisible"];
    return {
      turnstileSiteKey:
        typeof body.turnstileSiteKey === "string" && body.turnstileSiteKey.length > 0
          ? body.turnstileSiteKey
          : null,
      turnstileMode:
        typeof body.turnstileMode === "string" && modes.includes(body.turnstileMode)
          ? (body.turnstileMode as TurnstileMode)
          : null,
    };
  } catch {
    // Sem configuração acessível: segue sem verificação (o Worker decide se exige).
    return { turnstileSiteKey: null, turnstileMode: null };
  }
}
