import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import ClientProviders from '@/components/ClientProviders'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingActions from '@/components/FloatingActions'
import Chatbot from '@/components/Chatbot'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const SITE_URL = 'https://medhavya.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Medhavya | AI-Powered Software Development Company India',
    template: '%s | Medhavya',
  },
  description:
    'Medhavya is an AI-first software development company in India building custom Next.js apps, AI automation, ERP systems, SaaS platforms and CRM solutions for startups and enterprises worldwide.',
  keywords: [
    'software development company India',
    'Next.js development agency',
    'AI automation software India',
    'ERP system development',
    'SaaS development company India',
    'CRM software development',
    'web development agency India',
    'API integration services',
    'custom software development India',
    'Medhavya',
    'Medhavya Technologies',
    'Medhavya software agency India',
    'software agency Lucknow',
    'React development company',
    'Node.js development India',
    'mobile app development India',
    'digital transformation India',
  ],
  authors: [{ name: 'Medhavya', url: SITE_URL }],
  creator: 'Medhavya',
  publisher: 'Medhavya',
  category: 'Technology',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Medhavya',
    url: SITE_URL,
    title: 'Medhavya | AI-Powered Software Development Company India',
    description:
      'Premier software development agency in India. Next.js, AI automation, ERP, SaaS & CRM solutions for global clients.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Medhavya — AI-Powered Software Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@medhavya',
    creator: '@medhavya',
    title: 'Medhavya | AI-Powered Software Development Company India',
    description:
      'Premier software agency in India — Next.js, AI automation, ERP & SaaS development.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  // Add verification tokens through environment variables rather than
  // committing placeholder values that would fail Search Console checks.
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
}

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#070a12' },
    { media: '(prefers-color-scheme: light)', color: '#f6f4ef' },
  ],
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: 'Medhavya',
  alternateName: ['Medhavya Technologies', 'Medhavya Software'],
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/opengraph-image`,
  description:
    'Medhavya is an AI-first software development company in India specialising in Next.js, AI automation, ERP systems, SaaS platforms, CRM solutions, and web development for global clients.',
  foundingDate: '2019',
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 10 },
  knowsAbout: [
    'Next.js Development', 'React Development', 'AI Automation',
    'ERP Systems', 'SaaS Development', 'CRM Solutions',
    'Web Development', 'API Integration', 'SEO Optimisation',
  ],
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Australia' },
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-8595692452',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
      contactOption: 'TollFree',
    },
    {
      '@type': 'ContactPoint',
      email: 'shivajitiwari@medhavya.com',
      contactType: 'customer service',
    },
  ],
  sameAs: [
    'https://www.linkedin.com/company/medhavya',
    'https://github.com/shivajitiwari1',
    'https://twitter.com/medhavya',
    'https://www.instagram.com/medhavya',
    'https://www.facebook.com/medhavya',
    'https://www.youtube.com/@medhavya',
  ],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'IN',
    addressRegion: 'Uttar Pradesh',
    addressLocality: 'Lucknow',
  },
  email: 'shivajitiwari@medhavya.com',
  telephone: '+91-8595692452',
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software Development Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Next.js Application Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Automation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'ERP Systems' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CRM Solutions' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SaaS Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'API Integrations' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO Optimisation' } },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${GeistMono.variable} antialiased`}
      >
        <ClientProviders>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <Chatbot />
        </ClientProviders>
      </body>
    </html>
  )
}
