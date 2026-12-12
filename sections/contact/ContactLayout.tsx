'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { services } from '@/data/services'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/BrandIcons'
import { cn } from '@/lib/utils'
import { PROJECT_BUDGET_OPTIONS, PROJECT_TIMELINE_OPTIONS } from '@/lib/site'

interface ContactFormData {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  timeline: string
  message: string
  website: string
  consent: boolean
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>

const EMPTY_FORM: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  timeline: '',
  message: '',
  website: '',
  consent: false,
}

const serviceOptions = [
  ...services.map((service) => ({
    label: service.title,
    value: service.title,
    slug: service.slug,
  })),
  { label: 'Other / not sure yet', value: 'Other', slug: '' },
]

const inputClass =
  'w-full rounded-xl border border-[var(--border-glass)] bg-[var(--bg-primary)] px-3.5 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] transition-colors focus:border-brand-orange/50 focus:outline-none focus:ring-2 focus:ring-brand-orange/10'

const labelClass = 'mb-1.5 block text-xs font-semibold text-[var(--text-primary)]'

const nextSteps = [
  {
    title: 'We reply within 2 business hours',
    desc: 'A real person reads your brief — no autoresponder loop.',
  },
  {
    title: 'A 20-minute discovery call',
    desc: 'We map the workflow, users and constraints. No sales pitch.',
  },
  {
    title: 'Written scope and fixed price',
    desc: 'Deliverables, timeline and payment stages — before any work starts.',
  },
]

export default function ContactLayout() {
  const [form, setForm] = useState<ContactFormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [formError, setFormError] = useState<string | null>(null)
  const [submittedName, setSubmittedName] = useState('')
  const [interest, setInterest] = useState<string | null>(null)
  const submissionKey = useRef('')
  const sending = useRef(false)
  const successPanel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'success') successPanel.current?.focus()
  }, [status])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const serviceParam = params.get('service')
    const planParam = params.get('plan')

    if (serviceParam) {
      const match = serviceOptions.find(
        (option) =>
          option.slug === serviceParam ||
          option.value.toLowerCase() === serviceParam.toLowerCase()
      )
      if (match) {
        setForm((current) => ({ ...current, service: match.value }))
      }
    }

    if (planParam) {
      setInterest(`${planParam.charAt(0).toUpperCase()}${planParam.slice(1)} plan`)
    }
  }, [])

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target
    submissionKey.current = ''
    const fieldValue = event.target instanceof HTMLInputElement && event.target.type === 'checkbox'
      ? event.target.checked : value
    setForm((current) => ({ ...current, [name]: fieldValue }))
    setErrors((current) => {
      if (!current[name as keyof ContactFormData]) return current
      const next = { ...current }
      delete next[name as keyof ContactFormData]
      return next
    })
    if (status === 'error') {
      setStatus('idle')
      setFormError(null)
    }
  }

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.phone.trim() && !/^[+\d][\d\s().-]{5,24}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.service) nextErrors.service = 'Please choose a service.'
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please tell us at least a sentence about the project.'
    }
    if (!form.consent) nextErrors.consent = 'Please confirm how we may use your details.'
    return nextErrors
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (sending.current) return

    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setStatus('idle')
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(firstField)?.focus()
      return
    }

    setStatus('sending')
    sending.current = true
    submissionKey.current ||= globalThis.crypto?.randomUUID?.() || ''
    setFormError(null)
    setErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(submissionKey.current && { 'idempotency-key': submissionKey.current }),
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          budget: form.budget,
          timeline: form.timeline,
          message: form.message.trim(),
          website: form.website,
          consent: form.consent,
          source: new URLSearchParams(window.location.search).get('source') || 'contact-form',
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        error?: string
        fields?: FormErrors
      }

      if (!response.ok) {
        if (data.fields) setErrors(data.fields)
        throw new Error(
          data.error ||
            'We could not send your message. Please email us directly.'
        )
      }

      setSubmittedName(form.name.trim().split(/\s+/)[0])
      setStatus('success')
      setForm(EMPTY_FORM)
      submissionKey.current = ''
      setInterest(null)
    } catch (error) {
      setStatus('error')
      setFormError(
        error instanceof Error
          ? error.message
          : 'We could not send your message. Please email us directly.'
      )
    } finally {
      sending.current = false
    }
  }

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '918595692452'

  return (
    <section className="section pt-2">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          {/* Project brief */}
          <div className="lg:col-start-2 lg:row-start-1">
            <div className="surface-strong overflow-hidden">
              <div className="border-b border-[var(--border-glass)] bg-[var(--surface)] px-[var(--panel-padding)] py-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      Send a project brief
                    </h2>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      Takes about two minutes. No obligation.
                    </p>
                  </div>
                  <span className="badge-dot inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-1.5 text-[0.68rem] font-medium text-emerald-800 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Accepting new projects
                  </span>
                </div>
                {interest && (
                  <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-brand-orange/20 bg-brand-orange/[0.07] px-2.5 py-1 text-[0.68rem] font-medium text-[color:var(--accent-orange)]">
                    <Sparkles size={11} />
                    You&apos;re asking about the {interest}
                  </p>
                )}
              </div>

              <div className="p-[var(--panel-padding)]">
                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      ref={successPanel}
                      tabIndex={-1}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35 }}
                      className="py-6 text-center"
                      role="status"
                    >
                      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                        <CheckCircle2 size={28} />
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-bold text-[var(--text-primary)]">
                        Message received{submittedName ? `, ${submittedName}` : ''}.
                      </h3>
                      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
                        A teammate will review your brief and reply within{' '}
                        <strong className="text-[var(--text-primary)]">two business hours</strong>{' '}
                        (Mon–Fri, 9:00–18:00 IST).
                      </p>
                      <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
                        <button
                          type="button"
                          onClick={() => {
                            setStatus('idle')
                            setSubmittedName('')
                          }}
                          className="btn btn-ghost btn-sm"
                        >
                          Send another message
                        </button>
                        <a
                          href={`https://wa.me/${waNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <MessageCircle size={14} /> Continue on WhatsApp
                        </a>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={false}
                      className="space-y-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className={labelClass}>
                            Name <span className="text-[color:var(--accent-orange)]">*</span>
                          </label>
                          <input
                            id="name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            autoComplete="name"
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'name-error' : undefined}
                            className={cn(inputClass, errors.name && 'border-red-500/60')}
                          />
                          {errors.name && (
                            <p id="name-error" className="mt-1.5 text-xs text-red-500">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="email" className={labelClass}>
                            Work email <span className="text-[color:var(--accent-orange)]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            autoComplete="email"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'email-error' : undefined}
                            className={cn(inputClass, errors.email && 'border-red-500/60')}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1.5 text-xs text-red-500">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="company" className={labelClass}>
                            Company
                          </label>
                          <input
                            id="company"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="Company or project name"
                            autoComplete="organization"
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className={labelClass}>
                            Phone <span className="font-normal text-[var(--text-dim)]">(optional)</span>
                          </label>
                          <input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={form.phone}
                            onChange={handleChange}
                            placeholder="+91 98765 43210"
                            autoComplete="tel"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'phone-error' : undefined}
                            className={cn(inputClass, errors.phone && 'border-red-500/60')}
                          />
                          {errors.phone && (
                            <p id="phone-error" className="mt-1.5 text-xs text-red-500">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="service" className={labelClass}>
                            What do you need? <span className="text-[color:var(--accent-orange)]">*</span>
                          </label>
                          <select
                            id="service"
                            name="service"
                            value={form.service}
                            onChange={handleChange}
                            aria-invalid={Boolean(errors.service)}
                            aria-describedby={errors.service ? 'service-error' : undefined}
                            className={cn(inputClass, errors.service && 'border-red-500/60')}
                          >
                            <option value="" disabled>
                              Select a service
                            </option>
                            {serviceOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          {errors.service && (
                            <p id="service-error" className="mt-1.5 text-xs text-red-500">
                              {errors.service}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="budget" className={labelClass}>
                            Budget range
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={form.budget}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Prefer not to say</option>
                            {PROJECT_BUDGET_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="timeline" className={labelClass}>
                          When do you want to start?
                        </label>
                        <select
                          id="timeline"
                          name="timeline"
                          value={form.timeline}
                          onChange={handleChange}
                          className={inputClass}
                        >
                          <option value="">Select a timeline</option>
                          {PROJECT_TIMELINE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <div className="flex items-end justify-between gap-3">
                          <label htmlFor="message" className={labelClass}>
                            Project details <span className="text-[color:var(--accent-orange)]">*</span>
                          </label>
                          <span className="mb-1.5 font-mono text-[0.6rem] text-[var(--text-dim)]">
                            {form.message.length}/2000
                          </span>
                        </div>
                        <textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          maxLength={2000}
                          placeholder="What should the system do? Who will use it? Any tools or deadlines we should know about?"
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          className={cn(
                            inputClass,
                            'min-h-32 resize-y leading-relaxed',
                            errors.message && 'border-red-500/60'
                          )}
                        />
                        {errors.message && (
                          <p id="message-error" className="mt-1.5 text-xs text-red-500">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Honeypot — hidden from people, visible to bots. */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                      >
                        <label htmlFor="website">Website</label>
                        <input
                          id="website"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          value={form.website}
                          onChange={handleChange}
                        />
                      </div>

                      <div>
                        <label className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]">
                          <input id="consent" name="consent" type="checkbox" checked={form.consent}
                            onChange={handleChange} required aria-invalid={Boolean(errors.consent)}
                            aria-describedby={errors.consent ? 'consent-error' : undefined}
                            className="mt-1 size-4 shrink-0 accent-brand-orange" />
                          <span>
                            I agree that Medhavya may use these details to respond to my enquiry.
                            Read the <Link href="/privacy" className="underline underline-offset-2">privacy policy</Link>.
                          </span>
                        </label>
                        {errors.consent && <p role="alert" id="consent-error" className="mt-2 text-sm text-red-500">{errors.consent}</p>}
                      </div>

                      <div aria-live="polite">
                        {status === 'error' && formError && (
                          <p
                            role="alert"
                            className="rounded-xl border border-red-500/25 bg-red-500/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-red-500"
                          >
                            {formError}{' '}
                            <a
                              href="mailto:shivajitiwari@medhavya.com"
                              className="font-semibold underline underline-offset-2"
                            >
                              Email us directly
                            </a>
                            .
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn btn-primary w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {status === 'sending' ? (
                          <>
                            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                            Sending brief...
                          </>
                        ) : (
                          <>
                            Send project brief <Send size={15} />
                          </>
                        )}
                      </button>

                      <p className="flex items-start gap-2 text-[0.68rem] leading-relaxed text-[var(--text-dim)]">
                        <ShieldCheck size={13} className="mt-px shrink-0 text-emerald-500" />
                        Keep credentials and confidential documents out of your initial brief.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-[0.68rem] text-[var(--text-dim)]">
              <span className="inline-flex items-center gap-1.5">
                <Check size={12} className="text-emerald-500" />
                Free discovery call
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check size={12} className="text-emerald-500" />
                Written scope before payment
              </span>
              <Link href="/#faq" className="inline-flex items-center gap-1 font-medium text-[var(--text-muted)] hover:text-[color:var(--accent-orange)]">
                Common questions <ArrowRight size={12} />
              </Link>
            </div>
          </div>

          {/* Contact options and next steps */}
          <div className="lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1 lg:self-start">
            <span className="eyebrow">Start a conversation</span>
            <h2 className="heading-lg mt-4">
              Tell us what
              <br />
              <span className="text-gradient">you&apos;re building.</span>
            </h2>
            <p className="lead mt-4 max-w-md">
              A short brief is enough. We&apos;ll come back with questions, a realistic
              timeline and a fixed scope — not a generic sales deck.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href="mailto:shivajitiwari@medhavya.com"
                className="group flex items-center gap-3.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/30 hover:bg-[var(--surface-hover)]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Mail size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-[var(--text-muted)]">Email</span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                    shivajitiwari@medhavya.com
                  </span>
                </span>
              </a>

              <a
                href={`https://wa.me/${waNumber}?text=${encodeURIComponent("Hi Medhavya! I'd like to discuss a project.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-emerald-500/35 hover:bg-[var(--surface-hover)]"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-500">
                  <MessageCircle size={17} />
                </span>
                <span>
                  <span className="block text-xs text-[var(--text-muted)]">WhatsApp</span>
                  <span className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)] group-hover:text-emerald-500">
                    +91 85956 92452
                  </span>
                </span>
              </a>

              <a
                href={`tel:+${waNumber}`}
                className="group flex items-center gap-3.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/30 hover:bg-[var(--surface-hover)]"
              >
                <span className="icon-tile size-10 !rounded-lg">
                  <Phone size={17} />
                </span>
                <span>
                  <span className="block text-xs text-[var(--text-muted)]">Call</span>
                  <span className="mt-0.5 block text-sm font-semibold text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                    +91 85956 92452
                  </span>
                </span>
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-dim)]">
                <Sparkles size={13} className="text-[color:var(--accent-orange)]" />
                What happens next
              </p>
              <ol className="mt-4 space-y-3.5">
                {nextSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-brand-orange/25 bg-brand-orange/10 font-mono text-[0.6rem] font-semibold text-[color:var(--accent-orange)]">
                      {index + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-[var(--text-primary)]">
                        {step.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-[var(--text-muted)]">
                        {step.desc}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-[color:var(--accent-orange)]" />
                Mon–Fri, 9:00–18:00 IST
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[color:var(--accent-orange)]" />
                Noida, India · remote worldwide
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/medhavya', Icon: LinkedInIcon },
                { label: 'X / Twitter', href: 'https://twitter.com/medhavya', Icon: XIcon },
                { label: 'GitHub', href: 'https://github.com/shivajitiwari1', Icon: GitHubIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-brand-orange/35 hover:text-[color:var(--accent-orange)]"
                >
                  <Icon size={15} />
                </a>
              ))}
              <Link
                href="/book-demo"
                className="ms-auto inline-flex items-center gap-1.5 text-xs font-medium text-[color:var(--accent-orange)] hover:underline"
              >
                <Calendar size={13} />
                Book a call
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
