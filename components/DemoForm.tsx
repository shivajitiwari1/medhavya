'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import {
  DEMO_INTERESTS,
  INDUSTRY_OPTIONS,
  PROJECT_BUDGET_OPTIONS,
  PROJECT_TIMELINE_OPTIONS,
  resolveDemoInterest,
  whatsappUrl,
} from '@/lib/site'
import { cn } from '@/lib/utils'

interface DemoFormProps {
  defaultInterest?: string
}

interface FormState {
  name: string
  email: string
  phone: string
  company: string
  industry: string
  interest: string
  requirements: string
  budget: string
  timeline: string
  consent: boolean
  website: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const EMPTY_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  industry: '',
  interest: '',
  requirements: '',
  budget: '',
  timeline: '',
  consent: false,
  website: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d][\d\s().-]{5,24}$/

const inputClass =
  'w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/60 px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] transition-colors focus:border-brand-orange/60 focus:outline-none focus:ring-2 focus:ring-brand-orange/15'

export default function DemoForm({ defaultInterest = '' }: DemoFormProps) {
  const initialInterest = resolveDemoInterest(defaultInterest)

  const [form, setForm] = useState<FormState>({
    ...EMPTY_FORM,
    interest: initialInterest,
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')
  const [reference, setReference] = useState('')
  const [tracking, setTracking] = useState({
    source: 'demo-form',
    pagePath: '',
    referrer: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmTerm: '',
    utmContent: '',
  })
  const successRef = useRef<HTMLDivElement>(null)
  const submissionKey = useRef('')
  const submittingRef = useRef(false)

  useEffect(() => {
    if (!reference) return
    const node = successRef.current
    if (!node) return
    node.focus({ preventScroll: true })
    node.scrollIntoView({ block: 'center' })
  }, [reference])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setTracking({
      source: params.get('source') || 'demo-form',
      pagePath: window.location.pathname,
      referrer: document.referrer,
      utmSource: params.get('utm_source') || '',
      utmMedium: params.get('utm_medium') || '',
      utmCampaign: params.get('utm_campaign') || '',
      utmTerm: params.get('utm_term') || '',
      utmContent: params.get('utm_content') || '',
    })
  }, [])

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    submissionKey.current = ''
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setServerError('')
  }

  function validate() {
    const next: FormErrors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.'
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid business email address.'
    }
    if (!form.phone.trim()) next.phone = 'Please enter a phone number.'
    else if (!PHONE_PATTERN.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.'
    }
    if (form.company.trim().length < 2) {
      next.company = 'Please enter your company or business name.'
    }
    if (!form.industry) next.industry = 'Please select your industry.'
    if (!form.interest) next.interest = 'Please select a product or service.'
    if (form.requirements.trim().length < 10) {
      next.requirements = 'Please share a short description of your requirement.'
    }
    if (!form.consent) next.consent = 'Please agree to the privacy policy.'
    setErrors(next)
    return next
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current) return
    setServerError('')
    const nextErrors = validate()
    const firstError = Object.keys(nextErrors)[0]
    if (firstError) {
      document.getElementById(`demo-${firstError}`)?.focus()
      return
    }

    setSubmitting(true)
    submittingRef.current = true
    submissionKey.current ||= globalThis.crypto?.randomUUID?.() || ''
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(submissionKey.current && { 'idempotency-key': submissionKey.current }),
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          industry: form.industry,
          interest: form.interest,
          requirements: form.requirements.trim(),
          budget: form.budget,
          timeline: form.timeline,
          consent: form.consent,
          website: form.website,
          ...tracking,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean
        reference?: string
        error?: string
        fields?: Record<string, string>
      }

      if (!response.ok || !payload.success) {
        if (payload.fields) {
          setErrors(payload.fields as FormErrors)
          const field = Object.keys(payload.fields)[0]
          if (field) document.getElementById(`demo-${field}`)?.focus()
        }
        setServerError(
          payload.error ||
            'We could not submit your request. Please try again or use WhatsApp.'
        )
        return
      }

      setReference(payload.reference || '')
      submissionKey.current = ''
    } catch {
      setServerError(
        'We could not reach the server. Please try again or message us on WhatsApp.'
      )
    } finally {
      submittingRef.current = false
      setSubmitting(false)
    }
  }

  if (reference) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="surface-strong relative overflow-hidden p-[var(--panel-padding)] outline-none"
        role="status"
        aria-live="polite"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-emerald-500/10 blur-[80px]"
        />
        <span className="flex size-12 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
          <CheckCircle2 size={24} />
        </span>
        <h2 className="heading-md mt-5">Your demo request is in.</h2>
        <p className="lead mt-3 max-w-lg">
          We&apos;ve recorded your requirements. A Medhavya teammate will review them
          and reply within two business hours, Monday–Friday, 9:00–18:00 IST.
        </p>

        <div className="mt-6 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
            Your reference
          </p>
          <p className="mt-1 font-mono text-lg font-semibold text-[color:var(--accent-orange)]">
            {reference}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Keep this reference if you contact us about the request.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappUrl(
              `Hi Medhavya, I submitted demo request ${reference}. I'd like to add some context.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircle size={15} />
            Add context on WhatsApp
          </a>
          <Link href="/products" className="btn btn-ghost">
            Explore products <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-strong relative overflow-hidden p-[var(--panel-padding)]"
      aria-label="Book a free demo"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="eyebrow">Demo request</span>
          <h2 className="heading-md mt-3">Tell us what you need</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Share a little context and we&apos;ll recommend the right product,
            automation or custom software path.
          </p>
        </div>
        <span className="hidden size-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 sm:flex">
          <ShieldCheck size={18} />
        </span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-name" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Full name <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <input
            id="demo-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
            className={cn(inputClass, errors.name && 'border-red-500/60')}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'demo-name-error' : undefined}
            maxLength={80}
          />
          {errors.name && (
            <p id="demo-name-error" className="mt-1.5 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-email" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Business email <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <input
            id="demo-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
            className={cn(inputClass, errors.email && 'border-red-500/60')}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'demo-email-error' : undefined}
            maxLength={254}
          />
          {errors.email && (
            <p id="demo-email-error" className="mt-1.5 text-xs text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-phone" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Phone / WhatsApp <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
            className={cn(inputClass, errors.phone && 'border-red-500/60')}
            placeholder="+91 98765 43210"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'demo-phone-error' : undefined}
            maxLength={30}
          />
          {errors.phone && (
            <p id="demo-phone-error" className="mt-1.5 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-company" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Company / business <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <input
            id="demo-company"
            name="company"
            autoComplete="organization"
            value={form.company}
            onChange={(event) => update('company', event.target.value)}
            className={cn(inputClass, errors.company && 'border-red-500/60')}
            placeholder="Your company"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'demo-company-error' : undefined}
            maxLength={120}
          />
          {errors.company && (
            <p id="demo-company-error" className="mt-1.5 text-xs text-red-400">
              {errors.company}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-industry" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Industry <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <select
            id="demo-industry"
            name="industry"
            value={form.industry}
            onChange={(event) => update('industry', event.target.value)}
            className={cn(inputClass, errors.industry && 'border-red-500/60')}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'demo-industry-error' : undefined}
          >
            <option value="">Select industry</option>
            {INDUSTRY_OPTIONS.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p id="demo-industry-error" className="mt-1.5 text-xs text-red-400">
              {errors.industry}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="demo-interest" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            I&apos;m interested in <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <select
            id="demo-interest"
            name="interest"
            value={form.interest}
            onChange={(event) => update('interest', event.target.value)}
            className={cn(inputClass, errors.interest && 'border-red-500/60')}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? 'demo-interest-error' : undefined}
          >
            <option value="">Select a product or service</option>
            {DEMO_INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p id="demo-interest-error" className="mt-1.5 text-xs text-red-400">
              {errors.interest}
            </p>
          )}
        </div>

        {([
          { field: 'budget', label: 'Budget range (optional)', choices: PROJECT_BUDGET_OPTIONS },
          { field: 'timeline', label: 'Timeline (optional)', choices: PROJECT_TIMELINE_OPTIONS },
        ] as const).map(({ field, label, choices }) => (
          <label key={field} className="grid gap-1.5 text-sm font-medium text-[var(--text-muted)]">
            {label}
            <select name={field} value={form[field]} onChange={(event) => update(field, event.target.value)} className={inputClass}>
              <option value="">Prefer not to say</option>
              {choices.map((option) => <option key={option}>{option}</option>)}
            </select>
          </label>
        ))}

        <div className="sm:col-span-2">
          <label htmlFor="demo-requirements" className="mb-1.5 block text-xs font-medium text-[var(--text-muted)]">
            Business requirements <span className="text-[color:var(--accent-orange)]">*</span>
          </label>
          <textarea
            id="demo-requirements"
            name="requirements"
            rows={5}
            value={form.requirements}
            onChange={(event) => update('requirements', event.target.value)}
            className={cn(inputClass, 'resize-y', errors.requirements && 'border-red-500/60')}
            placeholder="What process are you trying to improve? Which tools do you use today? What outcome matters most?"
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={errors.requirements ? 'demo-requirements-error' : 'demo-requirements-hint'}
            maxLength={4000}
          />
          <div className="mt-1.5 flex items-start justify-between gap-4">
            {errors.requirements ? (
              <p id="demo-requirements-error" className="text-xs text-red-400">
                {errors.requirements}
              </p>
            ) : (
              <p id="demo-requirements-hint" className="text-[0.7rem] text-[var(--text-dim)]">
                A few sentences are enough. Please don&apos;t include passwords or payment details.
              </p>
            )}
            <span className="shrink-0 text-[0.68rem] text-[var(--text-dim)]">
              {form.requirements.length}/4000
            </span>
          </div>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="demo-website">Website</label>
        <input
          id="demo-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update('website', event.target.value)}
        />
      </div>

      <div className="mt-5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4">
        <label htmlFor="demo-consent" className="flex cursor-pointer items-start gap-3">
          <input
            id="demo-consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={(event) => update('consent', event.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-[#f97316]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'demo-consent-error' : undefined}
          />
          <span className="text-xs leading-relaxed text-[var(--text-muted)]">
            I agree to Medhavya&apos;s{' '}
            <Link href="/privacy" className="text-[color:var(--accent-orange)] underline underline-offset-2">
              Privacy Policy
            </Link>{' '}
            and consent to being contacted about this request. My details will not be sold.
          </span>
        </label>
        {errors.consent && (
          <p id="demo-consent-error" className="mt-2 text-xs text-red-400">
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
        >
          {serverError}
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-1.5 text-[0.7rem] text-[var(--text-dim)]">
          <LockKeyhole size={12} />
          Submitted securely. No payment details requested.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Submitting…
            </>
          ) : (
            <>
              Request my demo <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
