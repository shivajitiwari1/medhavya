'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Code2, Play, Sparkles } from 'lucide-react'
import BrowserFrame from '@/components/BrowserFrame'

const proof = [
  { value: '50+', label: 'Products shipped' },
  { value: '98%', label: 'Client retention' },
  { value: '7+', label: 'Years building' },
  { value: '4.9/5', label: 'Average rating' },
]

const clients = ['Oasis Group', 'SSB Group', 'Trumark Homes', 'Lifecor', 'Tensai', 'PropTech NCR']

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-40">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 grid-lines" />
        <div className="absolute -left-40 top-24 size-[28rem] rounded-full bg-brand-orange/12 blur-[130px]" />
        <div className="absolute -right-32 top-1/3 size-[32rem] rounded-full bg-[#1e3a5f]/35 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-96 rounded-full bg-brand-orange/6 blur-[100px]" />
        <div className="absolute inset-0 noise" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
          {/* Copy */}
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3.5 py-1.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.14em] text-emerald-400">
                AI-first studio · 2 slots open
              </span>
            </div>

            <h1 className="heading-xl mt-6">
              We build software
              <br />
              that works
              <br />
              <span className="text-gradient">while you sleep.</span>
            </h1>

            <p className="lead mt-7 max-w-xl">
              Custom ERP, SaaS and AI automation for teams that have outgrown off-the-shelf
              tools. Strategy, design and engineering under one roof — built to scale from
              day one.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/contact" className="btn btn-primary">
                Start a project
                <ArrowRight size={17} />
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                <Play size={14} className="text-[color:var(--accent-orange)]" />
                See our work
              </Link>
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-dim)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-brand-orange" />
                Free 30-min discovery call
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-brand-orange" />
                Reply within 2 hours
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-brand-orange" />
                No lock-in contracts
              </span>
            </p>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div
              className="absolute -inset-5 rounded-[2.2rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgba(249,115,22,0.18),transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative rounded-[1.75rem] border border-[var(--border-glass)] bg-[var(--bg-secondary)]/70 p-2.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-3">
              <BrowserFrame
                src="/images/hero/hero-user.png"
                alt="Custom ERP, SaaS and AI automation designed and engineered by Medhavya"
                url="https://medhavya.com"
                category="ai"
                badge="AI · ERP · SaaS"
                badgeClassName="bg-brand-orange"
                aspectRatio="2 / 1"
                priority
              />

              <div className="flex items-center justify-between gap-3 px-1 pb-0.5 pt-3">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                  What we build
                </span>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-[0.72rem] font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  All capabilities
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* Capabilities: AI + full-stack */}
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] sm:grid-cols-2">
              <div className="flex h-full flex-col bg-[var(--bg-secondary)]/80 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                      <Sparkles size={13} />
                    </span>
                    <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                      AI automation
                    </span>
                  </div>
                  <span className="font-mono text-[0.55rem] text-[var(--text-dim)]">01</span>
                </div>
                <p className="mt-2.5 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                  Agents, RAG and copilots wired into the product — not bolted on.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {['OpenAI', 'LangChain', 'RAG', 'Agents'].map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="mt-auto pt-2.5 text-[0.58rem] leading-relaxed text-[var(--text-dim)]">
                  Also Groq · Pinecone · pgvector
                </p>
              </div>

              <div className="flex h-full flex-col bg-[var(--bg-secondary)]/80 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-brand-orange/10 text-[color:var(--accent-orange)]">
                      <Code2 size={13} />
                    </span>
                    <span className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                      Full-stack
                    </span>
                  </div>
                  <span className="font-mono text-[0.55rem] text-[var(--text-dim)]">02</span>
                </div>
                <p className="mt-2.5 text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                  Typed, tested and deployed on modern infrastructure.
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {['Next.js', 'React', 'TypeScript', 'Tailwind', 'Node.js', 'PostgreSQL', 'AWS', 'Vercel'].map(
                    (tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    )
                  )}
                </div>
                <p className="mt-auto pt-2.5 text-[0.58rem] leading-relaxed text-[var(--text-dim)]">
                  Also Python · MongoDB · Prisma · Redis · Docker
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Proof stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] sm:grid-cols-4 lg:mt-20">
          {proof.map((item) => (
            <div key={item.label} className="bg-[var(--bg-primary)]/60 px-5 py-5 backdrop-blur-sm sm:px-6">
              <div className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.7rem]">
                {item.value}
              </div>
              <div className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Client strip */}
        <div className="mt-10 flex flex-col items-center gap-4 border-t border-[var(--border-glass)] pt-8 sm:flex-row sm:justify-between">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[var(--text-dim)]">
            Trusted by teams at
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {clients.map((client) => (
              <li
                key={client}
                className="font-display text-sm font-medium text-[var(--text-muted)] opacity-80 transition-opacity hover:opacity-100"
              >
                {client}
              </li>
            ))}
          </ul>
          <Link
            href="/portfolio"
            className="hidden items-center gap-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)] sm:inline-flex"
          >
            All work <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  )
}
