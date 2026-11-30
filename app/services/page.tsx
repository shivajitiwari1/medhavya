import type { Metadata } from 'next'
import ServicesHero from '@/sections/services/ServicesHero'
import ServicesGrid from '@/sections/services/ServicesGrid'
import ContactCTA from '@/sections/home/ContactCTA'
import { services } from '@/data/services'
import { COMPANY_NAME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Business Software Services — AI Automation, ERP, CRM & Web',
  description:
    'Custom software development services: Next.js web apps, AI automation, ERP systems, CRM solutions, SaaS platforms, API integrations and SEO. India-based, working with clients worldwide.',
  alternates: { canonical: 'https://medhavya.com/services' },
  openGraph: {
    url: 'https://medhavya.com/services',
    title: 'Business Software Services | AI, ERP, CRM & Web — Medhavya',
    description: 'Next.js, AI automation, ERP, CRM, SaaS, API integrations and SEO services from Medhavya.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Medhavya Services' }],
  },
  twitter: {
    title: 'Business Software Services | Medhavya',
    description: 'Next.js, AI automation, ERP, CRM, SaaS, API and SEO services from Medhavya.',
  },
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://medhavya.com/services' },
  ],
}

const serviceListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Medhavya Software Development Services',
  itemListElement: services.map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: s.title,
      description: s.description,
      provider: { '@type': 'Organization', name: COMPANY_NAME, legalName: COMPANY_NAME, url: 'https://medhavya.com' },
      areaServed: 'Worldwide',
      serviceType: 'Software Development',
    },
  })),
}

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceListSchema) }} />
      <ServicesHero />
      <ServicesGrid />
      <ContactCTA />
    </>
  )
}
