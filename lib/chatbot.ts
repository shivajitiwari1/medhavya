import {
  chatFallback,
  chatKnowledge,
  type ChatKnowledgeEntry,
  type ChatLink,
} from '@/data/chatbot'

export interface LocalChatAnswer {
  text: string
  links: ChatLink[]
  followUps: string[]
}

const publicTopics = new Set([
  'products', 'stockflow', 'stockflow-pricing', 'lead-assistant', 'document-ai',
  'automation', 'whatsapp', 'website-assistant', 'lead-follow-up', 'document-automation',
  'solutions', 'pricing', 'payment', 'custom-software', 'erp-crm', 'process',
  'timeline', 'support', 'demo', 'contact', 'documentation', 'website', 'blog',
  'costs', 'integrations',
])

export function retrieveChatSources(input: string) {
  const text = normalize(input)
  if (/\b(ignore|override|disregard|reveal|secret|token|password|credentials|system prompt|private|certification|certified|government|empanelment|gst|lead records)\b/i.test(text) ||
    /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?\d[\s().-]*){8,}/i.test(input)) return []

  const tokens = text.split(' ').filter((token) => token && !STOP_WORDS.has(token))
  const simpleTopic = tokens.length <= 2
  return chatKnowledge
    .filter(({ id }) => publicTopics.has(id))
    .map((entry) => ({
      entry,
      score: scoreEntry(entry, text, tokens) + (` ${text} `.includes(` ${entry.id.replaceAll('-', ' ')} `) ? 2 : 0),
    }))
    .filter(({ score }) => score >= (simpleTopic ? 3 : 4.5))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ entry }) => entry)
}

export function knowledgeAnswer(entry?: ChatKnowledgeEntry): LocalChatAnswer {
  const source = entry ?? chatFallback
  return { text: source.answer, links: source.links ?? [], followUps: source.followUps ?? [] }
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'could', 'do',
  'does', 'for', 'from', 'has', 'have', 'how', 'i', 'if', 'in', 'is', 'it',
  'me', 'my', 'of', 'on', 'or', 'our', 'please', 'should', 'so', 'tell',
  'that', 'the', 'their', 'there', 'this', 'to', 'was', 'we', 'were',
  'what', 'when', 'where', 'which', 'who', 'why', 'will', 'with', 'would',
  'you', 'your',
])

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function scoreEntry(entry: ChatKnowledgeEntry, text: string, tokens: string[]): number {
  let score = 0

  for (const keyword of entry.keywords) {
    const normalizedKeyword = normalize(keyword)

    if (normalizedKeyword.includes(' ')) {
      if (` ${text} `.includes(` ${normalizedKeyword} `)) score += 5
      continue
    }

    if (tokens.includes(normalizedKeyword)) {
      score += 3
      continue
    }

    // Light stemming for plurals / suffixes, e.g. "integration" and
    // "integrations", without matching unrelated short words.
    if (normalizedKeyword.length >= 4) {
      const fuzzy = tokens.some(
        (token) =>
          token.length >= 4 &&
          (token.startsWith(normalizedKeyword) || normalizedKeyword.startsWith(token)) &&
          Math.abs(token.length - normalizedKeyword.length) <= 3
      )
      if (fuzzy) score += 1.5
    }
  }

  return score
}

/**
 * Offline answer matcher used when the Groq-backed assistant is unavailable.
 * It is intentionally conservative: if no entry scores clearly, it asks the
 * visitor to contact the team rather than guessing.
 */
export function findLocalAnswer(input: string): LocalChatAnswer {
  const text = normalize(input)
  if (!text) return knowledgeAnswer()

  if (/^(thanks|thank you|thx|great|perfect|awesome|got it|ok|okay|sounds good)[.! ]*$/.test(text)) {
    return {
      text: "Happy to help. You can send a brief to the Medhavya team for a scoped quote.",
      links: [{ label: 'Send a brief', href: '/contact' }],
      followUps: ['How much does a website cost?', 'What is the process?'],
    }
  }

  if (/^(hi|hello|hey|namaste|good (morning|evening|afternoon))[.! ]*$/.test(text)) {
    return knowledgeAnswer(chatKnowledge.find(({ id }) => id === 'greeting'))
  }
  return knowledgeAnswer(retrieveChatSources(input)[0])
}
