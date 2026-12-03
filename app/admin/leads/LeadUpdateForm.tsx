'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function LeadUpdateForm({ id, status, statuses }: {
  id: string
  status: string
  statuses: readonly string[]
}) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [note, setNote] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const fields = new FormData(event.currentTarget)
    setBusy(true)
    setMessage('')
    try {
      const result = await fetch('/admin/leads/records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: fields.get('status'), note }),
      })
      if (!result.ok) throw new Error('Save failed')
      setNote('')
      setMessage('Changes saved.')
      router.refresh()
    } catch {
      setMessage('Could not save changes. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 grid gap-3">
      <div className="grid gap-1 text-sm">
        <label htmlFor="lead-status">Status</label>
        <select id="lead-status" name="status" defaultValue={status} className="rounded-lg border p-2">
          {statuses.map((value) => <option key={value}>{value}</option>)}
        </select>
      </div>
      <label className="grid gap-1 text-sm">
        Internal note
        <textarea value={note} onChange={(event) => setNote(event.target.value)}
          maxLength={500} rows={3} className="rounded-lg border p-2" />
      </label>
      <button type="submit" disabled={busy} className="btn btn-primary justify-self-start">
        {busy ? 'Saving…' : 'Save lead'}
      </button>
      <p role="status" className="text-sm">{message}</p>
    </form>
  )
}
