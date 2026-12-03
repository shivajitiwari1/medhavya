import { isIP } from 'node:net'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Reject browser requests whose Origin does not match the host serving the
 * request. Non-browser clients do not send Origin and are still constrained by
 * the per-IP rate limits in the API routes.
 */
export function isSameOrigin(request: NextRequest): boolean {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false
  const origin = request.headers.get('origin')
  if (!origin) return true

  const host = request.headers.get('host')
  if (!host) return false

  try {
    const originUrl = new URL(origin)
    const isHttp = originUrl.protocol === 'https:' || originUrl.protocol === 'http:'
    return isHttp && originUrl.host === host
  } catch {
    return false
  }
}

export function getClientIp(request: NextRequest): string {
  const header = process.env.TRUSTED_CLIENT_IP_HEADER || (process.env.VERCEL === '1' ? 'x-vercel-forwarded-for' : '')
  const ip = header ? request.headers.get(header)?.trim() : undefined
  return ip && isIP(ip) ? ip : 'unknown'
}

export function createRateLimit(maximum: number, windowMs = 600_000) {
  const buckets = new Map<string, { count: number; resetAt: number }>()
  let nextCleanup = 0
  return (key: string) => {
    const now = Date.now()
    if (now >= nextCleanup) {
      for (const [id, bucket] of buckets) {
        if (bucket.resetAt <= now) buckets.delete(id)
      }
      nextCleanup = now + 30_000
    }
    const current = buckets.get(key)
    if (!current || current.resetAt <= now) {
      if (!current && buckets.size >= 2_000) return 30
      buckets.set(key, { count: 1, resetAt: now + windowMs })
      return 0
    }
    current.count += 1
    return current.count <= maximum ? 0 : Math.ceil((current.resetAt - now) / 1_000)
  }
}

export function limited(message: string, retryAfter: number) {
  return NextResponse.json({ error: message }, {
    status: 429,
    headers: { 'Retry-After': String(retryAfter) },
  })
}

export async function readJson(request: Request, limit: number): Promise<
  { data: Record<string, unknown>; error?: never } | { data?: never; error: NextResponse }
> {
  const type = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (type !== 'application/json') {
    return { error: NextResponse.json({ error: 'Unsupported request format.' }, { status: 415 }) }
  }
  const tooLarge = () => NextResponse.json({ error: 'Request is too large.' }, { status: 413 })
  if (Number(request.headers.get('content-length')) > limit) return { error: tooLarge() }

  const reader = request.body?.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let total = 0
  let text = ''
  try {
    if (reader) {
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        total += value.byteLength
        if (total > limit) {
          void reader.cancel().catch(() => {})
          return { error: tooLarge() }
        }
        text += decoder.decode(value, { stream: true })
      }
      text += decoder.decode()
    }
    const data: unknown = JSON.parse(text)
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      return { data: data as Record<string, unknown> }
    }
  } catch {
    void reader?.cancel().catch(() => {})
  } finally {
    reader?.releaseLock()
  }
  return { error: NextResponse.json({ error: 'Invalid request body.' }, { status: 400 }) }
}
