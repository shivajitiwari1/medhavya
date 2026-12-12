import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import PageHero from '@/components/PageHero'
import { JsonLd } from '@/components/ui/json-ld'
import { directors } from '@/data/directors'
import { breadcrumbSchema, pageMetadata } from '@/lib/seo'
import { COMPANY_NAME } from '@/lib/site'

const breadcrumb = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Directors', href: '/directors' },
]

export const metadata = pageMetadata({
  title: 'Directors',
  description: `Meet the leadership of ${COMPANY_NAME}.`,
  path: '/directors',
})

export default function DirectorsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumb.map(({ label, href }) => ({ name: label, path: href })))} />
      <PageHero
        eyebrow="Company leadership"
        title="Directors"
        description={COMPANY_NAME}
        breadcrumb={[breadcrumb[0], breadcrumb[1], { label: 'Directors' }]}
      />

      <section aria-label="Director profiles" className="section border-t border-[var(--border-glass)]">
        <div className="container-page space-y-5">
          {directors.map(({ name, title, bio, portrait }) => (
            <article key={name} className="surface mx-auto grid max-w-4xl gap-6 p-[var(--panel-padding)] sm:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] sm:items-center sm:gap-8">
              <div className="relative mx-auto aspect-square w-full max-w-[17rem] overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[var(--bg-elevated)]">
                <Image
                  src={portrait}
                  alt={`Portrait of ${name}`}
                  fill
                  sizes="(max-width: 359px) 75vw, 272px"
                  placeholder="blur"
                  className="object-cover object-[center_28%]"
                />
              </div>
              <div>
                <h2 className="heading-md">{name}</h2>
                <p className="mt-2 text-sm font-semibold text-[var(--accent-orange)]">{title}</p>
                <p className="lead mt-4 max-w-prose">{bio}</p>
                <Link href="/contact" className="btn btn-ghost mt-5 w-fit">
                  Contact Medhavya <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
