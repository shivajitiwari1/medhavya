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
      if (text.includes(normalizedKeyword)) score += 5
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
  const tokens = text.split(' ').filter(Boolean)

  if (!text) {
    return {
      text: chatFallback.answer,
      links: chatFallback.links,
      followUps: chatFallback.followUps,
    }
  }

  if (/^(thanks|thank you|thx|great|perfect|awesome|got it|ok|okay|sounds good)[.! ]*$/.test(text)) {
    return {
      text: "Happy to help. If you'd like a scoped quote, send a short brief through the contact form and a human teammate will reply within two business hours.",
      links: [{ label: 'Send a brief', href: '/contact' }],
      followUps: ['How much does a website cost?', 'What is the process?'],
    }
  }

  const meaningfulTokens = tokens.filter((token) => !STOP_WORDS.has(token))
  let bestEntry: ChatKnowledgeEntry | null = null
  let bestScore = 0

  for (const entry of chatKnowledge) {
    const score = scoreEntry(entry, text, meaningfulTokens.length ? meaningfulTokens : tokens)
    if (score > bestScore) {
      bestScore = score
      bestEntry = entry
    }
  }

  if (!bestEntry || bestScore < 3) {
    return {
      text: chatFallback.answer,
      links: chatFallback.links,
      followUps: chatFallback.followUps,
    }
  }

  return {
    text: bestEntry.answer,
    links: bestEntry.links ?? [],
    followUps: bestEntry.followUps ?? [],
  }
}
