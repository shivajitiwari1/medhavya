import { NextResponse, type NextRequest } from 'next/server'
import { isSameOrigin, getClientIp } from '@/lib/security'
import { createRateLimit, limited } from '@/lib/security'
import { hasLeadDatabase, getLeadDatabase } from '@/lib/lead-database'
import { isMailConfigured } from '@/lib/mailer'

export const runtime = 'nodejs'

const checkRate = createRateLimit(30, 60_000)

export async function GET(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }
  const retry = checkRate(getClientIp(request))
  if (retry) return limited('Please wait before checking again.', retry)

  const checks: Record<string, { ok: boolean; detail?: string }> = {}

  // Application liveness
  checks.app = { ok: true, detail: 'Running' }

  // Mail configuration
  checks.mail = {
    ok: isMailConfigured(),
    detail: isMailConfigured() ? 'Configured' : 'Not configured',
  }

  // Lead database connectivity
  try {
    if (hasLeadDatabase()) {
      const db = getLeadDatabase()
      db.prepare('SELECT 1').get()
      checks.database = { ok: true, detail: 'Connected' }
    } else {
      checks.database = { ok: false, detail: 'Not configured' }
    }
  } catch {
    checks.database = { ok: false, detail: 'Connection failed' }
  }

  const allOk = Object.values(checks).every((c) => c.ok)

  return NextResponse.json({
    status: allOk ? 'ok' : 'degraded',
    checks,
  }, { status: allOk ? 200 : 503 })
}

export function HEAD() {
  return new NextResponse(null, { status: 405, headers: { Allow: 'GET' } })
}
