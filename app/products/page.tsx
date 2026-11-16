import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Clock,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { products } from '@/data/products'
import { faqs } from '@/data/faq'
import { automationPricing, stockflowPlans } from '@/data/pricing'
import { breadcrumbSchema, faqSchema, pageMetadata } from '@/lib/seo'
import { SITE_URL, demoHref } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = pageMetadata({
  title: 'Products — StockFlow, AI Lead Assistant & Document AI',
  description:
    'Explore Medhavya business software: StockFlow inventory management, AI Lead Assistant and Document AI. See availability, features and demo options.',
  path: '/products',
  keywords: [
    'Medhavya products',
    'inventory management SaaS',
    'AI lead management software',
    'document automation software',
    'StockFlow inventory software',
  ],
})

const availabilityStyles = {
  'early-access': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  service: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  'coming-soon': 'border-orange-500/25 bg-orange-500/10 text-orange-300',
}

const productCta = {
  stockflow: { label: 'Book a StockFlow demo', href: demoHref('Medhavya StockFlow') },
  'ai-lead-assistant': { label: 'Explore AI Lead Assistant', href: '/products/ai-lead-assistant' },
  'document-ai': { label: 'Join Document AI waitlist', href: '/products/document-ai#waitlist' },
} as const

const startPaths = [
  {
    icon: Boxes,
    problem: 'Stock lives in spreadsheets',
    answer: 'Start with StockFlow',
    href: '/products/stockflow',
    detail: 'Products, purchasing, sales, suppliers and stock alerts in one workspace.',
  },
  {
    icon: MessageCircle,
    problem: 'Enquiries wait for a reply',
    answer: 'Start with lead automation',
    href: '/products/ai-lead-assistant',
    detail: 'Capture, qualify and follow up without losing the conversation.',
  },
  {
    icon: Sparkles,
    problem: 'Documents need manual entry',
    answer: 'Start with document automation',
    href: '/ai-automation/document-automation',
    detail: 'Extract structured data with a human review step — available as a custom implementation.',
  },
]

const comparison = [
  {
    label: 'Primary job',
    stockflow: 'Track products, stock, purchases and sales',
    lead: 'Capture, qualify and follow up on enquiries',
    document: 'Convert documents into structured data',
  },
  {
    label: 'Availability',
    stockflow: 'Early access · guided demos',
    lead: 'Implementation service',
    document: 'Coming soon · waitlist',
  },
  {
    label: 'Best for',
    stockflow: 'Retail, wholesale, distribution',
    lead: 'Sales and service teams',
    document: 'Finance and operations teams',
  },
  {
    label: 'Starting point',
    stockflow: `₹${stockflowPlans[0].monthlyPrice}/month (proposed)`,
    lead: `₹${automationPricing[0].setupFrom.toLocaleString('en-IN')} setup`,
    document: 'Custom scoping',
  },
]

export default function ProductsPage() {
  const availableFaqs = [
    ...faqs.slice(2, 4),
    {
      question: 'Are all Medhavya products available for self-serve signup?',
      answer:
        'No. StockFlow is in early access, AI Lead Assistant is implemented around your business, and Document AI is in development. The availability label on each product shows the current status. No product on this site creates an account or collects payment automatically.',
    },
    faqs[7],
    faqs[9],
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
          ])),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Medhavya products',
            itemListElement: products.map((product, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: product.name,
              url: `${SITE_URL}/products/${product.slug}`,
              description: product.description,
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(availableFaqs)) }}
      />

      <PageHero
        eyebrow="Products"
        title={
          <>
            Business software built for
            <br />
            <span className="text-gradient">how you actually operate.</span>
          </>
        }
        description="Start with a focused product where it fits. For everything else, we build the workflow around your business. Availability is stated clearly on every product."
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Products' },
        ]}
        actions={
          <>
            <Link href={demoHref()} className="btn btn-primary">
              Book a Free Demo <ArrowRight size={16} />
            </Link>
            <Link href="/ai-automation" className="btn btn-ghost">
              Explore AI Automation <ArrowUpRight size={15} />
            </Link>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border-glass)] pt-5">
          {[
            { label: 'Early access', tone: 'bg-emerald-400' },
            { label: 'Implementation service', tone: 'bg-sky-400' },
            { label: 'Coming soon', tone: 'bg-orange-400' },
          ].map((item) => (
            <span key={item.label} className="inline-flex items-center gap-2 text-[0.72rem] text-[var(--text-muted)]">
              <span className={cn('size-1.5 rounded-full', item.tone)} />
              {item.label}
            </span>
          ))}
          <span className="text-[0.72rem] text-[var(--text-dim)]">
            No self-serve checkout is active.
          </span>
        </div>
      </PageHero>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-3">
            {products.map((product) => {
              const Icon = product.icon
              const cta = productCta[product.id as keyof typeof productCta]
              return (
                <article
                  key={product.id}
                  className="flex h-full flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile">
                      <Icon size={19} />
                    </span>
                    <span className={cn('rounded-full border px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.08em]', availabilityStyles[product.availability])}>
                      {product.availabilityLabel}
                    </span>
                  </div>
                  <p className="mt-5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                    {product.category}
                  </p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {product.description}
                  </p>

                  <div className="mt-4 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/30 p-3.5">
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                      Good fit for
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {product.bestFor.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                          <Check size={10} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4">
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                      Core features
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {product.features.slice(0, 5).map((feature) => (
                        <span key={feature} className="chip !text-[0.58rem]">{feature}</span>
                      ))}
                      {product.features.length > 5 && (
                        <span className="chip !text-[0.58rem]">+{product.features.length - 5} more</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <Link href={cta.href} className="btn btn-primary btn-sm w-full">
                      {cta.label} <ArrowRight size={13} />
                    </Link>
                    <Link href={`/products/${product.slug}`} className="btn btn-ghost btn-sm w-full">
                      View product details <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
            <div>
              <span className="eyebrow">Compare</span>
              <h2 className="heading-lg mt-4">
                What each product
                <br />
                <span className="text-gradient">is designed to do.</span>
              </h2>
              <p className="lead mt-4 max-w-md">
                The right starting point is the problem you need to remove first, not
                the longest feature list.
              </p>
              <div className="mt-6 space-y-3">
                {startPaths.map(({ icon: Icon, problem, answer, href, detail }) => (
                  <Link key={problem} href={href} className="group flex items-start gap-3 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/30">
                    <span className="icon-tile size-9 !rounded-lg">
                      <Icon size={15} />
                    </span>
                    <span>
                      <span className="block font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                        If you have this problem
                      </span>
                      <span className="mt-1 block text-sm font-semibold text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                        {problem} → {answer}
                      </span>
                      <span className="mt-1 block text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                        {detail}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]">
              <div className="hidden grid-cols-[0.7fr_1fr_1fr_1fr] gap-3 border-b border-[var(--border-glass)] px-5 py-3 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--text-dim)] md:grid">
                <span />
                {products.map((product) => (
                  <span key={product.id}>{product.shortName}</span>
                ))}
              </div>
              {comparison.map((row) => (
                <div key={row.label} className="grid gap-2 border-b border-[var(--border-glass)] px-5 py-4 last:border-0 md:grid-cols-[0.7fr_1fr_1fr_1fr] md:gap-3">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[var(--text-dim)]">
                    {row.label}
                  </p>
                  <p className="text-[0.76rem] leading-relaxed text-[var(--text-muted)]">{row.stockflow}</p>
                  <p className="text-[0.76rem] leading-relaxed text-[var(--text-muted)]">{row.lead}</p>
                  <p className="text-[0.76rem] leading-relaxed text-[var(--text-muted)]">{row.document}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]">
                <Clock size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Need a product that is not here?
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  We still build custom ERP, CRM and operations software. Describe the
                  workflow and we&apos;ll tell you whether a product or custom build fits.
                </p>
              </div>
            </div>
            <Link href={demoHref('Custom software development')} className="btn btn-primary btn-sm shrink-0">
              Discuss custom software <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <FaqSection
        faqs={availableFaqs}
        eyebrow="Product answers"
        title={
          <>
            Product questions,
            <br />
            <span className="text-gradient">answered plainly.</span>
          </>
        }
        description="Availability, trials and billing are stated exactly as they work today. No hidden self-serve flow."
      />

      <ContactCTA />
    </>
  )
}
