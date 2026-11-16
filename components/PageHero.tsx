import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow: string
  title: React.ReactNode
  description: React.ReactNode
  actions?: React.ReactNode
  breadcrumb?: Array<{ label: string; href?: string }>
  children?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
}

export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  breadcrumb,
  children,
  align = 'left',
  className,
}: PageHeroProps) {
  const centered = align === 'center'

  return (
    <section
      className={cn(
        'relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36',
        className
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[28rem] grid-lines" />
        <div className="absolute left-1/2 top-8 size-[26rem] -translate-x-1/2 rounded-full bg-brand-orange/8 blur-[110px]" />
        <div className="absolute -right-24 top-24 size-72 rounded-full bg-[#1e3a5f]/30 blur-[100px]" />
      </div>

      <div className={cn('container-page relative', centered && 'text-center')}>
        {breadcrumb && breadcrumb.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className={cn('mb-6 flex flex-wrap items-center gap-1.5 text-[0.72rem] text-[var(--text-dim)]', centered && 'justify-center')}
          >
            {breadcrumb.map((item, index) => (
              <span key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
                {index > 0 && <ChevronRight size={11} aria-hidden="true" />}
                {item.href ? (
                  <Link href={item.href} className="transition-colors hover:text-[color:var(--accent-orange)]">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[var(--text-muted)]" aria-current="page">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <span className="eyebrow">{eyebrow}</span>
        <h1
          className={cn(
            'mt-5 max-w-4xl font-display text-[clamp(2.25rem,5vw,4.2rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[var(--text-primary)]',
            centered && 'mx-auto'
          )}
        >
          {title}
        </h1>
        <p className={cn('lead mt-5 max-w-2xl', centered && 'mx-auto')}>
          {description}
        </p>
        {actions && (
          <div className={cn('mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap', centered && 'justify-center')}>
            {actions}
          </div>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
