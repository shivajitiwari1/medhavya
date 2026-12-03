import { Bot, Zap, Shield } from 'lucide-react'

const pillars = [
  {
    icon: Bot,
    title: 'AI Where It Helps',
    desc: 'We apply AI to repetitive, rule-based work it can genuinely improve — and keep human judgement where it belongs.',
  },
  {
    icon: Zap,
    title: 'Delivery With Care',
    desc: 'We scope in writing, test with realistic scenarios and avoid promising dates or outcomes before the work is understood.',
  },
  {
    icon: Shield,
    title: 'Built to Be Operated',
    desc: 'Clear architecture, role-based access and handover notes, so your team can run the system after launch.',
  },
]

export default function AboutMission() {
  return (
    <section className="section bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-[var(--section-heading-gap)] text-center">
          <span className="text-[color:var(--accent-orange)] font-semibold text-sm uppercase tracking-widest">
            Our Mission
          </span>
          <h2 className="text-4xl lg:text-5xl font-display font-bold text-[var(--text-primary)] mt-3">
            An <span className="text-gradient">Automation Mindset</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="glass rounded-2xl p-[var(--panel-padding)] text-center"
              >
                <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon size={26} className="text-brand-orange" />
                </div>
                <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-3">
                  {p.title}
                </h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{p.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
