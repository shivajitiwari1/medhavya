import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Boxes,
  Check,
  FileCheck2,
  Info,
  LockKeyhole,
  MessageCircle,
  Workflow,
  Wrench,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { demoHref, whatsappUrl } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Documentation — Product Guides, Implementation & Handover',
  description:
    'How Medhavya documents StockFlow onboarding, AI automation implementations and custom software delivery. Find what is available now and what is prepared during your engagement.',
  path: '/documentation',
  keywords: [
    'Medhavya documentation',
    'StockFlow onboarding guide',
    'AI automation implementation guide',
    'software handover documentation',
    'custom ERP documentation',
  ],
})

const documentationFaqs = [
  {
    question: 'Is there a public StockFlow user manual?',
    answer:
      'Not yet. StockFlow is in early access and the product is still changing. Early-access customers receive a guided onboarding walkthrough and a written setup note covering their configured fields, roles and workflow. A public help centre will be published only when the product and its documentation are stable enough to support it.',
  },
  {
    question: 'What documentation comes with a custom project?',
    answer:
      'Custom delivery includes a written scope, architecture and data notes, environment and deployment details, an administrator guide for the workflows built, and a handover session. The exact pack is listed in the proposal so it is clear before work starts.',
  },
  {
    question: 'Do you document AI automation behaviour?',
    answer:
      'Yes. An automation handover covers the approved knowledge sources, escalation and human-handover rules, lead fields, notification routes and the tests performed before launch. It also states what the assistant is not allowed to answer.',
  },
  {
    question: 'Can we get API documentation?',
    answer:
      'Where a project exposes an API, the available endpoints, authentication approach and request examples are documented as part of the handover. We do not publish API references for systems that do not yet have a stable, supported API.',
  },
  {
    question: 'Where can I ask a documentation question?',
    answer:
      'Contact the team through the demo form, email or WhatsApp. If you are an existing customer, include your project or reference ID so we can answer against the correct configuration.',
  },
]

const guides = [
  {
    icon: Boxes,
    label: 'StockFlow',
    status: 'Available with onboarding',
    title: 'StockFlow early-access guide',
    description:
      'A practical walkthrough of products, opening stock, purchases, sales, suppliers, stock alerts and role-based access — configured with your team.',
    includes: [
      'Product and category setup',
      'Opening stock and adjustments',
      'Purchase and sales records',
      'Supplier and customer basics',
      'Low-stock alert setup',
      'Roles, users and reports',
    ],
    href: '/products/stockflow',
    link: 'Explore StockFlow',
  },
  {
    icon: Bot,
    label: 'AI automation',
    status: 'Prepared per implementation',
    title: 'AI automation implementation guide',
    description:
      'How an approved assistant is scoped, grounded, tested and handed over, including the rules that keep answers inside your business facts.',
    includes: [
      'Approved knowledge sources',
      'Conversation and escalation rules',
      'Lead fields and consent copy',
      'WhatsApp or website channel setup',
      'Team notification routing',
      'Launch and monitoring checklist',
    ],
    href: '/ai-automation',
    link: 'Explore AI automation',
  },
  {
    icon: Wrench,
    label: 'Custom software',
    status: 'Delivered per project',
    title: 'Custom ERP, CRM and application delivery',
    description:
      'The documentation pack that accompanies custom work, from the agreed scope through deployment and administrator handover.',
    includes: [
      'Written scope and change process',
      'Architecture and data notes',
      'Environment and deployment details',
      'Administrator workflow guide',
      'API notes where applicable',
      'Handover and support plan',
    ],
    href: '/services',
    link: 'Explore custom software',
  },
]

const principles = [
  {
    icon: FileCheck2,
    title: 'Written, not implied',
    description:
      'Decisions, scope and configuration are recorded so the system can be operated and maintained without relying on memory.',
  },
  {
    icon: LockKeyhole,
    title: 'Access-aware',
    description:
      'Documentation references roles and permissions rather than sharing credentials. Secrets stay in the agreed environment, not in shared documents.',
  },
  {
    icon: Workflow,
    title: 'Matched to the workflow',
    description:
      'Guides follow the process your team actually performs, with the exceptions and review steps that matter in daily use.',
  },
]

export default function DocumentationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Documentation', path: '/documentation' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(documentationFaqs)) }}
      />

      <PageHero
        eyebrow="Documentation"
        title={
          <>
            Clear handover.
            <br />
            <span className="text-gradient">No mystery systems.</span>
          </>
        }
        description="You should be able to operate what we build. This page explains what is documented now, what is prepared during an engagement, and what is deliberately not published yet."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Documentation' }]}
        actions={
          <>
            <Link href={demoHref()} className="btn btn-primary">
              Ask a documentation question <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappUrl(
                'Hi Medhavya! I have a question about documentation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle size={15} />
              WhatsApp Us
            </a>
          </>
        }
      >
        <div className="flex flex-col gap-2 rounded-xl border border-amber-500/20 bg-amber-500/[0.05] p-4 sm:flex-row sm:items-center sm:gap-3">
          <Info
            size={16}
            className="shrink-0 text-amber-500 dark:text-amber-400"
          />
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text-primary)]">
              Current status:
            </span>{' '}
            there is no public product help centre or open API reference yet. The guides
            below describe what is available during onboarding or delivery.
          </p>
        </div>
      </PageHero>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Guides by engagement</span>
            <h2 className="heading-lg mt-4">
              What you receive
              <br />
              <span className="text-gradient">at each stage.</span>
            </h2>
            <p className="lead mt-4">
              Each guide is written for the system you actually use. Availability is
              stated honestly instead of implying a finished self-serve library.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {guides.map((guide) => {
              const Icon = guide.icon
              return (
                <article
                  key={guide.title}
                  className="flex h-full flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile size-11 !rounded-lg">
                      <Icon size={18} />
                    </span>
                    <span className="rounded-full border border-[var(--border-glass)] bg-[var(--bg-primary)]/40 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.08em] text-[var(--text-dim)]">
                      {guide.status}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    {guide.label}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {guide.description}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {guide.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-[var(--text-muted)]"
                      >
                        <Check
                          size={11}
                          className="mt-1 shrink-0 text-[color:var(--accent-orange)]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link href={guide.href} className="link-arrow mt-auto pt-5">
                    {guide.link} <ArrowRight size={13} />
                  </Link>
                </article>
              )
            })}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5"
              >
                <span className="flex size-9 items-center justify-center rounded-lg border border-brand-orange/20 bg-brand-orange/[0.07] text-[color:var(--accent-orange)]">
                  <Icon size={15} />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <span className="eyebrow">Where to start</span>
              <h2 className="heading-lg mt-4">
                A short path through
                <br />
                <span className="text-gradient">the public material.</span>
              </h2>
              <p className="lead mt-4">
                Product pages explain fit and availability. Pricing explains what is
                separate. The demo conversation turns that into a scope for your business.
              </p>

              <div className="mt-6 space-y-2.5">
                {[
                  {
                    title: 'Understand the product or service',
                    description:
                      'Read the overview, problem, features and honest availability label.',
                    href: '/products',
                    link: 'Products',
                  },
                  {
                    title: 'Check the commercial starting point',
                    description:
                      'See plan prices, automation setup ranges and what third-party charges are separate.',
                    href: '/pricing',
                    link: 'Pricing',
                  },
                  {
                    title: 'Review the implementation approach',
                    description:
                      'Understand discovery, approved content, testing and human handover.',
                    href: '/ai-automation',
                    link: 'AI automation',
                  },
                  {
                    title: 'Ask for a scoped recommendation',
                    description:
                      'Submit the workflow you want to improve and receive a written next step.',
                    href: '/book-demo',
                    link: 'Book a demo',
                  },
                ].map((step, index) => (
                  <Link
                    key={step.title}
                    href={step.href}
                    className="group flex items-start gap-3.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/30"
                  >
                    <span className="mt-0.5 font-mono text-[0.62rem] font-semibold text-[color:var(--accent-orange)]">
                      0{index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)]">
                        {step.title}
                        <ArrowUpRight
                          size={12}
                          className="text-[var(--text-dim)] transition-colors group-hover:text-[color:var(--accent-orange)]"
                        />
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-[var(--text-muted)]">
                        {step.description}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <aside className="rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.05] p-5 sm:p-6">
              <span className="flex size-10 items-center justify-center rounded-xl border border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]">
                <BookOpen size={17} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                Need a specific document?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                If you are evaluating Medhavya, ask for the material relevant to your
                decision: scope template, automation handover checklist, security notes
                or an example administrator guide structure.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                We will not share another client&apos;s confidential documents, source
                code or credentials. Any sample is sanitised and shared with permission.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <Link href={demoHref('Not sure yet — need guidance')} className="btn btn-primary btn-sm">
                  Request a document <ArrowRight size={13} />
                </Link>
                <Link href="/contact" className="btn btn-ghost btn-sm">
                  Contact the team
                </Link>
              </div>

              <div className="mt-5 border-t border-brand-orange/15 pt-4">
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                  Related policies
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Link href="/privacy" className="chip">
                    Privacy
                  </Link>
                  <Link href="/terms" className="chip">
                    Terms
                  </Link>
                  <Link href="/refund" className="chip">
                    Refund
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={documentationFaqs}
        eyebrow="Documentation answers"
        title={
          <>
            What exists now,
            <br />
            <span className="text-gradient">and what does not.</span>
          </>
        }
        description="Straight answers about guides, API references and handover material."
      />

      <ContactCTA />
    </>
  )
}
