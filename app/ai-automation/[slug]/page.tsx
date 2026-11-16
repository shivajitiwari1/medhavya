import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import ProductPreview from '@/components/ProductPreview'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { automationServices, getAutomationService } from '@/data/automation'
import { automationPricing, pricingDisclaimer, supportNote } from '@/data/pricing'
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from '@/lib/seo'
import { demoHref, whatsappUrl } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return automationServices.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = getAutomationService(slug)
  if (!service) return {}

  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/ai-automation/${service.slug}`,
    keywords: [
      service.name,
      service.category,
      ...service.benefits.slice(0, 3),
      'AI automation services',
      'Medhavya',
    ],
  })
}

const implementationSteps = [
  {
    title: 'Map the workflow',
    description:
      'We document the current channel, handoffs, repeated questions and the point where a person must decide.',
  },
  {
    title: 'Approve the content and rules',
    description:
      'You review the answers, qualification questions, escalation triggers and privacy wording before launch.',
  },
  {
    title: 'Connect and configure',
    description:
      'We configure the approved tools, connect available APIs and build the handover into email, CRM or another agreed destination.',
  },
  {
    title: 'Test and hand over',
    description:
      'Representative scenarios are tested, the team is briefed and the support scope is confirmed in writing.',
  },
]

export default async function AutomationServicePage({ params }: Props) {
  const { slug } = await params
  const service = getAutomationService(slug)
  if (!service) notFound()

  const pricing = automationPricing.find((item) => item.id === service.id)
  const Icon = service.icon
  const previewVariant =
    service.id === 'document-automation' ? 'document-ai' : 'lead-assistant'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: service.name,
              description: service.metaDescription,
              path: `/ai-automation/${service.slug}`,
              category: service.category,
              offers: pricing
                ? [
                    {
                      name: 'Implementation',
                      price: pricing.setupFrom,
                      description: `Monthly support from ₹${pricing.monthlySupportFrom.toLocaleString('en-IN')}. ${pricing.thirdPartyNote}`,
                    },
                  ]
                : undefined,
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'AI Automation', path: '/ai-automation' },
              { name: service.shortName, path: `/ai-automation/${service.slug}` },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(service.faqs)) }}
      />

      <section className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-[30rem] grid-lines" />
          <div className="absolute -left-32 top-20 size-[26rem] rounded-full bg-brand-orange/10 blur-[120px]" />
          <div className="absolute -right-32 top-28 size-[28rem] rounded-full bg-[#1e3a5f]/35 blur-[130px]" />
        </div>

        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-[var(--text-dim)]">
            <Link href="/" className="hover:text-[color:var(--accent-orange)]">Home</Link>
            <span>/</span>
            <Link href="/ai-automation" className="hover:text-[color:var(--accent-orange)]">AI Automation</Link>
            <span>/</span>
            <span className="text-[var(--text-muted)]" aria-current="page">{service.shortName}</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
            <div>
              <span className="chip !text-[0.6rem]">{service.category}</span>
              <div className="mt-5 flex items-center gap-3">
                <span className="icon-tile">
                  <Icon size={20} />
                </span>
                <h1 className="font-display text-[clamp(2.2rem,4.8vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)]">
                  {service.name}
                </h1>
              </div>
              <p className="lead mt-5 max-w-xl">{service.description}</p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link href={demoHref(service.name)} className="btn btn-primary">
                  Get Started <ArrowRight size={15} />
                </Link>
                <a
                  href={whatsappUrl(`Hi Medhavya! I'd like to discuss ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <MessageCircle size={15} className="text-emerald-500" />
                  WhatsApp us
                </a>
              </div>

              {pricing && (
                <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 border-t border-[var(--border-glass)] pt-5">
                  <div>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Setup from</p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[color:var(--accent-orange)]">
                      ₹{pricing.setupFrom.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Support from</p>
                    <p className="mt-0.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                      ₹{pricing.monthlySupportFrom.toLocaleString('en-IN')}
                      <span className="ml-1 font-body text-[0.65rem] font-normal text-[var(--text-dim)]">/month</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Third-party usage</p>
                    <p className="mt-0.5 text-[0.74rem] font-medium text-[var(--text-muted)]">Billed separately</p>
                  </div>
                </div>
              )}
            </div>

            <div className="relative mx-auto w-full max-w-[580px]">
              <div aria-hidden="true" className="absolute -inset-4 rounded-3xl bg-brand-orange/10 blur-2xl" />
              <ProductPreview
                variant={previewVariant}
                label={`${service.name} workflow preview`}
                className="relative"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="eyebrow">The problem</span>
              <h2 className="heading-lg mt-4">
                Where the workflow
                <br />
                <span className="text-gradient">slows down.</span>
              </h2>
              <p className="lead mt-4">{service.problem}</p>
            </div>
            <div>
              <span className="eyebrow">The solution</span>
              <h2 className="heading-lg mt-4">
                What we
                <br />
                <span className="text-gradient">implement.</span>
              </h2>
              <p className="lead mt-4">{service.solution}</p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">Key benefits</h3>
              <ul className="mt-4 space-y-2.5">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-brand-orange/12 text-[color:var(--accent-orange)]">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Best fit for</p>
                <ul className="mt-2 space-y-1.5">
                  {service.bestFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.76rem] leading-relaxed text-[var(--text-muted)]">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">What&apos;s included</h3>
              <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] sm:grid-cols-2">
                {service.includes.map((item, index) => (
                  <div key={item} className="flex items-start gap-3 bg-[var(--bg-primary)] p-4">
                    <span className="font-mono text-[0.56rem] text-[var(--text-dim)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">{item}</span>
                    <Check size={11} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.72rem] leading-relaxed text-[var(--text-dim)]">
                Scope is confirmed in writing. Anything not included is agreed separately
                before work begins.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">How implementation works</span>
            <h2 className="heading-lg mt-4">
              Tested before it
              <br />
              <span className="text-gradient">talks to a customer.</span>
            </h2>
            <p className="lead mt-4">
              The goal is a controlled workflow with clear failure paths, not an
              unmonitored bot let loose on your customers.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {implementationSteps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
                <span className="font-mono text-[0.62rem] font-semibold text-[color:var(--accent-orange)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: 'Human handover rules' },
              { icon: Workflow, label: 'Tested with real scenarios' },
              { icon: Clock, label: 'Support scope in writing' },
            ].map(({ icon: CheckIcon, label }) => (
              <div key={label} className="flex items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3">
                <CheckIcon size={14} className="text-[color:var(--accent-orange)]" />
                <span className="text-[0.74rem] text-[var(--text-muted)]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <span className="eyebrow">Pricing</span>
              <h2 className="heading-lg mt-4">
                Setup and support
                <br />
                <span className="text-gradient">are shown separately.</span>
              </h2>
              <p className="lead mt-4">
                We quote the implementation and ongoing support clearly. Provider usage
                and platform fees are separate so they do not disappear inside a single
                vague number.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <Link href={demoHref(service.name)} className="btn btn-primary">
                  Get a written scope <ArrowRight size={14} />
                </Link>
                <Link href="/pricing" className="btn btn-ghost">
                  All pricing <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            {pricing && (
              <div className="rounded-2xl border border-brand-orange/25 bg-[linear-gradient(145deg,rgba(249,115,22,0.08),transparent_60%)] p-5 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-orange-300/80">Implementation</p>
                    <p className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      ₹{pricing.setupFrom.toLocaleString('en-IN')}
                      <span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">from</span>
                    </p>
                  </div>
                  <span className="flex size-9 items-center justify-center rounded-lg border border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]">
                    <Sparkles size={16} />
                  </span>
                </div>
                <div className="mt-5 grid gap-3 border-y border-[var(--border-glass)] py-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Monthly support</p>
                    <p className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                      ₹{pricing.monthlySupportFrom.toLocaleString('en-IN')}<span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">/mo</span>
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Third-party usage</p>
                    <p className="mt-1 text-sm font-semibold text-[var(--text-muted)]">At provider rates</p>
                  </div>
                </div>
                <p className="mt-4 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">{pricing.thirdPartyNote}</p>
                <p className="mt-3 text-[0.7rem] leading-relaxed text-[var(--text-dim)]">{supportNote}</p>
                <p className="mt-3 text-[0.7rem] leading-relaxed text-[var(--text-dim)]">{pricingDisclaimer}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <FaqSection
        faqs={service.faqs}
        eyebrow={`${service.shortName} answers`}
        title={
          <>
            Questions about
            <br />
            <span className="text-gradient">{service.shortName}.</span>
          </>
        }
        description="Scope, approvals, integrations and support for this automation. We will say when a requirement is not covered."
      />

      <ContactCTA />
    </>
  )
}
