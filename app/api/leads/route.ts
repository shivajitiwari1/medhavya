import { NextRequest, NextResponse } from 'next/server'
import { getTransporter, isMailConfigured, mailFromHeader } from '@/lib/mailer'
import { getClientIp, isSameOrigin } from '@/lib/security'
import { persistLead, validateLead } from '@/lib/leads'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 6
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const now = Date.now()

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
    if (contentLength > 24_000) {
      return NextResponse.json({ error: 'Request is too large.' }, { status: 413 })
    }

    const ip = getClientIp(request)
    const rate = checkRateLimit(ip)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again in a few minutes.' },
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

    // Honeypot. Real users never fill this hidden field. Pretend success so
    // bots do not learn that they were blocked.
    const honeypot = typeof data.website === 'string' ? data.website.trim() : ''
    if (honeypot) return NextResponse.json({ success: true })

    const { lead, errors } = validateLead(data)
    if (!lead) {
      return NextResponse.json(
        { error: 'Please check the highlighted fields.', fields: errors },
        { status: 400 }
      )
    }

    const storage = await persistLead(lead)
    const mailConfigured = isMailConfigured()
    let ownerDelivered = false
    let transporter: ReturnType<typeof getTransporter>['transporter'] | null = null
    let mailFrom: string | null = null

    if (mailConfigured) {
      try {
        const mailer = getTransporter()
        transporter = mailer.transporter
        mailFrom = mailer.from
        const recipient =
          process.env.LEAD_NOTIFICATION_EMAIL ||
          process.env.CONTACT_EMAIL ||
          'shivajitiwari@medhavya.com'
        const submittedAt = new Date(lead.receivedAt).toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          dateStyle: 'medium',
          timeStyle: 'short',
        })
        const tracking = [
          lead.source && `Source: ${lead.source}`,
          lead.pagePath && `Page: ${lead.pagePath}`,
          lead.referrer && `Referrer: ${lead.referrer}`,
          lead.utmSource && `UTM source: ${lead.utmSource}`,
          lead.utmMedium && `UTM medium: ${lead.utmMedium}`,
          lead.utmCampaign && `UTM campaign: ${lead.utmCampaign}`,
          lead.utmTerm && `UTM term: ${lead.utmTerm}`,
          lead.utmContent && `UTM content: ${lead.utmContent}`,
        ]
          .filter(Boolean)
          .join('\n')

        const ownerHtml = `
          <div style="font-family: Arial, Helvetica, sans-serif; max-width: 660px; margin: 0 auto; color: #0f172a;">
            <div style="background: #0b101b; border-radius: 14px 14px 0 0; padding: 24px 28px;">
              <p style="margin: 0; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #fb923c;">New demo request</p>
              <h1 style="margin: 8px 0 0; font-size: 22px; color: #f8fafc;">${escapeHtml(lead.interest)}</h1>
              <p style="margin: 8px 0 0; font-size: 12px; color: #94a3b8;">Reference ${escapeHtml(lead.id.slice(0, 8).toUpperCase())}</p>
            </div>
            <div style="border: 1px solid #e2e8f0; border-top: 0; border-radius: 0 0 14px 14px; padding: 28px;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr><td style="padding: 7px 0; color: #64748b; width: 150px;">Name</td><td style="padding: 7px 0; font-weight: 600;">${escapeHtml(lead.name)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Email</td><td style="padding: 7px 0;"><a href="mailto:${escapeHtml(lead.email)}" style="color: #ea580c;">${escapeHtml(lead.email)}</a></td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Phone</td><td style="padding: 7px 0;">${escapeHtml(lead.phone)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Company</td><td style="padding: 7px 0;">${escapeHtml(lead.company)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Industry</td><td style="padding: 7px 0;">${escapeHtml(lead.industry)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Interest</td><td style="padding: 7px 0;">${escapeHtml(lead.interest)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Received</td><td style="padding: 7px 0;">${escapeHtml(submittedAt)} IST</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Consent</td><td style="padding: 7px 0;">Yes · ${escapeHtml(lead.consentAt)}</td></tr>
                <tr><td style="padding: 7px 0; color: #64748b;">Storage</td><td style="padding: 7px 0;">${storage.stored ? escapeHtml(storage.channels.join(', ')) : 'Email only'}</td></tr>
              </table>
              <div style="margin-top: 20px; padding: 18px; border-radius: 10px; background: #f8fafc; border-left: 3px solid #f97316;">
                <p style="margin: 0 0 8px; color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Business requirements</p>
                <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #1e293b;">${nl2br(lead.requirements)}</p>
              </div>
              <div style="margin-top: 16px; font-size: 12px; line-height: 1.7; color: #64748b; white-space: pre-line;">${escapeHtml(tracking || 'No campaign tracking fields supplied.')}</div>
              <p style="margin: 22px 0 0; font-size: 12px; color: #94a3b8;">Sent from the demo form at medhavya.com</p>
            </div>
          </div>
        `

        const ownerText = [
          `New demo request — ${lead.interest}`,
          `Reference: ${lead.id.slice(0, 8).toUpperCase()}`,
          '',
          `Name: ${lead.name}`,
          `Email: ${lead.email}`,
          `Phone: ${lead.phone}`,
          `Company: ${lead.company}`,
          `Industry: ${lead.industry}`,
          `Received: ${submittedAt} IST`,
          `Consent: yes at ${lead.consentAt}`,
          `Storage: ${storage.stored ? storage.channels.join(', ') : 'email only'}`,
          '',
          'Requirements:',
          lead.requirements,
          '',
          tracking || 'No campaign tracking fields supplied.',
        ].join('\n')

        await transporter.sendMail({
          from: mailFromHeader(mailFrom),
          to: recipient,
          replyTo: lead.email,
          subject: headerSafe(
            `New demo request: ${lead.interest} — ${lead.company}`
          ).slice(0, 160),
          text: ownerText,
          html: ownerHtml,
        })
        ownerDelivered = true
      } catch (error) {
        console.error(
          'Demo form: owner notification failed:',
          error instanceof Error ? error.message : String(error)
        )
      }
    } else {
      console.error('Demo form: SMTP is not configured.')
    }

    // Do not show a confirmation if the lead was neither stored nor emailed.
    if (!storage.stored && !ownerDelivered) {
      return NextResponse.json(
        {
          error:
            'We could not record your request right now. Please use WhatsApp or email us directly.',
        },
        { status: 503 }
      )
    }

    if (mailConfigured && transporter && mailFrom) {
      const firstName = lead.name.split(/\s+/)[0] || 'there'
      const confirmationHtml = `
        <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; background: #080c14; border-radius: 14px; overflow: hidden; color: #f8fafc;">
          <div style="padding: 30px 30px 10px; text-align: center;">
            <p style="margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;"><span style="color: #f97316;">Medh</span>avya</p>
          </div>
          <div style="padding: 10px 30px 30px;">
            <h1 style="font-size: 21px; margin: 0 0 10px; color: #f8fafc;">We received your demo request, ${escapeHtml(firstName)}.</h1>
            <p style="color: #94a3b8; font-size: 14px; line-height: 1.7; margin: 0 0 20px;">
              Thank you for your interest in <strong style="color: #f8fafc;">${escapeHtml(lead.interest)}</strong>.
              A teammate will review your requirements and reply within two business hours
              (Mon&ndash;Fri, 9:00&ndash;18:00 IST).
            </p>
            <div style="background: #0d1422; border: 1px solid #1e293b; border-radius: 10px; padding: 18px; margin-bottom: 22px;">
              <p style="margin: 0 0 4px; color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Your reference</p>
              <p style="margin: 0 0 14px; color: #f97316; font-family: monospace; font-size: 15px; font-weight: 700;">${escapeHtml(lead.id.slice(0, 8).toUpperCase())}</p>
              <p style="margin: 0 0 4px; color: #64748b; font-size: 11px; text-transform: uppercase; letter-spacing: 1px;">Business</p>
              <p style="margin: 0; color: #e2e8f0; font-size: 14px; line-height: 1.6;">${escapeHtml(lead.company)}</p>
            </div>
            <p style="color: #94a3b8; font-size: 13px; line-height: 1.7; margin: 0 0 18px;">
              Need to add context? Reply to this email or message us on WhatsApp.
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
          from: mailFromHeader(mailFrom),
          to: lead.email,
          replyTo:
            process.env.LEAD_NOTIFICATION_EMAIL ||
            process.env.CONTACT_EMAIL ||
            'shivajitiwari@medhavya.com',
          subject: headerSafe(
            `Demo request received (${lead.id.slice(0, 8).toUpperCase()}) — MEDHAVYA DIGITAL SOLUTIONS LLP`
          ),
          text: `Hi ${firstName},\n\nThank you for your interest in ${lead.interest}. We received your demo request and will reply within two business hours (Mon–Fri, 9:00–18:00 IST).\n\nReference: ${lead.id.slice(0, 8).toUpperCase()}\nCompany: ${lead.company}\n\nYou can reply to this email or message us on WhatsApp: https://wa.me/918595692452\n\n— MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya)\nhttps://medhavya.com`,
          html: confirmationHtml,
        })
      } catch (error) {
        // The request is already stored/notified; an auto-reply failure should
        // not lose the lead or confuse the visitor.
        console.error(
          'Demo form: confirmation email failed:',
          error instanceof Error ? error.message : String(error)
        )
      }
    }

    return NextResponse.json({
      success: true,
      reference: lead.id.slice(0, 8).toUpperCase(),
    })
  } catch (error) {
    console.error(
      'Demo form error:',
      error instanceof Error ? error.message : String(error)
    )
    return NextResponse.json(
      { error: 'Something went wrong. Please try again or email us directly.' },
      { status: 500 }
    )
  }
}
