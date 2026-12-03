import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  List,
} from 'lucide-react'
import { blogPosts } from '@/data/blog'
import { JsonLd } from '@/components/ui/json-ld'
import ReadingProgress from '@/components/ReadingProgress'
import ShareButtons from '@/components/ShareButtons'
import { cn } from '@/lib/utils'
import { COMPANY_NAME } from '@/lib/site'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: `https://medhavya.com/blog/${post.slug}` },
    openGraph: {
      url: `https://medhavya.com/blog/${post.slug}`,
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: `/blog/${post.slug}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [`/blog/${post.slug}/opengraph-image`],
    },
  }
}

function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64)
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, index) => {
      const bold = part.match(/^\*\*([^*]+)\*\*$/)
      if (bold) {
        return (
          <strong
            key={`${keyPrefix}-${index}`}
            className="font-semibold text-[var(--text-primary)]"
          >
            {bold[1]}
          </strong>
        )
      }
      return <span key={`${keyPrefix}-${index}`}>{part}</span>
    })
}

function renderMarkdown(content: string) {
  const lines = content.split('\n')
  const elements: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]

    if (line.startsWith('## ')) {
      const title = line.replace('## ', '').trim()
      elements.push(
        <h2
          key={index}
          id={slugifyHeading(title)}
          className="mt-10 font-display text-2xl font-bold leading-snug text-[var(--text-primary)]"
        >
          {title}
        </h2>
      )
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3
          key={index}
          id={slugifyHeading(line.replace('### ', ''))}
          className="mt-8 font-display text-xl font-semibold text-[var(--text-primary)]"
        >
          {line.replace('### ', '')}
        </h3>
      )
    } else if (line.startsWith('**') && line.endsWith('**') && line.length > 4) {
      elements.push(
        <p
          key={index}
          className="mt-5 font-semibold text-[var(--text-primary)]"
        >
          {line.replace(/\*\*/g, '')}
        </p>
      )
    } else if (line.startsWith('- ')) {
      const listItems: string[] = []
      while (index < lines.length && lines[index].startsWith('- ')) {
        listItems.push(lines[index].replace('- ', ''))
        index += 1
      }
      elements.push(
        <ul
          key={`list-${index}`}
          className="my-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-[var(--text-muted)] marker:text-brand-orange"
        >
          {listItems.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item, `list-${index}-${itemIndex}`)}</li>
          ))}
        </ul>
      )
      continue
    } else if (line.startsWith('| ')) {
      const tableLines: string[] = []
      while (index < lines.length && lines[index].startsWith('|')) {
        if (!lines[index].match(/^\|[-| ]+\|$/)) tableLines.push(lines[index])
        index += 1
      }
      const [header, ...rows] = tableLines
      const headers = header.split('|').filter(Boolean).map((cell) => cell.trim())

      elements.push(
        <div key={`table-${index}`} className="my-6 overflow-x-auto rounded-xl border border-[var(--border-glass)]">
          <table className="w-full border-collapse text-left text-sm text-[var(--text-muted)]">
            <thead className="bg-brand-orange/10 text-[var(--text-primary)]">
              <tr>
                {headers.map((cell, cellIndex) => (
                  <th key={cellIndex} className="px-4 py-3 font-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => {
                const cells = row.split('|').filter(Boolean).map((cell) => cell.trim())
                return (
                  <tr key={rowIndex} className="border-t border-[var(--border-glass)]">
                    {cells.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-4 py-3">
                        {renderInline(cell, `cell-${rowIndex}-${cellIndex}`)}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )
      continue
    } else if (line.startsWith('[') && line.includes('](/')) {
      const match = line.match(/\[([^\]]+)\]\(([^)]+)\)/)
      if (match) {
        elements.push(
          <div key={index} className="my-6">
            <Link href={match[2]} className="btn btn-primary btn-sm">
              {match[1]}
              <ArrowRight size={14} />
            </Link>
          </div>
        )
      }
    } else if (line.trim() === '---') {
      elements.push(
        <hr key={index} className="my-8 border-[var(--border-glass)]" />
      )
    } else if (line.trim() !== '') {
      elements.push(
        <p
          key={index}
          className="my-4 text-[0.95rem] leading-[1.85] text-[var(--text-muted)]"
        >
          {renderInline(line, `p-${index}`)}
        </p>
      )
    }

    index += 1
  }

  return elements
}

const categoryStyles: Record<string, string> = {
  ERP: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  AI: 'border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-400',
  'Web Development':
    'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  SaaS: 'border-brand-orange/25 bg-brand-orange/10 text-[color:var(--accent-orange)]',
  CRM: 'border-pink-500/25 bg-pink-500/10 text-pink-600 dark:text-pink-400',
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  if (!post) notFound()

  const canonicalUrl = `https://medhavya.com/blog/${post.slug}`
  const publishedLabel = new Date(post.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const related = blogPosts
    .filter(
      (item) =>
        item.slug !== slug &&
        (item.category === post.category ||
          item.tags.some((tag) => post.tags.includes(tag)))
    )
    .slice(0, 2)

  const headings = post.content
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => {
      const text = line.replace('## ', '').trim()
      return { text, id: slugifyHeading(text) }
    })

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: { '@type': 'Organization', name: COMPANY_NAME, url: 'https://medhavya.com' },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_NAME,
      legalName: COMPANY_NAME,
      logo: { '@type': 'ImageObject', url: 'https://medhavya.com/icon' },
    },
    url: canonicalUrl,
    image: `https://medhavya.com/blog/${post.slug}/opengraph-image`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://medhavya.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://medhavya.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
    ],
  }

  const tableOfContents = (
    <ol className="mt-3 space-y-2">
      {headings.map((heading, index) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className="group flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
          >
            <span className="mt-px font-mono text-[0.58rem] text-[var(--text-dim)] group-hover:text-[color:var(--accent-orange)]">
              {String(index + 1).padStart(2, '0')}
            </span>
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="pb-[var(--section-space)]">
      <ReadingProgress />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="page-intro relative overflow-hidden pb-0">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-72 grid-lines" />
        <div className="container-page relative max-w-7xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-dim)]">
            <Link href="/" className="transition-colors hover:text-[color:var(--accent-orange)]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="transition-colors hover:text-[color:var(--accent-orange)]">
              Blog
            </Link>
            <span>/</span>
            <span className="max-w-[16rem] truncate text-[var(--text-muted)]">{post.title}</span>
          </nav>

          <div className="mt-7 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={cn(
                  'inline-flex rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold',
                  categoryStyles[post.category] ??
                    'border-brand-orange/20 bg-brand-orange/10 text-[color:var(--accent-orange)]'
                )}
              >
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-dim)]">
                <Clock size={12} />
                {post.readTime} min read
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.9rem]">
              {post.title}
            </h1>

            <p className="mt-5 border-l-2 border-brand-orange/60 pl-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-glass)] py-4">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-brand-orange/15 font-display text-sm font-bold text-[color:var(--accent-orange)]">
                  M
                </span>
                <div>
                  <p className="text-xs font-semibold text-[var(--text-primary)]">{post.author}</p>
                  <p className="mt-0.5 flex items-center gap-2 text-[0.65rem] text-[var(--text-dim)]">
                    <span className="inline-flex items-center gap-1">
                      <CalendarDays size={11} />
                      {publishedLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime} min read</span>
                  </p>
                </div>
              </div>
              <ShareButtons title={post.title} url={canonicalUrl} />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-7 sm:pt-8">
        <div className="container-page max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-14">
            <div className="min-w-0">
              {headings.length > 0 && (
                <details className="mb-7 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] p-4 lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-dim)] [&::-webkit-details-marker]:hidden">
                    <List size={14} className="text-[color:var(--accent-orange)]" />
                    In this article
                  </summary>
                  {tableOfContents}
                </details>
              )}

              <article className="max-w-3xl">{renderMarkdown(post.content)}</article>

              <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border-glass)] pt-6">
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4">
                {headings.length > 0 && (
                  <nav
                    aria-label="Table of contents"
                    className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-4"
                  >
                    <p className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-dim)]">
                      <List size={12} className="text-[color:var(--accent-orange)]" />
                      In this article
                    </p>
                    {tableOfContents}
                  </nav>
                )}

                <div className="rounded-2xl border border-brand-orange/20 bg-[linear-gradient(160deg,rgba(249,115,22,0.1),transparent)] p-4">
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Need this built?
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    We scope and ship systems like this for teams in India and abroad.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--accent-orange)] hover:gap-1.5"
                  >
                    Start a conversation <ArrowUpRight size={12} />
                  </Link>
                </div>

                <ShareButtons
                  title={post.title}
                  url={canonicalUrl}
                  className="px-1"
                />
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-10 border-t border-[var(--border-glass)] pt-6">
              <h2 className="heading-md">Keep reading.</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-5 transition-colors hover:border-brand-orange/30"
                  >
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2.5 py-1 text-[0.62rem] font-semibold',
                        categoryStyles[item.category] ??
                          'border-brand-orange/20 bg-brand-orange/10 text-[color:var(--accent-orange)]'
                      )}
                    >
                      {item.category}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)]">
                      {item.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[color:var(--accent-orange)]">
                      Read article <ArrowRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-orange/20 bg-[linear-gradient(135deg,rgba(249,115,22,0.1),transparent_60%)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="heading-md">Turn the reading into a shipped system.</h2>
              <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
                A 20-minute call, a written scope and a fixed price. No obligation.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Book a discovery call <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
