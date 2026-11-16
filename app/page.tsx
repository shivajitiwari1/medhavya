import type { Metadata } from 'next'
import Hero from '@/sections/home/Hero'
import Products from '@/sections/home/Products'
import AIAutomation from '@/sections/home/AIAutomation'
import IndustrySolutions from '@/sections/home/IndustrySolutions'
import WhyUs from '@/sections/home/WhyUs'
import Process from '@/sections/home/Process'
import PortfolioPreview from '@/sections/home/PortfolioPreview'
import Pricing from '@/sections/home/Pricing'
import Testimonials from '@/sections/home/Testimonials'
import FAQ from '@/sections/home/FAQ'
import ContactCTA from '@/sections/home/ContactCTA'
import { faqs } from '@/data/faq'
import { products } from '@/data/products'
import { faqSchema, pageMetadata } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'AI Automation, SaaS Products & Business Software',
  description:
    'Medhavya builds inventory software, AI automation and custom business systems. Explore StockFlow, AI lead workflows and practical automation for growing businesses.',
  path: '/',
  keywords: [
    'AI automation services',
    'business software company India',
    'inventory management software',
    'stock management software',
    'WhatsApp business automation',
    'custom ERP software',
    'SaaS development',
    'business process automation',
  ],
})

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Medhavya',
  url: SITE_URL,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#organization` },
}

const productListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Medhavya business software products',
  itemListElement: products.map((product, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: product.name,
    url: `${SITE_URL}/products/${product.slug}`,
    description: product.description,
  })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <Hero />
      <Products />
      <AIAutomation />
      <IndustrySolutions />
      <WhyUs />
      <Process />
      <PortfolioPreview />
      <Pricing />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  )
}
