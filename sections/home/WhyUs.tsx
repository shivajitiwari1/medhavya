import Link from 'next/link'
import {
  ArrowUpRight,
  Briefcase,
  Layers,
  LifeBuoy,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'

const strengths = [
  {
    icon: Sparkles,
    title: 'Practical AI integration',
    description:
      'AI is added where it removes a real repetitive step — not because a page needs a chatbot. We define approved content, escalation and human review up front.',
  },
  {
    icon: Briefcase,
    title: 'Business-focused software',
    description:
      'We start with your workflow, roles and decisions. The software follows the way the business operates instead of forcing the team into a generic template.',
  },
  {
    icon: Layers,
    title: 'Scalable SaaS architecture',
    description:
      'Product data, permissions and integrations are designed to grow beyond the first version. We avoid shortcuts that make the second branch or tenth user painful.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure application development',
    description:
      'Role-based access, server-side validation, protected secrets and controlled data flows are part of the build. We do not claim certifications we have not obtained.',
  },
  {
    icon: Workflow,
    title: 'Automation of repetitive tasks',
    description:
      'Enquiry follow-ups, stock alerts, document handoffs and reporting can run consistently, while people keep control of exceptions and commercial decisions.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing support and improvements',
    description:
      'Launch is not the end of the relationship. Optional monthly support covers monitoring, maintenance and small improvements within a clear scope.',
  },
]

export default function WhyUs() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Medhavya"
          title={
            <>
              Technology That Solves
              <br />
              <span className="text-gradient">Real Business Problems.</span>
            </>
          }
          description="No invented statistics, awards or certification badges. The value is in the workflow, the implementation and the support after launch."
          action={
            <Link href="/about" className="btn btn-ghost btn-sm">
              About Medhavya <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map(({ icon: Icon, title, description }) => (
            <article key={title} className="group bg-[var(--bg-primary)] p-6 transition-colors hover:bg-[var(--surface)] sm:p-7">
              <span className="icon-tile size-10 !rounded-lg">
                <Icon size={17} />
              </span>
              <h3 className="mt-5 font-display text-base font-semibold text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--text-muted)]">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 sm:grid-cols-[1.2fr_0.8fr] sm:items-center sm:px-6">
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text-primary)]">Honest by default.</span>{' '}
            Products under development are marked coming soon. Automated workflows keep a
            human handover. Quotes are written before work starts.
          </p>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link href="/pricing" className="btn btn-ghost btn-sm">
              See pricing approach
            </Link>
            <Link href="/contact" className="btn btn-primary btn-sm">
              Talk to us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
