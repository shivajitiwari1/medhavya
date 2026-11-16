import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { services } from '@/data/services'

export default function ServicesGrid() {
  return (
    <section className="section pt-2 sm:pt-4">
      <div className="container-page">
        <SectionHeading
          eyebrow="Service catalogue"
          title={
            <>
              Pick a starting point.
              <br />
              <span className="text-gradient">We&apos;ll shape the rest.</span>
            </>
          }
          description="Every engagement is scoped around an outcome — a launch, a migration, an automation, or a system your team stops fighting."
          action={
            <span className="chip">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Scoped in writing before work starts
            </span>
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={service.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-brand-orange/30 hover:bg-[var(--surface-hover)] sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 size-44 rounded-full bg-brand-orange/0 blur-[60px] transition-colors duration-500 group-hover:bg-brand-orange/10"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="icon-tile size-12">
                    <Icon size={22} />
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-[0.14em] text-[var(--text-dim)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-xl font-semibold text-[var(--text-primary)]">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors group-hover:text-[color:var(--accent-orange)]"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]"
                    >
                      <Check
                        size={12}
                        className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--border-glass)] pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="link-arrow"
                  >
                    Explore {service.title.toLowerCase()}
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                  >
                    Get a quote
                    <ArrowUpRight size={12} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
