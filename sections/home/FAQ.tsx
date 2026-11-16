'use client'

import Link from 'next/link'
import { Clock, Mail, Sparkles } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { faqs } from '@/data/faq'

export default function FAQ() {
  return (
    <section id="faq" className="section scroll-mt-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Answers</span>
            <h2 className="heading-lg mt-4">
              Questions we hear
              <br />
              <span className="text-gradient">before the first call.</span>
            </h2>
            <p className="lead mt-4 max-w-md">
              Straight answers on Medhavya, StockFlow, AI automation, custom software,
              security and support. If yours isn&apos;t here, ask our assistant or book
              a free consultation.
            </p>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('medha:open'))}
                className="group flex w-full items-center gap-3 rounded-xl border border-brand-orange/25 bg-brand-orange/[0.06] p-4 text-left transition-colors hover:border-brand-orange/45 hover:bg-brand-orange/[0.1]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Sparkles size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Ask Medha, our site assistant
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    Instant answers on products, automation, pricing and support
                  </span>
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[color:var(--accent-orange)]">
                  Chat
                </span>
              </button>

              <Link
                href="/book-demo"
                className="group flex w-full items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/25 hover:bg-[var(--surface-hover)]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Mail size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Book a free consultation
                  </span>
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    Tell us what you need. Replies within two business hours.
                  </span>
                </span>
              </Link>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs text-[var(--text-dim)]">
              <Clock size={13} />
              Mon–Fri, 9:00–18:00 IST · English & Hindi
            </p>
          </div>

          <div>
            <Accordion className="border-t border-[var(--border-glass)]">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={index}
                  className="border-b border-[var(--border-glass)]"
                >
                  <AccordionTrigger className="items-center gap-4 py-5 text-left font-display text-[0.98rem] font-semibold leading-snug text-[var(--text-primary)] hover:text-[color:var(--accent-orange)] hover:no-underline sm:text-base [&_[data-slot=accordion-trigger-icon]]:size-4 [&_[data-slot=accordion-trigger-icon]]:text-[var(--text-dim)]">
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-[0.62rem] font-normal tracking-[0.1em] text-[var(--text-dim)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 ps-[2.35rem] text-sm leading-relaxed text-[var(--text-muted)]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--text-muted)]">
                Still weighing options? A free 20-minute consultation usually settles it.
              </p>
              <Link href="/book-demo" className="btn btn-primary btn-sm shrink-0">
                Book a call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
