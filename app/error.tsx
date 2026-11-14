'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Unhandled application error:', error)
  }, [error])

  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] grid-lines"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 text-red-500">
            <AlertTriangle size={26} />
          </span>
          <h1 className="heading-lg mt-6">
            Something went
            <br />
            <span className="text-gradient">sideways.</span>
          </h1>
          <p className="lead mx-auto mt-5 max-w-xl">
            An unexpected error interrupted this page. You can retry, head back
            home, or email us directly and we&apos;ll help.
          </p>

          {error.digest && (
            <p className="mt-4 font-mono text-[0.68rem] text-[var(--text-dim)]">
              Reference: {error.digest}
            </p>
          )}

          <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
            <button type="button" onClick={reset} className="btn btn-primary">
              <RotateCcw size={15} />
              Try again
            </button>
            <Link href="/" className="btn btn-ghost">
              <Home size={15} />
              Back to home
            </Link>
          </div>

          <p className="mt-7 text-xs text-[var(--text-muted)]">
            Still stuck?{' '}
            <a
              href="mailto:shivajitiwari@medhavya.com"
              className="font-semibold text-[color:var(--accent-orange)] underline underline-offset-2"
            >
              shivajitiwari@medhavya.com
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
