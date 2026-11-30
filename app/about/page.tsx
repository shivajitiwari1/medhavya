import type { Metadata } from 'next'
import AboutStory from '@/sections/about/AboutStory'
import AboutMission from '@/sections/about/AboutMission'
import AboutProcess from '@/sections/about/AboutProcess'
import AboutValues from '@/sections/about/AboutValues'
import ContactCTA from '@/sections/home/ContactCTA'
import { COMPANY_NAME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Us — AI Automation & Business Software Company',
  description:
    'Learn about Medhavya — our story, mission and the values behind our business software, SaaS products and AI automation work.',
  alternates: { canonical: 'https://medhavya.com/about' },
  openGraph: {
    url: 'https://medhavya.com/about',
    title: 'About Medhavya | AI Automation & Business Software',
    description:
      'Meet the team behind Medhavya — business software, SaaS products and AI automation for growing companies.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About Medhavya' }],
  },
  twitter: {
    title: 'About Medhavya | AI Automation & Business Software',
    description:
      'Business software, SaaS products and AI automation built around real workflows.',
  },
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
    { '@type': 'ListItem', position: 2, name: 'About', item: 'https://medhavya.com/about' },
  ],
}

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: COMPANY_NAME,
  legalName: COMPANY_NAME,
  alternateName: ['Medhavya'],
  url: 'https://medhavya.com',
  description:
    'Business software, SaaS products and AI automation, with custom ERP, CRM and web application development for growing companies.',
  areaServed: ['India', 'USA', 'UK', 'UAE', 'Worldwide'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software Development Services',
  },
  knowsAbout: ['Next.js', 'ERP Development', 'AI Automation', 'SaaS Platforms', 'CRM Solutions', 'API Integration'],
  foundingDate: '2019',
  email: 'shivajitiwari@medhavya.com',
  telephone: '+91-8595692452',
  address: { '@type': 'PostalAddress', addressCountry: 'IN' },
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <AboutStory />
      <AboutMission />
      <AboutProcess />
      <AboutValues />
      <ContactCTA />
    </>
  )
}
