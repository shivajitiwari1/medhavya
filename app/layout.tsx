import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import ClientProviders from '@/components/ClientProviders'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FloatingActions from '@/components/FloatingActions'
import ChatLauncher from '@/components/ChatLauncher'
import { JsonLd } from '@/components/ui/json-ld'
import { COMPANY_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Medhavya | AI Automation, SaaS Products & Business Software',
    template: '%s | Medhavya',
  },
  description:
    'Medhavya builds intelligent business software, SaaS products and AI automation solutions for growing businesses. Explore StockFlow, lead automation and custom ERP, CRM and software development.',
  keywords: [
    'AI automation services',
    'SaaS products India',
    'inventory management software',
    'stock management software',
    'WhatsApp business automation',
    'AI lead assistant',
    'document processing automation',
    'custom ERP software',
    'CRM development',
    'SaaS development',
    'business process automation',
    'business software company India',
    'Medhavya',
    'Medhavya StockFlow',
  ],
  authors: [{ name: COMPANY_NAME, url: SITE_URL }],
  creator: COMPANY_NAME,
  publisher: COMPANY_NAME,
  category: 'Business Software',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Medhavya',
    url: SITE_URL,
    title: 'Medhavya | AI Automation, SaaS Products & Business Software',
    description:
      'Run your business smarter with AI and business software. Explore Medhavya products, automation and custom business systems.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Medhavya — AI Automation, SaaS Products & Business Software',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@medhavya',
    creator: '@medhavya',
    title: 'Medhavya | AI Automation, SaaS Products & Business Software',
    description:
      'SaaS products, AI automation and custom business software for growing businesses.',
    images: ['/opengraph-image'],
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: [
    {
      url: '/favicon.svg',
      type: 'image/svg+xml',
      sizes: 'any',
    },
    {
      url: '/favicon.ico',
      type: 'image/x-icon',
      sizes: 'any',
    },
    {
      url: '/icon',
      type: 'image/png',
      sizes: '512x512',
    },
    {
      url: '/apple-touch-icon.png',
      type: 'image/png',
      sizes: '180x180',
      rel: 'apple-touch-icon',
    },
  ],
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
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY_NAME,
  legalName: COMPANY_NAME,
  alternateName: ['Medhavya'],
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/icon`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/opengraph-image`,
  description:
    'Medhavya builds AI automation, SaaS products and business software, including inventory management, lead workflows, document automation and custom ERP, CRM and web applications.',
  foundingDate: '2019',
  knowsAbout: [
    'AI Automation',
    'SaaS Products',
    'Inventory Management Software',
    'Stock Management Software',
    'WhatsApp Business Automation',
    'Lead Management Automation',
    'Document Processing Automation',
    'Custom ERP Software',
    'CRM Solutions',
    'Business Software Development',
    'Next.js Application Development',
    'API Integration',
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
      contactType: 'sales',
      availableLanguage: ['English', 'Hindi'],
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
    addressLocality: 'Noida',
  },
  email: 'shivajitiwari@medhavya.com',
  telephone: '+91-8595692452',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Business software and AI automation',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Medhavya StockFlow',
          applicationCategory: 'BusinessApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Medhavya AI Lead Assistant',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Medhavya Document AI',
          applicationCategory: 'BusinessApplication',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'WhatsApp Business Automation',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'AI Website Assistant',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Document Processing Automation',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom ERP and CRM Development',
        },
      },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <ClientProviders>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <FloatingActions />
          <ChatLauncher />
        </ClientProviders>
      </body>
    </html>
  )
}
