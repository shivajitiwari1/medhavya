'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  Bot,
  Loader2,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react'
import { findLocalAnswer } from '@/lib/chatbot'
import ChatTrigger from './ChatTrigger'
import type { ChatLink } from '@/data/chatbot'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'medha-chat-v1'
const WHATSAPP_URL =
  'https://wa.me/918595692452?text=Hi%20Medhavya%2C%20I%27d%20like%20to%20discuss%20a%20project.'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  links?: ChatLink[]
  followUps?: string[]
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi, I'm Medha — Medhavya's AI assistant. Ask me about our products, AI automation, published pricing or the demo process. For a scoped recommendation, I'll point you to the right next step.",
  followUps: [
    'What products do you offer?',
    'How much does StockFlow cost?',
    'What can you automate?',
    'Can I use Document AI today?',
  ],
}

function createId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2)
}

/**
 * Model output is untrusted. Only allow internal paths and safe protocols so a
 * prompt-injected reply cannot render a `javascript:` or protocol-relative URL.
 */
function safeHref(raw: string): string | null {
  const href = raw.trim()
  if (!href) return null
  if (href.startsWith('/') && !href.startsWith('//')) return href
  if (href.startsWith('#')) return href

  try {
    const url = new URL(href)
    if (
      url.protocol === 'https:' ||
      url.protocol === 'http:' ||
      url.protocol === 'mailto:' ||
      url.protocol === 'tel:'
    ) {
      return href
    }
  } catch {
    // Relative or malformed URL; reject below.
  }

  return null
}

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)

  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          const [, label, href] = link
          const safe = safeHref(href)
          const className =
            'font-medium text-[color:var(--accent-orange)] underline decoration-brand-orange/40 underline-offset-2 transition-colors hover:decoration-brand-orange'

          if (!safe) {
            return <span key={index}>{label}</span>
          }

          if (safe.startsWith('/') || safe.startsWith('#')) {
            return (
              <Link key={index} href={safe} className={className}>
                {label}
              </Link>
            )
          }

          const isHttp = safe.startsWith('http')
          return (
            <a
              key={index}
              href={safe}
              target={isHttp ? '_blank' : undefined}
              rel={isHttp ? 'noopener noreferrer' : undefined}
              className={className}
            >
              {label}
            </a>
          )
        }

        const bold = part.match(/^\*\*([^*]+)\*\*$/)
        if (bold) {
          return (
            <strong key={index} className="font-semibold text-[var(--text-primary)]">
              {bold[1]}
            </strong>
          )
        }

        return <span key={index}>{part}</span>
      })}
    </>
  )
}

function LinkChips({ links }: { links: ChatLink[] }) {
  if (!links.length) return null

  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {links.map((link) => {
        const href = safeHref(link.href)
        if (!href) return null

        const className =
          'inline-flex items-center gap-1 rounded-full border border-brand-orange/25 bg-brand-orange/[0.07] px-2.5 py-1 text-[0.68rem] font-medium text-[color:var(--accent-orange)] transition-colors hover:border-brand-orange/45 hover:bg-brand-orange/[0.12]'

        if (href.startsWith('/') || href.startsWith('#')) {
          return (
            <Link key={href} href={href} className={className}>
              {link.label}
            </Link>
          )
        }

        const isHttp = href.startsWith('http')
        return (
          <a
            key={href}
            href={href}
            target={isHttp ? '_blank' : undefined}
            rel={isHttp ? 'noopener noreferrer' : undefined}
            className={className}
          >
            {link.label}
          </a>
        )
      })}
    </div>
  )
}

export default function Chatbot() {
  const [open, setOpen] = useState(true)
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [hydrated, setHydrated] = useState(false)
  const [privacyNoticeDismissed, setPrivacyNoticeDismissed] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  // Restore the current session's conversation.
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as unknown
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (message): message is ChatMessage =>
              Boolean(message) &&
              typeof message === 'object' &&
              (message as ChatMessage).role !== undefined &&
              typeof (message as ChatMessage).content === 'string' &&
              ((message as ChatMessage).role === 'user' ||
                (message as ChatMessage).role === 'assistant')
          )
          if (valid.length > 0) setMessages(valid.slice(-16))
        }
      }
      const dismissed = sessionStorage.getItem('medha-privacy-notice-dismissed')
      if (dismissed === 'true') setPrivacyNoticeDismissed(true)
    } catch {
      // Ignore corrupted session storage.
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-16)))
    } catch {
      // Storage can be unavailable in private mode; chat still works.
    }
  }, [messages, hydrated])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('medha:open', onOpen)
    return () => window.removeEventListener('medha:open', onOpen)
  }, [])

  useEffect(() => {
    if (!open) {
      const mobileLauncher = document.getElementById('medha-mobile-launcher')
      const launcher = mobileLauncher?.getClientRects().length ? mobileLauncher : document.getElementById('medha-launcher')
      launcher?.focus()
      return
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 180)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages, typing, open])

  useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  const sendMessage = useCallback(
    async (rawInput?: string) => {
      const text = (rawInput ?? input).trim()
      if (!text || typing) return

      const userMessage: ChatMessage = {
        id: createId(),
        role: 'user',
        content: text,
      }
      const nextMessages = [...messages, userMessage]

      setMessages(nextMessages)
      setInput('')
      setNotice(null)
      setTyping(true)

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: text }),
          signal: controller.signal,
        })

        if (!response.ok) throw new Error('Assistant unavailable')

        const data = (await response.json()) as {
          reply?: unknown
          links?: ChatMessage['links']
          followUps?: ChatMessage['followUps']
        }
        if (typeof data.reply !== 'string' || !data.reply.trim()) {
          throw new Error('Empty assistant response')
        }

        const replyText = data.reply.trim()

        setMessages((current) => [
          ...current,
          {
            id: createId(),
            role: 'assistant',
            content: replyText,
            links: data.links,
            followUps: data.followUps,
          },
        ])
      } catch {
        if (controller.signal.aborted) return

        const local = findLocalAnswer(text)
        setMessages((current) => [
          ...current,
          {
            id: createId(),
            role: 'assistant',
            content: local.text,
            links: local.links,
            followUps: local.followUps,
          },
        ])
        setNotice('Live assistant is unavailable — answered from the site guide.')
      } finally {
        if (!controller.signal.aborted) setTyping(false)
        abortRef.current = null
      }
    },
    [input, messages, typing]
  )

  const resetChat = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setTyping(false)
    setNotice(null)
    setInput('')
    setMessages([WELCOME_MESSAGE])
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore.
    }
    window.setTimeout(() => inputRef.current?.focus(), 50)
  }, [])

  const lastAssistantId = [...messages]
    .reverse()
    .find((message) => message.role === 'assistant')?.id

  return (
    <>
      {!open && <ChatTrigger onOpen={() => setOpen(true)} />}

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="medha-panel"
            role="dialog"
            aria-label="Medha, the Medhavya AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-3 z-[70] flex flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)] shadow-[0_40px_100px_-28px_rgba(0,0,0,0.85)] sm:inset-x-auto sm:right-5 sm:w-[24.5rem] lg:bottom-20"
            style={{ height: 'min(35rem, calc(100dvh - 6.5rem))' }}
          >
            <div className="relative overflow-hidden bg-[linear-gradient(135deg,#0b101b_0%,#16233a_70%,#1e3a5f_100%)] px-4 py-3.5 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-14 size-36 rounded-full bg-brand-orange/25 blur-[50px]"
              />
              <div className="relative flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#fb923c,#f97316)] text-white shadow-lg">
                  <Bot size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold leading-tight">Medha</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.65rem] text-white/60">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Medhavya AI assistant
                  </p>
                </div>
                <div className="ms-auto flex items-center gap-1">
                  <button
                    type="button"
                    onClick={resetChat}
                    disabled={messages.length <= 1}
                    aria-label="Start a new conversation"
                    title="New conversation"
                    className="inline-flex size-8 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <RotateCcw size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close assistant"
                    className="inline-flex size-8 items-center justify-center rounded-lg text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>
            </div>

            {!privacyNoticeDismissed && (
              <div className="px-3.5 py-2.5 border-b border-[var(--border-glass)] bg-amber-500/[0.04]">
                <p className="flex items-start gap-2 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                  <span className="size-3 shrink-0 text-amber-500">!</span>
                  Public site guide. Do not share personal, confidential or sensitive details. Conversation history is stored only in this browser session. Use{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setPrivacyNoticeDismissed(true)
                      try {
                        sessionStorage.setItem('medha-privacy-notice-dismissed', 'true')
                      } catch {
                        // Ignore.
                      }
                    }}
                    className="underline underline-offset-2 hover:text-[color:var(--accent-orange)] transition-colors"
                  >
                    New conversation
                  </button>{' '}
                  to clear history at any time.
                </p>
              </div>
            )}

            <div
              ref={listRef}
              aria-live="polite"
              aria-relevant="additions"
              className="flex-1 space-y-3 overflow-y-auto px-3.5 py-4"
            >
              {messages.map((message) => {
                const isUser = message.role === 'user'
                const showFollowUps =
                  !isUser &&
                  message.id === lastAssistantId &&
                  !typing &&
                  Boolean(message.followUps?.length)

                return (
                  <div
                    key={message.id}
                    className={cn('flex items-end gap-2', isUser && 'flex-row-reverse')}
                  >
                    <span
                      className={cn(
                        'mb-0.5 flex size-6 shrink-0 items-center justify-center rounded-full',
                        isUser
                          ? 'bg-[var(--surface-hover)] text-[var(--text-muted)]'
                          : 'bg-brand-orange/15 text-[color:var(--accent-orange)]'
                      )}
                      aria-hidden="true"
                    >
                      {isUser ? (
                        <span className="text-[0.6rem] font-bold">You</span>
                      ) : (
                        <Sparkles size={12} />
                      )}
                    </span>

                    <div className={cn('max-w-[85%]', isUser && 'text-right')}>
                      <div
                        className={cn(
                          'inline-block rounded-2xl px-3.5 py-2.5 text-left text-[0.8rem] leading-relaxed',
                          isUser
                            ? 'rounded-br-md bg-[linear-gradient(135deg,#f97316,#ea580c)] text-white shadow-[0_8px_24px_-12px_rgba(249,115,22,0.8)]'
                            : 'rounded-bl-md border border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)]'
                        )}
                      >
                        <RichText text={message.content} />
                      </div>

                      {message.links && <LinkChips links={message.links} />}

                      {showFollowUps && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {message.followUps!.slice(0, 4).map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => void sendMessage(suggestion)}
                              className="rounded-full border border-[var(--border-glass)] bg-[var(--surface)] px-2.5 py-1 text-[0.68rem] font-medium text-[var(--text-muted)] transition-colors hover:border-brand-orange/35 hover:text-[color:var(--accent-orange)]"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}

              {typing && (
                <div className="flex items-end gap-2" role="status" aria-label="Medha is typing">
                  <span className="mb-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-orange/15 text-[color:var(--accent-orange)]">
                    <Sparkles size={12} />
                  </span>
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3">
                    <span className="size-1.5 animate-bounce rounded-full bg-[var(--text-dim)] [animation-delay:-0.3s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-[var(--text-dim)] [animation-delay:-0.15s]" />
                    <span className="size-1.5 animate-bounce rounded-full bg-[var(--text-dim)]" />
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border-glass)] bg-[var(--bg-secondary)] p-3">
              {notice && (
                <p className="mb-2 rounded-lg border border-amber-500/20 bg-amber-500/[0.07] px-2.5 py-1.5 text-[0.65rem] leading-snug text-amber-600 dark:text-amber-400">
                  {notice}
                </p>
              )}

              <div className="flex items-end gap-1.5 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)] px-2 py-1.5 transition-colors focus-within:border-brand-orange/45">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value)
                    const element = event.currentTarget
                    element.style.height = 'auto'
                    element.style.height = `${Math.min(element.scrollHeight, 112)}px`
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' && !event.shiftKey) {
                      event.preventDefault()
                      void sendMessage()
                    }
                  }}
                  rows={1}
                  maxLength={600}
                  placeholder="Ask about products, automation, pricing..."
                  aria-label="Message Medha"
                  className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-1.5 py-1.5 text-[0.8rem] leading-relaxed text-[var(--text-primary)] outline-none placeholder:text-[var(--text-dim)]"
                />
                <button
                  type="button"
                  onClick={() => void sendMessage()}
                  disabled={!input.trim() || typing}
                  aria-label="Send message"
                  className="mb-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#fb923c,#f97316,#ea580c)] text-white transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {typing ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <ArrowUp size={16} />
                  )}
                </button>
              </div>

              <p className="mt-2 flex items-center justify-between gap-2 text-[0.58rem] leading-snug text-[var(--text-dim)]">
                <span>Public site guide. Keep personal and confidential details out of chat.</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--text-muted)] underline-offset-2 hover:text-[color:var(--accent-orange)] hover:underline"
                >
                  Talk to a human
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
