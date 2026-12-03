export const SITE_URL = 'https://medhavya.com'
export const COMPANY_NAME = 'MEDHAVYA DIGITAL SOLUTIONS LLP'
export const TRADING_NAME = 'Medhavya'
export const CONTACT_EMAIL = 'shivajitiwari@medhavya.com'
export const CONTACT_PHONE = '+91 85956 92452'
export const CONTACT_PHONE_E164 = '+918595692452'
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '918595692452'
export const COMPANY_LOCATION = 'Noida, India · Remote worldwide'

export const DEMO_PATH = '/book-demo'

export function whatsappUrl(
  message = "Hi Medhavya! I'd like to discuss my business requirements."
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function demoHref(interest?: string) {
  if (!interest) return DEMO_PATH
  return `${DEMO_PATH}?interest=${encodeURIComponent(interest)}`
}

export const DEMO_INTERESTS = [
  'Medhavya StockFlow',
  'Medhavya AI Lead Assistant',
  'Medhavya Document AI',
  'AI automation',
  'WhatsApp Business Automation',
  'AI Website Assistant',
  'Lead Follow-up Automation',
  'Document Processing Automation',
  'Custom ERP or CRM',
  'Custom software development',
  'Not sure yet — need guidance',
] as const

export type DemoInterest = (typeof DEMO_INTERESTS)[number]

/**
 * Convert a deep-linked interest into one of the canonical form options.
 * Recognize the canonical name and product labels without the brand prefix.
 */
export function resolveDemoInterest(value?: string | null): string {
  if (!value) return ''
  const normalized = value.trim().toLowerCase()
  if (!normalized) return ''

  return (
    DEMO_INTERESTS.find((interest) => {
      const label = interest.toLowerCase()
      return label === normalized || label.replace(/^medhavya /, '') === normalized
    }) ?? ''
  )
}

/** Pick a sensible demo interest for each industry solution card. */
export function interestForIndustrySolution(slug: string): DemoInterest {
  switch (slug) {
    case 'retail-wholesale':
      return 'Medhavya StockFlow'
    case 'real-estate':
      return 'Medhavya AI Lead Assistant'
    case 'distribution':
    case 'small-manufacturing':
      return 'Custom ERP or CRM'
    case 'schools-daycare':
      return 'AI Website Assistant'
    case 'residential-societies':
      return 'Custom software development'
    default:
      return 'Not sure yet — need guidance'
  }
}

export const INDUSTRY_OPTIONS = [
  'Retail & Wholesale',
  'Distribution',
  'Small Manufacturing',
  'Real Estate',
  'Schools & Daycare',
  'Residential Society',
  'Professional Services',
  'Technology / SaaS',
  'Other',
] as const

export const PROJECT_BUDGET_OPTIONS = [
  'Under ₹25k / $300', '₹25k – ₹1L / $300 – $1,200', '₹1L – ₹3L / $1,200 – $3,600',
  '₹3L+ / $3,600+', 'Not sure yet',
] as const

export const PROJECT_TIMELINE_OPTIONS = [
  'As soon as possible', 'Within 1–2 months', 'In 3–6 months', 'Just exploring',
] as const
