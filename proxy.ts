import { NextResponse, type NextRequest } from 'next/server'
import { leadManagerEnabled, leadRole } from '@/lib/lead-admin'
import { createRateLimit, getClientIp, limited } from '@/lib/security'

const failedAuthLimit = createRateLimit(12)

export function proxy(request: NextRequest) {
  if (!leadManagerEnabled()) return new NextResponse('Not found.', { status: 404 })
  if (leadRole(request.headers)) return NextResponse.next()
  const retry = failedAuthLimit(getClientIp(request))
  if (retry) return limited('Please wait before trying again.', retry)
  return new NextResponse('Sign in to lead management.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Medhavya Leads", charset="UTF-8"' },
  })
}

export const config = { matcher: ['/admin/:path*'] }
