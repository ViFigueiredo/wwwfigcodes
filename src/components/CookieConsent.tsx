import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const COOKIE_KEY = 'figcodes_cookie_consent';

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
  // Set a consent cookie so server-side logic can check it
  const maxAge = 365 * 24 * 60 * 60; // 1 year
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
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  return consent;
}

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      // Small delay to avoid layout shift on page load
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const all: CookiePreferences = { essential: true, analytics: true, marketing: true };
    saveConsent(all);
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
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6">
      <div className="container mx-auto max-w-4xl bg-white rounded-xl shadow-2xl border border-gray-200 p-6 md:p-8">
        <div className="flex flex-col gap-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Utilizamos Cookies
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Este site utiliza cookies para melhorar sua experiência de navegação. Cookies essenciais são necessários para o funcionamento do site. Cookies de analytics e marketing só são ativados com o seu consentimento, conforme a{' '}
              <Link
                to="/politica-de-privacidade"
                className="text-blue-600 hover:underline"
                onClick={() => setVisible(false)}
              >
                Política de Privacidade
              </Link>{' '}
              e a LGPD (Lei nº 13.709/2018).
            </p>
          </div>

          {showDetails && (
            <div className="space-y-3 border-t border-gray-100 pt-4">
              {/* Essential */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Essenciais</p>
                  <p className="text-xs text-gray-500">Necessários para o funcionamento básico do site.</p>
                </div>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Sempre ativos</span>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Analytics</p>
                  <p className="text-xs text-gray-500">Nos ajudam a entender como o site é utilizado.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences(p => ({ ...p, analytics: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Marketing */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">Marketing</p>
                  <p className="text-xs text-gray-500">Utilizados para personalizar anúncios e conteúdo.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences(p => ({ ...p, marketing: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-end">
            {showDetails ? (
              <Button
                variant="outline"
                onClick={handleSavePreferences}
                className="text-sm"
              >
                Salvar Preferências
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={() => setShowDetails(true)}
                className="text-sm"
              >
                Personalizar
              </Button>
            )}
            <Button
              variant="outline"
              onClick={handleRejectOptional}
              className="text-sm"
            >
              Apenas Essenciais
            </Button>
            <Button
              onClick={handleAcceptAll}
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white"
            >
              Aceitar Todos
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
