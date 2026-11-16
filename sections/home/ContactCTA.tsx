import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_E164, demoHref, whatsappUrl } from '@/lib/site'

const assurances = [
  'No-obligation discovery call',
  'Written scope before work',
  'NDA available on request',
]

const nextSteps = [
  'Tell us about the workflow or problem.',
  'We review whether a product, automation or custom build fits.',
  'You get a clear recommendation with next steps and indicative pricing.',
]

export default function ContactCTA() {
  return (
    <section className="section" id="book-demo">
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

          <div className="relative grid gap-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-14">
            <div>
              <span className="eyebrow">Next step</span>
              <h2 className="heading-lg mt-4">
                Ready to Simplify Your
                <br />
                <span className="text-gradient">Business Operations?</span>
              </h2>
              <p className="lead mt-4 max-w-xl">
                Tell us about your business challenges. We will help identify the right
                software and automation solutions.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <Link href={demoHref()} className="btn btn-primary">
                  Book a Free Consultation <ArrowRight size={15} />
                </Link>
                <Link href="/products" className="btn btn-ghost">
                  Explore Products <ArrowUpRight size={14} />
                </Link>
                <a
                  href={whatsappUrl("Hi Medhavya! I'd like help simplifying my business operations.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <MessageCircle size={15} className="text-emerald-500" />
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {assurances.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <Check size={12} className="text-[color:var(--accent-orange)]" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-primary)]/70 p-5 backdrop-blur-sm">
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                What happens next
              </p>
              <ol className="mt-4 space-y-3">
                {nextSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-brand-orange/25 bg-brand-orange/10 font-mono text-[0.55rem] font-semibold text-[color:var(--accent-orange)]">
                      {index + 1}
                    </span>
                    <span className="text-xs leading-relaxed text-[var(--text-muted)]">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 space-y-2 border-t border-[var(--border-glass)] pt-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-center gap-3 rounded-lg px-1 py-1.5 transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  <Mail size={14} className="shrink-0 text-[color:var(--accent-orange)]" />
                  <span className="min-w-0 flex-1 truncate text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                    {CONTACT_EMAIL}
                  </span>
                  <ArrowUpRight size={12} className="shrink-0 text-[var(--text-dim)]" />
                </a>
                <a
                  href={`tel:${CONTACT_PHONE_E164}`}
                  className="group flex items-center gap-3 rounded-lg px-1 py-1.5 transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  <Phone size={14} className="shrink-0 text-[color:var(--accent-orange)]" />
                  <span className="flex-1 text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                    {CONTACT_PHONE}
                  </span>
                  <ArrowUpRight size={12} className="shrink-0 text-[var(--text-dim)]" />
                </a>
              </div>

              <p className="mt-3 text-[0.68rem] leading-relaxed text-[var(--text-dim)]">
                Mon–Fri, 9:00–18:00 IST. We usually reply within two business hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
