import "server-only";

/**
 * Sadə yaddaş əsaslı sürət məhdudlaşdırıcısı (sliding window).
 *
 * QEYD: Tək server prosesi üçün nəzərdə tutulub. Bir neçə instans / serverless
 * mühitdə (Vercel) hər instansın öz sayğacı olur — güclü qoruma üçün
 * Redis (Upstash) kimi paylaşılan anbara keçmək lazımdır. Buna baxmayaraq,
 * bu qoruma sadə brute-force cəhdlərini əhəmiyyətli dərəcədə çətinləşdirir.
 */

type Bucket = {
  /** Uğursuz cəhdlərin vaxt möhürləri (ms). */
  hits: number[];
  /** Bu vaxta qədər bloklanıb (ms). */
  blockedUntil: number;
};

const buckets = new Map<string, Bucket>();

/** Yaddaşın sonsuz böyüməsinin qarşısını alır. */
const MAX_BUCKETS = 10_000;

export type RateLimitOptions = {
  /** Pəncərə ərzində icazə verilən maksimum cəhd sayı. */
  limit: number;
  /** Pəncərənin uzunluğu (ms). */
  windowMs: number;
  /** Limit aşıldıqda blok müddəti (ms). */
  blockMs: number;
};

export type RateLimitResult = {
  ok: boolean;
  /** Blok bitənə qədər qalan saniyə (ok=false olduqda). */
  retryAfterSeconds: number;
  remaining: number;
};

function sweep(now: number, windowMs: number) {
  if (buckets.size < MAX_BUCKETS) return;
  for (const [key, bucket] of buckets) {
    const stale =
      bucket.blockedUntil < now &&
      (bucket.hits.length === 0 || bucket.hits[bucket.hits.length - 1] < now - windowMs);
    if (stale) buckets.delete(key);
  }
}

/** Cəhdi qeyd etmədən yalnız vəziyyəti yoxlayır. */
export function checkRateLimit(key: string, options: RateLimitOptions): RateLimitResult {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket) return { ok: true, retryAfterSeconds: 0, remaining: options.limit };

  if (bucket.blockedUntil > now) {
    return {
      ok: false,
      retryAfterSeconds: Math.ceil((bucket.blockedUntil - now) / 1000),
      remaining: 0,
    };
  }

  const recent = bucket.hits.filter((time) => time > now - options.windowMs);
  return {
    ok: recent.length < options.limit,
    retryAfterSeconds: 0,
    remaining: Math.max(0, options.limit - recent.length),
  };
}

/** Uğursuz cəhdi qeyd edir və yeni vəziyyəti qaytarır. */
export function registerFailure(key: string, options: RateLimitOptions): RateLimitResult {
  const now = Date.now();
  sweep(now, options.windowMs);

  const bucket = buckets.get(key) ?? { hits: [], blockedUntil: 0 };
  bucket.hits = bucket.hits.filter((time) => time > now - options.windowMs);
  bucket.hits.push(now);

  if (bucket.hits.length >= options.limit) {
    bucket.blockedUntil = now + options.blockMs;
    bucket.hits = [];
  }

  buckets.set(key, bucket);

  if (bucket.blockedUntil > now) {
    return {
      ok: false,
      retryAfterSeconds: Math.ceil((bucket.blockedUntil - now) / 1000),
      remaining: 0,
    };
  }

  return {
    ok: true,
    retryAfterSeconds: 0,
    remaining: Math.max(0, options.limit - bucket.hits.length),
  };
}

/** Uğurlu girişdən sonra sayğacı sıfırlayır. */
export function resetRateLimit(key: string) {
  buckets.delete(key);
}
