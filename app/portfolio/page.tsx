import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PortfolioHero from '@/sections/portfolio/PortfolioHero'
import PortfolioGrid from '@/sections/portfolio/PortfolioGrid'
import ContactCTA from '@/sections/home/ContactCTA'
import { projects } from '@/data/portfolio'
import { products } from '@/data/products'
import { COMPANY_NAME } from '@/lib/site'

const SITE_URL = 'https://medhavya.com'

export const metadata: Metadata = {
  title: 'Portfolio — 18 Client Projects Across ERP, AI, SaaS & Web',
  description:
    'Explore 18 client projects built by Medhavya — stock ERP, AI trading platforms, school ERP, cybersecurity dashboards, real estate portals, SaaS applications and e-commerce platforms.',
  alternates: { canonical: 'https://medhavya.com/portfolio' },
  openGraph: {
    url: 'https://medhavya.com/portfolio',
    title: 'Portfolio | Client Projects — ERP, AI, SaaS & Web | Medhavya',
    description:
      '18 client projects with walkthroughs where available: stock ERP, AI trading, school ERP, cybersecurity, real estate portals, SaaS and e-commerce.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Medhavya Portfolio' }],
  },
  twitter: {
    title: 'Portfolio | Medhavya — ERP, AI, SaaS & Web Client Projects',
    description: '18 client projects with walkthroughs where available: stock ERP, AI trading, school ERP, cybersecurity, real estate, SaaS and e-commerce.',
  },
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
    { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://medhavya.com/portfolio' },
  ],
}

const portfolioSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Medhavya Project Portfolio',
  description: 'Client projects delivered by Medhavya across ERP, AI, SaaS, web and e-commerce.',
  numberOfItems: projects.length,
  itemListElement: projects.map((project, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: project.videoUrl
      ? {
          '@type': 'VideoObject',
          name: `${project.title} — Video Walkthrough`,
          description: project.description,
          thumbnailUrl: `${SITE_URL}${project.imageUrl}`,
          contentUrl: `${SITE_URL}${project.videoUrl}`,
          uploadDate: '2026-08-30',
          publisher: { '@type': 'Organization', name: COMPANY_NAME, legalName: COMPANY_NAME, url: SITE_URL },
          ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
        }
      : {
          '@type': 'WebSite',
          name: project.title,
          description: project.description,
          url: project.liveUrl ?? `${SITE_URL}/portfolio`,
          image: `${SITE_URL}${project.imageUrl}`,
          publisher: { '@type': 'Organization', name: COMPANY_NAME, legalName: COMPANY_NAME, url: SITE_URL },
        },
  })),
}

export default function PortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <PortfolioHero />

      <section className="pb-10">
        <div className="container-page">
          <div className="rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.04] p-5 sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[color:var(--accent-orange)]">
                  Medhavya-owned products
                </span>
                <h2 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                  Products we operate, not client projects.
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
                StockFlow, AI Lead Assistant and Document AI are Medhavya products. The client
                project grid starts below.
              </p>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/35"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">
                      {product.shortName}
                    </span>
                    <ArrowRight
                      size={13}
                      className="text-[var(--text-dim)] transition-colors group-hover:text-[color:var(--accent-orange)]"
                    />
                  </span>
                  <span className="mt-1 block font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[var(--text-dim)]">
                    {product.availabilityLabel}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container-page">
        <div className="mb-6 flex flex-col gap-2 border-b border-[var(--border-glass)] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">Client projects</span>
            <h2 className="heading-md mt-3">Built for clients, with their permission to show.</h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
            These systems belong to their respective owners. They are not Medhavya SaaS products.
          </p>
        </div>
      </div>

      <PortfolioGrid />
      <ContactCTA />
    </>
  )
}
