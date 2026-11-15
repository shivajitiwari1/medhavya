import type { Metadata } from 'next'
import PortfolioHero from '@/sections/portfolio/PortfolioHero'
import PortfolioGrid from '@/sections/portfolio/PortfolioGrid'
import ContactCTA from '@/sections/home/ContactCTA'
import { projects } from '@/data/portfolio'

const SITE_URL = 'https://medhavya.com'

export const metadata: Metadata = {
  title: 'Portfolio — 18 Real ERP, AI, SaaS & Web Projects with Video Demos',
  description:
    'Explore 18 real projects built by Medhavya — stock ERP, AI trading platforms, school ERP, cybersecurity dashboards, real estate portals, SaaS applications and e-commerce platforms.',
  alternates: { canonical: 'https://medhavya.com/portfolio' },
  openGraph: {
    url: 'https://medhavya.com/portfolio',
    title: 'Portfolio | Real Projects — ERP, AI, SaaS & Web | Medhavya',
    description:
      '18 real-world projects with video walkthroughs: stock ERP, AI trading, school ERP, cybersecurity, real estate portals, SaaS and e-commerce — built by Medhavya.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Medhavya Portfolio' }],
  },
  twitter: {
    title: 'Portfolio | Medhavya — ERP, AI, SaaS & Web Projects',
    description: '18 real projects with video walkthroughs: stock ERP, AI trading, school ERP, cybersecurity, real estate, SaaS and e-commerce.',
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
  description: 'Software projects delivered by Medhavya across ERP, AI, SaaS, web and e-commerce.',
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
          publisher: { '@type': 'Organization', name: 'Medhavya', url: SITE_URL },
          ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
        }
      : {
          '@type': 'WebSite',
          name: project.title,
          description: project.description,
          url: project.liveUrl ?? `${SITE_URL}/portfolio`,
          image: `${SITE_URL}${project.imageUrl}`,
          publisher: { '@type': 'Organization', name: 'Medhavya', url: SITE_URL },
        },
  })),
}

export default function PortfolioPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }} />
      <PortfolioHero />
      <PortfolioGrid />
      <ContactCTA />
    </>
  )
}
