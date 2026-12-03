import { NextResponse, type NextRequest } from 'next/server'
import { leadManagerEnabled, leadRole } from '@/lib/lead-admin'
import { createRateLimit, getClientIp, isSameOrigin, limited } from '@/lib/security'

const failedAuthLimit = createRateLimit(12)

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone()

  // Centralized same-origin check for all API routes.
  // Route handlers keep their own checks as defense in depth.
  if (url.pathname.startsWith('/api/')) {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }
  }

  // Admin auth (existing logic) for /admin/* routes
  if (url.pathname.startsWith('/admin/')) {
    if (!leadManagerEnabled()) return new NextResponse('Not found.', { status: 404 })
    if (leadRole(request.headers)) return NextResponse.next()
    const retry = failedAuthLimit(getClientIp(request))
    if (retry) return limited('Please wait before trying again.', retry)
    return new NextResponse('Sign in to lead management.', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Medhavya Leads", charset="UTF-8"' },
    })
  }

  return NextResponse.next()
}

export const config = { matcher: ['/api/:path*', '/admin/:path*'] }
