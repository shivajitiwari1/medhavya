'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '@/data/services'

const proofPoints = [
  'Fixed written scope',
  'Weekly demos',
  'Source code ownership',
  'Global delivery',
]

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] grid-lines"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 size-[28rem] -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[110px]"
      />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-3xl"
        >
          <span className="eyebrow">What we offer</span>
          <h1 className="heading-xl mt-5">
            Eight capabilities.
            <br />
            <span className="text-gradient">One accountable team.</span>
          </h1>
          <p className="lead mt-5 max-w-2xl">
            Strategy, design, engineering and AI under one roof — so you are not
            coordinating three vendors to ship one product. Start with a service
            below or bring us the messy, cross-functional problem.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Scope your project <ArrowRight size={15} />
            </Link>
            <Link href="/portfolio" className="btn btn-ghost">
              See live work
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {proofPoints.map((point) => (
              <span
                key={point}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]"
              >
                <Check size={12} className="text-[color:var(--accent-orange)]" />
                {point}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-2 border-t border-[var(--border-glass)] pt-5">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="chip !px-3 !py-1.5 transition-colors hover:border-brand-orange/35 hover:text-[color:var(--accent-orange)]"
              >
                <Icon size={12} />
                {service.title}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
