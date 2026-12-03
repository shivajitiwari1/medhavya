import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Info,
  Sparkles,
  Workflow,
} from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import {
  automationPricing,
  customDevelopmentPricing,
  pricingDisclaimer,
  stockflowPlans,
  stockflowPricingNote,
  supportNote,
} from '@/data/pricing'
import { demoHref } from '@/lib/site'
import { cn } from '@/lib/utils'

function CategoryHeader({
  label,
  title,
  description,
  icon: Icon,
}: {
  label: string
  title: string
  description: string
  icon: typeof Boxes
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--border-glass)] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
          <Icon size={12} className="text-[color:var(--accent-orange)]" />
          {label}
        </span>
        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          {description}
        </p>
      </div>
    </div>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Clear starting points.
              <br />
              <span className="text-gradient">Scope confirmed in writing.</span>
            </>
          }
          description="Subscriptions, implementation projects and custom development are priced separately so you can compare like with like."
          action={
            <Link href="/pricing" className="btn btn-ghost btn-sm">
              Full pricing details <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="space-y-12">
          <div>
            <CategoryHeader
              label="A. SaaS subscription pricing"
              title="Medhavya StockFlow"
              description="Inventory management plans for teams moving beyond spreadsheets. Early-access onboarding is confirmed manually."
              icon={Boxes}
            />

            <div className="mt-5 grid items-stretch gap-4 md:grid-cols-3">
              {stockflowPlans.map((plan) => (
                <div
                  key={plan.id}
                  className={cn(
                    'relative flex flex-col rounded-2xl border p-5 sm:p-6',
                    plan.highlighted
                      ? 'border-brand-orange/40 bg-[linear-gradient(160deg,rgba(249,115,22,0.1),rgba(249,115,22,0.02)_45%,transparent)] shadow-[0_30px_80px_-40px_rgba(249,115,22,0.55)]'
                      : 'border-[var(--border-glass)] bg-[var(--surface)]'
                  )}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-brand-orange px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-[#210d04]">
                      <Sparkles size={9} /> {plan.badge}
                    </span>
                  )}
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {plan.name}
                    </h4>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                      Early access
                    </span>
                  </div>
                  <p className="mt-1.5 min-h-10 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                    {plan.description}
                  </p>
                  <div className="mt-4 border-y border-[var(--border-glass)] py-4">
                    <p className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      ₹{plan.monthlyPrice.toLocaleString('en-IN')}
                      <span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">/month</span>
                    </p>
                    <p className="mt-1 text-[0.68rem] text-[var(--text-dim)]">
                      {plan.userLimit} · manual early-access onboarding
                    </p>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[0.78rem] text-[var(--text-muted)]">
                        <Check size={11} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={demoHref('Medhavya StockFlow')}
                    className={cn('btn mt-5 w-full', plan.highlighted ? 'btn-primary' : 'btn-ghost')}
                  >
                    {plan.ctaLabel} <ArrowRight size={13} />
                  </Link>
                </div>
              ))}
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
              <Info size={13} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
              {stockflowPricingNote}
            </p>
          </div>

          <div>
            <CategoryHeader
              label="B. AI automation pricing"
              title="Implementation + monthly support"
              description="Setup and support are shown separately from third-party usage. Final scope follows a workflow review."
              icon={Workflow}
            />

            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]">
              <div className="hidden grid-cols-[1.2fr_0.7fr_0.7fr_1.1fr] gap-4 border-b border-[var(--border-glass)] px-5 py-3 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text-dim)] md:grid">
                <span>Automation</span>
                <span>Setup from</span>
                <span>Support from</span>
                <span>Third-party charges</span>
              </div>
              {automationPricing.map((item) => (
                <div
                  key={item.id}
                  className="grid gap-3 border-b border-[var(--border-glass)] px-5 py-4 last:border-0 md:grid-cols-[1.2fr_0.7fr_0.7fr_1.1fr] md:items-start md:gap-4"
                >
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {item.name}
                    </h4>
                    <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                  <div>
                    <span className="font-display text-base font-semibold text-[color:var(--accent-orange)]">
                      ₹{item.setupFrom.toLocaleString('en-IN')}
                    </span>
                    <p className="font-mono text-[0.52rem] uppercase tracking-wider text-[var(--text-dim)]">one-time</p>
                  </div>
                  <div>
                    <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                      ₹{item.monthlySupportFrom.toLocaleString('en-IN')}
                    </span>
                    <p className="font-mono text-[0.52rem] uppercase tracking-wider text-[var(--text-dim)]">/month</p>
                  </div>
                  <p className="text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                    {item.thirdPartyNote}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                {supportNote}
              </p>
              <Link href={demoHref('AI automation')} className="btn btn-primary btn-sm shrink-0">
                Discuss automation <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div>
            <CategoryHeader
              label="C. Custom software development"
              title="One-time project pricing"
              description="For custom ERP, CRM and web applications. These are project ranges, not monthly SaaS subscriptions."
              icon={Sparkles}
            />

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {customDevelopmentPricing.map((tier) => (
                <div
                  key={tier.name}
                  className={cn(
                    'flex flex-col rounded-2xl border p-5',
                    tier.highlighted
                      ? 'border-brand-orange/35 bg-brand-orange/[0.04]'
                      : 'border-[var(--border-glass)] bg-[var(--surface)]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {tier.name}
                    </h4>
                    <span className="chip !text-[0.55rem]">Project</span>
                  </div>
                  <p className="mt-2 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                    {tier.priceRange}
                  </p>
                  <p className="mt-1.5 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                    {tier.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {tier.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[0.72rem] text-[var(--text-muted)]">
                        <Check size={10} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact?service=custom-software"
                    className={cn('btn mt-5 w-full btn-sm', tier.highlighted ? 'btn-primary' : 'btn-ghost')}
                  >
                    {tier.ctaLabel} <ArrowUpRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-9 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.045] p-5 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            <Info size={16} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">Pricing disclaimer</p>
              <p className="mt-1 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                {pricingDisclaimer}
              </p>
              <p className="mt-2 text-[0.7rem] leading-relaxed text-[var(--text-dim)]">
                International projects can be quoted in USD. No online checkout or
                subscription payment is active on this website.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
