import Link from 'next/link'
import { ArrowUpRight, ChevronDown, Mail, Sparkles } from 'lucide-react'
import type { FAQItem } from '@/types'
import { cn } from '@/lib/utils'

interface FaqSectionProps {
  faqs: FAQItem[]
  title?: React.ReactNode
  description?: string
  eyebrow?: string
  id?: string
  className?: string
}

export default function FaqSection({
  faqs,
  eyebrow = 'Answers',
  title = (
    <>
      Questions before
      <br />
      <span className="text-gradient">you take the next step.</span>
    </>
  ),
  description = 'Straight answers on availability, scope, implementation and support. If your question is not here, book a free consultation.',
  id,
  className,
}: FaqSectionProps) {
  return (
    <section id={id} className={cn('section border-t border-[var(--border-glass)]', className)}>
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="heading-lg mt-4">{title}</h2>
            <p className="lead mt-4 max-w-md">{description}</p>

            <div className="mt-7 space-y-3">
              <Link
                href="/book-demo"
                className="group flex w-full items-center gap-3 rounded-xl border border-brand-orange/25 bg-brand-orange/[0.06] p-4 text-left transition-colors hover:border-brand-orange/45 hover:bg-brand-orange/[0.1]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Sparkles size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Book a free consultation
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    Get a recommendation for your business
                  </span>
                </span>
                <ArrowUpRight size={14} className="text-[color:var(--accent-orange)]" />
              </Link>
              <Link
                href="/contact"
                className="group flex w-full items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/25 hover:bg-[var(--surface-hover)]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Mail size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Send a detailed enquiry
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    For a written scope or partnership question
                  </span>
                </span>
                <ArrowUpRight size={14} className="text-[var(--text-dim)]" />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[var(--border-glass)] border-y border-[var(--border-glass)]">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group" open={index === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-3.5">
                    <span className="font-mono text-[0.62rem] text-[var(--text-dim)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[0.98rem] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                      {faq.question}
                    </span>
                  </span>
                  <ChevronDown
                    size={15}
                    className="mt-1 shrink-0 text-[var(--text-dim)] transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="pb-5 pl-[2.35rem] pr-6 text-sm leading-relaxed text-[var(--text-muted)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
