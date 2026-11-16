import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { automationServices } from '@/data/automation'
import { automationPricing } from '@/data/pricing'
import { demoHref } from '@/lib/site'

export default function AIAutomation() {
  return (
    <section id="ai-automation" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="AI automation"
          title={
            <>
              Let AI Handle
              <br />
              <span className="text-gradient">Repetitive Business Work.</span>
            </>
          }
          description="Start with one clearly defined workflow. We connect approved AI assistance to the channels and systems your team already uses — with a human in control."
          action={
            <Link href={demoHref('AI automation')} className="btn btn-primary btn-sm">
              Automate Your Business <ArrowRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-2">
          {automationServices.map((service) => {
            const Icon = service.icon
            const pricing = automationPricing.find((item) => item.id === service.id)
            return (
              <article
                key={service.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="icon-tile">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                        {service.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {service.name}
                      </h3>
                    </div>
                  </div>
                  {pricing && (
                    <span className="shrink-0 text-right">
                      <span className="block font-mono text-[0.55rem] uppercase tracking-wider text-[var(--text-dim)]">
                        Setup from
                      </span>
                      <span className="font-display text-sm font-semibold text-[color:var(--accent-orange)]">
                        ₹{pricing.setupFrom.toLocaleString('en-IN')}
                      </span>
                    </span>
                  )}
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/35 p-3.5">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                      The problem
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                      {service.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-brand-orange/15 bg-brand-orange/[0.05] p-3.5">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-orange-300/80">
                      Our solution
                    </p>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                      {service.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    Key benefits
                  </p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {service.benefits.slice(0, 4).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-[0.76rem] text-[var(--text-muted)]">
                        <Check size={11} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                  <Link href={demoHref(service.name)} className="btn btn-primary btn-sm flex-1">
                    Get Started <ArrowRight size={13} />
                  </Link>
                  <Link href={`/ai-automation/${service.slug}`} className="btn btn-ghost btn-sm flex-1">
                    How it works <ArrowUpRight size={13} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-brand-orange/20 bg-[linear-gradient(120deg,rgba(249,115,22,0.1),rgba(30,58,95,0.12))] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]">
              <Sparkles size={16} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Not sure what to automate first?
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                We map the workflow, identify the repetitive step and recommend one
                practical starting point before building anything.
              </p>
            </div>
          </div>
          <Link href="/ai-automation" className="btn btn-ghost btn-sm shrink-0">
            Explore AI automation <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
