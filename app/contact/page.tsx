import type { Metadata } from 'next'
import ContactHero from '@/sections/contact/ContactHero'
import ContactLayout from '@/sections/contact/ContactLayout'

export const metadata: Metadata = {
  title: 'Contact Us — Get a Free Project Quote',
  description:
    'Contact Medhavya to start your project. Book a free 30-min discovery call, WhatsApp us on +91-8595692452, or send a message. Fast response guaranteed.',
  alternates: { canonical: 'https://medhavya.com/contact' },
  openGraph: {
    url: 'https://medhavya.com/contact',
    title: 'Contact Medhavya | Get a Free Project Quote',
    description:
      'Start your software project with Medhavya. Free discovery call, WhatsApp support & fast response guaranteed.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact Medhavya' }],
  },
  twitter: {
    title: 'Contact Medhavya | Get a Free Project Quote',
    description: 'Book a free discovery call or WhatsApp Medhavya to start your software project today.',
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
    name: 'Medhavya',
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
