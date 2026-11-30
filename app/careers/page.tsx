import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Briefcase, Layers, MessageSquare, Sparkles } from 'lucide-react'
import { COMPANY_NAME } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Careers — Work With Medhavya',
  description:
    'MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya) is a remote-first business software company. We have no open positions right now, but we keep strong developer, designer and AI profiles on file. Send your work.',
  alternates: { canonical: 'https://medhavya.com/careers' },
  openGraph: {
    url: 'https://medhavya.com/careers',
    title: 'Careers | Medhavya',
    description:
      'No open roles today, but we keep strong developer, designer and AI profiles on file. Send your portfolio and a short note.',
  },
  twitter: {
    title: 'Careers | Medhavya',
    description:
      'No open roles today, but we keep strong developer, designer and AI profiles on file. Send your portfolio and a short note.',
  },
}

const perks = [
  {
    icon: Sparkles,
    title: '100% remote',
    desc: 'Work from anywhere. Flexible hours and an async-friendly culture built around outcomes, not attendance.',
  },
  {
    icon: Layers,
    title: 'Real projects',
    desc: 'Live ERP, SaaS and AI products used by real businesses — not demo apps or endless internal experiments.',
  },
  {
    icon: MessageSquare,
    title: 'Senior ownership',
    desc: 'A small team means your work is visible. You ship, you learn, and you grow with the product.',
  },
]

const values = [
  {
    title: 'You ship',
    desc: 'You can take a problem from a rough brief to production without waiting for perfect specs.',
  },
  {
    title: 'You own the details',
    desc: 'Performance, accessibility and edge cases matter to you — not just the happy path.',
  },
  {
    title: 'You communicate',
    desc: 'You can explain trade-offs in plain English and ask for help before a small issue becomes a big one.',
  },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen pb-24 pt-32">
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <header>
            <span className="eyebrow">Careers</span>
            <h1 className="heading-xl mt-5">
              Small team.
              <br />
              <span className="text-gradient">Real products.</span>
            </h1>
            <p className="lead mt-6 max-w-2xl">
              {COMPANY_NAME} (Medhavya) is a remote-first business software company working with clients across India,
              the USA, UK and UAE. We build business products, AI automation and custom ERP,
              CRM and web applications.
            </p>
            <p className="lead mt-3 max-w-2xl">
              We are not hiring for a specific role today — but we are always glad to meet people
              who care about the craft.
            </p>
          </header>

          {/* Why join */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {perks.map((perk) => (
              <div key={perk.title} className="surface p-6">
                <span className="icon-tile">
                  <perk.icon size={18} />
                </span>
                <h2 className="mt-4 font-display text-base font-bold text-[var(--text-primary)]">
                  {perk.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Open positions */}
          <section className="mt-16">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="heading-md">Open positions</h2>
              <span className="chip">
                <span className="size-1.5 rounded-full bg-brand-orange" />
                0 roles open
              </span>
            </div>

            <div className="surface-strong relative mt-6 overflow-hidden p-7 sm:p-10">
              <div
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand-orange/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                <span className="icon-tile">
                  <Briefcase size={20} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    No open positions right now
                  </h3>
                  <p className="lead mt-3 max-w-2xl text-[0.97rem]">
                    We are a small senior team and hire selectively — only when a project needs
                    another pair of hands. There is no open role at the moment, but we keep strong
                    profiles on file. Send your portfolio and a short note about what you have
                    shipped; when the right role opens, we will reach out.
                  </p>
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="mailto:shivajitiwari@medhavya.com?subject=General%20Application%20%E2%80%94%20Medhavya"
                      className="btn btn-primary"
                    >
                      Send your profile
                      <ArrowRight size={16} />
                    </a>
                    <Link href="/portfolio" className="btn btn-ghost">
                      See our work
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What we look for */}
          <section className="mt-16">
            <h2 className="heading-md">What we look for</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {values.map((value, index) => (
                <div key={value.title} className="surface p-6">
                  <span className="font-mono text-[0.68rem] font-semibold tracking-[0.16em] text-[color:var(--accent-orange)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-14 flex flex-col gap-4 border-t border-[var(--border-glass)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="link-arrow">
              <ArrowLeft size={14} />
              Back to home
            </Link>
            <a
              href="mailto:shivajitiwari@medhavya.com"
              className="text-sm text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
            >
              shivajitiwari@medhavya.com
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
