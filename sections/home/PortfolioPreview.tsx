import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, ExternalLink, Sparkles } from 'lucide-react'
import BrowserFrame from '@/components/BrowserFrame'
import SectionHeading from '@/components/SectionHeading'
import { products } from '@/data/products'
import { projects } from '@/data/portfolio'
import { demoHref } from '@/lib/site'
import { cn } from '@/lib/utils'

const clientProjectIds = ['oasis-venetia', 'ai-lead-generation', 'stock-erp', 'trading-platform', 'real-estate-erp']

const productStyles = {
  'early-access': 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
  service: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
  'coming-soon': 'border-orange-500/25 bg-orange-500/10 text-orange-300',
}

export default function PortfolioPreview() {
  const clientProjects = clientProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))

  return (
    <section id="work" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Products & client work"
          title={
            <>
              Built by Medhavya.
              <br />
              <span className="text-gradient">Clearly separated.</span>
            </>
          }
          description="Medhavya-owned products are listed separately from client projects. We do not present a client’s system as our own SaaS product."
          action={
            <Link href="/portfolio" className="btn btn-ghost btn-sm">
              View all client work <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                A. Medhavya Products
              </h3>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                Owned & operated
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {products.map((product) => {
                const Icon = product.icon
                return (
                  <article
                    key={product.id}
                    className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 transition-colors hover:border-brand-orange/30"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                      <div className="flex items-start gap-3">
                        <span className="icon-tile size-9 !rounded-lg">
                          <Icon size={15} />
                        </span>
                        <div>
                          <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {product.name}
                          </h4>
                          <p className="mt-0.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[var(--text-dim)]">
                            {product.category}
                          </p>
                        </div>
                      </div>
                      <span className={cn('shrink-0 rounded-full border px-2 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.08em]', productStyles[product.availability])}>
                        {product.availabilityLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-[0.76rem] leading-relaxed text-[var(--text-muted)]">
                      {product.description}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <Link href={`/products/${product.slug}`} className="link-arrow !text-[0.7rem]">
                        Product page <ArrowRight size={11} />
                      </Link>
                      {product.availability !== 'coming-soon' && (
                        <Link
                          href={demoHref(product.name)}
                          className="text-[0.7rem] font-medium text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                        >
                          Book a demo
                        </Link>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-brand-orange/15 bg-brand-orange/[0.05] p-3.5">
              <Sparkles size={14} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
              <p className="text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                StockFlow is onboarding early-access businesses. Document AI is in
                development. Demo requests are reviewed manually.
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                B. Client Projects
              </h3>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text-dim)]">
                Built for clients
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {clientProjects.map((project, index) => (
                <article
                  key={project.id}
                  className={cn(
                    'group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-2.5 transition-colors hover:border-brand-orange/30',
                    index === 0 && 'sm:col-span-2'
                  )}
                >
                  <BrowserFrame
                    src={project.imageUrl}
                    alt={`${project.title} — client project preview`}
                    url={project.liveUrl ?? '#'}
                    category={project.category}
                    priority={index === 0}
                    aspectRatio={index === 0 ? '2.1 / 1' : '16 / 10'}
                  />
                  <div className="flex flex-1 flex-col p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="chip !text-[0.55rem]">Client project</span>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1 font-mono text-[0.5rem] uppercase tracking-wider text-emerald-500">
                          <span className="size-1 rounded-full bg-emerald-500" />
                          Live
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 font-display text-sm font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 2).map((tech) => (
                          <span key={tech} className="chip !px-1.5 !py-0.5 !text-[0.5rem]">
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-[0.62rem] font-semibold text-[color:var(--accent-orange)]"
                        >
                          View live <ExternalLink size={9} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-3.5">
              <p className="flex items-start gap-2 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                <Check size={12} className="mt-0.5 shrink-0 text-[color:var(--accent-orange)]" />
                Client projects were built for their respective owners and are not
                Medhavya-owned SaaS products. Links open the delivered systems where
                publicly available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
