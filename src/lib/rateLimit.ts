import { headers } from 'next/headers'

const hits = new Map<string, number[]>()

/**
 * True when `key` has made `max` or more calls in the last `windowMs`; otherwise records this call.
 * shortcut: in memory, per process, so limits reset on restart and aren't shared between replicas; move to Postgres or Redis if we run more than one.
 */
export function isRateLimited(key: string, max = 5, windowMs = 10 * 60_000, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) {
    hits.set(key, recent)
    return true
  }
  recent.push(now)
  hits.set(key, recent)
  // Keep the map from growing without bound under a flood of distinct IPs.
  if (hits.size > 10_000) for (const [k, ts] of hits) if (now - ts[ts.length - 1] >= windowMs) hits.delete(k)
  return false
}

/**
 * The visitor's IP as our proxy saw it. The leftmost X-Forwarded-For entry is whatever the client sent,
 * so use X-Real-IP, else the rightmost entry (the one the proxy appended).
 */
export async function clientIp() {
  const h = await headers()
  return h.get('x-real-ip')?.trim() || h.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown'
}

export const RATE_LIMIT_MESSAGE = 'درخواست‌های زیادی از این دستگاه ثبت شده. چند دقیقه دیگر دوباره امتحان کنید.'
