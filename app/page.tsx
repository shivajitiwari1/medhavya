import type { Metadata } from 'next'
import Hero from '@/sections/home/Hero'
import ServicesSection from '@/sections/home/Services'
import WhyUs from '@/sections/home/WhyUs'
import TechStack from '@/sections/home/TechStack'
import Process from '@/sections/home/Process'
import PortfolioPreview from '@/sections/home/PortfolioPreview'
import Testimonials from '@/sections/home/Testimonials'
import Pricing from '@/sections/home/Pricing'
import FAQ from '@/sections/home/FAQ'
import ContactCTA from '@/sections/home/ContactCTA'
import { faqs } from '@/data/faq'

export const metadata: Metadata = {
  title: 'Medhavya | AI-Powered Software Development Company India',
  description:
    'Medhavya builds Next.js apps, ERP systems, AI automation, SaaS platforms & CRM solutions for startups and enterprises worldwide. India-based, global delivery.',
  alternates: { canonical: 'https://medhavya.com' },
  openGraph: {
    url: 'https://medhavya.com',
    title: 'Medhavya | AI-Powered Software Development Company India',
    description:
      'Medhavya builds Next.js apps, ERP systems, AI automation, SaaS platforms & CRM solutions for startups and enterprises worldwide.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Medhavya' }],
  },
  twitter: {
    title: 'Medhavya | AI-Powered Software Development Company India',
    description: 'Next.js, ERP, AI automation, SaaS & CRM development. India-based, global delivery.',
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Medhavya',
  url: 'https://medhavya.com',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://medhavya.com/?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Hero />
      <ServicesSection />
      <WhyUs />
      <TechStack />
      <Process />
      <PortfolioPreview />
      <Testimonials />
      <Pricing />
      <FAQ />
      <ContactCTA />
    </>
  )
}
