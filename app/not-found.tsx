import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Compass, Home, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for may have moved or no longer exists.',
  robots: { index: false, follow: false },
  openGraph: {
    title: 'Page Not Found | Medhavya',
    description: 'The page you are looking for may have moved or no longer exists.',
  },
  twitter: {
    title: 'Page Not Found | Medhavya',
    description: 'The page you are looking for may have moved or no longer exists.',
  },
}

const helpfulLinks = [
  { label: 'Services', href: '/services', description: 'Eight capabilities, one team.' },
  { label: 'Selected work', href: '/portfolio', description: 'Live products and walkthroughs.' },
  { label: 'Insights', href: '/blog', description: 'Notes on building software that lasts.' },
]

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] grid-lines"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 size-[26rem] -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[110px]"
      />

      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow justify-center">
            <Compass size={13} />
            Error 404
          </span>
          <p className="mt-6 font-display text-[6rem] font-bold leading-none tracking-[-0.06em] text-brand-orange/20 sm:text-[8rem]">
            404
          </p>
          <h1 className="heading-lg mt-2">
            This page took
            <br />
            <span className="text-gradient">a different route.</span>
          </h1>
          <p className="lead mx-auto mt-5 max-w-xl">
            The link may be outdated, or the page may have moved. Nothing is
            broken — let&apos;s get you back to something useful.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
            <Link href="/" className="btn btn-primary">
              <Home size={15} />
              Back to home
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              <MessageCircle size={15} />
              Talk to the team
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-3 sm:grid-cols-3">
          {helpfulLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30 hover:bg-[var(--surface-hover)]"
            >
              <p className="flex items-center justify-between font-display text-sm font-semibold text-[var(--text-primary)]">
                {link.label}
                <ArrowRight
                  size={14}
                  className="text-[var(--text-dim)] transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--accent-orange)]"
                />
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {link.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
