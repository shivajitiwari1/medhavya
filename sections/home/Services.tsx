'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import SectionHeading from '@/components/SectionHeading'

export default function ServicesSection() {
  return (
    <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Services built for
              <br />
              <span className="text-gradient">real outcomes.</span>
            </>
          }
          description="Eight focused capabilities, one senior team. We plug into your business and own the outcome — from first sketch to production scale."
          action={
            <Link href="/services" className="btn btn-ghost btn-sm">
              All services <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 lg:grid-cols-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const featured = index < 2

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
                className={featured ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-6 sm:p-7"
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="mb-6 flex items-start justify-between">
                    <span className="icon-tile">
                      <Icon size={20} />
                    </span>
                    <span className="font-mono text-[0.65rem] text-[var(--text-dim)]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                    {featured ? service.description : service.shortDesc}
                  </p>

                  {featured && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {service.benefits.slice(0, 3).map((benefit) => (
                        <li key={benefit} className="chip">
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="link-arrow opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      Explore service
                    </span>
                    <span className="ml-auto inline-flex size-8 items-center justify-center rounded-full border border-[var(--border-glass)] text-[var(--text-muted)] transition-all duration-300 group-hover:border-brand-orange/40 group-hover:text-[color:var(--accent-orange)]">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
