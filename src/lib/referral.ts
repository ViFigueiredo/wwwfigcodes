/**
 * Rastreio de indicação: link `?ref=codigo` guarda quem indicou o visitante.
 * Guardado no navegador por 30 dias (primeira indicação vale; não sobrescreve).
 */

const KEY = "figcodes_ref";
const TTL_MS = 30 * 24 * 60 * 60 * 1000;
const REF_PATTERN = /^[a-z0-9][a-z0-9_-]{0,31}$/;

export const normalizeRef = (value: string | null | undefined): string | null => {
  const ref = (value ?? "").trim().toLowerCase();
  return REF_PATTERN.test(ref) ? ref : null;
};

export function captureReferral(search: string): void {
  const ref = normalizeRef(new URLSearchParams(search).get("ref"));
  if (!ref) return;
  try {
    if (getReferral()) return;
    localStorage.setItem(KEY, JSON.stringify({ ref, at: Date.now() }));
  } catch {
    // armazenamento indisponível: segue sem rastreio
  }
}

export function getReferral(): string | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { ref, at } = JSON.parse(raw) as { ref?: string; at?: number };
    if (typeof at !== "number" || Date.now() - at > TTL_MS) {
      localStorage.removeItem(KEY);
      return null;
    }
    return normalizeRef(ref);
  } catch {
    return null;
  }
}
