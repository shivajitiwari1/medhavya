const steps = [
  {
    icon: '🔍',
    ariaLabel: 'Discovery',
    title: 'Consult',
    desc: 'Deep-dive into your business, challenges, and goals. We ask the questions others skip.',
  },
  {
    icon: '⚡',
    ariaLabel: 'Rapid Development',
    title: 'Craft',
    desc: 'Design-first development with regular demos. You see the product taking shape from week one.',
  },
  {
    icon: '🚀',
    ariaLabel: 'Launch',
    title: 'Deliver',
    desc: 'On-time launch with full documentation, training, and post-launch support built in.',
  },
]

export default function AboutProcess() {
  return (
    <section className="section">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-[var(--section-heading-gap)] text-center">
          <span className="text-[color:var(--accent-orange)] font-semibold text-sm uppercase tracking-widest">
            How We Work
          </span>
          <h2 className="text-4xl font-display font-bold text-[var(--text-primary)] mt-3">
            Simple. <span className="text-gradient">Effective. Reliable.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {steps.map((s) => (
            <div
              key={s.title}
              className="text-center glass rounded-2xl p-[var(--panel-padding)]"
            >
              <div className="text-5xl mb-5" role="img" aria-label={s.ariaLabel}>{s.icon}</div>
              <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-3">
                {s.title}
              </h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
