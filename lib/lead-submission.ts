import { createHash } from 'node:crypto'
import { NextResponse } from 'next/server'
import { hasLeadDatabase, registerLead } from './lead-database'
import type { ValidatedLead } from './leads'

interface RequestEntry {
  fingerprint: string
  expires: number
  result: Promise<NextResponse>
}

const recent = new Map<string, RequestEntry>()
const uuid = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i

export function leadReference(id: string) {
  return id.slice(0, 8).toUpperCase()
}

export async function submitLead(
  request: Request,
  form: 'demo' | 'contact',
  lead: ValidatedLead,
  deliver: (storedInDatabase: boolean) => Promise<NextResponse>,
) {
  const idempotency = request.headers.get('idempotency-key')
  if (idempotency !== null && !uuid.test(idempotency)) {
    return NextResponse.json({ error: 'Invalid submission key.' }, { status: 400 })
  }
  const key = idempotency ? `${form}:${idempotency.toLowerCase()}` : null
  const values = { ...lead, id: '', receivedAt: '', consentAt: '' }
  const fingerprint = createHash('sha256').update(JSON.stringify(values)).digest('hex')
  const conflict = () => NextResponse.json({ error: 'This key was already used for a different request.' }, { status: 409 })

  if (hasLeadDatabase()) {
    const registered = registerLead(lead, key, fingerprint)
    if (registered.conflict) return conflict()
    if (registered.duplicate) {
      return NextResponse.json({ success: true, reference: leadReference(registered.id) })
    }
    return deliver(true)
  }

  if (!key) return deliver(false)
  const now = Date.now()
  for (const [id, entry] of recent) {
    if (entry.expires <= now) recent.delete(id)
  }
  const previous = recent.get(key)
  if (previous) return previous.fingerprint === fingerprint ? (await previous.result).clone() : conflict()
  if (recent.size >= 2_000) {
    return NextResponse.json({ error: 'Please try again in a few minutes.' }, { status: 503 })
  }
  const result = deliver(false)
  recent.set(key, { fingerprint, expires: now + 600_000, result })
  try {
    const response = await result
    if (!response.ok) recent.delete(key)
    return response.clone()
  } catch (error) {
    recent.delete(key)
    throw error
  }
}
