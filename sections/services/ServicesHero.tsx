import Link from 'next/link'
import { Check } from 'lucide-react'
import { services } from '@/data/services'

const proofPoints = [
  'Fixed written scope',
  'Weekly demos',
  'Source code ownership',
  'Global delivery',
]

export default function ServicesHero() {
  return (
    <section className="page-intro relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] grid-lines"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 size-[28rem] -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[110px]"
      />

      <div className="container-page relative">
        <div className="max-w-3xl">
          <span className="eyebrow">Medhavya services</span>
          <h1 className="heading-xl mt-5">
            Software engineering and AI services
          </h1>
          <p className="lead mt-5 max-w-2xl">
            Explore web development, business systems, AI automation and integrations.
            Share your requirements to scope a project across these services.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Scope your project
            </Link>
            <Link href="/portfolio" className="btn btn-ghost">
              See live work
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 sm:mt-6">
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
        </div>

        <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-glass)] pt-4 sm:mt-6">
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
