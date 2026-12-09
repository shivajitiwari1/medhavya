const WINDOW_MS = 10 * 60 * 1000
const MAX_SUBMISSIONS_PER_WINDOW = 10

const submissionsByIp = new Map<string, number[]>()

/**
 * Track submission velocity per client IP over a rolling window. Shared by
 * the contact and demo lead endpoints so burst behaviour from one source is
 * visible and throttled as a unit.
 */
export function submissionVelocity(ip: string): { count: number; retryAfterSeconds: number } {
  const now = Date.now()
  const hits = (submissionsByIp.get(ip) ?? []).filter((at) => now - at < WINDOW_MS)
  hits.push(now)
  submissionsByIp.set(ip, hits)

  if (submissionsByIp.size > 1_000) {
    for (const [key, times] of submissionsByIp) {
      if (times.every((at) => now - at >= WINDOW_MS)) submissionsByIp.delete(key)
    }
  }

  const retryAfterSeconds = Math.max(1, Math.ceil((hits[0] + WINDOW_MS - now) / 1000))
  return { count: hits.length, retryAfterSeconds }
}

export const submissionVelocityPolicy = { windowMs: WINDOW_MS, max: MAX_SUBMISSIONS_PER_WINDOW }
