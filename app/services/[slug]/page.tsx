import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Mail,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { servicePages } from '@/data/servicePages'
import { services } from '@/data/services'
import { COMPANY_NAME } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) return {}

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: { canonical: `https://medhavya.com/services/${service.slug}` },
    openGraph: {
      url: `https://medhavya.com/services/${service.slug}`,
      title: service.metaTitle,
      description: service.metaDescription,
      images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: { title: service.metaTitle, description: service.metaDescription },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) notFound()

  const catalogueEntry = services.find((item) => item.slug === service.slug)
  const Icon = catalogueEntry?.icon ?? Sparkles
  const related = servicePages
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
      { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://medhavya.com/services' },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `https://medhavya.com/services/${service.slug}`,
      },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    provider: { '@type': 'Organization', name: COMPANY_NAME, legalName: COMPANY_NAME, url: 'https://medhavya.com' },
    areaServed: 'Worldwide',
    serviceType: 'Software Development',
    url: `https://medhavya.com/services/${service.slug}`,
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }

  return (
    <div className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* Hero */}
      <section className="relative pb-16 pt-28 sm:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] grid-lines" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-20 size-[26rem] rounded-full bg-brand-orange/10 blur-[120px]"
        />

        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-dim)]">
            <Link href="/" className="transition-colors hover:text-[color:var(--accent-orange)]">
              Home
            </Link>
            <ChevronRight size={12} />
            <Link href="/services" className="transition-colors hover:text-[color:var(--accent-orange)]">
              Services
            </Link>
            <ChevronRight size={12} />
            <span className="text-[var(--text-muted)]">{service.title}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
            <div>
              <span className="eyebrow">{service.title}</span>
              <h1 className="heading-xl mt-5">
                <span className="text-gradient-soft">{service.headline}</span>
              </h1>
              <p className="lead mt-5 max-w-2xl">{service.subheadline}</p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="btn btn-primary"
                >
                  Start a {service.title.toLowerCase()} project <ArrowRight size={15} />
                </Link>
                <Link href="/portfolio" className="btn btn-ghost">
                  See live work
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
                {['Written scope & fixed price', 'Weekly demos', 'Source code ownership'].map(
                  (point) => (
                    <span
                      key={point}
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]"
                    >
                      <Check size={12} className="text-[color:var(--accent-orange)]" />
                      {point}
                    </span>
                  )
                )}
              </div>
            </div>

            <aside className="surface-strong h-fit p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="icon-tile size-11">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-dim)]">At a glance</p>
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {service.title}
                  </p>
                </div>
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5">
                {service.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="mt-1 text-[0.65rem] leading-snug text-[var(--text-dim)]">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-2xl font-bold tracking-tight text-gradient">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 space-y-2 border-t border-[var(--border-glass)] pt-5">
                <a
                  href={`mailto:shivajitiwari@medhavya.com?subject=${encodeURIComponent(`${service.title} enquiry`)}`}
                  className="flex items-center gap-2 text-xs text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  <Mail size={13} />
                  shivajitiwari@medhavya.com
                </a>
                <a
                  href="https://wa.me/918595692452"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-[var(--text-muted)] transition-colors hover:text-emerald-500"
                >
                  <MessageCircle size={13} />
                  WhatsApp +91 85956 92452
                </a>
                <p className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <Clock size={13} />
                  Reply within 2 business hours
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="eyebrow">What you get</span>
            <h2 className="heading-lg mt-4">
              Built around outcomes,
              <br />
              <span className="text-gradient">not billable hours.</span>
            </h2>
            <p className="lead mt-4">{service.description}</p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand-orange/10 text-[color:var(--accent-orange)]">
                    <Check size={15} strokeWidth={2.5} />
                  </span>
                  <span className="font-mono text-[0.6rem] text-[var(--text-dim)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-[var(--text-primary)]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {benefit.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">How we work</span>
            <h2 className="heading-lg mt-4">
              A clear path
              <br />
              <span className="text-gradient">to launch.</span>
            </h2>
            <p className="lead mt-4 max-w-sm">
              You always know what is happening this week, what comes next, and
              what we need from you.
            </p>
            <Link
              href={`/contact?service=${service.slug}`}
              className="link-arrow mt-6"
            >
              Book a discovery call <ArrowRight size={14} />
            </Link>
          </div>

          <ol className="relative space-y-3 border-l border-[var(--border-glass)] pl-6 sm:pl-8">
            {service.process.map((step) => (
              <li key={step.step} className="relative rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:p-6">
                <span className="absolute -left-[2.05rem] top-7 size-2.5 -translate-x-1/2 rounded-full bg-brand-orange ring-4 ring-[var(--bg-primary)] sm:-left-[2.55rem]" />
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {step.title}
                  </h3>
                  <span className="font-mono text-[0.65rem] tracking-[0.12em] text-[color:var(--accent-orange)]">
                    {step.step}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Technologies */}
      <section className="border-y border-[var(--border-glass)] bg-[var(--bg-secondary)] py-14">
        <div className="container-page">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="eyebrow">Stack</span>
              <h2 className="heading-md mt-3">Tools chosen for the job — not the trend.</h2>
            </div>
            <div className="flex max-w-2xl flex-wrap gap-2">
              {service.technologies.map((technology) => (
                <span key={technology} className="chip !px-3 !py-1.5">
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Questions</span>
            <h2 className="heading-lg mt-4">
              Before you
              <br />
              <span className="text-gradient">commit.</span>
            </h2>
            <p className="lead mt-4 max-w-sm">
              The questions we answer most often on discovery calls for {service.title.toLowerCase()}.
            </p>
            <div className="mt-6 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Something else on your mind?
              </p>
              <Link
                href="/contact"
                className="link-arrow mt-2"
              >
                Ask the team <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {service.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[color:var(--accent-orange)] [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="grid size-6 shrink-0 place-items-center rounded-full border border-[var(--border-glass)] text-[color:var(--accent-orange)] transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-[var(--text-muted)]">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="section border-t border-[var(--border-glass)] bg-[var(--bg-secondary)]">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Keep exploring</span>
              <h2 className="heading-md mt-3">Often paired with {service.title.toLowerCase()}.</h2>
            </div>
            <Link href="/services" className="btn btn-ghost btn-sm">
              All services <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((item) => {
              const relatedIcon =
                services.find((entry) => entry.slug === item.slug)?.icon ?? Sparkles
              const RelatedIcon = relatedIcon

              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-all hover:border-brand-orange/30 hover:bg-[var(--surface-hover)]"
                >
                  <span className="icon-tile size-10 !rounded-lg">
                    <RelatedIcon size={17} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.subheadline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[color:var(--accent-orange)]">
                    Explore service <ArrowRight size={12} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border border-brand-orange/20 bg-[linear-gradient(135deg,rgba(249,115,22,0.13),rgba(30,58,95,0.16)_55%,transparent)] p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand-orange/15 blur-[90px]"
            />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div>
                <span className="eyebrow">Next step</span>
                <h2 className="heading-lg mt-4">
                  Let&apos;s scope your
                  <br />
                  <span className="text-gradient">{service.title.toLowerCase()} project.</span>
                </h2>
                <p className="lead mt-4 max-w-xl">
                  A 20-minute call, a written scope, and a fixed price. No obligation
                  and no sales theatre.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="btn btn-primary w-full"
                >
                  Book a free discovery call <ArrowRight size={15} />
                </Link>
                <a
                  href="https://wa.me/918595692452"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full"
                >
                  <MessageCircle size={15} className="text-emerald-500" />
                  WhatsApp the team
                </a>
                <a
                  href="mailto:shivajitiwari@medhavya.com"
                  className="mt-1 text-center text-xs text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  or email shivajitiwari@medhavya.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
