import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { automationServices } from '@/data/automation'
import { automationPricing, pricingDisclaimer, supportNote } from '@/data/pricing'
import { faqs } from '@/data/faq'
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from '@/lib/seo'
import { demoHref, whatsappUrl } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'AI Automation Services — WhatsApp, Website & Document Workflows',
  description:
    'Practical AI automation for business: WhatsApp enquiry handling, website assistants, lead follow-up and document processing. Clear setup, support and third-party costs.',
  path: '/ai-automation',
  keywords: [
    'AI automation services',
    'WhatsApp business automation',
    'AI website assistant',
    'lead follow-up automation',
    'document processing automation',
    'business process automation India',
  ],
})

const automationFaqs = [
  faqs[4],
  faqs[5],
  faqs[7],
  faqs[8],
  faqs[9],
  {
    question: 'Do you automate a whole business at once?',
    answer:
      'No. We start with one clearly defined workflow that has a measurable operational benefit, test it with your team, then decide whether to extend it. Large multi-workflow automation programmes are scoped in phases.',
  },
]

const principles = [
  {
    icon: ShieldCheck,
    title: 'Human control stays explicit',
    description:
      'Approved topics, escalation rules and review queues are defined before launch. Commercial decisions and exceptions stay with your team.',
  },
  {
    icon: Workflow,
    title: 'Built around the existing stack',
    description:
      'We connect to the channels and systems you already use where a reliable API or import path exists. No integration is promised before review.',
  },
  {
    icon: MessageCircle,
    title: 'Measured against a real workflow',
    description:
      'Success means the repetitive step is handled more consistently — not a vague claim that AI will transform everything.',
  },
]

export default function AIAutomationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'AI Automation', path: '/ai-automation' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'AI automation services',
              description:
                'Implementation of WhatsApp, website, lead follow-up and document processing automation for businesses.',
              path: '/ai-automation',
              category: 'Business process automation',
              offers: automationPricing.map((item) => ({
                name: item.name,
                price: item.setupFrom,
                description: `${item.description} Monthly support from ₹${item.monthlySupportFrom.toLocaleString('en-IN')}. ${item.thirdPartyNote}`,
              })),
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(automationFaqs)) }}
      />

      <PageHero
        eyebrow="AI automation"
        title={
          <>
            Automate the work that
            <br />
            <span className="text-gradient">keeps repeating.</span>
          </>
        }
        description="We implement focused automation for enquiries, follow-ups and document workflows. AI handles the repetitive first step; your team keeps the judgement, relationships and final decisions."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'AI Automation' },
        ]}
        actions={
          <>
            <Link href={demoHref('AI automation')} className="btn btn-primary">
              Automate Your Business <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappUrl("Hi Medhavya! I'd like to discuss AI automation for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle size={15} className="text-emerald-500" />
              WhatsApp us
            </a>
          </>
        }
      >
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            'Start with one workflow',
            'Approve the answers and rules',
            'Support after launch',
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Check size={11} className="text-[color:var(--accent-orange)]" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">What we automate</span>
            <h2 className="heading-lg mt-4">
              Four practical
              <br />
              <span className="text-gradient">starting points.</span>
            </h2>
            <p className="lead mt-4">
              Each engagement includes implementation, testing and handover. Choose a
              workflow or ask us to recommend the most sensible first step.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {automationServices.map((service) => {
              const Icon = service.icon
              const pricing = automationPricing.find((item) => item.id === service.id)
              return (
                <article key={service.id} className="flex h-full flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile size-10 !rounded-lg">
                      <Icon size={17} />
                    </span>
                    {pricing && (
                      <div className="text-right">
                        <p className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Setup from</p>
                        <p className="font-display text-base font-semibold text-[color:var(--accent-orange)]">₹{pricing.setupFrom.toLocaleString('en-IN')}</p>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{service.description}</p>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--border-glass)] bg-[var(--bg-primary)]/35 p-3">
                      <p className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Problem</p>
                      <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">{service.problem}</p>
                    </div>
                    <div className="rounded-lg border border-brand-orange/15 bg-brand-orange/[0.05] p-3">
                      <p className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-orange-300/80">Solution</p>
                      <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">{service.solution}</p>
                    </div>
                  </div>

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {service.benefits.slice(0, 4).map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-[0.74rem] text-[var(--text-muted)]">
                        <Check size={10} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-2 pt-5 lg:flex-row">
                    <Link href={`/ai-automation/${service.slug}`} className="btn btn-primary btn-sm flex-1">
                      Explore {service.shortName} <ArrowRight size={12} />
                    </Link>
                    <Link href={demoHref(service.name)} className="btn btn-ghost btn-sm flex-1">
                      Get Started <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section id="implementation" className="section scroll-mt-24">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <span className="eyebrow">How we approach it</span>
              <h2 className="heading-lg mt-4">
                Automation should
                <br />
                <span className="text-gradient">reduce work, not trust.</span>
              </h2>
              <p className="lead mt-4">
                We are deliberately conservative about what AI should do alone. The
                implementation defines what is approved, what is escalated and what is
                reviewed by a person.
              </p>
              <Link href="/book-demo" className="btn btn-primary mt-6">
                Book a workflow review <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid gap-3">
              {principles.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
                  <span className="icon-tile size-10 !rounded-lg">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Implementation pricing</span>
            <h2 className="heading-lg mt-4">
              Setup, support and
              <br />
              <span className="text-gradient">third-party costs.</span>
            </h2>
            <p className="lead mt-4">
              Setup is a one-time implementation fee. Monthly support is optional and
              separate. Platform, message and AI usage charges are billed separately.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]">
            <div className="hidden grid-cols-[1.2fr_0.7fr_0.7fr_1.1fr] gap-4 border-b border-[var(--border-glass)] px-5 py-3 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--text-dim)] md:grid">
              <span>Workflow</span>
              <span>Setup from</span>
              <span>Support from</span>
              <span>What is separate</span>
            </div>
            {automationPricing.map((item) => (
              <div key={item.id} className="grid gap-3 border-b border-[var(--border-glass)] px-5 py-4 last:border-0 md:grid-cols-[1.2fr_0.7fr_0.7fr_1.1fr] md:gap-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{item.name}</p>
                  <p className="mt-1 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                </div>
                <p className="font-display text-base font-semibold text-[color:var(--accent-orange)]">
                  ₹{item.setupFrom.toLocaleString('en-IN')}
                  <span className="ml-1 font-body text-[0.65rem] font-normal text-[var(--text-dim)]">one-time</span>
                </p>
                <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                  ₹{item.monthlySupportFrom.toLocaleString('en-IN')}
                  <span className="ml-1 font-body text-[0.65rem] font-normal text-[var(--text-dim)]">/month</span>
                </p>
                <p className="text-[0.7rem] leading-relaxed text-[var(--text-muted)]">{item.thirdPartyNote}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <p className="rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">What support covers:</span>{' '}
              {supportNote}
            </p>
            <p className="rounded-xl border border-brand-orange/20 bg-brand-orange/[0.05] px-4 py-3 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
              {pricingDisclaimer}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href={demoHref('AI automation')} className="btn btn-primary">
              Discuss your automation <ArrowRight size={14} />
            </Link>
            <Link href="/pricing#automation" className="btn btn-ghost">
              See all pricing <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={automationFaqs}
        eyebrow="Automation answers"
        title={
          <>
            How automation
            <br />
            <span className="text-gradient">actually gets implemented.</span>
          </>
        }
        description="No black-box promises. These answers cover channel access, integrations, billing and human control."
      />

      <ContactCTA />
    </>
  )
}
