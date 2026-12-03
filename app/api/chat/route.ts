import { NextResponse, type NextRequest } from 'next/server'
import { findLocalAnswer, knowledgeAnswer, retrieveChatSources } from '@/lib/chatbot'
import { getChatProvider } from '@/lib/chat-provider'
import { createRateLimit, getClientIp, isSameOrigin, limited, readJson } from '@/lib/security'

export const runtime = 'nodejs'
export const maxDuration = 10

const checkRate = createRateLimit(40)

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  const retry = checkRate(getClientIp(request))
  if (retry) return limited('Too many messages. Please wait or use the contact form.', retry)

  const { data, error } = await readJson(request, 30_000)
  if (error) return error
  // Accept the previous messages payload for existing callers; only the newest question is used.
  const last = Array.isArray(data.messages) ? data.messages.at(-1) : undefined
  const raw = data.question ?? (last?.role === 'user' ? last.content : undefined)
  const question = typeof raw === 'string' ? raw.trim() : ''
  if (!question || question.length > 1_500) {
    return NextResponse.json({ error: 'Enter a question of up to 1,500 characters.' }, { status: 400 })
  }

  const provider = getChatProvider(data.externalConsent === true)
  const sources = provider ? retrieveChatSources(question) : []
  const local = findLocalAnswer(question)
  let answer = local
  if (provider && sources.length) {
    try {
      const id = await provider.select(question, sources)
      answer = knowledgeAnswer(sources.find((entry) => entry.id === id))
    } catch {
      console.warn(JSON.stringify({ event: 'chat_provider_unavailable', requestId: crypto.randomUUID() }))
    }
  }
  return NextResponse.json({ reply: answer.text, links: answer.links, followUps: answer.followUps })
}
