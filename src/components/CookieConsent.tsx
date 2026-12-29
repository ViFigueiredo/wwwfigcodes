import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const COOKIE_KEY = "figcodes_cookie_consent";

export type CookiePreferences = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
};

const defaultPreferences: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

function getStoredConsent(): CookiePreferences | null {
  try {
    const stored = sessionStorage.getItem(COOKIE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore
  }
  return null;
}

function saveConsent(preferences: CookiePreferences) {
  sessionStorage.setItem(COOKIE_KEY, JSON.stringify(preferences));
  const maxAge = 365 * 24 * 60 * 60;
  document.cookie = `${COOKIE_KEY}=true; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookiePreferences | null>(getStoredConsent);

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === COOKIE_KEY && e.storageArea === sessionStorage) {
        setConsent(getStoredConsent());
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  return consent;
}

const Toggle = ({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) => (
  <label className="relative inline-flex cursor-pointer items-center">
    <span className="sr-only">{label}</span>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="peer sr-only"
    />
    <span className="h-5 w-9 rounded-full bg-ink/15 transition-colors peer-checked:bg-signal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal" />
    <span className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" />
  </label>
);

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    saveConsent({ essential: true, analytics: true, marketing: true });
    setVisible(false);
  };

  const handleRejectOptional = () => {
    saveConsent(defaultPreferences);
    setVisible(false);
  };

  const handleSavePreferences = () => {
    saveConsent({ ...preferences, essential: true });
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-0 bottom-0 z-[60] p-3 md:inset-x-auto md:bottom-24 md:right-5 md:w-[24rem] md:p-0"
    >
      <div className="rounded-lg border border-line bg-white p-4 shadow-[0_-10px_50px_-24px_rgba(6,13,24,.45)] md:p-5">
        <div className="flex flex-col gap-4">
          <div>
            <p className="font-display text-base font-semibold text-ink">Cookies</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink/60">
              Usamos cookies para o site funcionar. Analytics e marketing só entram com o seu
              consentimento, conforme a{" "}
              <Link
                to="/politica-de-privacidade"
                className="font-medium text-signal underline underline-offset-2"
                onClick={() => setVisible(false)}
              >
                Política de Privacidade
              </Link>{" "}
              e a LGPD.
            </p>
          </div>

          {showDetails && (
            <div className="space-y-3 border-t border-line pt-4 text-[13px]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">Essenciais</p>
                  <p className="text-ink/50">Necessários para o site funcionar.</p>
                </div>
                <span className="rounded-sm bg-paper px-2 py-1 text-[11px] text-ink/50">
                  Sempre ativos
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">Analytics</p>
                  <p className="text-ink/50">Entender como o site é usado.</p>
                </div>
                <Toggle
                  label="Cookies de analytics"
                  checked={preferences.analytics}
                  onChange={(analytics) => setPreferences((p) => ({ ...p, analytics }))}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink">Marketing</p>
                  <p className="text-ink/50">Personalizar anúncios e conteúdo.</p>
                </div>
                <Toggle
                  label="Cookies de marketing"
                  checked={preferences.marketing}
                  onChange={(marketing) => setPreferences((p) => ({ ...p, marketing }))}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={showDetails ? handleSavePreferences : () => setShowDetails(true)}
              className="h-9 rounded border-line text-[13px]"
            >
              {showDetails ? "Salvar preferências" : "Personalizar"}
            </Button>
            <Button
              variant="outline"
              onClick={handleRejectOptional}
              className="h-9 rounded border-line text-[13px]"
            >
              Apenas essenciais
            </Button>
            <Button onClick={handleAcceptAll} className="btn-primary col-span-2 h-9 px-4 text-[13px]">
              Aceitar todos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
