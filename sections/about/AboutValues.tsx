import { Lightbulb, BadgeCheck, Timer, Handshake } from 'lucide-react'

const values = [
  { icon: Lightbulb, title: 'Practical innovation', desc: 'We look for the simplest change that removes real work, not novelty for its own sake.' },
  { icon: BadgeCheck, title: 'Craft', desc: 'We scope, review and test before calling something done.' },
  { icon: Timer, title: 'Momentum', desc: 'Short feedback loops, written decisions and no silent delays.' },
  { icon: Handshake, title: 'Candour', desc: 'If a product or custom build is the wrong fit, we say so before work starts.' },
]

export default function AboutValues() {
  return (
    <section className="section bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-[var(--section-heading-gap)] text-center">
          <span className="text-[color:var(--accent-orange)] font-semibold text-sm uppercase tracking-widest">
            Our Values
          </span>
          <h2 className="text-4xl font-display font-bold text-[var(--text-primary)] mt-3">
            What We <span className="text-gradient">Stand For</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {values.map((v) => {
            const Icon = v.icon
            return (
              <div
                key={v.title}
                className="glass rounded-2xl p-[var(--panel-padding)] text-center hover:border-brand-orange/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={22} className="text-brand-orange" />
                </div>
                <h3 className="font-display font-semibold text-[var(--text-primary)] mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)]">{v.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
