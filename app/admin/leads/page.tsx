import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { consultationCounts, getLeadDetail, getLeadHistory, leadStatuses, listLeads, type LeadCursor } from '@/lib/lead-database'
import { isLeadId, leadFilters, leadManagerEnabled, leadRole } from '@/lib/lead-admin'
import LeadUpdateForm from './LeadUpdateForm'

export const metadata: Metadata = {
  title: 'Lead management',
  robots: { index: false, follow: false },
}

const pageSize = 50

export default async function ManageLeads({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const role = leadRole(await headers())
  if (!leadManagerEnabled() || !role) notFound()

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === 'string') params.set(key, value)
  }
  const filters = leadFilters(params)
  const records = listLeads(filters, pageSize + 1)
  const hasMore = records.length > pageSize
  const nextCursor: LeadCursor | null = hasMore
    ? { receivedAt: records[pageSize - 1].lead.receivedAt, id: records[pageSize - 1].lead.id }
    : null
  const selectedId = params.get('id')
  const selected = isLeadId(selectedId) ? getLeadDetail(selectedId) : null
  const conversion = role === 'admin' ? consultationCounts() : null
  const query = new URLSearchParams({ q: filters.query, status: filters.status })
  const listHref = (cursor?: LeadCursor | null) => {
    const href = new URLSearchParams(query)
    if (cursor) href.set('cursor', Buffer.from(JSON.stringify({ receivedAt: cursor.receivedAt, id: cursor.id }), 'utf8').toString('base64'))
    return `/admin/leads?${href.toString()}`
  }
  const selectedHref = (id: string) => `${listHref(filters.cursor)}&id=${encodeURIComponent(id)}`

  return (
    <section className="page-content container-page">
      <h1 className="heading-lg">Lead management</h1>
      {conversion && (
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Last 30 days (UTC) · {conversion.clicks} homepage consultation clicks · {conversion.requests} attributed requests
        </p>
      )}
      <form action="/admin/leads" className="mt-6 flex flex-wrap items-end gap-3">
        <label className="grid gap-1 text-sm">
          Search leads
          <input name="q" defaultValue={filters.query} maxLength={120} className="rounded-lg border p-2" />
        </label>
        <label className="grid gap-1 text-sm">
          Filter by status
          <select name="status" defaultValue={filters.status} className="rounded-lg border p-2">
            <option value="">All statuses</option>
            {leadStatuses.map((status) => <option key={status}>{status}</option>)}
          </select>
        </label>
        <button type="submit" className="btn btn-primary">Filter</button>
        {role === 'admin' && <a href={`/admin/leads/records?${query}`} className="btn btn-ghost">Export CSV</a>}
      </form>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="surface-strong p-5">
          <h2 className="text-xl font-semibold">Requests</h2>
          {records.length === 0 && <p className="mt-4 text-sm">No leads match the filters.</p>}
          <ul className="divide-y divide-[var(--border-glass)]">
            {records.slice(0, pageSize).map(({ lead, status }) => (
              <li key={lead.id}>
                <Link href={selectedHref(lead.id)} prefetch={false} aria-current={selectedId === lead.id ? 'page' : undefined}
                  className="block break-words py-3 text-sm hover:underline">
                  <span className="font-semibold">{lead.name}</span>
                  {lead.company && <span> · {lead.company}</span>}
                  <span className="block text-[var(--text-muted)]">{lead.interest} · {status}</span>
                </Link>
              </li>
            ))}
          </ul>
          <nav aria-label="Lead pages" className="mt-4 flex gap-4 text-sm">
            {hasMore && nextCursor && <Link href={listHref(nextCursor)}>Next page</Link>}
          </nav>
        </div>

        {selected && (
          <article className="surface-strong min-w-0 p-5 [overflow-wrap:anywhere]" aria-labelledby="selected-lead">
            <h2 id="selected-lead" className="text-xl font-semibold">{selected.lead.name}</h2>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              {[
                ['Status', selected.status], ['Email', selected.lead.email], ['Phone', selected.lead.phone],
                ['Company', selected.lead.company], ['Industry', selected.lead.industry], ['Interest', selected.lead.interest],
                ['Budget', selected.lead.budget], ['Timeline', selected.lead.timeline],
                ['Received (UTC)', selected.lead.receivedAt], ['Consent (UTC)', selected.lead.consentAt],
                ['Source', selected.lead.source],
              ].filter(([, value]) => value).map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-[var(--text-muted)]">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-5 text-lg font-semibold">Project brief</h3>
            <p className="mt-2 whitespace-pre-wrap text-sm">{selected.lead.requirements}</p>
            {role === 'admin' && <LeadUpdateForm key={selected.lead.id} id={selected.lead.id} status={selected.status} statuses={leadStatuses} />}
            <h3 className="mt-5 text-lg font-semibold">Audit history</h3>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="text-[var(--text-muted)]">{selected.lead.receivedAt} · Request received</li>
              {getLeadHistory(selected.lead.id).map((entry) => (
                <li key={entry.id}>{entry.timestamp} · {entry.actor} · {entry.action} · {entry.detail}</li>
              ))}
            </ul>
          </article>
        )}
      </div>
      {role === 'admin' && (
        <details className="mt-6 text-sm">
          <summary>Export history</summary>
          <ul className="mt-2 space-y-2">
            {getLeadHistory(null).map((entry) => (
              <li key={entry.id}>{entry.timestamp} · {entry.actor} · {entry.detail} rows</li>
            ))}
          </ul>
        </details>
      )}
    </section>
  )
}
