import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Check,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import ProductPreview from '@/components/ProductPreview'
import { demoHref, whatsappUrl } from '@/lib/site'

const proofPoints = [
  'Practical AI automation',
  'Business-first software',
  'Human implementation support',
]

const solutionStrip = [
  { label: 'Inventory & operations', icon: Boxes },
  { label: 'AI lead workflows', icon: Bot },
  { label: 'Business automation', icon: Sparkles },
]

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 grid-lines" />
        <div className="absolute -left-40 top-20 size-[30rem] rounded-full bg-brand-orange/12 blur-[135px]" />
        <div className="absolute -right-36 top-1/3 size-[34rem] rounded-full bg-[#1e3a5f]/40 blur-[145px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-96 rounded-full bg-brand-orange/6 blur-[110px]" />
        <div className="absolute inset-0 noise" />
      </div>

      <div className="container-page relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand-orange/20 bg-brand-orange/[0.07] px-3.5 py-1.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-orange opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-brand-orange" />
              </span>
              <span className="font-mono text-[0.64rem] font-medium uppercase tracking-[0.14em] text-orange-300">
                AI automation · SaaS products · business software
              </span>
            </div>

            <h1 className="heading-xl mt-6 max-w-[14ch]">
              Run Your Business Smarter with{' '}
              <span className="text-gradient">AI and Business Software.</span>
            </h1>

            <p className="lead mt-7 max-w-xl">
              Manage inventory, automate business workflows and improve customer
              management with intelligent software designed for growing businesses.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/products" className="btn btn-primary">
                Explore Products <ArrowRight size={17} />
              </Link>
              <Link href={demoHref()} className="btn btn-ghost">
                Book a Free Demo
              </Link>
              <Link
                href="/ai-automation"
                className="inline-flex items-center gap-1.5 px-1 py-2 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
              >
                Explore AI Automation <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {proofPoints.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Check size={12} className="text-[color:var(--accent-orange)]" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--border-glass)] pt-6">
              {solutionStrip.map(({ label, icon: Icon }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[0.72rem] text-[var(--text-dim)]">
                  <span className="flex size-6 items-center justify-center rounded-md border border-[var(--border-glass)] bg-[var(--surface)] text-[color:var(--accent-orange)]">
                    <Icon size={12} />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[590px] lg:mx-0">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[2.4rem] bg-[radial-gradient(60%_60%_at_60%_20%,rgba(249,115,22,0.2),transparent_72%)] blur-2xl"
            />
            <div className="relative">
              <ProductPreview variant="overview" label="Sample Medhavya business dashboard" />
              <div className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-elevated)] px-3 py-2 shadow-2xl sm:flex">
                <span className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-400">
                  <MessageCircle size={14} />
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold text-[var(--text-primary)]">Human handover ready</p>
                  <p className="text-[0.6rem] text-[var(--text-dim)]">AI assists; your team decides</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-glass)] pt-6 sm:flex-row sm:items-center lg:mt-20">
          <p className="text-sm text-[var(--text-muted)]">
            Start with a product, an automation, or a custom system —{' '}
            <span className="text-[var(--text-primary)]">we&apos;ll recommend the practical path.</span>
          </p>
          <a
            href={whatsappUrl("Hi Medhavya! I'd like to discuss my business requirements.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-emerald-400"
          >
            <MessageCircle size={13} className="text-emerald-500" />
            Chat with us on WhatsApp
            <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </section>
  )
}
