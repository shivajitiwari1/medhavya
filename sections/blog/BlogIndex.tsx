'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Search,
  X,
} from 'lucide-react'
import { blogPosts } from '@/data/blog'
import { cn } from '@/lib/utils'

const categories = [
  'All',
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
]

const sortedPosts = [...blogPosts].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
)

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

const categoryStyles: Record<string, string> = {
  ERP: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  AI: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-400',
  'Web Development':
    'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  SaaS: 'border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]',
  CRM: 'border-pink-500/25 bg-pink-500/10 text-pink-600 dark:text-pink-400',
}

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold',
        categoryStyles[category] ??
          'border-brand-orange/20 bg-brand-orange/10 text-[color:var(--accent-orange)]'
      )}
    >
      {category}
    </span>
  )
}

export default function BlogIndex() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()

    return sortedPosts.filter((post) => {
      const matchesCategory =
        category === 'All' || post.category === category
      const matchesQuery =
        !term ||
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.tags.some((tag) => tag.toLowerCase().includes(term))

      return matchesCategory && matchesQuery
    })
  }, [category, query])

  const featured = filtered[0]
  const rest = filtered.slice(1)
  const hasFilters = category !== 'All' || query.trim().length > 0

  return (
    <>
      <section className="relative overflow-hidden pb-10 pt-32 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] grid-lines"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-24 size-80 rounded-full bg-brand-orange/10 blur-[100px]"
        />

        <div className="container-page relative">
          <div className="max-w-3xl">
            <span className="eyebrow">Insights</span>
            <h1 className="heading-xl mt-5">
              Notes from
              <br />
              <span className="text-gradient">the build.</span>
            </h1>
            <p className="lead mt-5 max-w-2xl">
              Practical writing on ERP, AI automation, Next.js, SaaS and the
              unglamorous decisions that make software work in production.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--border-glass)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter articles by category">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={cn(
                    'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    category === item
                      ? 'border-brand-orange/40 bg-brand-orange/10 text-[color:var(--accent-orange)]'
                      : 'border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-brand-orange/25 hover:text-[var(--text-primary)]'
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)]"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] py-2.5 pe-9 ps-9 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-dim)] focus:border-brand-orange/45"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-dim)] hover:text-[color:var(--accent-orange)]"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          {featured ? (
            <>
              <Link
                href={`/blog/${featured.slug}`}
                className="group surface-strong grid overflow-hidden transition-colors hover:border-brand-orange/30 lg:grid-cols-[1fr_17rem]"
              >
                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="chip !border-brand-orange/25 !text-[color:var(--accent-orange)]">
                      Latest
                    </span>
                    <CategoryBadge category={featured.category} />
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)] sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                    {featured.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text-dim)]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={13} />
                      {formatDate(featured.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} />
                      {featured.readTime} min read
                    </span>
                    <span>{featured.author}</span>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--accent-orange)]">
                    Read the article <ArrowRight size={14} />
                  </span>
                </div>

                <div className="relative hidden overflow-hidden border-l border-[var(--border-glass)] bg-[linear-gradient(145deg,rgba(249,115,22,0.12),rgba(30,58,95,0.18))] lg:block">
                  <div className="absolute inset-0 dot-grid opacity-60" />
                  <div className="relative flex h-full flex-col justify-between p-7">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[color:var(--accent-orange)]">
                      Featured insight
                    </span>
                    <span className="font-display text-[7rem] font-bold leading-none text-brand-orange/15">
                      01
                    </span>
                    <span className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {featured.tags.slice(0, 3).join(' · ')}
                    </span>
                  </div>
                </div>
              </Link>

              {rest.length > 0 && (
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group flex h-full flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-all duration-300 hover:border-brand-orange/30 hover:bg-[var(--surface-hover)]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <CategoryBadge category={post.category} />
                        <span className="inline-flex items-center gap-1 text-[0.65rem] text-[var(--text-dim)]">
                          <Clock size={11} />
                          {post.readTime} min
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {post.excerpt}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-[var(--border-glass)] pt-4 text-[0.68rem] text-[var(--text-dim)]">
                        <span>{formatDate(post.publishedAt)}</span>
                        <span className="inline-flex items-center gap-1 font-medium text-[color:var(--accent-orange)]">
                          Read <ArrowUpRight size={12} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] px-6 py-16 text-center">
              <p className="font-display text-xl font-semibold text-[var(--text-primary)]">
                No articles match that search.
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Try a different keyword or clear the filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCategory('All')
                }}
                className="btn btn-ghost btn-sm mt-5"
              >
                Clear filters <X size={13} />
              </button>
            </div>
          )}

          {hasFilters && filtered.length > 0 && (
            <p className="mt-5 text-xs text-[var(--text-dim)]">
              Showing {filtered.length} of {sortedPosts.length} articles
              {category !== 'All' && ` in ${category}`}
              {query.trim() && ` matching “${query.trim()}”`}.
            </p>
          )}

          <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-orange/20 bg-[linear-gradient(135deg,rgba(249,115,22,0.1),transparent_60%)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="heading-md">Have a system worth building?</h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                Bring us the workflow, the spreadsheet, or the idea. We&apos;ll tell
                you honestly what it takes to ship.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
