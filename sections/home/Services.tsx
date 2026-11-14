'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import SectionHeading from '@/components/SectionHeading'
import { cn } from '@/lib/utils'

export default function ServicesSection() {
  return (
    <section className="section relative overflow-hidden border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div
        className="pointer-events-none absolute -left-32 top-0 size-[28rem] rounded-full bg-brand-orange/6 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 size-[22rem] rounded-full bg-[#1e3a5f]/30 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Services built for
              <br />
              <span className="text-gradient">real outcomes.</span>
            </>
          }
          description="Eight focused capabilities, one senior team. Strategy, design, engineering and AI under one roof — from first sketch to production scale."
          action={
            <Link href="/services" className="btn btn-ghost btn-sm">
              All services <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const featured = index < 2

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.05 }}
                className={featured ? 'sm:col-span-2 lg:col-span-3' : 'sm:col-span-1 lg:col-span-2'}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className={cn(
                    'card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-6 sm:p-7',
                    featured && 'bg-[var(--bg-elevated)]/70'
                  )}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  {featured && (
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-brand-orange/10 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative mb-5 flex items-start justify-between gap-4">
                    <span className="icon-tile">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-[0.62rem] tracking-[0.14em] text-[var(--text-dim)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3
                    className={cn(
                      'relative font-display font-semibold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]',
                      featured ? 'text-xl sm:text-[1.35rem]' : 'text-lg'
                    )}
                  >
                    {service.title}
                  </h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {featured ? service.description : service.shortDesc}
                  </p>

                  <ul className={cn('relative mt-5 flex flex-wrap gap-1.5', !featured && 'mt-4')}>
                    {(featured ? service.benefits.slice(0, 3) : service.benefits.slice(0, 2)).map(
                      (benefit) => (
                        <li key={benefit} className="chip">
                          {benefit}
                        </li>
                      )
                    )}
                  </ul>

                  <div className="relative mt-auto flex items-center justify-between pt-6">
                    <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-[var(--text-dim)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                      Explore service
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                    <span className="inline-flex size-8 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-brand-orange/40 group-hover:bg-brand-orange/10 group-hover:text-[color:var(--accent-orange)]">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:p-6">
          <p className="max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
            Not sure which service fits? Tell us the outcome you need — we’ll map the right
            approach on a free discovery call.
          </p>
          <Link href="/contact" className="btn btn-primary btn-sm shrink-0">
            Get a recommendation <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
