import { NextRequest, NextResponse } from 'next/server'
import { CHAT_SYSTEM_PROMPT } from '@/lib/chatPrompt'
import { getClientIp, isSameOrigin } from '@/lib/security'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const maxDuration = 30

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions'
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 40
const MAX_MESSAGES = 12
const MAX_MESSAGE_LENGTH = 1_500
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now()

  if (rateLimitStore.size > 500) {
    for (const [key, value] of rateLimitStore) {
      if (value.resetAt <= now) rateLimitStore.delete(key)
    }
  }

  const existing = rateLimitStore.get(ip)
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return true
  }

  existing.count += 1
  return existing.count <= MAX_REQUESTS
}

function sanitizeMessage(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const text = value.replace(/\u0000/g, '').trim().slice(0, MAX_MESSAGE_LENGTH)
  return text.length > 0 ? text : null
}

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }

    const contentType = request.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
      return NextResponse.json({ error: 'Unsupported request format.' }, { status: 415 })
    }

    const contentLength = Number(request.headers.get('content-length') ?? 0)
    if (contentLength > 30_000) {
      return NextResponse.json({ error: 'Request is too large.' }, { status: 413 })
    }

    const ip = getClientIp(request)
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: 'Too many messages. Please wait a few minutes or use WhatsApp.' },
        { status: 429, headers: { 'Retry-After': '600' } }
      )
    }

    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      console.error('Chat assistant: GROQ_API_KEY is not configured.')
      return NextResponse.json(
        { error: 'assistant_unavailable', fallback: true },
        { status: 503 }
      )
    }

    let payload: unknown
    try {
      payload = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    const rawMessages = (payload as { messages?: unknown })?.messages
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return NextResponse.json({ error: 'A message is required.' }, { status: 400 })
    }

    const messages: ChatMessage[] = []
    for (const item of rawMessages.slice(-MAX_MESSAGES)) {
      if (!item || typeof item !== 'object') continue
      const record = item as Record<string, unknown>
      if (record.role !== 'user' && record.role !== 'assistant') continue
      const content = sanitizeMessage(record.content)
      if (content) messages.push({ role: record.role, content })
    }

    if (
      messages.length === 0 ||
      messages[messages.length - 1].role !== 'user'
    ) {
      return NextResponse.json({ error: 'A message is required.' }, { status: 400 })
    }

    const model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b'

    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: CHAT_SYSTEM_PROMPT }, ...messages],
        temperature: 0.35,
        top_p: 0.9,
        max_completion_tokens: 700,
        reasoning_effort: 'low',
        stream: false,
      }),
      signal: AbortSignal.timeout(25_000),
      cache: 'no-store',
    })

    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      console.error(
        `Chat assistant: Groq returned ${response.status}: ${detail.slice(0, 300)}`
      )
      return NextResponse.json(
        { error: 'assistant_unavailable', fallback: true },
        { status: 502 }
      )
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string | null } }>
    }

    const reply = data.choices?.[0]?.message?.content?.trim()

    if (!reply) {
      console.error('Chat assistant: Groq returned an empty completion.')
      return NextResponse.json(
        { error: 'assistant_unavailable', fallback: true },
        { status: 502 }
      )
    }

    return NextResponse.json(
      { reply: reply.slice(0, 2_000) },
      { headers: { 'Cache-Control': 'no-store' } }
    )
  } catch (error) {
    console.error(
      'Chat assistant error:',
      error instanceof Error ? error.message : String(error)
    )
    return NextResponse.json(
      { error: 'assistant_unavailable', fallback: true },
      { status: 503 }
    )
  }
}
