import type { Metadata } from 'next'
import ContactHero from '@/sections/contact/ContactHero'
import ContactLayout from '@/sections/contact/ContactLayout'
import { COMPANY_NAME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us — Book a Free Consultation',
  description:
    'Contact Medhavya about business software, AI automation or a custom project. Book a free consultation, WhatsApp us on +91-8595692452, or send a message. We aim to reply within two business hours.',
  alternates: { canonical: 'https://medhavya.com/contact' },
  openGraph: {
    url: 'https://medhavya.com/contact',
    title: 'Contact Medhavya | Book a Free Consultation',
    description:
      'Discuss a product demo, AI automation workflow or custom business software with Medhavya.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact Medhavya' }],
  },
  twitter: {
    title: 'Contact Medhavya | Book a Free Consultation',
    description:
      'Book a free consultation or WhatsApp Medhavya about your business software requirements.',
  },
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://medhavya.com/contact' },
  ],
}

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Medhavya',
  url: 'https://medhavya.com/contact',
  description: 'Contact Medhavya for a free project quote or discovery call.',
  mainEntity: {
    '@type': 'Organization',
    name: COMPANY_NAME,
    legalName: COMPANY_NAME,
    alternateName: ['Medhavya'],
    email: 'shivajitiwari@medhavya.com',
    telephone: '+91-8595692452',
    url: 'https://medhavya.com',
  },
}

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
      <ContactHero />
      <ContactLayout />
    </>
  )
}
