import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Info,
  Receipt,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import {
  automationPricing,
  customDevelopmentPricing,
  pricingDisclaimer,
  stockflowPlans,
  stockflowPricingNote,
  supportNote,
} from '@/data/pricing'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { demoHref, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Pricing — StockFlow Plans, AI Automation & Custom Software',
  description:
    'Transparent starting prices for Medhavya StockFlow, AI automation implementation and custom ERP, CRM or web application development. Support and third-party charges shown separately.',
  path: '/pricing',
  keywords: [
    'StockFlow pricing',
    'inventory software pricing India',
    'AI automation pricing',
    'WhatsApp automation cost',
    'custom software development pricing',
    'ERP development cost',
  ],
})

const pricingFaqs = [
  {
    question: 'Are these final prices?',
    answer:
      'No. The figures shown are starting points or proposed launch prices. Final pricing depends on the workflow, number of users, integrations, data migration and support scope. We confirm the commercial scope in writing before work starts.',
  },
  {
    question: 'Can I pay for StockFlow online?',
    answer:
      'Not yet. This website does not have self-serve checkout or automatic subscription billing. StockFlow early-access onboarding, plan selection and invoicing are handled manually with the team. Any future online billing will only appear after it has been implemented and tested.',
  },
  {
    question: 'What is included in monthly support?',
    answer:
      'Monthly support covers monitoring, maintenance, small improvements and support requests within an agreed scope. It does not include third-party platform, message, AI usage or hosting charges, and it does not include large new features unless separately scoped.',
  },
  {
    question: 'Which third-party costs are extra?',
    answer:
      'Depending on the workflow, you may pay separately for WhatsApp Business API access and message fees, AI model usage, OCR or document-processing usage, email or SMS delivery, CRM subscriptions, hosting and storage. These are billed at the provider rate or on your own provider account.',
  },
  {
    question: 'Do you charge in USD for international clients?',
    answer:
      'Yes. International projects can be quoted in USD. The INR ranges shown are indicative equivalents for comparison. Taxes, bank charges and provider fees may be additional, and the final currency and payment schedule are stated in the proposal.',
  },
  {
    question: 'What happens if the scope changes?',
    answer:
      'Small clarifications are handled within the agreed revision rounds. A new module, integration or workflow is documented as a change request with its own price and timeline before work begins. We do not add surprise charges to an agreed scope.',
  },
]

const customNotes = [
  'Written scope and fixed project price',
  'Milestone or staged payments',
  'Source code ownership on final payment',
  'Support window included, then optional retainer',
]

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Pricing', path: '/pricing' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(pricingFaqs)) }}
      />

      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Clear starting points.
            <br />
            <span className="text-gradient">No surprise invoices.</span>
          </>
        }
        description="Subscriptions, implementation work and custom development are priced separately, so you can compare like with like. Every number is a starting point, not a hidden final quote."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Pricing' }]}
        actions={
          <>
            <Link href={demoHref()} className="btn btn-primary">
              Book a Free Consultation <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Ask a pricing question <ArrowUpRight size={14} />
            </Link>
          </>
        }
      >
        <div className="flex flex-wrap gap-2">
          <a href="#stockflow" className="chip !px-3 !py-1.5 hover:border-brand-orange/35">
            <Boxes size={12} /> StockFlow plans
          </a>
          <a href="#automation" className="chip !px-3 !py-1.5 hover:border-brand-orange/35">
            <Workflow size={12} /> AI automation
          </a>
          <a href="#custom" className="chip !px-3 !py-1.5 hover:border-brand-orange/35">
            <Sparkles size={12} /> Custom software
          </a>
          <a href="#charges" className="chip !px-3 !py-1.5 hover:border-brand-orange/35">
            <Receipt size={12} /> Support & charges
          </a>
        </div>
      </PageHero>

      <section
        id="stockflow"
        className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]"
      >
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">A. SaaS subscription</span>
            <h2 className="heading-lg mt-4">
              Medhavya StockFlow
              <br />
              <span className="text-gradient">inventory plans.</span>
            </h2>
            <p className="lead mt-4">
              For teams replacing spreadsheets with one structured inventory workspace.
              Early-access onboarding is reviewed manually.
            </p>
          </div>

          <div className="grid items-stretch gap-4 md:grid-cols-3">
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
                  <span className="absolute -top-3 left-5 inline-flex items-center gap-1 rounded-full bg-brand-orange px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.1em] text-white">
                    <Sparkles size={9} /> {plan.badge}
                  </span>
                )}
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {plan.name}
                  </h3>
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
                    <span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">
                      /month
                    </span>
                  </p>
                  <p className="mt-1 text-[0.68rem] text-[var(--text-dim)]">
                    {plan.userLimit} · proposed launch price
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[0.78rem] text-[var(--text-muted)]"
                    >
                      <Check
                        size={11}
                        className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={demoHref('Medhavya StockFlow')}
                  className={cn(
                    'btn mt-5 w-full',
                    plan.highlighted ? 'btn-primary' : 'btn-ghost'
                  )}
                >
                  {plan.ctaLabel} <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
            <Info
              size={14}
              className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
            />
            {stockflowPricingNote}
          </p>
        </div>
      </section>

      <section id="automation" className="section scroll-mt-24">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">B. AI automation</span>
            <h2 className="heading-lg mt-4">
              Implementation,
              <br />
              <span className="text-gradient">then optional support.</span>
            </h2>
            <p className="lead mt-4">
              Setup is a one-time implementation fee. Monthly support is optional and
              separate. Provider usage is always shown separately.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]">
            <div className="hidden grid-cols-[1.2fr_0.7fr_0.7fr_1.1fr] gap-4 border-b border-[var(--border-glass)] px-5 py-3 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--text-dim)] md:grid">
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
                  <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </div>
                <div>
                  <span className="font-display text-base font-semibold text-[color:var(--accent-orange)]">
                    ₹{item.setupFrom.toLocaleString('en-IN')}
                  </span>
                  <p className="font-mono text-[0.52rem] uppercase tracking-wider text-[var(--text-dim)]">
                    one-time
                  </p>
                </div>
                <div>
                  <span className="font-display text-base font-semibold text-[var(--text-primary)]">
                    ₹{item.monthlySupportFrom.toLocaleString('en-IN')}
                  </span>
                  <p className="font-mono text-[0.52rem] uppercase tracking-wider text-[var(--text-dim)]">
                    /month
                  </p>
                </div>
                <p className="text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                  {item.thirdPartyNote}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3">
              <p className="flex items-center gap-2 text-[0.72rem] font-semibold text-[var(--text-primary)]">
                <ShieldCheck
                  size={13}
                  className="text-[color:var(--accent-orange)]"
                />
                What support covers
              </p>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                {supportNote}
              </p>
            </div>
            <div className="rounded-xl border border-brand-orange/20 bg-brand-orange/[0.05] px-4 py-3">
              <p className="flex items-center gap-2 text-[0.72rem] font-semibold text-[var(--text-primary)]">
                <Info size={13} className="text-[color:var(--accent-orange)]" />
                Not sure which workflow first?
              </p>
              <p className="mt-1.5 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                A free workflow review identifies the repetitive step with the clearest
                operational benefit. We will say when automation is not worth it.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link href={demoHref('AI automation')} className="btn btn-primary">
              Discuss your automation <ArrowRight size={14} />
            </Link>
            <Link href="/ai-automation" className="btn btn-ghost">
              How automation works <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="custom"
        className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]"
      >
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">C. Custom software</span>
            <h2 className="heading-lg mt-4">
              ERP, CRM and web
              <br />
              <span className="text-gradient">application projects.</span>
            </h2>
            <p className="lead mt-4">
              These are one-time project ranges, not monthly subscriptions. Final pricing
              follows a written scope, not a feature wishlist.
            </p>
          </div>

          <div className="grid items-stretch gap-4 md:grid-cols-3">
            {customDevelopmentPricing.map((tier) => (
              <div
                key={tier.name}
                className={cn(
                  'flex flex-col rounded-2xl border p-5 sm:p-6',
                  tier.highlighted
                    ? 'border-brand-orange/35 bg-brand-orange/[0.04]'
                    : 'border-[var(--border-glass)] bg-[var(--surface)]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {tier.name}
                  </h3>
                  <span className="chip !text-[0.55rem]">Project</span>
                </div>
                <p className="mt-3 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {tier.priceRange}
                </p>
                <p className="mt-1 text-[0.68rem] text-[var(--text-dim)]">
                  approx. {tier.priceRangeUSD}
                </p>
                <p className="mt-2 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                  {tier.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[0.74rem] text-[var(--text-muted)]"
                    >
                      <Check
                        size={10}
                        className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={demoHref('Custom software development')}
                  className={cn(
                    'btn mt-5 w-full btn-sm',
                    tier.highlighted ? 'btn-primary' : 'btn-ghost'
                  )}
                >
                  {tier.ctaLabel} <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {customNotes.map((note) => (
              <span
                key={note}
                className="inline-flex items-start gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-3.5 py-3 text-[0.72rem] leading-relaxed text-[var(--text-muted)]"
              >
                <Check
                  size={11}
                  className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
                />
                {note}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="charges" className="section scroll-mt-24">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <span className="eyebrow">Support & charges</span>
              <h2 className="heading-lg mt-4">
                What is included,
                <br />
                <span className="text-gradient">and what is separate.</span>
              </h2>
              <p className="lead mt-4">
                We would rather show a smaller number with clear exclusions than a
                bundled quote that hides provider costs.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <a
                  href={whatsappUrl('Hi Medhavya! I have a pricing question.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  Ask on WhatsApp
                </a>
                <Link href="/book-demo" className="btn btn-primary btn-sm">
                  Book a pricing call <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]">
              {[
                {
                  title: 'Included in a project or support scope',
                  tone: 'emerald',
                  items: [
                    'Discovery, workflow mapping and written scope',
                    'Configuration or development work in the agreed scope',
                    'Testing, launch support and handover',
                    'Monitoring, maintenance and small improvements during support',
                  ],
                },
                {
                  title: 'Always separate',
                  tone: 'orange',
                  items: [
                    'WhatsApp Business API, message and provider fees',
                    'AI model, OCR and document-processing usage',
                    'Email, SMS, CRM and automation platform subscriptions',
                    'Hosting, domain, storage and third-party licences',
                    'Applicable taxes and bank or transfer charges',
                  ],
                },
              ].map((group) => (
                <div
                  key={group.title}
                  className="border-b border-[var(--border-glass)] px-5 py-5 last:border-0"
                >
                  <p
                    className={cn(
                      'font-mono text-[0.58rem] uppercase tracking-[0.14em]',
                      group.tone === 'emerald'
                        ? 'text-emerald-400'
                        : 'text-orange-300'
                    )}
                  >
                    {group.title}
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-[var(--text-muted)]"
                      >
                        <span
                          className={cn(
                            'mt-1.5 size-1 shrink-0 rounded-full',
                            group.tone === 'emerald'
                              ? 'bg-emerald-400'
                              : 'bg-brand-orange'
                          )}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.045] p-5 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <Info
                size={16}
                className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]"
              />
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Pricing disclaimer
                </p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                  {pricingDisclaimer}
                </p>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-[var(--text-dim)]">
                  No online checkout or subscription payment is active on this website.
                  Invoices and payment schedules are agreed directly with the team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={pricingFaqs}
        eyebrow="Pricing answers"
        title={
          <>
            Pricing questions,
            <br />
            <span className="text-gradient">without the fine print.</span>
          </>
        }
        description="Final quotes, billing, support and third-party costs explained before you commit."
      />

      <ContactCTA />
    </>
  )
}
