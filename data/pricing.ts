import type {
  AutomationPackage,
  PricingTier,
  StockFlowPlan,
} from '@/types'

/**
 * Central pricing configuration.
 *
 * These are proposed launch / indicative prices. Change them here and every
 * route, card and schema reference stays in sync. No page collects payment:
 * StockFlow is early access and subscriptions are confirmed manually.
 */
export const stockflowPlans: StockFlowPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 999,
    description: 'For a single team getting stock and products under control.',
    userLimit: '2 users',
    features: [
      '2 users',
      'Basic inventory tracking',
      'Product management',
      'Basic reports',
    ],
    highlighted: false,
    ctaLabel: 'Join early access',
  },
  {
    id: 'growth',
    name: 'Growth',
    monthlyPrice: 1999,
    description: 'For growing businesses managing purchasing and suppliers.',
    userLimit: '5 users',
    features: [
      '5 users',
      'Inventory and sales management',
      'Purchase management',
      'Supplier management',
      'Stock alerts',
      'Advanced reports',
    ],
    highlighted: true,
    badge: 'Most useful',
    ctaLabel: 'Join early access',
  },
  {
    id: 'business',
    name: 'Business',
    monthlyPrice: 3999,
    description: 'For multi-branch operations that need controls and analytics.',
    userLimit: '10 users',
    features: [
      '10 users',
      'Multiple branches',
      'Role-based access',
      'Advanced analytics',
      'Priority support',
    ],
    highlighted: false,
    ctaLabel: 'Talk to us',
  },
]

export const automationPricing: AutomationPackage[] = [
  {
    id: 'website-assistant',
    name: 'AI Website Assistant',
    setupFrom: 7500,
    monthlySupportFrom: 2500,
    description:
      'A trained website assistant that answers visitor questions and captures qualified enquiries.',
    thirdPartyNote:
      'AI model usage and any third-party platform fees are billed separately at provider rates.',
  },
  {
    id: 'whatsapp-automation',
    name: 'WhatsApp Business Automation',
    setupFrom: 10000,
    monthlySupportFrom: 3500,
    description:
      'WhatsApp enquiry capture, instant answers, qualification and human handover.',
    thirdPartyNote:
      'WhatsApp Business API charges, message fees and AI usage are billed separately. Meta approval is required.',
  },
  {
    id: 'lead-follow-up',
    name: 'Lead Follow-up Automation',
    setupFrom: 10000,
    monthlySupportFrom: 3000,
    description:
      'Automated follow-up sequences, reminders, lead status updates and team alerts.',
    thirdPartyNote:
      'Email, SMS, WhatsApp and CRM provider charges are billed separately.',
  },
  {
    id: 'document-automation',
    name: 'Document Processing Automation',
    setupFrom: 15000,
    monthlySupportFrom: 4500,
    description:
      'Structured extraction from PDFs and business documents, with review and export workflows.',
    thirdPartyNote:
      'OCR, AI usage and storage/provider charges are billed separately based on volume.',
  },
]

export const customDevelopmentPricing: PricingTier[] = [
  {
    name: 'Starter',
    priceRange: '₹15,000 – ₹30,000',
    priceRangeUSD: '$200 – $400',
    description:
      'For a focused website or a small internal tool with a clear, limited scope.',
    features: [
      'Up to 5 pages or one small module',
      'Responsive design',
      'Contact or enquiry form',
      'Basic SEO setup',
      'Google Analytics',
      '1 revision round',
      '30-day support',
    ],
    highlighted: false,
    ctaLabel: 'Request a quote',
  },
  {
    name: 'Growth',
    priceRange: '₹50,000 – ₹1,50,000',
    priceRangeUSD: '$600 – $2,000',
    description:
      'For a custom ERP, CRM or web application with real business workflows.',
    features: [
      'Custom web application',
      'ERP or CRM module',
      'Database and API development',
      'Admin dashboard',
      'Authentication and roles',
      '3 revision rounds',
      '90-day support',
      'Deployment included',
    ],
    highlighted: true,
    ctaLabel: 'Discuss your project',
  },
  {
    name: 'Enterprise',
    priceRange: 'Custom quotation',
    priceRangeUSD: 'Custom quotation',
    description:
      'For multi-module systems, integrations and long-term product partnerships.',
    features: [
      'Multi-module ERP or SaaS platform',
      'Advanced integrations and reporting',
      'Security and role architecture',
      'Data migration',
      'Dedicated delivery plan',
      'Milestone-based payments',
      'Ongoing support options',
    ],
    highlighted: false,
    ctaLabel: 'Book a scoping call',
  },
]

/** Backwards-compatible alias used by the assistant and older imports. */
export const pricingTiers = customDevelopmentPricing

export const pricingDisclaimer =
  'Prices are indicative. Final pricing depends on business requirements, usage and implementation scope. Applicable taxes and third-party charges may be additional.'

export const stockflowPricingNote =
  'StockFlow is currently onboarding early-access businesses. The prices above are proposed launch prices, and no self-serve checkout or online payment is active on this website.'

export const supportNote =
  'Monthly support covers monitoring, maintenance, small improvements and support requests within an agreed scope. It does not include third-party subscription or usage charges.'
