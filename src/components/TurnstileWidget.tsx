import { useEffect, useRef } from "react";
import type { TurnstileMode } from "@/integrations/api";

/**
 * Widget do Cloudflare Turnstile em modo explícito.
 *
 * O sitekey e o modo vêm de `GET /api/config` (nunca do bundle), então mudar de
 * `managed` para `invisible` é configuração de Worker — sem rebuild.
 *
 * Em modo `invisible` o widget não desenha nada: é preciso chamar `execute()`
 * para obter o token. Em `managed`/`non-interactive` o próprio widget resolve.
 */

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: Record<string, unknown>) => string;
      execute: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<void> | null = null;

function loadTurnstile(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("sem window"));
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("falha ao carregar o Turnstile"));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

interface TurnstileWidgetProps {
  siteKey: string;
  mode: TurnstileMode | null;
  /** `nonce` força remontagem (invalida o token após envio/erro). */
  nonce: number;
  onToken: (token: string | null) => void;
}

const TurnstileWidget = ({ siteKey, mode, nonce, onToken }: TurnstileWidgetProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let widgetId: string | undefined;
    let cancelled = false;
    const invisible = mode === "invisible";

    onToken(null);

    loadTurnstile()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;

        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: "auto",
          action: "contact",
          callback: (token: string) => onToken(token),
          "expired-callback": () => {
            onToken(null);
            if (invisible && widgetId) {
              try {
                window.turnstile?.execute(widgetId);
              } catch {
                /* widget removido entre o expiry e o re-execute */
              }
            }
          },
          "error-callback": () => onToken(null),
        });

        if (invisible) {
          try {
            window.turnstile.execute(widgetId);
          } catch {
            // Modo gerenciado com label invisível: o widget resolve sozinho.
          }
        }
      })
      .catch(() => onToken(null));

    return () => {
      cancelled = true;
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
    // `nonce` entra de propósito: remonta o widget para invalidar o token usado.
  }, [siteKey, mode, nonce, onToken]);

  return <div ref={containerRef} className="flex justify-center" />;
};

export default TurnstileWidget;
