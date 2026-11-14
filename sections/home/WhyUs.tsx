'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowUpRight, Brain, CalendarCheck, Layers, LifeBuoy, Users } from 'lucide-react'
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'
import SectionHeading from '@/components/SectionHeading'

const stats = [
  { target: 50, suffix: '+', label: 'Products shipped' },
  { target: 30, suffix: '+', label: 'Long-term clients' },
  { target: 7, suffix: '+', label: 'Years building' },
  { target: 6, suffix: '', label: 'Countries served' },
]

const principles = [
  {
    icon: Users,
    title: 'Senior team, no handoffs',
    desc: 'The people in your kickoff call are the people writing the code. No account managers relaying messages.',
  },
  {
    icon: Brain,
    title: 'AI-first, not AI-bolted',
    desc: 'Automation and intelligence are designed into the architecture from day one — not added as a feature later.',
  },
  {
    icon: CalendarCheck,
    title: 'Delivery you can see',
    desc: 'Weekly demos, shared boards and transparent decisions. You always know what is shipping and why.',
  },
  {
    icon: LifeBuoy,
    title: 'Support after launch',
    desc: 'Every build ships with documentation, monitoring and a real support window. We stay accountable.',
  },
]

function StatCounter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { count, ref } = useAnimatedCounter(target)
  return (
    <div ref={ref} className="px-5 py-6 sm:px-7">
      <div className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        {count}
        <span className="text-[color:var(--accent-orange)]">{suffix}</span>
      </div>
      <div className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
        {label}
      </div>
    </div>
  )
}

export default function WhyUs() {
  return (
    <section className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Medhavya"
          title={
            <>
              A studio built for
              <br />
              <span className="text-gradient">serious software.</span>
            </>
          }
          description="We are small on purpose. That means senior attention, fewer layers, and a direct line between your business problem and the people solving it."
          action={
            <Link href="/about" className="btn btn-ghost btn-sm">
              Meet the studio <ArrowUpRight size={14} />
            </Link>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--border-glass)] lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-[var(--bg-secondary)]">
              <StatCounter {...stat} />
            </div>
          ))}
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-orange/10 text-[color:var(--accent-orange)]">
              <Layers size={22} />
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              How working with us actually feels.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              No bloated proposals. No disappearing developers. Just a focused team that
              treats your product like its own — and tells you the truth about scope.
            </p>
            <Link href="/#process" className="link-arrow mt-6">
              See our process <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => {
              const Icon = principle.icon
              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/25"
                >
                  <div className="flex items-center justify-between">
                    <Icon size={17} className="text-[color:var(--accent-orange)]" />
                    <span className="font-mono text-[0.6rem] text-[var(--text-dim)]">
                      0{index + 1}
                    </span>
                  </div>
                  <h4 className="mt-4 text-sm font-semibold text-[var(--text-primary)]">
                    {principle.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {principle.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
