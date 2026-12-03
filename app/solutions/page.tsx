import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Check,
  Sparkles,
  Wrench,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { industrySolutions } from '@/data/solutions'
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from '@/lib/seo'
import { demoHref, interestForIndustrySolution } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Industry Solutions — Software for Retail, Distribution, Real Estate & More',
  description:
    'Business software shaped around your industry: retail and wholesale, distribution, small manufacturing, real estate, schools and residential societies. Products, automation and custom ERP.',
  path: '/solutions',
  keywords: [
    'retail inventory software',
    'distribution ERP',
    'manufacturing software India',
    'real estate CRM software',
    'school ERP software',
    'residential society billing software',
    'industry business software',
  ],
})

const solutionFaqs = [
  {
    question: 'Do you only work with these six industries?',
    answer:
      'No. These are the industries we can describe most clearly from delivered work and product fit. If your business is in another sector, describe the workflow and we will tell you whether our products, automation or custom development are a sensible fit.',
  },
  {
    question: 'Are these ready-made products for each industry?',
    answer:
      'Only where the label says so. StockFlow is an early-access inventory product for retail, wholesale and distribution workflows. The other industry solutions are custom implementations, often combining a product, an automation service and custom ERP or CRM work.',
  },
  {
    question: 'Can the software follow our own process instead of a template?',
    answer:
      'Yes. Custom ERP, CRM and operations software are scoped around the way your team actually works. We map roles, approvals, documents and exceptions before proposing modules or writing code.',
  },
  {
    question: 'How do we start an industry solution project?',
    answer:
      'Book a free consultation and describe the workflow that is causing the most friction. We will recommend the smallest practical starting point — a product, an automation or a custom module — and confirm scope and indicative pricing in writing.',
  },
  {
    question: 'Can the system support multiple branches or locations?',
    answer:
      'Multi-location support is possible in custom work and is planned for the StockFlow Business plan. The exact branch structure, stock transfer rules and access permissions are confirmed during discovery rather than assumed.',
  },
]

const paths = [
  {
    icon: Boxes,
    title: 'Start with a product',
    description:
      'Use StockFlow if inventory, purchasing and sales visibility is the first problem to solve.',
    href: '/products/stockflow',
    link: 'Explore StockFlow',
  },
  {
    icon: Bot,
    title: 'Automate a workflow',
    description:
      'Add WhatsApp, website, follow-up or document automation around the process your team repeats every day.',
    href: '/ai-automation',
    link: 'Explore automation',
  },
  {
    icon: Wrench,
    title: 'Build the system',
    description:
      'Commission a custom ERP, CRM or operations platform when off-the-shelf software does not fit.',
    href: '/services',
    link: 'Explore custom software',
  },
]

export default function SolutionsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Solutions', path: '/solutions' },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceSchema({
              name: 'Industry business software solutions',
              description:
                'Business software, AI automation and custom ERP or CRM implementations for retail, distribution, manufacturing, real estate, education and residential communities.',
              path: '/solutions',
              category: 'Business software',
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(solutionFaqs)) }}
      />

      <PageHero
        eyebrow="Industry solutions"
        title={
          <>
            Software shaped around
            <br />
            <span className="text-gradient">how your industry works.</span>
          </>
        }
        description="We do not force every business into the same template. Start with a product, automate one workflow, or commission a custom system that follows your operating reality."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Solutions' }]}
        actions={
          <>
            <Link href={demoHref()} className="btn btn-primary">
              Book a Free Consultation <ArrowRight size={16} />
            </Link>
            <Link href="/products" className="btn btn-ghost">
              Explore Products <ArrowUpRight size={15} />
            </Link>
          </>
        }
      >
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            'Products where they fit',
            'Automation where it helps',
            'Custom builds where needed',
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]"
            >
              <Check size={11} className="text-[color:var(--accent-orange)]" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Choose a starting point</span>
            <h2 className="heading-lg mt-4">
              Three routes.
              <br />
              <span className="text-gradient">One practical recommendation.</span>
            </h2>
            <p className="lead mt-4">
              The right answer depends on the problem, not on the size of a brochure. We
              will tell you when a product is enough — and when it is not.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {paths.map(({ icon: Icon, title, description, href, link }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Icon size={17} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {description}
                </p>
                <Link href={href} className="link-arrow mt-auto pt-5">
                  {link} <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Industries</span>
            <h2 className="heading-lg mt-4">
              Where we can be
              <br />
              <span className="text-gradient">most useful.</span>
            </h2>
            <p className="lead mt-4">
              Each card shows the problems we hear most often and the practical ways we
              can address them. Availability is stated honestly.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {industrySolutions.map((solution) => {
              const Icon = solution.icon
              return (
                <article
                  key={solution.id}
                  id={solution.slug}
                  className="flex scroll-mt-28 flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:gap-4">
                    <div className="flex items-start gap-3">
                      <span className="icon-tile size-11 !rounded-lg">
                        <Icon size={19} />
                      </span>
                      <div>
                        <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                          Industry solution
                        </p>
                        <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                          {solution.name}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full border px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.08em]',
                        solution.availability === 'early-access'
                          ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400'
                          : 'border-[var(--border-glass)] bg-[var(--bg-primary)]/40 text-[var(--text-dim)]'
                      )}
                    >
                      {solution.availabilityLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {solution.description}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/35 p-3.5">
                      <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                        Common problems
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {solution.problems.map((problem) => (
                          <li
                            key={problem}
                            className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-[var(--text-muted)]"
                          >
                            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-brand-orange" />
                            {problem}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-brand-orange/15 bg-brand-orange/[0.05] p-3.5">
                      <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-orange-300/80">
                        How we help
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {solution.howWeHelp.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-[var(--text-muted)]"
                          >
                            <Check
                              size={10}
                              className="mt-1 shrink-0 text-[color:var(--accent-orange)]"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1">
                    {solution.relevantProducts.map((product) => (
                      <span key={product} className="chip !text-[0.58rem]">
                        {product}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
                    <Link
                      href={demoHref(interestForIndustrySolution(solution.slug))}
                      className="btn btn-primary btn-sm flex-1"
                    >
                      Request a Demo <ArrowRight size={12} />
                    </Link>
                    <Link href="/pricing" className="btn btn-ghost btn-sm flex-1">
                      See pricing <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]">
                <Sparkles size={15} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Your industry is not listed?
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  That is normal. Most engagements start with a workflow conversation, not
                  an industry label.
                </p>
              </div>
            </div>
            <Link
              href={demoHref('Not sure yet — need guidance')}
              className="btn btn-primary btn-sm shrink-0"
            >
              Describe your workflow <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={solutionFaqs}
        eyebrow="Solution answers"
        title={
          <>
            Industry questions,
            <br />
            <span className="text-gradient">answered directly.</span>
          </>
        }
        description="What is product, what is custom, and how we choose a starting point. No assumed fit."
      />

      <ContactCTA />
    </>
  )
}
