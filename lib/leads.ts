import { mkdir, appendFile, realpath } from 'node:fs/promises'
import path from 'node:path'
import { ensurePrivatePath } from './private-path'

export interface ValidatedLead {
  id: string
  receivedAt: string
  name: string
  email: string
  phone: string
  company: string
  industry: string
  interest: string
  requirements: string
  budget: string
  timeline: string
  consent: true
  consentAt: string
  source: string
  pagePath: string
  referrer: string
  utmSource: string
  utmMedium: string
  utmCampaign: string
  utmTerm: string
  utmContent: string
  status: 'new'
}

export interface LeadValidationResult {
  errors: Record<string, string>
  lead: ValidatedLead | null
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d][\d\s().-]{5,24}$/

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

export function validateLead(raw: Record<string, unknown>, form: 'demo' | 'contact' = 'demo'): LeadValidationResult {
  const name = clean(raw.name, 80)
  const email = clean(raw.email, 254).toLowerCase()
  const phone = clean(raw.phone, 30)
  const company = clean(raw.company, 120)
  const industry = clean(raw.industry, 80)
  const interest = clean(raw.interest, 120)
  const requirements = clean(raw.requirements, 4000)
  const errors: Record<string, string> = {}

  if (name.length < 2) errors.name = 'Please enter your full name.'
  else if (/[\r\n]/.test(name)) errors.name = 'Please remove line breaks from your name.'

  if (!EMAIL_PATTERN.test(email) || !headerSafe(email)) {
    errors.email = 'Please enter a valid business email address.'
  }

  if (!phone && form === 'demo') errors.phone = 'Please enter a phone number so we can reach you.'
  else if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (form === 'demo' && company.length < 2) errors.company = 'Please enter your company or business name.'
  if (form === 'demo' && !industry) errors.industry = 'Please select your industry.'
  if (!interest) errors.interest = 'Please select a product or service.'
  if (requirements.length < 10) {
    errors.requirements = 'Please share at least a short description of your requirement.'
  }
  if (raw.consent !== true) {
    errors.consent = 'Please agree to the privacy policy so we can respond to your request.'
  }

  if (Object.keys(errors).length > 0) return { errors, lead: null }

  const consentAt = new Date().toISOString()

  return {
    errors: {},
    lead: {
      id: crypto.randomUUID(),
      receivedAt: consentAt,
      name: headerSafe(name),
      email: headerSafe(email),
      phone: headerSafe(phone),
      company: headerSafe(company),
      industry: headerSafe(industry),
      interest: headerSafe(interest),
      requirements: requirements.trim(),
      budget: clean(raw.budget, 60),
      timeline: clean(raw.timeline, 60),
      consent: true,
      consentAt,
      source: headerSafe(clean(raw.source, 120) || 'website'),
      pagePath: clean(raw.pagePath, 300).split(/[?#]/, 1)[0],
      referrer: referrerOrigin(raw.referrer),
      utmSource: clean(raw.utmSource, 120),
      utmMedium: clean(raw.utmMedium, 120),
      utmCampaign: clean(raw.utmCampaign, 160),
      utmTerm: clean(raw.utmTerm, 160),
      utmContent: clean(raw.utmContent, 160),
      status: 'new',
    },
  }
}

function referrerOrigin(value: unknown) {
  try {
    const url = new URL(clean(value, 500))
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.origin : ''
  } catch {
    return ''
  }
}

export interface LeadStoreResult {
  stored: boolean
  channels: string[]
  failures: string[]
}

function resolveLeadDirectory(): string | null {
  const configured = process.env.LEAD_STORAGE_DIR?.trim()
  if (configured) return ensurePrivatePath(configured)

  // Local development and preview environments get a convenient JSONL store.
  // Production should configure LEAD_STORAGE_DIR (persistent disk) or
  // LEAD_WEBHOOK_URL (CRM/automation endpoint) instead of relying on /tmp.
  if (process.env.NODE_ENV !== 'production') {
    return path.resolve(process.cwd(), '.data')
  }

  return null
}

async function storeToFile(lead: ValidatedLead): Promise<string | null> {
  const directory = resolveLeadDirectory()
  if (!directory) return null

  await mkdir(directory, { recursive: true, mode: 0o700 })
  ensurePrivatePath(await realpath(/* turbopackIgnore: true */ directory))
  const filename = `leads-${lead.receivedAt.slice(0, 7)}.jsonl`
  await appendFile(path.join(directory, filename), `${JSON.stringify(lead)}\n`, {
    encoding: 'utf8',
    mode: 0o600,
  })
  return path.join(directory, filename)
}

async function storeToWebhook(lead: ValidatedLead): Promise<boolean> {
  if (process.env.MAIL_MODE === 'mock') return false
  const url = process.env.LEAD_WEBHOOK_URL?.trim()
  if (!url) return false

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        ...(process.env.LEAD_WEBHOOK_SECRET
          ? { 'x-medhavya-lead-secret': process.env.LEAD_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({ type: 'lead.created', lead }),
      signal: controller.signal,
      cache: 'no-store',
      redirect: 'error',
    })

    return response.ok
  } finally {
    clearTimeout(timeout)
  }
}

/**
 * Persist the lead to every configured destination. Email notification is
 * handled separately by the API route. Never claims a lead was stored if no
 * storage channel is working.
 */
export async function persistLead(lead: ValidatedLead): Promise<LeadStoreResult> {
  const channels: string[] = []
  const failures: string[] = []

  const configuredFile = Boolean(process.env.LEAD_STORAGE_DIR) ||
    (process.env.NODE_ENV !== 'production' && !process.env.LEAD_DATABASE_PATH)
  if (configuredFile) {
    try {
      const file = await storeToFile(lead)
      if (file) channels.push('file')
    } catch {
      failures.push('file')
      console.error(JSON.stringify({ event: 'lead_file_failed', requestId: lead.id }))
    }
  }

  if (process.env.LEAD_WEBHOOK_URL && process.env.MAIL_MODE !== 'mock') {
    try {
      if (await storeToWebhook(lead)) channels.push('webhook')
      else failures.push('webhook')
    } catch {
      failures.push('webhook')
      console.error(JSON.stringify({ event: 'lead_webhook_failed', requestId: lead.id }))
    }
  }

  return { stored: channels.length > 0, channels, failures }
}
