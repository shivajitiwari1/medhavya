import type { Metadata } from 'next'
import AboutStory from '@/sections/about/AboutStory'
import AboutMission from '@/sections/about/AboutMission'
import AboutProcess from '@/sections/about/AboutProcess'
import AboutValues from '@/sections/about/AboutValues'
import ContactCTA from '@/sections/home/ContactCTA'

export const metadata: Metadata = {
  title: 'About Us — AI-First Software Agency in India',
  description:
    'Learn about Medhavya — our story, mission, AI-first philosophy, and the values behind our software development agency in India.',
  alternates: { canonical: 'https://medhavya.com/about' },
  openGraph: {
    url: 'https://medhavya.com/about',
    title: 'About Medhavya | AI-First Software Agency India',
    description:
      "Meet the team behind Medhavya — India's AI-first software development agency delivering ERP, SaaS, and web solutions worldwide.",
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About Medhavya' }],
  },
  twitter: {
    title: 'About Medhavya | AI-First Software Agency India',
    description: 'Meet the team behind Medhavya — AI-first software agency delivering ERP, SaaS & web solutions worldwide.',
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
  name: 'Medhavya',
  url: 'https://medhavya.com',
  description:
    "India's AI-first software development agency specialising in Next.js, ERP, AI automation, SaaS and CRM solutions.",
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
