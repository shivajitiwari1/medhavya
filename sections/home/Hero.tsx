import Link from 'next/link'
import { Boxes, Workflow, Layers3 } from 'lucide-react'
import ProductPreview from '@/components/ProductPreview'
import ConsultationLink from '@/components/ConsultationLink'

const capabilities = [
  { label: 'Custom software', href: '/services', Icon: Layers3 },
  { label: 'AI automation', href: '/ai-automation', Icon: Workflow },
  { label: 'Software products', href: '/products', Icon: Boxes },
]

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="grid-lines pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 bg-[radial-gradient(ellipse_at_right,rgba(30,58,95,0.32),transparent_72%)]" aria-hidden="true" />

      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold tracking-wide text-[var(--accent-orange)]">Software engineering and AI services</p>
          <h1 className="heading-xl mt-4 max-w-[13ch]">
            Build software your business can run on.
          </h1>
          <p className="lead mt-6 max-w-xl">
            Medhavya develops custom web applications, ERP and CRM systems, and AI workflows
            for inventory, document processing and customer operations.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ConsultationLink />
            <Link href="/services" className="btn btn-ghost">
              Explore Services
            </Link>
          </div>

          <nav aria-label="Explore capabilities" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--border-glass)] pt-5">
            {capabilities.map(({ label, href, Icon }) => (
              <Link key={href} href={href} className="inline-flex min-h-9 items-center gap-2 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent-orange)]">
                <Icon size={16} aria-hidden="true" className="text-[var(--accent-orange)]" />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <figure className="min-w-0">
          <ProductPreview variant="overview" label="Sample Medhavya business dashboard" />
          <figcaption className="mt-3 text-sm text-[var(--text-muted)]">
            Sample operations dashboard
            <Link href="/products/stockflow" className="ml-3 font-medium text-[var(--accent-orange)] underline underline-offset-4">
              Explore StockFlow
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
