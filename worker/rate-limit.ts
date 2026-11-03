/**
 * Limitador de janela deslizante por isolate.
 *
 * Trabalhadores são replicados e não compartilham memória, então isto é
 * defesa em profundidade (protege contra rajadas dentro de um isolate).
 * A autoridade de rate limiting é a regra de WAF/Rate Limiting no dashboard —
 * ver docs/specs/cloudflare-workers.md §10.
 */

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 30;
const SWEEP_THRESHOLD = 1_000;

const buckets = new Map<string, number[]>();

export function isRateLimited(clientKey: string | null): boolean {
  // Sem IP confiável (ex.: execução local/testes) não há limite a aplicar.
  if (!clientKey) return false;

  const now = Date.now();
  const hits = (buckets.get(clientKey) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (hits.length >= MAX_REQUESTS_PER_WINDOW) {
    buckets.set(clientKey, hits);
    return true;
  }

  hits.push(now);
  buckets.set(clientKey, hits);

  if (buckets.size > SWEEP_THRESHOLD) {
    for (const [key, timestamps] of buckets) {
      if (timestamps.every((timestamp) => now - timestamp >= WINDOW_MS)) buckets.delete(key);
    }
  }

  return false;
}
