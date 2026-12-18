type Bucket = { count: number; resetAt: number };

type RateLimitGlobal = typeof globalThis & {
  __plaixRateBuckets?: Map<string, Bucket>;
};

const store = (globalThis as RateLimitGlobal).__plaixRateBuckets ?? new Map<string, Bucket>();
(globalThis as RateLimitGlobal).__plaixRateBuckets = store;

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  if (store.size > 3000) {
    for (const [bucketKey, bucket] of store) {
      if (bucket.resetAt <= now) store.delete(bucketKey);
    }
  }

  const current = store.get(key);
  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= limit) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function clearRateLimit(key: string) {
  store.delete(key);
}
