import type { Metadata } from 'next'
import BlogIndex from '@/sections/blog/BlogIndex'
import { JsonLd } from '@/components/ui/json-ld'

export const metadata: Metadata = {
  title: 'Blog — Software Development Insights & Guides',
  description:
    'Practical articles on Next.js development, AI automation, ERP systems, SaaS building and CRM integration from the Medhavya team.',
  alternates: { canonical: 'https://medhavya.com/blog' },
  openGraph: {
    url: 'https://medhavya.com/blog',
    title: 'Blog | Medhavya — Software Development Insights & Guides',
    description:
      'Practical articles on Next.js, AI automation, ERP, SaaS and CRM from Medhavya.',
    images: [{ url: '/blog/opengraph-image', width: 1200, height: 630, alt: 'Medhavya Blog' }],
  },
  twitter: {
    title: 'Blog | Medhavya — Software Development Insights & Guides',
    description:
      'Practical articles on Next.js, AI automation, ERP, SaaS and CRM from Medhavya.',
    images: ['/blog/opengraph-image'],
  },
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://medhavya.com/blog' },
  ],
}

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <BlogIndex />
    </>
  )
}
