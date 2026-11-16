import type { Metadata } from 'next'
import { SITE_URL } from './site'

interface PageMetadataInput {
  title: string
  description: string
  path: string
  keywords?: string[]
  image?: string
  imageAlt?: string
  noIndex?: boolean
}

/**
 * Build consistent metadata for a page, including a canonical URL that always
 * matches the public production domain.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image = '/opengraph-image',
  imageAlt = 'Medhavya — AI Automation, SaaS Products & Business Software',
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`
  const fullTitle = path === '/' ? title : `${title} | Medhavya`

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: 'Medhavya',
      url,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  }
}

export function breadcrumbSchema(
  items: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  }
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function serviceSchema({
  name,
  description,
  path,
  category,
  offers,
}: {
  name: string
  description: string
  path: string
  category?: string
  offers?: Array<{ name: string; price?: number; description?: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    ...(category ? { serviceType: category } : {}),
    url: `${SITE_URL}${path}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: ['India', 'United States', 'United Kingdom', 'United Arab Emirates', 'Australia'],
    ...(offers?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${name} options`,
            itemListElement: offers.map((offer) => ({
              '@type': 'Offer',
              name: offer.name,
              ...(offer.price
                ? {
                    price: offer.price,
                    priceCurrency: 'INR',
                    availability: 'https://schema.org/InStock',
                  }
                : {}),
              ...(offer.description ? { description: offer.description } : {}),
            })),
          },
        }
      : {}),
  }
}
