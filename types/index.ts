import type { LucideIcon } from 'lucide-react'

export interface Service {
  id: string
  slug: string
  icon: LucideIcon
  title: string
  shortDesc: string
  description: string
  benefits: string[]
  category: string
}

export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  category: 'web' | 'erp' | 'ai' | 'saas'
  imageUrl: string
  videoUrl?: string
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

export interface PricingTier {
  name: string
  priceRange: string
  priceRangeUSD: string
  description: string
  features: string[]
  highlighted: boolean
  ctaLabel: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  company: string
  role: string
  rating: number
  imageUrl?: string
  duration?: string
  project?: string
  /** Verified industry context for the customer. */
  industry?: string
}

export interface FAQItem {
  question: string
  answer: string
}

export type ProductAvailability = 'early-access' | 'service' | 'coming-soon'

export interface ProductBenefit {
  title: string
  description: string
}

export interface ProductScreenshot {
  src: string
  alt: string
  width: number
  height: number
  label: string
  fit?: 'pan' | 'contain' | 'cover'
}

export interface ProductGallery {
  screenshots: ProductScreenshot[]
  websiteUrl: string
  websiteLabel: string
}

export interface Product {
  id: string
  slug: string
  name: string
  shortName: string
  category: string
  description: string
  overview: string
  problem: string
  features: string[]
  benefits: ProductBenefit[]
  availability: ProductAvailability
  availabilityLabel: string
  ctaLabel: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  icon: LucideIcon
  preview: 'stockflow' | 'lead-assistant' | 'document-ai'
  heroGallery?: ProductGallery
  bestFor: string[]
  faqs: FAQItem[]
  metaTitle: string
  metaDescription: string
}

export interface AutomationService {
  id: string
  slug: string
  name: string
  shortName: string
  category: string
  description: string
  problem: string
  solution: string
  benefits: string[]
  includes: string[]
  icon: LucideIcon
  bestFor: string[]
  faqs: FAQItem[]
  metaTitle: string
  metaDescription: string
}

export interface IndustrySolution {
  id: string
  slug: string
  name: string
  shortName: string
  description: string
  problems: string[]
  howWeHelp: string[]
  relevantProducts: string[]
  availability: 'early-access' | 'custom'
  availabilityLabel: string
  icon: LucideIcon
}

export interface StockFlowPlan {
  id: string
  name: string
  monthlyPrice: number
  description: string
  userLimit: string
  features: string[]
  highlighted: boolean
  badge?: string
  ctaLabel: string
}

export interface AutomationPackage {
  id: string
  name: string
  setupFrom: number
  monthlySupportFrom: number
  description: string
  thirdPartyNote: string
}

export interface LeadInput {
  name: string
  email: string
  phone: string
  company: string
  industry: string
  interest: string
  requirements: string
  consent: boolean
  website?: string
  source?: string
  pagePath?: string
  utmSource?: string
  utmMedium?: string
  utmCampaign?: string
  utmTerm?: string
  utmContent?: string
  referrer?: string
}
