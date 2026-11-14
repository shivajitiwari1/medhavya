import { timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { blogPosts } from '@/data/blog'
import { servicePages } from '@/data/servicePages'

export const runtime = 'nodejs'

const INDEXNOW_KEY = '8b3f7a9c2e5d1f4a6b8c3d2e5f9a1b4c'
const SITE = 'https://medhavya.com'

const STATIC_URLS = [
  '',
  '/services',
  '/portfolio',
  '/about',
  '/contact',
  '/faq',
  '/careers',
  '/blog',
  '/privacy',
  '/terms',
  '/refund',
]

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

  const urlList = [
    ...STATIC_URLS.map((path) => `${SITE}${path}`),
    ...servicePages.map((service) => `${SITE}/services/${service.slug}`),
    ...blogPosts.map((post) => `${SITE}/blog/${post.slug}`),
  ]

  const results: Record<string, string> = {}

  const engines = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
    'https://search.seznam.cz/indexnow',
  ]

  for (const engine of engines) {
    try {
      const res = await fetch(engine, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host: 'medhavya.com',
          key: INDEXNOW_KEY,
          keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
          urlList,
        }),
      })
      results[engine] = `${res.status} ${res.statusText}`
    } catch (error) {
      results[engine] = `Error: ${error instanceof Error ? error.message : String(error)}`
    }
  }

  return NextResponse.json({ submitted: urlList.length, results })
}
