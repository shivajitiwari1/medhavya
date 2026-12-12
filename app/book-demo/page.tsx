import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ClipboardList,
  Mail,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import PageHero from '@/components/PageHero'
import DemoForm from '@/components/DemoForm'
import { JsonLd } from '@/components/ui/json-ld'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import {
  CONTACT_EMAIL,
  demoHref,
  resolveDemoInterest,
  whatsappUrl,
} from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Book a Free Demo — Products, AI Automation or Custom Software',
  description:
    'Book a free consultation with Medhavya. See StockFlow, discuss an AI automation workflow, or scope a custom ERP, CRM or business application.',
  path: '/book-demo',
  keywords: [
    'book software demo',
    'inventory software demo',
    'AI automation consultation',
    'custom ERP consultation',
    'business software demo India',
  ],
})

const expectations = [
  {
    icon: Search,
    title: 'We review your requirement',
    description:
      'Your answers are read by a person, not dropped into a generic sales sequence. We check whether a product, automation or custom build is the sensible fit.',
  },
  {
    icon: CalendarCheck,
    title: 'A focused working session',
    description:
      'If there is a fit, we schedule a short call to walk through the workflow, ask questions and show the most relevant product preview or approach.',
  },
  {
    icon: ClipboardList,
    title: 'A clear written next step',
    description:
      'You receive an honest recommendation, an indicative scope and the commercial details in writing. No obligation and no payment details on this form.',
  },
]

const suitableFor = [
  'Retail, wholesale or distribution teams reviewing stock visibility',
  'Businesses receiving enquiries on WhatsApp, website or email',
  'Teams processing invoices, orders or recurring documents manually',
  'Companies outgrowing spreadsheets or disconnected tools',
  'Buyers comparing a product, automation and custom development',
]

const notSuitableFor = [
  'Requests for guaranteed sales, ranking or revenue outcomes',
  'Projects that need an immediate self-serve signup and online checkout',
  'Work that requires us to misrepresent certifications or client results',
]

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string | string[] }>
}) {
  const params = await searchParams
  const rawInterest = Array.isArray(params.interest)
    ? params.interest[0]
    : params.interest
  const defaultInterest = resolveDemoInterest(rawInterest)

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Book a demo', path: '/book-demo' },
        ])}
      />

      <PageHero
        eyebrow="Book a free demo"
        title={
          <>
            Start with the workflow,
            <br />
            <span className="text-gradient">not a sales pitch.</span>
          </>
        }
        description="Tell us what is slowing your business down. We will recommend the smallest practical starting point — a product, an automation or a custom build — and explain the trade-offs honestly."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Book a demo' }]}
        actions={
          <>
            <a href="#demo-form" className="btn btn-primary">
              Request a demo <ArrowRight size={15} />
            </a>
            <a
              href={whatsappUrl(
                'Hi Medhavya! I would like to book a free demo.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle size={16} />
              Prefer WhatsApp? Message us
            </a>
          </>
        }
      >
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {[
            'Free, no-obligation consultation',
            'No payment details requested',
            'Reply within 2 business hours',
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]"
            >
              <Check size={11} className="text-[color:var(--accent-orange)]" />
              {item}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="section border-t border-[var(--border-glass)]">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div id="demo-form" tabIndex={-1} className="lg:col-start-2 lg:row-start-1">
              <DemoForm defaultInterest={defaultInterest} />
            </div>
            <div className="space-y-4 lg:col-start-1 lg:row-start-1">
              <div className="surface p-5 sm:p-6">
                <span className="eyebrow">What happens next</span>
                <ol className="mt-5 space-y-5">
                  {expectations.map(({ icon: Icon, title, description }, index) => (
                    <li key={title} className="flex items-start gap-3.5">
                      <span className="icon-tile mt-0.5 size-10 shrink-0 !rounded-lg">
                        <Icon size={16} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          <span className="mr-1.5 font-mono text-[0.6rem] font-medium text-[color:var(--accent-orange)]">
                            0{index + 1}
                          </span>
                          {title}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-[color:var(--accent-orange)]" />
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    This is a good fit if…
                  </p>
                </div>
                <ul className="mt-3 space-y-2">
                  {suitableFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-[var(--text-muted)]"
                    >
                      <Check
                        size={11}
                        className="mt-1 shrink-0 text-emerald-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-red-500/15 bg-red-500/[0.04] p-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-red-300/80" />
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Honest boundaries
                  </p>
                </div>
                <ul className="mt-3 space-y-2">
                  {notSuitableFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-[var(--text-muted)]"
                    >
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-red-400/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-secondary)] p-5">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                  Prefer email?
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Demo%20request`}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[color:var(--accent-orange)]"
                >
                  <Mail size={14} />
                  {CONTACT_EMAIL}
                </a>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  Include your business, the process you want to improve and any tools
                  you use today. Please do not send passwords or payment details.
                </p>
              </div>
            </div>

          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-brand-orange/20 bg-brand-orange/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                Still comparing options?
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
                Review the products, automation services and published starting prices
                before you submit a request.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link href="/products" className="btn btn-ghost btn-sm shrink-0">
                Explore products
              </Link>
              <Link href="/pricing" className="btn btn-ghost btn-sm shrink-0">
                See pricing
              </Link>
              <Link
                href={demoHref('Not sure yet — need guidance')}
                className="btn btn-primary btn-sm shrink-0"
              >
                Ask for guidance <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
