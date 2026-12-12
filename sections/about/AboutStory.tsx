import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const milestones = [
  { value: '2019', label: 'Founded' },
  { value: '03', label: 'Product lines' },
  { value: '04', label: 'Automation services' },
  { value: '06', label: 'Industry focus areas' },
]

export default function AboutStory() {
  return (
    <section className="page-intro relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[120px]" />
      </div>
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <span className="text-[color:var(--accent-orange)] font-semibold text-sm uppercase tracking-widest">
              Our Story
            </span>
            <h1 className="text-5xl font-display font-bold text-[var(--text-primary)] mt-3 mb-6">
              Built by Builders,{' '}
              <span className="text-gradient">For Business</span>
            </h1>
            <p className="text-[var(--text-muted)] leading-relaxed mb-4">
              MEDHAVYA DIGITAL SOLUTIONS LLP (Medhavya) was founded with one mission: make practical business software accessible
              to every growing business — from small retail teams to established factories.
            </p>
            <p className="text-[var(--text-muted)] leading-relaxed mb-4">
              We got tired of watching great businesses struggle with clunky spreadsheets,
              disconnected systems, and agencies that overpromised and underdelivered. So we built
              the company we always wished existed.
            </p>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Today, Medhavya powers businesses across manufacturing, retail, services, and
              ecommerce — with software that&apos;s fast, reliable, and built to last.
            </p>
            <Link href="/directors" className="btn btn-ghost mt-5 w-fit">
              Meet the directors <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="intro-visual grid grid-cols-2 gap-3 sm:gap-4">
            {milestones.map((m) => (
              <div key={m.label} className="glass rounded-2xl p-4 text-center sm:p-6">
                <div className="text-3xl font-display font-bold text-gradient">{m.value}</div>
                <div className="text-sm text-[var(--text-muted)] mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
