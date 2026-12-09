import { NextResponse, type NextRequest } from 'next/server'
import { hasLeadDatabase, recordConsultationClick } from '@/lib/lead-database'
import { createRateLimit, getClientIp, isSameOrigin, limited, readJson } from '@/lib/security'

const checkRate = createRateLimit(30, 60_000)

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  if (!hasLeadDatabase()) return new NextResponse(null, { status: 204 })
  const retry = checkRate(getClientIp(request))
  if (retry) return limited('Please wait before recording another event.', retry)
  const { data, error } = await readJson(request, 256)
  if (error) return error
  const event = typeof data.event === 'string' ? data.event : ''

  if (event === 'consultation_click') {
    try {
      recordConsultationClick()
      return new NextResponse(null, { status: 204 })
    } catch {
      console.warn(JSON.stringify({ event: 'conversion_metric_failed', requestId: crypto.randomUUID() }))
      return new NextResponse(null, { status: 503 })
    }
  }

  if (event === 'web_vitals') {
    // Field performance metrics (FCP, LCP, CLS, TTFB) are observational only and
    // are not persisted to the lead store; they just acknowledge receipt.
    return new NextResponse(null, { status: 204 })
  }

  return NextResponse.json({ error: 'Unknown event.' }, { status: 400 })
}
