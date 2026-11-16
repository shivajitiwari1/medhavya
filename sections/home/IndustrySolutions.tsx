import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { industrySolutions } from '@/data/solutions'
import { demoHref, interestForIndustrySolution } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function IndustrySolutions() {
  return (
    <section id="solutions" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Industry solutions"
          title={
            <>
              Software Designed
              <br />
              <span className="text-gradient">for Your Industry.</span>
            </>
          }
          description="We start with how your business actually works, then choose or build the right combination of product, automation and custom software."
          action={
            <Link href="/solutions" className="btn btn-ghost btn-sm">
              Explore solutions <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industrySolutions.map((solution) => {
            const Icon = solution.icon
            return (
              <article
                key={solution.id}
                id={solution.slug}
                className="group flex scroll-mt-28 flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="icon-tile size-10 !rounded-lg">
                    <Icon size={16} />
                  </span>
                  <span
                    className={cn(
                      'rounded-full border px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.08em]',
                      solution.availability === 'early-access'
                        ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                        : 'border-[var(--border-glass)] bg-[var(--bg-primary)]/40 text-[var(--text-dim)]'
                    )}
                  >
                    {solution.availabilityLabel}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {solution.name}
                </h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                  {solution.description}
                </p>

                <div className="mt-4">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    Common problems
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {solution.problems.slice(0, 2).map((problem) => (
                      <li key={problem} className="flex items-start gap-2 text-[0.73rem] leading-relaxed text-[var(--text-muted)]">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-orange" />
                        {problem}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    How Medhavya helps
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {solution.howWeHelp.slice(0, 2).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[0.73rem] leading-relaxed text-[var(--text-muted)]">
                        <Check size={10} className="mt-1 shrink-0 text-[color:var(--accent-orange)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {solution.relevantProducts.map((product) => (
                    <span key={product} className="chip !text-[0.58rem]">
                      {product}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-4">
                  <Link
                    href={`/solutions#${solution.slug}`}
                    className="text-[0.72rem] font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                  >
                    Solution details
                  </Link>
                  <Link
                    href={demoHref(interestForIndustrySolution(solution.slug))}
                    className="inline-flex items-center gap-1 text-[0.72rem] font-semibold text-[color:var(--accent-orange)]"
                  >
                    Request a Demo <ArrowRight size={12} />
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
