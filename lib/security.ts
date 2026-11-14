import type { NextRequest } from 'next/server'

/**
 * Reject browser requests whose Origin does not match the host serving the
 * request. Non-browser clients do not send Origin and are still constrained by
 * the per-IP rate limits in the API routes.
 */
export function isSameOrigin(request: NextRequest): boolean {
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
  const forwarded = request.headers.get('x-forwarded-for')
  return (
    forwarded?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}
