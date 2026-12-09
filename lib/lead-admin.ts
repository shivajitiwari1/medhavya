import { createHash, timingSafeEqual } from 'node:crypto'
import { leadStatuses, type LeadCursor, type LeadStatus, type LeadQuery } from './lead-database'

type LeadRole = 'admin' | 'reviewer'

export function leadRole(headers: Pick<Headers, 'get'>): LeadRole | null {
  const authorization = headers.get('authorization')
  if (!authorization?.startsWith('Basic ') || authorization.length > 1024) return null
  const credentials = Buffer.from(authorization.slice(6), 'base64').toString('utf8')
  const digest = (text: string) => createHash('sha256').update(text).digest()
  const actual = digest(credentials)
  const roles = [
    ['admin', process.env.LEAD_ADMIN_PASSWORD],
    ['reviewer', process.env.LEAD_REVIEWER_PASSWORD],
  ] as const
  for (const [role, password] of roles) {
    if (password && password.length >= 24 && timingSafeEqual(actual, digest(`${role}:${password}`))) return role
  }
  return null
}

export function leadManagerEnabled() {
  return Boolean(process.env.LEAD_DATABASE_PATH?.trim() && process.env.LEAD_ADMIN_PASSWORD &&
    process.env.LEAD_ADMIN_PASSWORD.length >= 24)
}

export function leadStatus(value: unknown): LeadStatus | null {
  return leadStatuses.find((status) => status === value) ?? null
}

const uuid = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
export function isLeadId(id: unknown): id is string {
  return typeof id === 'string' && uuid.test(id)
}

export function leadFilters(params: URLSearchParams): LeadQuery {
  const cursorParam = params.get('cursor')?.trim()
  let cursor: LeadCursor | null = null
  if (cursorParam) {
    try {
      const decoded = Buffer.from(cursorParam, 'base64').toString('utf8')
      const parsed = JSON.parse(decoded) as { receivedAt?: unknown; id?: unknown }
      if (typeof parsed.receivedAt === 'string' && typeof parsed.id === 'string') {
        cursor = { receivedAt: parsed.receivedAt, id: parsed.id }
      }
    } catch {
      cursor = null
    }
  }
  return {
    query: (params.get('q') || '').trim().slice(0, 120),
    status: leadStatus(params.get('status')) ?? '',
    cursor,
  }
}
