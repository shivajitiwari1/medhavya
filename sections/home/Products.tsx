import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Clock, Layers } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { products } from '@/data/products'
import { demoHref } from '@/lib/site'
import { cn } from '@/lib/utils'

const availabilityStyles = {
  'early-access': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  service: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  'coming-soon': 'border-orange-500/25 bg-orange-500/10 text-orange-300',
}

const primaryCta = {
  stockflow: { label: 'Book a StockFlow demo', href: demoHref('Medhavya StockFlow') },
  'ai-lead-assistant': { label: 'Explore AI Automation', href: '/ai-automation' },
  'document-ai': { label: 'Join the waitlist', href: '/products/document-ai#waitlist' },
} as const

export default function Products() {
  return (
    <section id="products" className="section scroll-mt-24 border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Products"
          title={
            <>
              Powerful Products.
              <br />
              <span className="text-gradient">Practical Business Solutions.</span>
            </>
          }
          description="Explore software products designed to simplify everyday business operations."
          action={
            <Link href="/products" className="btn btn-ghost btn-sm">
              Compare products <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid items-stretch gap-4 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon
            const cta = primaryCta[product.id as keyof typeof primaryCta]
            return (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] transition-colors hover:border-brand-orange/30"
              >
                <div className="relative border-b border-[var(--border-glass)] p-5 sm:p-6">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-brand-orange/[0.06] blur-[50px]"
                  />
                  <div className="flex items-start justify-between gap-3">
                    <span className="icon-tile">
                      <Icon size={19} />
                    </span>
                    <span className={cn('rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.1em]', availabilityStyles[product.availability])}>
                      {product.availability === 'early-access' && <span className="mr-1 inline-block size-1.5 rounded-full bg-emerald-400 align-middle" />}
                      {product.availability === 'coming-soon' && <Clock size={10} className="mr-1 inline" />}
                      {product.availabilityLabel}
                    </span>
                  </div>
                  <p className="mt-5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                    {product.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {product.description}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="link-arrow mt-4"
                    aria-label={`View ${product.name}`}
                  >
                    View product <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                    What it covers
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-[0.78rem] text-[var(--text-muted)]">
                        <span className="mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-full bg-brand-orange/12 text-[color:var(--accent-orange)]">
                          <Check size={9} strokeWidth={3} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {product.availability === 'coming-soon' && (
                    <p className="mt-4 rounded-lg border border-orange-500/20 bg-orange-500/[0.06] px-3 py-2 text-[0.7rem] leading-relaxed text-orange-200/80">
                      In development. Join the waitlist or ask about a custom
                      document workflow today.
                    </p>
                  )}

                  <div className="mt-auto flex flex-col gap-2 pt-6">
                    <Link href={cta.href} className="btn btn-primary btn-sm w-full">
                      {cta.label} <ArrowRight size={13} />
                    </Link>
                    <Link href={`/products/${product.slug}`} className="btn btn-ghost btn-sm w-full">
                      Product details
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <span className="icon-tile size-10 !rounded-lg">
              <Layers size={16} />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Need something specific?
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                We still build custom ERP, CRM and business applications around workflows
                that off-the-shelf products do not fit.
              </p>
            </div>
          </div>
          <Link href="/services" className="btn btn-ghost btn-sm shrink-0">
            Explore services <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
