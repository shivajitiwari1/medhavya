'use client'

import Link from 'next/link'

export default function ConsultationLink() {
  return (
    <Link href="/contact?source=home-consultation" className="btn btn-primary" onClick={() => {
      void fetch('/api/metrics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ event: 'consultation_click' }),
        keepalive: true,
      }).catch(() => {})
    }}>
      Request a Consultation
    </Link>
  )
}
