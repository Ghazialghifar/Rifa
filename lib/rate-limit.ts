const windows = new Map<string, { count: number; reset: number }>();
export function checkRateLimit(key: string, limit = 5, windowMs = 60000) {
  const now = Date.now();
  const current = windows.get(key);
  if (!current || current.reset < now) {
    windows.set(key, { count: 1, reset: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }
  current.count++;
  return {
    allowed: current.count <= limit,
    retryAfter: Math.ceil((current.reset - now) / 1000),
  };
}
