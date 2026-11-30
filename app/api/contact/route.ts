import { NextRequest, NextResponse } from 'next/server'
import { getTransporter, isMailConfigured, mailFromHeader } from '@/lib/mailer'
import { getClientIp, isSameOrigin } from '@/lib/security'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 6
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now()

  // Opportunistic cleanup so the map cannot grow forever.
  if (rateLimitStore.size > 500) {
    for (const [key, value] of rateLimitStore) {
      if (value.resetAt <= now) rateLimitStore.delete(key)
    }
  }

  const existing = rateLimitStore.get(ip)
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return { allowed: true }
  }

  existing.count += 1
  if (existing.count > MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfter: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    }
  }

  return { allowed: true }
}

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, maxLength)
}

function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[character] ?? character
  )
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, '<br />')
}

function headerSafe(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[+\d][\d\s().-]{5,24}$/

export async function POST(request: NextRequest) {
  try {
    if (!isSameOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    }

    const contentType = request.headers.get('content-type') ?? ''
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Unsupported request format.' },
        { status: 415 }
      )
    }

    const contentLength = Number(request.headers.get('content-length') ?? 0)
    if (contentLength > 20_000) {
      return NextResponse.json({ error: 'Request is too large.' }, { status: 413 })
    }

    const ip = getClientIp(request)
    const rate = checkRateLimit(ip)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many messages. Please try again in a few minutes.' },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfter ?? 600) },
        }
      )
    }

    let payload: unknown
    try {
      payload = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    if (!payload || typeof payload !== 'object') {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
    }

    const data = payload as Record<string, unknown>

    // Honeypot: real users never fill this hidden field. Pretend success so
    // bots do not learn that they were blocked.
    if (clean(data.website, 120)) {
      return NextResponse.json({ success: true })
    }

    const name = clean(data.name, 80)
    const email = clean(data.email, 254).toLowerCase()
    const phone = clean(data.phone, 30)
    const company = clean(data.company, 120)
    const service = clean(data.service, 100)
    const budget = clean(data.budget, 60)
    const timeline = clean(data.timeline, 60)
    const message = clean(data.message, 4000)

    const fieldErrors: Record<string, string> = {}

    if (name.length < 2) {
      fieldErrors.name = 'Please enter your name.'
    } else if (!headerSafe(name)) {
      fieldErrors.name = 'Please remove line breaks from your name.'
    }

    if (!EMAIL_PATTERN.test(email) || !headerSafe(email)) {
      fieldErrors.email = 'Please enter a valid email address.'
    }

    if (phone && !PHONE_PATTERN.test(phone)) {
      fieldErrors.phone = 'Please enter a valid phone number.'
    }

    if (message.length < 10) {
      fieldErrors.message = 'Please tell us a little more about the project.'
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          error: 'Please check the highlighted fields.',
          fields: fieldErrors,
        },
        { status: 400 }
      )
    }

    if (!isMailConfigured()) {
      console.error('Contact form: email service is not configured.')
      return NextResponse.json(
        { error: 'Email service is temporarily unavailable. Please use WhatsApp or email us directly.' },
        { status: 503 }
      )
    }

    const { transporter, from } = getTransporter()
    const recipient = process.env.CONTACT_EMAIL || 'shivajitiwari@medhavya.com'
    const safeName = headerSafe(name)
    const safeService = headerSafe(service || 'General enquiry')
    const safeCompany = headerSafe(company)
    const firstName = safeName.split(/\s+/)[0] || 'there'
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    })

    const ownerHtml = `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 640px; margin: 0 auto; color: #0f172a;">
        <div style="background: #0b101b; border-radius: 14px 14px 0 0; padding: 24px 28px;">
          <p style="margin: 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #fb923c;">New project enquiry</p>
          <h1 style="margin: 8px 0 0; font-size: 22px; color: #f8fafc;">${escapeHtml(safeService)}</h1>
        </div>
        <div style="border: 1px solid #e2e8f0; border-top: 0; border-radius: 0 0 14px 14px; padding: 28px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 7px 0; color: #64748b; width: 130px;">Name</td><td style="padding: 7px 0; font-weight: 600;">${escapeHtml(safeName)}</td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Email</td><td style="padding: 7px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #ea580c;">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Phone</td><td style="padding: 7px 0;">${escapeHtml(phone || '—')}</td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Company</td><td style="padding: 7px 0;">${escapeHtml(safeCompany || '—')}</td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Budget</td><td style="padding: 7px 0;">${escapeHtml(budget || '—')}</td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Timeline</td><td style="padding: 7px 0;">${escapeHtml(timeline || '—')}</td></tr>
            <tr><td style="padding: 7px 0; color: #64748b;">Received</td><td style="padding: 7px 0;">${escapeHtml(submittedAt)} IST</td></tr>
          </table>
          <div style="margin-top: 20px; padding: 18px; border-radius: 10px; background: #f8fafc; border-left: 3px solid #f97316;">
            <p style="margin: 0 0 8px; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #1e293b;">${nl2br(message)}</p>
          </div>
          <p style="margin: 22px 0 0; font-size: 12px; color: #94a3b8;">Sent from the contact form at medhavya.com</p>
        </div>
      </div>
    `

    const ownerText = [
      `New project enquiry — ${safeService}`,
      '',
      `Name: ${safeName}`,
      `Email: ${email}`,
      `Phone: ${phone || '—'}`,
      `Company: ${safeCompany || '—'}`,
      `Budget: ${budget || '—'}`,
      `Timeline: ${timeline || '—'}`,
      `Received: ${submittedAt} IST`,
      '',
      'Message:',
      message,
    ].join('\n')

    try {
      await transporter.sendMail({
        from: mailFromHeader(from),
        to: recipient,
        replyTo: email,
        subject: headerSafe(`New enquiry: ${safeService} — ${safeName}`).slice(0, 160),
        text: ownerText,
        html: ownerHtml,
      })
    } catch (error) {
      console.error(
        'Contact form: failed to send owner notification:',
        error instanceof Error ? error.message : String(error)
      )
      return NextResponse.json(
        { error: 'We could not send your message right now. Please try WhatsApp or email us directly.' },
        { status: 502 }
      )
    }

    const confirmationHtml = `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; background: #080c14; border-radius: 14px; overflow: hidden; color: #f8fafc;">
        <div style="padding: 30px 30px 10px; text-align: center;">
          <p style="margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;">
            <span style="color: #f97316;">Medh</span>avya
          </p>
        </div>
        <div style="padding: 10px 30px 30px;">
          <h1 style="font-size: 21px; margin: 0 0 10px; color: #f8fafc;">Thanks for reaching out, ${escapeHtml(firstName)}.</h1>
          <p style="color: #94a3b8; font-size: 14px; line-height: 1.7; margin: 0 0 20px;">
            We&rsquo;ve received your enquiry and will reply within <strong style="color: #f97316;">two business hours</strong>
            (Mon&ndash;Fri, 9:00&ndash;18:00 IST). Here is a copy of what you sent:
          </p>
          <div style="background: #0d1422; border: 1px solid #1e293b; border-radius: 10px; padding: 18px; margin-bottom: 22px;">
            <p style="margin: 0 0 4px; color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Service</p>
            <p style="margin: 0 0 14px; color: #f8fafc; font-size: 14px;">${escapeHtml(safeService)}</p>
            <p style="margin: 0 0 4px; color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Your message</p>
            <p style="margin: 0; color: #e2e8f0; font-size: 14px; line-height: 1.6;">${nl2br(message)}</p>
          </div>
          <p style="color: #94a3b8; font-size: 13px; line-height: 1.7; margin: 0 0 18px;">
            Need something urgently? Reply to this email or message us on WhatsApp.
          </p>
          <a href="https://wa.me/918595692452" style="display: inline-block; background: #22c55e; color: #ffffff; text-decoration: none; padding: 11px 20px; border-radius: 8px; font-size: 13px; font-weight: 600;">Chat on WhatsApp</a>
          <p style="margin: 26px 0 0; padding-top: 16px; border-top: 1px solid #1e293b; color: #475569; font-size: 11px;">
            MEDHAVYA DIGITAL SOLUTIONS LLP &middot; Medhavya &middot; Noida, India &middot; <a href="https://medhavya.com" style="color: #f97316; text-decoration: none;">medhavya.com</a>
          </p>
        </div>
      </div>
    `

    try {
      await transporter.sendMail({
        from: mailFromHeader(from),
        to: email,
        replyTo: recipient,
        subject: headerSafe(`We received your message, ${firstName} — MEDHAVYA DIGITAL SOLUTIONS LLP`).slice(0, 160),
        text: `Hi ${firstName},\n\nThanks for contacting MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya). We received your enquiry about ${safeService} and will reply within two business hours (Mon–Fri, 9:00–18:00 IST).\n\nYour message:\n${message}\n\n— MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya)\nhttps://medhavya.com`,
        html: confirmationHtml,
      })
    } catch (error) {
      // The owner notification already succeeded; do not fail the submission
      // because the auto-reply could not be delivered.
      console.error(
        'Contact form: confirmation email failed:',
        error instanceof Error ? error.message : String(error)
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(
      'Contact form error:',
      error instanceof Error ? error.message : String(error)
    )
    return NextResponse.json(
      { error: 'Something went wrong. Please try again or email us directly.' },
      { status: 500 }
    )
  }
}
