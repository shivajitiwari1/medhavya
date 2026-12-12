import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import ProductPreview from '@/components/ProductPreview'
import FaqSection from '@/components/FaqSection'
import ContactCTA from '@/sections/home/ContactCTA'
import { getProduct, products } from '@/data/products'
import {
  automationPricing,
  stockflowPlans,
  stockflowPricingNote,
} from '@/data/pricing'
import { JsonLd } from '@/components/ui/json-ld'
import {
  breadcrumbSchema,
  faqSchema,
  pageMetadata,
} from '@/lib/seo'
import { SITE_URL, demoHref, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}

  return pageMetadata({
    title: product.metaTitle,
    description: product.metaDescription,
    path: `/products/${product.slug}`,
    keywords: [
      product.category,
      ...product.features.slice(0, 4),
      product.name,
      'Medhavya',
    ],
    image: `/products/${product.slug}/opengraph-image`,
    imageAlt: product.shortName,
  })
}

const availabilityStyles = {
  'early-access': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  service: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  'coming-soon': 'border-orange-500/25 bg-orange-500/10 text-orange-300',
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const Icon = product.icon
  const leadPackage = automationPricing.find((item) => item.id === 'lead-follow-up')
  const websitePackage = automationPricing.find((item) => item.id === 'website-assistant')
  const documentPackage = automationPricing.find((item) => item.id === 'document-automation')

  const productSchema =
    product.availability === 'service'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: product.name,
          description: product.metaDescription,
          serviceType: product.category,
          url: `${SITE_URL}/products/${product.slug}`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Australia'],
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: product.name,
          description: product.metaDescription,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: `${SITE_URL}/products/${product.slug}`,
          provider: { '@id': `${SITE_URL}/#organization` },
          ...(product.availability === 'coming-soon'
            ? { releaseNotes: 'Coming soon — waitlist open' }
            : { releaseNotes: 'Early access — guided demos available' }),
        }

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
          { name: product.shortName, path: `/products/${product.slug}` },
        ])}
      />
      <JsonLd data={faqSchema(product.faqs)} />

      <section className="page-intro relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-[30rem] grid-lines" />
          <div className="absolute -left-32 top-20 size-[26rem] rounded-full bg-brand-orange/10 blur-[120px]" />
          <div className="absolute -right-32 top-32 size-[28rem] rounded-full bg-[#1e3a5f]/35 blur-[130px]" />
        </div>

        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-[var(--text-dim)]">
            <Link href="/" className="hover:text-[color:var(--accent-orange)]">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[color:var(--accent-orange)]">Products</Link>
            <span>/</span>
            <span className="text-[var(--text-muted)]" aria-current="page">{product.shortName}</span>
          </nav>

          <div className="grid items-center gap-7 lg:grid-cols-[1fr_0.95fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em]', availabilityStyles[product.availability])}>
                  {product.availability === 'coming-soon' && <Clock size={10} />}
                  {product.availabilityLabel}
                </span>
                <span className="chip !text-[0.6rem]">{product.category}</span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="icon-tile">
                  <Icon size={20} />
                </span>
                <h1 className="font-display text-[clamp(2.2rem,4.8vw,3.9rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)]">
                  {product.name}
                </h1>
              </div>

              <p className="lead mt-5 max-w-xl">{product.overview}</p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Link href={demoHref(product.name)} className="btn btn-primary">
                  {product.ctaLabel} <ArrowRight size={15} />
                </Link>
                <a
                  href={whatsappUrl(`Hi Medhavya! I'd like to discuss ${product.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <MessageCircle size={15} className="text-emerald-500" />
                  WhatsApp us
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Check size={11} className="text-[color:var(--accent-orange)]" />
                  Guided demo
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Check size={11} className="text-[color:var(--accent-orange)]" />
                  Clear availability
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Check size={11} className="text-[color:var(--accent-orange)]" />
                  No self-serve payment
                </span>
              </div>
            </div>

            <div className="intro-visual relative mx-auto w-full max-w-[580px]">
              <div aria-hidden="true" className="absolute -inset-4 rounded-3xl bg-brand-orange/10 blur-2xl" />
              {product.heroScreenshot ? (
                <figure className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={product.heroScreenshot.src}
                      alt={product.heroScreenshot.alt}
                      fill
                      sizes="(max-width: 639px) 92vw, (min-width: 1024px) and (max-width: 1359px) 44vw, 580px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--border-glass)] px-4 py-3 text-sm">
                    <a
                      href={product.heroScreenshot.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-[var(--accent-orange)] underline underline-offset-4"
                    >
                      View full website screenshot <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </figcaption>
                </figure>
              ) : (
                <ProductPreview
                  variant={product.preview}
                  label={`${product.name} product preview`}
                  className="relative"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <span className="eyebrow">The problem</span>
              <h2 className="heading-lg mt-4">
                What this product
                <br />
                <span className="text-gradient">is designed to fix.</span>
              </h2>
              <p className="lead mt-4">{product.problem}</p>

              <div className="mt-6 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                  Best fit for
                </p>
                <ul className="mt-3 space-y-2">
                  {product.bestFor.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
                      <Check size={11} className="mt-1 shrink-0 text-[color:var(--accent-orange)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <span className="eyebrow">Features</span>
              <h2 className="heading-lg mt-4">
                What the product
                <br />
                <span className="text-gradient">actually covers.</span>
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] sm:grid-cols-2">
                {product.features.map((feature, index) => (
                  <div key={feature} className="flex items-start gap-3 bg-[var(--bg-primary)] p-4">
                    <span className="font-mono text-[0.58rem] text-[var(--text-dim)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-sm text-[var(--text-muted)]">{feature}</span>
                    <Check size={11} className="mt-1 shrink-0 text-[color:var(--accent-orange)]" />
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.72rem] leading-relaxed text-[var(--text-dim)]">
                Feature availability depends on the plan and implementation scope. Items
                that are not available are not presented as included.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Product preview</span>
            <h2 className="heading-lg mt-4">
              A clear view of
              <br />
              <span className="text-gradient">the everyday workflow.</span>
            </h2>
            <p className="lead mt-4">
              This is a code-based product preview with sample data — not a screenshot of
              a customer account. It shows the intended layout and the information the
              workflow is designed to surface.
            </p>
          </div>
          <div className="mx-auto max-w-5xl">
            <ProductPreview
              variant={product.preview}
              label={`${product.name} dashboard preview`}
            />
          </div>
        </div>
      </section>

      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Benefits</span>
            <h2 className="heading-lg mt-4">
              What improves when
              <br />
              <span className="text-gradient">the workflow fits.</span>
            </h2>
            <p className="lead mt-4">
              These are practical outcomes to evaluate during a demo — not guaranteed
              revenue or efficiency claims.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {product.benefits.map((benefit, index) => (
              <article key={benefit.title} className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
                <span className="font-mono text-[0.58rem] text-[var(--text-dim)]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-[var(--text-primary)]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <span className="eyebrow">Pricing & availability</span>
            <h2 className="heading-lg mt-4">
              What it costs
              <br />
              <span className="text-gradient">and how to start.</span>
            </h2>
            <p className="lead mt-4">
              Prices are indicative and configuration is confirmed in writing. No online
              checkout or automatic subscription is active.
            </p>
          </div>

          {product.id === 'stockflow' && (
            <>
              <div className="grid gap-4 md:grid-cols-3">
                {stockflowPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={cn(
                      'flex flex-col rounded-2xl border p-5 sm:p-6',
                      plan.highlighted
                        ? 'border-brand-orange/40 bg-brand-orange/[0.05]'
                        : 'border-[var(--border-glass)] bg-[var(--surface)]'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">{plan.name}</h3>
                      <span className="chip !text-[0.55rem]">Early access</span>
                    </div>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">{plan.description}</p>
                    <p className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      ₹{plan.monthlyPrice.toLocaleString('en-IN')}
                      <span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">/month</span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-[0.78rem] text-[var(--text-muted)]">
                          <Check size={11} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href={demoHref('Medhavya StockFlow')} className={cn('btn mt-5 w-full', plan.highlighted ? 'btn-primary' : 'btn-ghost')}>
                      Request early access <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
              <p className="mt-4 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                {stockflowPricingNote}
              </p>
            </>
          )}

          {product.id === 'ai-lead-assistant' && leadPackage && websitePackage && (
            <div className="grid gap-4 md:grid-cols-2">
              {[websitePackage, leadPackage].map((item) => (
                <div key={item.id} className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">{item.name}</h3>
                    <Sparkles size={16} className="text-[color:var(--accent-orange)]" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[var(--border-glass)] py-4">
                    <div>
                      <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Setup from</p>
                      <p className="mt-1 font-display text-xl font-bold text-[color:var(--accent-orange)]">₹{item.setupFrom.toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">Support from</p>
                      <p className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">₹{item.monthlySupportFrom.toLocaleString('en-IN')}<span className="ml-1 font-body text-xs font-normal text-[var(--text-dim)]">/mo</span></p>
                    </div>
                  </div>
                  <p className="mt-3 text-[0.7rem] leading-relaxed text-[var(--text-dim)]">{item.thirdPartyNote}</p>
                  <Link href={demoHref(product.name)} className="btn btn-primary btn-sm mt-5 w-full">
                    Discuss your workflow <ArrowRight size={13} />
                  </Link>
                </div>
              ))}
            </div>
          )}

          {product.id === 'document-ai' && (
            <div id="waitlist" className="rounded-2xl border border-brand-orange/25 bg-[linear-gradient(120deg,rgba(249,115,22,0.1),rgba(30,58,95,0.12))] p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                <div>
                  <span className="chip !text-[0.58rem] border-orange-500/25 text-orange-300">In development</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[var(--text-primary)]">
                    Join the Document AI waitlist
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
                    There is no self-serve product or published subscription price yet.
                    Share your document workflow and we will contact you when a suitable
                    pilot is available.
                  </p>
                  {documentPackage && (
                    <p className="mt-4 text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                      Need a custom workflow now? Document Processing Automation starts at{' '}
                      <span className="font-semibold text-[color:var(--accent-orange)]">
                        ₹{documentPackage.setupFrom.toLocaleString('en-IN')}
                      </span>{' '}
                      setup, with support from ₹{documentPackage.monthlySupportFrom.toLocaleString('en-IN')}/month.
                      Third-party OCR and AI usage are separate.
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2.5">
                  <Link href={demoHref('Medhavya Document AI')} className="btn btn-primary w-full">
                    Join the waitlist <ArrowRight size={14} />
                  </Link>
                  <Link href="/ai-automation/document-automation" className="btn btn-ghost w-full">
                    See document automation <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <FaqSection
        faqs={product.faqs}
        eyebrow={`${product.shortName} answers`}
        title={
          <>
            Questions about
            <br />
            <span className="text-gradient">{product.shortName}.</span>
          </>
        }
        description="Availability, trials, scope and support for this product. If your use case is different, ask us before assuming it is covered."
      />

      <ContactCTA />
    </>
  )
}
