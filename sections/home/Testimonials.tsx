'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { testimonials } from '@/data/testimonials'
import { cn } from '@/lib/utils'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const total = testimonials.length
  const active = testimonials[index]

  const go = useCallback(
    (direction: 1 | -1) => {
      setIndex((current) => (current + direction + total) % total)
    },
    [total]
  )

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % total)
    }, 9000)
    return () => window.clearInterval(timer)
  }, [paused, total])

  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow="Client words"
          title={
            <>
              Relationships built on
              <br />
              <span className="text-gradient">shipped work.</span>
            </>
          }
          description="Genuine feedback from long-term clients across photography, residential construction and e-commerce. Industry and project context is shown where verified."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="btn btn-ghost btn-sm size-10 !p-0"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="btn btn-ghost btn-sm size-10 !p-0"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          }
        />

        <div
          className="grid gap-4 lg:grid-cols-[1.45fr_0.55fr]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') go(-1)
            if (event.key === 'ArrowRight') go(1)
          }}
        >
          <div className="surface-strong relative flex flex-col overflow-hidden p-6 sm:min-h-[24rem] sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-brand-orange/10 blur-[90px]"
            />
            <Quote
              aria-hidden="true"
              className="relative size-9 rotate-180 text-brand-orange/45 sm:size-11"
            />

            <div className="relative flex-1" aria-live="polite">
              <AnimatePresence initial={false} mode="wait">
                <motion.figure
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col"
                >
                  <div className="mt-5 flex items-center gap-1" role="img" aria-label={`${active.rating} out of 5 stars`}>
                    {Array.from({ length: active.rating }).map((_, star) => (
                      <Star key={star} size={14} className="fill-brand-orange text-brand-orange" />
                    ))}
                  </div>

                  <blockquote className="mt-5 max-w-3xl font-display text-xl font-medium leading-[1.55] tracking-[-0.01em] text-[var(--text-primary)] sm:text-2xl sm:leading-[1.5]">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>

                  <figcaption className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                    {active.imageUrl ? (
                      <Image
                        src={active.imageUrl}
                        alt={active.author}
                        width={52}
                        height={52}
                        className="size-13 rounded-full border border-[var(--border-glass)] object-cover"
                      />
                    ) : (
                      <span className="flex size-13 items-center justify-center rounded-full bg-brand-orange/15 font-display text-lg font-bold text-[color:var(--accent-orange)]">
                        {active.author
                          .split(' ')
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 2)}
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{active.author}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {active.role} · {active.company}
                      </p>
                    </div>
                    <div className="ms-auto flex flex-wrap items-center gap-2">
                      {active.industry && <span className="chip">{active.industry}</span>}
                      {active.project && <span className="chip">{active.project}</span>}
                      {active.duration && (
                        <span className="chip border-brand-orange/25 text-[color:var(--accent-orange)]">
                          {active.duration}
                        </span>
                      )}
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-[var(--border-glass)] pt-4">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1" role="group" aria-label="Choose a testimonial">
                {testimonials.map((testimonial, dotIndex) => (
                  <button
                    key={testimonial.id}
                    type="button"
                    aria-pressed={dotIndex === index}
                    aria-label={`Testimonial from ${testimonial.author}`}
                    onClick={() => setIndex(dotIndex)}
                    className="grid min-h-6 min-w-6 place-items-center rounded-md"
                  >
                    <span aria-hidden="true" className={cn(
                      'h-1.5 rounded-full transition-colors',
                      dotIndex === index ? 'w-5 bg-brand-orange' : 'w-2.5 bg-[var(--text-dim)]',
                    )} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {testimonials.map((testimonial, clientIndex) => {
              const isActive = clientIndex === index
              return (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setIndex(clientIndex)}
                  aria-pressed={isActive}
                  className={cn(
                    'group flex flex-1 items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-300 sm:p-4',
                    isActive
                      ? 'border-brand-orange/35 bg-brand-orange/[0.07] shadow-[0_18px_40px_-30px_rgba(249,115,22,0.8)]'
                      : 'border-[var(--border-glass)] bg-[var(--surface)] hover:border-brand-orange/20 hover:bg-[var(--surface-hover)]'
                  )}
                >
                  {testimonial.imageUrl ? (
                    <Image
                      src={testimonial.imageUrl}
                      alt=""
                      width={44}
                      height={44}
                      className={cn(
                        'size-11 rounded-full border object-cover transition-opacity',
                        isActive ? 'border-brand-orange/40' : 'border-[var(--border-glass)] opacity-80'
                      )}
                    />
                  ) : (
                    <span className="flex size-11 items-center justify-center rounded-full bg-brand-orange/15 text-sm font-bold text-[color:var(--accent-orange)]">
                      {testimonial.author[0]}
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block truncate text-sm font-semibold transition-colors',
                        isActive
                          ? 'text-[color:var(--accent-orange)]'
                          : 'text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]'
                      )}
                    >
                      {testimonial.author}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-[var(--text-muted)]">
                      {testimonial.role}
                    </span>
                  </span>
                  <ArrowRight
                    size={14}
                    className={cn(
                      'shrink-0 transition-all duration-300',
                      isActive
                        ? 'translate-x-0 text-[color:var(--accent-orange)] opacity-100'
                        : '-translate-x-1 text-[var(--text-dim)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    )}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
