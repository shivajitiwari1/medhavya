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
  if (data.event !== 'consultation_click') {
    return NextResponse.json({ error: 'Unknown event.' }, { status: 400 })
  }
  try {
    recordConsultationClick()
    return new NextResponse(null, { status: 204 })
  } catch {
    console.warn(JSON.stringify({ event: 'conversion_metric_failed', requestId: crypto.randomUUID() }))
    return new NextResponse(null, { status: 503 })
  }
}
