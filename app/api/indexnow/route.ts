import { timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import sitemap from '@/app/sitemap'
import { SITE_URL } from '@/lib/site'
import { createRateLimit, limited } from '@/lib/security'

export const runtime = 'nodejs'

const INDEXNOW_KEY = process.env.INDEXNOW_KEY ?? '8b3f7a9c2e5d1f4a6b8c3d2e5f9a1b4c'
const checkRate = createRateLimit(3)

function isAuthorized(request: NextRequest): boolean {
  const configured = process.env.INDEXNOW_SECRET
  if (!configured) return false

  const authorization = request.headers.get('authorization') ?? ''
  const provided = authorization.startsWith('Bearer ')
    ? authorization.slice('Bearer '.length).trim()
    : ''

  if (!provided) return false

  const expectedBuffer = Buffer.from(configured)
  const providedBuffer = Buffer.from(provided)

  return (
    expectedBuffer.length === providedBuffer.length &&
    timingSafeEqual(expectedBuffer, providedBuffer)
  )
}

export async function GET(request: NextRequest) {
  // Fail closed. This endpoint triggers outbound requests, so it stays
  // disabled until an operator configures INDEXNOW_SECRET.
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  }

  const retry = checkRate('indexing')
  if (retry) return limited('Please wait before submitting again.', retry)
  const urlList = sitemap().map(({ url }) => url)

  const results: Record<string, string> = {}

  const engines = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
    'https://search.seznam.cz/indexnow',
  ]

  await Promise.all(engines.map(async (engine) => {
    try {
      const res = await fetch(engine, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: new URL(SITE_URL).hostname,
          key: INDEXNOW_KEY,
          keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
          urlList,
        }),
        signal: AbortSignal.timeout(5_000),
        redirect: 'error',
      })
      results[engine] = `${res.status} ${res.statusText}`
    } catch {
      results[engine] = 'Unavailable'
    }
  }))

  return NextResponse.json({ submitted: urlList.length, results })
}

export function HEAD() {
  return new NextResponse(null, { status: 405, headers: { Allow: 'GET' } })
}
