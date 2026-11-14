'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Discover',
    tag: 'Week 0–1',
    desc: 'Workshops with the people who will use the product. We map the real workflow, constraints and success metrics.',
  },
  {
    number: '02',
    title: 'Architect',
    tag: 'Week 1–2',
    desc: 'Data model, system boundaries, UX flows and a delivery plan you can actually hold us to.',
  },
  {
    number: '03',
    title: 'Design',
    tag: 'Week 2–3',
    desc: 'High-fidelity interfaces and a clickable prototype. Approved before a line of production code is written.',
  },
  {
    number: '04',
    title: 'Build',
    tag: 'Week 3–10',
    desc: 'Two-week sprints, weekly demos and a live staging link. You see progress instead of status reports.',
  },
  {
    number: '05',
    title: 'Launch',
    tag: 'Launch week',
    desc: 'QA across devices, data migration, cutover and monitoring. Then documentation and a clean handover.',
  },
]

export default function Process() {
  return (
    <section id="process" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A process with
              <br />
              <span className="text-gradient">no black boxes.</span>
            </>
          }
          description="Five clear stages, shared visibility and weekly proof of progress. You always know where the project stands — and what happens next."
          action={
            <div className="hidden items-center gap-2 rounded-full border border-[var(--border-glass)] px-4 py-2 text-xs text-[var(--text-muted)] sm:flex">
              Typical build: 4–12 weeks
              <ArrowRight size={13} className="text-[color:var(--accent-orange)]" />
            </div>
          }
        />

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[2.15rem] hidden h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent lg:block"
            aria-hidden="true"
          />
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.07 }}
              className="relative rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30 lg:border-0 lg:bg-transparent lg:p-0"
            >
              <div className="flex items-center justify-between lg:block">
                <span className="relative z-10 inline-flex size-[4.3rem] items-center justify-center rounded-full border border-brand-orange/30 bg-[var(--bg-primary)] font-display text-lg font-bold text-[color:var(--accent-orange)]">
                  {step.number}
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--text-dim)] lg:mt-4 lg:block">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)] lg:mt-4">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
