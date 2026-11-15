import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { technologies } from '@/data/tech'

function TechPill({ name, short, group }: { name: string; short: string; group: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] py-2.5 pl-2.5 pr-5">
      <span className="flex size-8 items-center justify-center rounded-lg border border-brand-orange/15 bg-brand-orange/8 font-mono text-[0.68rem] font-bold uppercase text-[color:var(--accent-orange)]">
        {short}
      </span>
      <span>
        <span className="block text-[0.8rem] font-medium text-[var(--text-primary)]">{name}</span>
        <span className="block font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
          {group}
        </span>
      </span>
    </div>
  )
}

export default function TechStack() {
  const half = Math.ceil(technologies.length / 2)
  const firstRow = technologies.slice(0, half)
  const secondRow = technologies.slice(half)

  return (
    <section className="section overflow-hidden border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <span className="eyebrow">Our toolkit</span>
            <h2 className="heading-lg mt-4">
              Modern by default.
              <br />
              <span className="text-gradient">Proven where it counts.</span>
            </h2>
          </div>
          <div className="max-w-sm sm:text-right">
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              We pick boring, battle-tested technology for the foundation — then apply the
              newest tools where they create a real advantage.
            </p>
            <Link href="/services/nextjs-development" className="link-arrow mt-4 inline-flex">
              How we build <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <div className="marquee-mask mt-12 space-y-3 overflow-hidden">
        <div className="flex w-max animate-marquee gap-3">
          {[...firstRow, ...firstRow].map((tech, index) => (
            <TechPill key={`${tech.name}-${index}`} {...tech} />
          ))}
        </div>
        <div className="flex w-max animate-marquee-reverse gap-3">
          {[...secondRow, ...secondRow].map((tech, index) => (
            <TechPill key={`${tech.name}-${index}`} {...tech} />
          ))}
        </div>
      </div>
    </section>
  )
}
