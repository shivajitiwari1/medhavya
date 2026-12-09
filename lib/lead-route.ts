import { NextResponse, type NextRequest } from 'next/server'
import { createRateLimit, getClientIp, isSameOrigin, limited, readJson } from './security'
import { persistLead, validateLead, type ValidatedLead } from './leads'
import { leadReference, submitLead } from './lead-submission'
import { submissionVelocity, submissionVelocityPolicy } from './abuse'
import { getTransporter, isMailConfigured, mailFromHeader } from './mailer'
import { COMPANY_NAME } from './site'

async function notifyLead(lead: ValidatedLead, form: 'demo' | 'contact') {
  if (!isMailConfigured()) return false
  const recipient = process.env.LEAD_NOTIFICATION_EMAIL || process.env.CONTACT_EMAIL
  const subject = form === 'demo' ? 'Demo request' : 'Project enquiry'
  const reference = leadReference(lead.id)
  const headerSubject = `${subject} (${reference})`
  const details = [
    ['Name', lead.name], ['Email', lead.email], ['Company', lead.company],
    ['Phone', lead.phone], ['Industry', lead.industry], ['Interest', lead.interest],
    ['Budget', lead.budget], ['Timeline', lead.timeline], ['Received', lead.receivedAt],
    ['Consent recorded', lead.consentAt], ['Source', lead.source], ['Page', lead.pagePath],
    ['Referrer origin', lead.referrer], ['UTM source', lead.utmSource],
    ['UTM medium', lead.utmMedium], ['UTM campaign', lead.utmCampaign],
    ['UTM term', lead.utmTerm], ['UTM content', lead.utmContent],
  ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join('\n')

  try {
    const { transporter, from } = getTransporter()
    await transporter.sendMail({
      from: mailFromHeader(from),
      to: recipient,
      replyTo: { name: '', address: lead.email },
      subject: headerSubject,
      text: `${details}\n\nProject details\n${lead.requirements}`,
    })
    try {
      await transporter.sendMail({
        from: mailFromHeader(from),
        to: { name: '', address: lead.email },
        replyTo: recipient,
        subject: `${headerSubject} received | Medhavya`,
        text: `Thank you for contacting Medhavya. We've received your request.\n\nReference: ${reference}\n\nYou can reply to this message if you have more context to share.\n\n${COMPANY_NAME}`,
      })
    } catch {
      console.error(JSON.stringify({ event: 'lead_confirmation_failed', requestId: lead.id }))
    }
    return true
  } catch {
    console.error(JSON.stringify({ event: 'lead_notification_failed', requestId: lead.id }))
    return false
  }
}

export function leadRoute(form: 'demo' | 'contact') {
  const checkRate = createRateLimit(6)
  return async (request: NextRequest) => {
    if (!isSameOrigin(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
    const retryAfter = checkRate(getClientIp(request))
    if (retryAfter) return limited('Too many requests. Please try again in a few minutes.', retryAfter)

    const clientIp = getClientIp(request)
    const velocity = submissionVelocity(clientIp)
    if (velocity.count > submissionVelocityPolicy.max) {
      console.warn(JSON.stringify({
        event: 'submission_velocity_exceeded',
        ip: clientIp,
        form,
        count: velocity.count,
        windowMs: submissionVelocityPolicy.windowMs,
        retryAfterSeconds: velocity.retryAfterSeconds,
      }))
      return limited('Too many submissions. Please try again later.', velocity.retryAfterSeconds)
    }
    const { data, error } = await readJson(request, 24_000)
    if (error) return error
    if (typeof data.website === 'string' && data.website.trim()) {
      return NextResponse.json({ success: true })
    }

    const raw = form === 'contact' ? {
      ...data,
      interest: data.service,
      requirements: data.message,
      source: data.source || 'contact-form',
      pagePath: '/contact',
    } : data
    const { lead, errors } = validateLead(raw, form)
    if (!lead) {
      if (form === 'contact') {
        if (errors.interest) errors.service = errors.interest
        if (errors.requirements) errors.message = errors.requirements
        delete errors.interest
        delete errors.requirements
      }
      return NextResponse.json({ error: 'Please check the highlighted fields.', fields: errors }, { status: 400 })
    }

    try {
      return await submitLead(request, form, lead, async (storedInDatabase) => {
        const [storage, notified] = await Promise.all([persistLead(lead), notifyLead(lead, form)])
        if (!storedInDatabase && !storage.stored && !notified) {
          return NextResponse.json(
            { error: 'We could not record your request right now. Please use WhatsApp or email us directly.' },
            { status: 503 },
          )
        }
        return NextResponse.json({ success: true, reference: leadReference(lead.id) })
      })
    } catch {
      console.error(JSON.stringify({ event: 'lead_submission_failed', requestId: lead.id }))
      return NextResponse.json({ error: 'We could not record your request. Please try again.' }, { status: 503 })
    }
  }
}
