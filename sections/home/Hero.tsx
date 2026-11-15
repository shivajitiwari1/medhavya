'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Bot, Cloud, LayoutGrid, Play } from 'lucide-react'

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
              className="absolute -inset-5 rounded-[2.2rem] bg-[radial-gradient(60%_60%_at_60%_20%,rgba(249,115,22,0.18),transparent_70%)] blur-2xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[var(--border-glass)] bg-[#080c14] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.9)]">
              {/* Background */}
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute inset-0 grid-lines opacity-60" />
                <div className="absolute -left-16 -top-16 size-64 rounded-full bg-brand-orange/15 blur-[80px]" />
                <div className="absolute -right-10 top-20 size-72 rounded-full bg-[#1e3a5f]/50 blur-[90px]" />
              </div>

              {/* Product visual */}
              <div className="relative p-3.5 sm:p-4">
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b111c] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]">
                  {/* Chrome */}
                  <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-[#FF5F57]" />
                      <span className="size-2 rounded-full bg-[#FFBD2E]" />
                      <span className="size-2 rounded-full bg-[#28C840]" />
                    </div>
                    <span className="mx-auto truncate rounded-md bg-black/30 px-3 py-0.5 font-mono text-[0.5rem] text-slate-500">
                      medhavya.app/console
                    </span>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[0.45rem] uppercase tracking-wider text-emerald-400">
                      Live
                    </span>
                  </div>

                  <div className="grid grid-cols-[0.92fr_1.08fr] gap-2 p-2.5 sm:gap-2.5 sm:p-3">
                    {/* AI copilot */}
                    <div className="flex flex-col overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5">
                      <div className="flex items-center gap-2">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#fb923c] to-[#ea580c] text-white shadow-[0_6px_16px_-6px_rgba(249,115,22,0.8)]">
                          <Bot size={14} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[0.62rem] font-semibold text-slate-100">AI copilot</p>
                          <p className="flex items-center gap-1 font-mono text-[0.44rem] uppercase tracking-[0.14em] text-emerald-400">
                            <span className="size-1 rounded-full bg-emerald-400" />
                            Online
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 space-y-1.5">
                        <p className="rounded-md rounded-bl-sm bg-white/[0.05] px-2 py-1.5 text-[0.55rem] leading-snug text-slate-300">
                          Summarise this week&apos;s pipeline.
                        </p>
                        <p className="ml-3 rounded-md rounded-br-sm border border-brand-orange/20 bg-brand-orange/10 px-2 py-1.5 text-[0.55rem] leading-snug text-orange-200">
                          3 deals need follow-up — drafts ready.
                        </p>
                      </div>

                      <div className="mt-auto flex gap-1 pt-2.5">
                        {['RAG', 'MCP', 'Agents'].map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] px-1.5 py-0.5 font-mono text-[0.42rem] uppercase tracking-[0.12em] text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Analytics */}
                    <div className="flex flex-col gap-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2">
                          <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-slate-500">
                            Total growth
                          </p>
                          <p className="mt-0.5 font-display text-sm font-semibold leading-none text-white">
                            +240<span className="ml-0.5 text-[0.55rem] text-emerald-400">%</span>
                          </p>
                        </div>
                        <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-2.5 py-2">
                          <p className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-slate-500">
                            Active users
                          </p>
                          <p className="mt-0.5 font-display text-sm font-semibold leading-none text-white">
                            12.5<span className="ml-0.5 text-[0.55rem] text-emerald-400">K</span>
                          </p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 pb-1 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[0.42rem] uppercase tracking-[0.12em] text-slate-500">
                            Revenue
                          </span>
                          <span className="rounded-full bg-emerald-400/10 px-1.5 py-0.5 font-mono text-[0.42rem] text-emerald-400">
                            +18.2%
                          </span>
                        </div>
                        <svg viewBox="0 0 220 70" preserveAspectRatio="none" className="mt-1.5 h-14 w-full" aria-hidden="true">
                          <defs>
                            <linearGradient id="hero-banner-area" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#f97316" stopOpacity="0.34" />
                              <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 58 L0 44 C22 40 32 52 50 42 C70 31 82 44 102 33 C122 22 134 36 154 24 C174 13 188 22 204 12 L220 6 L220 70 L0 70 Z"
                            fill="url(#hero-banner-area)"
                          />
                          <path
                            d="M0 44 C22 40 32 52 50 42 C70 31 82 44 102 33 C122 22 134 36 154 24 C174 13 188 22 204 12 L220 6"
                            fill="none"
                            stroke="#fb923c"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          { label: 'ERP', Icon: LayoutGrid },
                          { label: 'SaaS', Icon: Cloud },
                          { label: 'AI', Icon: Bot },
                        ].map(({ label, Icon }) => (
                          <span
                            key={label}
                            className="flex items-center justify-center gap-1 rounded-md border border-white/[0.07] bg-white/[0.025] py-1.5 text-[0.48rem] text-slate-400"
                          >
                            <Icon size={9} className="text-brand-orange" />
                            {label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Banner copy */}
              <div className="relative border-t border-white/10 px-5 pb-5 pt-4 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[var(--text-dim)]">
                      What we build
                    </p>
                    <p className="mt-1.5 font-display text-[1.45rem] font-semibold tracking-tight text-white">
                      AI, web, ERP <span className="text-gradient">&amp; SaaS.</span>
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex shrink-0 items-center gap-1 pt-1 text-[0.7rem] font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                  >
                    All services
                    <ArrowUpRight size={12} />
                  </Link>
                </div>

                <p className="mt-1.5 max-w-sm text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                  Strategy, design and engineering under one roof.
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    'Next.js',
                    'React',
                    'TypeScript',
                    'Node.js',
                    'NestJS',
                    'Python',
                    'FastAPI',
                    'PostgreSQL',
                    'AWS',
                    'Azure',
                    'OpenAI',
                    'LangGraph',
                    'MCP',
                  ].map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                  <span className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                    50+ products · 98% retention
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-emerald-400/90">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Available
                  </span>
                </div>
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
