import { NextResponse, type NextRequest } from 'next/server'
import { listLeads, logLeadExport, updateLead } from '@/lib/lead-database'
import { isLeadId, leadFilters, leadManagerEnabled, leadRole, leadStatus } from '@/lib/lead-admin'
import { isSameOrigin, readJson } from '@/lib/security'

export const runtime = 'nodejs'

function denied(request: NextRequest) {
  if (!leadManagerEnabled()) return NextResponse.json({ error: 'Not found.' }, { status: 404 })
  const role = leadRole(request.headers)
  return role === 'admin' ? null : NextResponse.json(
    { error: role ? 'Forbidden.' : 'Authentication required.' },
    { status: role ? 403 : 401 },
  )
}

export async function POST(request: NextRequest) {
  const failure = denied(request)
  if (failure) return failure
  if (!request.headers.get('origin') || !isSameOrigin(request)) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  }
  const { data, error } = await readJson(request, 4_000)
  if (error) return error
  const status = leadStatus(data.status)
  const note = typeof data.note === 'string' ? data.note.trim() : ''
  if (!isLeadId(data.id) || (data.status != null && !status) || note.length > 500 || (!status && !note)) {
    return NextResponse.json({ error: 'Invalid update.' }, { status: 400 })
  }
  try {
    if (!updateLead(data.id, 'admin', status, note)) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 })
    }
    return NextResponse.json({ success: true })
  } catch {
    console.error(JSON.stringify({ event: 'lead_admin_update_failed', requestId: crypto.randomUUID() }))
    return NextResponse.json({ error: 'Lead management is temporarily unavailable.' }, { status: 503 })
  }
}

function csvCell(value: string) {
  const safe = /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(value) ? `'${value}` : value
  return `"${safe.replaceAll('"', '""')}"`
}

export async function GET(request: NextRequest) {
  const failure = denied(request)
  if (failure) return failure
  // Block cross-site navigation to the export even when the browser has cached Basic credentials.
  if (!isSameOrigin(request)) return NextResponse.json({ error: 'Forbidden.' }, { status: 403 })
  try {
    const records = listLeads({ ...leadFilters(request.nextUrl.searchParams), page: 0 }, 10_001)
    if (records.length > 10_000) {
      return NextResponse.json({ error: 'Narrow the filters before exporting more than 10,000 leads.' }, { status: 422 })
    }
    const columns = ['ID', 'Received (UTC)', 'Status', 'Name', 'Email', 'Company', 'Phone', 'Interest', 'Source']
    const lines = records.map(({ lead, status }) => [
      lead.id, lead.receivedAt, status, lead.name, lead.email, lead.company, lead.phone, lead.interest, lead.source,
    ]).map((row) => row.map(csvCell).join(','))
    logLeadExport('admin', records.length)
    return new NextResponse([columns.join(','), ...lines].join('\r\n'), {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="medhavya-leads.csv"',
      },
    })
  } catch {
    console.error(JSON.stringify({ event: 'lead_admin_export_failed', requestId: crypto.randomUUID() }))
    return NextResponse.json({ error: 'Export is temporarily unavailable.' }, { status: 503 })
  }
}
