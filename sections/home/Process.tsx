import Link from 'next/link'
import { ArrowUpRight, Check, ClipboardList, Search, Settings2, Sparkles, Wrench } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { demoHref } from '@/lib/site'

const steps = [
  {
    number: '01',
    title: 'Understand your business',
    description:
      'We map the workflow, people, tools and bottlenecks with the team who does the work. No recommendation is made before this conversation.',
    icon: Search,
    output: 'Workflow map',
  },
  {
    number: '02',
    title: 'Identify opportunities for automation',
    description:
      'We separate repetitive, rule-based work from decisions that need judgement, then prioritise one practical starting point.',
    icon: Sparkles,
    output: 'Automation shortlist',
  },
  {
    number: '03',
    title: 'Recommend the right software',
    description:
      'You get a clear recommendation: an existing product, a configured automation, custom software, or a combination. Scope and pricing are written down.',
    icon: ClipboardList,
    output: 'Written recommendation',
  },
  {
    number: '04',
    title: 'Implement and integrate',
    description:
      'We configure or build, connect the required systems, test with real scenarios and prepare your team for launch.',
    icon: Wrench,
    output: 'Tested implementation',
  },
  {
    number: '05',
    title: 'Support and improve',
    description:
      'After launch, we monitor, fix issues and improve the workflow within an agreed support scope. Third-party costs stay visible.',
    icon: Settings2,
    output: 'Ongoing support',
  },
]

export default function Process() {
  return (
    <section id="process" className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From business problem
              <br />
              <span className="text-gradient">to working software.</span>
            </>
          }
          description="A practical five-step path that keeps scope, decisions and responsibilities clear."
          action={
            <Link href={demoHref()} className="btn btn-primary btn-sm">
              Start with a discovery call <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(({ number, title, description, icon: Icon, output }, index) => (
            <div key={number} className="relative flex flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5">
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-2.5 top-9 z-10 hidden size-1.5 rounded-full bg-brand-orange/60 lg:block"
                />
              )}
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg border border-brand-orange/20 bg-brand-orange/10 text-[color:var(--accent-orange)]">
                  <Icon size={16} />
                </span>
                <span className="font-mono text-[0.68rem] font-semibold tracking-[0.18em] text-[var(--text-dim)]">
                  {number}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[0.95rem] font-semibold leading-snug text-[var(--text-primary)]">
                {title}
              </h3>
              <p className="mt-2 text-[0.76rem] leading-relaxed text-[var(--text-muted)]">
                {description}
              </p>
              <div className="mt-auto flex items-center gap-1.5 border-t border-[var(--border-glass)] pt-3">
                <Check size={10} className="text-[color:var(--accent-orange)]" />
                <span className="font-mono text-[0.52rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                  {output}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
