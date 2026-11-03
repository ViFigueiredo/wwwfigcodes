/**
 * Limitador de janela deslizante por isolate.
 *
 * Trabalhadores são replicados e não compartilham memória: isto é defesa em
 * profundidade contra rajadas dentro de um isolate. A autoridade de rate
 * limiting continua sendo a regra de WAF/Rate Limiting no dashboard.
 */

export interface RateLimitRule {
  windowMs: number;
  max: number;
}

const SWEEP_THRESHOLD = 1_000;

export function createRateLimiter({ windowMs, max }: RateLimitRule) {
  const buckets = new Map<string, number[]>();

  return function isRateLimited(clientKey: string | null): boolean {
    // Sem IP confiável (ex.: execução local/testes) não há limite a aplicar.
    if (!clientKey) return false;

    const now = Date.now();
    const hits = (buckets.get(clientKey) ?? []).filter((timestamp) => now - timestamp < windowMs);

    if (hits.length >= max) {
      buckets.set(clientKey, hits);
      return true;
    }

    hits.push(now);
    buckets.set(clientKey, hits);

    if (buckets.size > SWEEP_THRESHOLD) {
      for (const [key, timestamps] of buckets) {
        if (timestamps.every((timestamp) => now - timestamp >= windowMs)) buckets.delete(key);
      }
    }

    return false;
  };
}
