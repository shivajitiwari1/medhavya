import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Mail, MessageCircle } from 'lucide-react'

const assurances = [
  'Reply within 2 business hours',
  'NDA available on request',
  'Fixed written scope',
]

export default function ContactCTA() {
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '918595692452'
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Hi Medhavya! I'd like to discuss a project."
  )}`

  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-brand-orange/20 bg-[linear-gradient(135deg,rgba(249,115,22,0.14),rgba(30,58,95,0.22)_52%,rgba(7,10,18,0.05))] p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid-lines opacity-50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-brand-orange/20 blur-[100px]"
          />

          <div className="relative grid gap-9 lg:grid-cols-[1.25fr_0.75fr] lg:items-center lg:gap-14">
            <div>
              <span className="eyebrow">Next step</span>
              <h2 className="heading-lg mt-4">
                Have a system
                <br />
                <span className="text-gradient">that needs to exist?</span>
              </h2>
              <p className="lead mt-4 max-w-xl">
                Bring the workflow, the spreadsheet, or the half-finished idea.
                We&apos;ll tell you honestly what it takes — scope, timeline and
                price — before you commit to anything.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Link href="/contact" className="btn btn-primary">
                  Start a project <ArrowRight size={15} />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <MessageCircle size={15} className="text-emerald-500" />
                  WhatsApp us
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {assurances.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]"
                  >
                    <Check size={12} className="text-[color:var(--accent-orange)]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/70 p-5 backdrop-blur-sm">
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                Prefer to talk first?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                No forms, no gatekeeping. Reach the studio directly.
              </p>

              <div className="mt-4 space-y-2">
                <a
                  href="mailto:shivajitiwari@medhavya.com"
                  className="group flex items-center gap-3 rounded-lg border border-[var(--border-glass)] bg-[var(--surface)] px-3 py-2.5 transition-colors hover:border-brand-orange/30"
                >
                  <Mail size={15} className="shrink-0 text-[color:var(--accent-orange)]" />
                  <span className="min-w-0 flex-1 truncate text-xs font-medium text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                    shivajitiwari@medhavya.com
                  </span>
                  <ArrowUpRight size={13} className="shrink-0 text-[var(--text-dim)]" />
                </a>
                <a
                  href={`tel:+${waNumber}`}
                  className="group flex items-center gap-3 rounded-lg border border-[var(--border-glass)] bg-[var(--surface)] px-3 py-2.5 transition-colors hover:border-brand-orange/30"
                >
                  <MessageCircle size={15} className="shrink-0 text-emerald-500" />
                  <span className="flex-1 text-xs font-medium text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                    +91 85956 92452
                  </span>
                  <ArrowUpRight size={13} className="shrink-0 text-[var(--text-dim)]" />
                </a>
              </div>

              <div className="mt-4 border-t border-[var(--border-glass)] pt-4">
                <p className="text-[0.68rem] leading-relaxed text-[var(--text-dim)]">
                  Mon–Fri, 9:00–18:00 IST. A real teammate replies within two
                  business hours — not an automated sequence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
