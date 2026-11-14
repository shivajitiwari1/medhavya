'use client'

import Link from 'next/link'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { pricingTiers } from '@/data/pricing'
import { useDomainLocale } from '@/hooks/useDomainLocale'
import { cn } from '@/lib/utils'

const included = [
  'Discovery call & written scope',
  'Responsive, accessible build',
  'Performance & SEO baseline',
  'Source code ownership',
]

export default function Pricing() {
  const locale = useDomainLocale()
  const isIndia = locale === 'IN'

  return (
    <section id="pricing" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Clear scope.
              <br />
              <span className="text-gradient">No surprise invoices.</span>
            </>
          }
          description="Real ranges based on real projects — not anchored to a fake 90% discount. Every engagement starts with a fixed written scope."
          action={
            <div className="chip !px-3.5 !py-2">
              <span
                className={cn(
                  'size-2 rounded-full',
                  isIndia ? 'bg-[#ff9933]' : 'bg-sky-400'
                )}
              />
              <span className="text-[var(--text-muted)]">
                Showing{' '}
                <span className="font-semibold text-[color:var(--accent-orange)]">
                  {isIndia ? 'INR (₹)' : 'USD ($)'}
                </span>
              </span>
            </div>
          }
        />

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                'relative flex flex-col rounded-2xl border p-6 sm:p-7',
                tier.highlighted
                  ? 'border-brand-orange/40 bg-[linear-gradient(160deg,rgba(249,115,22,0.11),rgba(249,115,22,0.02)_45%,transparent)] shadow-[0_30px_80px_-40px_rgba(249,115,22,0.55)] md:-translate-y-2'
                  : 'border-[var(--border-glass)] bg-[var(--surface)]'
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-brand-orange px-3 py-1 text-[0.63rem] font-bold uppercase tracking-[0.14em] text-white">
                  <Sparkles size={11} />
                  Most chosen
                </div>
              )}

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {tier.name}
                </h3>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                  {tier.highlighted ? 'Best fit' : tier.name === 'Enterprise' ? 'Custom' : 'Entry'}
                </span>
              </div>

              <p className="mt-2 min-h-10 text-sm leading-relaxed text-[var(--text-muted)]">
                {tier.description}
              </p>

              <div className="mt-5 border-y border-[var(--border-glass)] py-5">
                <p className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {isIndia ? tier.priceRange : tier.priceRangeUSD}
                </p>
                <p className="mt-1 text-xs text-[var(--text-dim)]">
                  {tier.name === 'Enterprise'
                    ? 'Scoped per system, milestone based'
                    : 'Fixed project scope · 50/50 payment'}
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-orange/12 text-[color:var(--accent-orange)]">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={`/contact?plan=${encodeURIComponent(tier.name.toLowerCase())}`}
                className={cn(
                  'btn mt-7 w-full',
                  tier.highlighted ? 'btn-primary' : 'btn-ghost'
                )}
              >
                {tier.ctaLabel}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {included.map((item) => (
              <span key={item} className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Check size={12} className="text-[color:var(--accent-orange)]" />
                {item}
              </span>
            ))}
          </div>
          <p className="text-xs text-[var(--text-dim)]">
            Prices exclude applicable taxes. Need retainers?{' '}
            <Link href="/contact" className="font-medium text-[color:var(--accent-orange)] underline-offset-4 hover:underline">
              Ask us
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
