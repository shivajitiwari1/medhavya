import { mkdirSync, openSync, closeSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import type { ValidatedLead } from './leads'
import { ensurePrivatePath } from './private-path'

export const leadStatuses = ['NEW', 'QUALIFIED', 'CONTACTED', 'PROPOSAL', 'WON', 'LOST'] as const
export type LeadStatus = (typeof leadStatuses)[number]

export interface LeadCursor {
  receivedAt: string
  id: string
}

export interface LeadQuery {
  query: string
  status: LeadStatus | ''
  cursor?: LeadCursor | null
}

interface LeadRow {
  id: string
  status: LeadStatus
  payload: string
}

interface AuditRow {
  id: number
  timestamp: string
  actor: string
  action: string
  detail: string
}

let database: DatabaseSync | undefined

export function hasLeadDatabase() {
  return Boolean(process.env.LEAD_DATABASE_PATH?.trim())
}

export function getLeadDatabase() {
  if (database) return database
  const setting = process.env.LEAD_DATABASE_PATH?.trim()
  if (!setting) {
    if (process.env.NODE_ENV === 'production') {
      console.warn(JSON.stringify({
        event: 'lead_database_not_configured',
        detail: 'Set LEAD_DATABASE_PATH (external disk/DB) or LEAD_WEBHOOK_URL for persistent lead storage on Vercel.',
      }))
    }
    throw new Error('Lead database is disabled')
  }
  const filename = ensurePrivatePath(setting)
  mkdirSync(path.dirname(filename), { recursive: true, mode: 0o700 })
  ensurePrivatePath(realpathSync(/* turbopackIgnore: true */ path.dirname(filename)))
  closeSync(openSync(filename, 'a', 0o600))
  ensurePrivatePath(realpathSync(/* turbopackIgnore: true */ filename))
  const connection = new DatabaseSync(filename)
  try {
    connection.exec(`
      PRAGMA busy_timeout = 3000;
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY NOT NULL,
        received_at TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('NEW','QUALIFIED','CONTACTED','PROPOSAL','WON','LOST')),
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT NOT NULL,
        interest TEXT NOT NULL,
        request_key TEXT UNIQUE,
        fingerprint TEXT,
        payload TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS leads_received ON leads (received_at DESC, id DESC);
      CREATE TABLE IF NOT EXISTS lead_audit (
        id INTEGER PRIMARY KEY,
        lead_id TEXT REFERENCES leads(id) ON DELETE CASCADE,
        timestamp TEXT NOT NULL,
        actor TEXT NOT NULL,
        action TEXT NOT NULL,
        detail TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS lead_audit_history ON lead_audit (lead_id, id DESC);
      CREATE TABLE IF NOT EXISTS conversion_days (
        day TEXT PRIMARY KEY NOT NULL,
        consultation_clicks INTEGER NOT NULL
      );
    `)
  } catch (error) {
    connection.close()
    throw error
  }
  database = connection
  return connection
}

export function registerLead(lead: ValidatedLead, key: string | null, fingerprint: string) {
  const db = getLeadDatabase()
  const inserted = db.prepare(`
    INSERT INTO leads (id, received_at, status, name, email, company, interest, request_key, fingerprint, payload)
    VALUES (?, ?, 'NEW', ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(request_key) DO NOTHING
  `).run(lead.id, lead.receivedAt, lead.name, lead.email, lead.company, lead.interest, key, key ? fingerprint : null, JSON.stringify(lead))

  if (inserted.changes) return { id: lead.id, duplicate: false, conflict: false }
  const existing = db.prepare('SELECT id, fingerprint FROM leads WHERE request_key = ?').get(key) as
    { id: string; fingerprint: string } | undefined
  if (!existing) throw new Error('Idempotency record is unavailable')
  return { id: existing.id, duplicate: true, conflict: existing.fingerprint !== fingerprint }
}

export function listLeads(filters: LeadQuery, limit: number) {
  const search = filters.query.slice(0, 120)
  const rows = getLeadDatabase().prepare(`
    SELECT id, status, payload FROM leads
    WHERE (? = '' OR status = ?)
      AND (? = '' OR instr(lower(name || ' ' || email || ' ' || company || ' ' || interest || ' ' || id), lower(?)) > 0)
      AND (? IS NULL OR received_at < ? OR (received_at = ? AND id < ?))
    ORDER BY received_at DESC, id DESC
    LIMIT ?
  `).all(
    filters.status,
    filters.status,
    '',
    search,
    filters.cursor?.receivedAt ?? null,
    filters.cursor?.receivedAt ?? null,
    filters.cursor?.receivedAt ?? null,
    filters.cursor?.id ?? null,
    limit,
  ) as unknown as LeadRow[]
  return rows.map((row) => ({
    lead: JSON.parse(row.payload) as ValidatedLead,
    status: row.status,
  }))
}

export function getLeadHistory(id: string | null) {
  return getLeadDatabase().prepare(`
    SELECT id, timestamp, actor, action, detail FROM lead_audit
    WHERE lead_id IS ? ORDER BY id DESC LIMIT 50
  `).all(id) as unknown as AuditRow[]
}

export function getLeadDetail(id: string) {
  const row = getLeadDatabase().prepare('SELECT id, status, payload FROM leads WHERE id = ?').get(id) as LeadRow | undefined
  return row ? { lead: JSON.parse(row.payload) as ValidatedLead, status: row.status } : null
}

export function logLeadExport(actor: string, count: number) {
  writeAudit(getLeadDatabase(), null, actor, 'EXPORT', String(count))
}

export function recordConsultationClick() {
  const day = new Date().toISOString().slice(0, 10)
  getLeadDatabase().prepare(`
    INSERT INTO conversion_days (day, consultation_clicks) VALUES (?, 1)
    ON CONFLICT(day) DO UPDATE SET consultation_clicks = consultation_clicks + 1
  `).run(day)
}

export function consultationCounts() {
  const db = getLeadDatabase()
  const cutoff = new Date(Date.now() - 29 * 86_400_000).toISOString().slice(0, 10)
  const clicks = db.prepare('SELECT COALESCE(SUM(consultation_clicks), 0) AS total FROM conversion_days WHERE day >= ?')
    .get(cutoff)?.total
  const requests = db.prepare(`
    SELECT count(*) AS total FROM leads
    WHERE received_at >= ? AND json_extract(payload, '$.source') = 'home-consultation'
  `).get(cutoff)?.total
  return { clicks: Number(clicks), requests: Number(requests) }
}

function writeAudit(db: DatabaseSync, id: string | null, actor: string, action: string, detail: string) {
  db.prepare('INSERT INTO lead_audit (lead_id, timestamp, actor, action, detail) VALUES (?, ?, ?, ?, ?)')
    .run(id, new Date().toISOString(), actor, action, detail)
}

export function updateLead(id: string, actor: string, status: LeadStatus | null, note: string) {
  const db = getLeadDatabase()
  db.exec('BEGIN IMMEDIATE')
  try {
    const lead = db.prepare('SELECT status FROM leads WHERE id = ?').get(id) as { status: LeadStatus } | undefined
    if (lead) {
      if (status && lead.status !== status) {
        db.prepare('UPDATE leads SET status = ? WHERE id = ?').run(status, id)
        writeAudit(db, id, actor, 'STATUS', `${lead.status} to ${status}`)
      }
      if (note) writeAudit(db, id, actor, 'NOTE', note)
    }
    db.exec('COMMIT')
    return Boolean(lead)
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
}
