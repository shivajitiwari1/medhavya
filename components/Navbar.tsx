'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Bot, ChevronDown, Menu, MessageCircle, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { products } from '@/data/products'
import { automationServices } from '@/data/automation'
import { whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

interface NavChild {
  label: string
  href: string
  description: string
  icon: React.ComponentType<{ size?: number; className?: string }>
}

interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products',
    children: [
      ...products.map((product) => ({
        label: product.shortName,
        href: `/products/${product.slug}`,
        description: product.category,
        icon: product.icon,
      })),
      {
        label: 'All products',
        href: '/products',
        description: 'Compare Medhavya products and availability.',
        icon: products[0].icon,
      },
    ],
  },
  {
    label: 'AI Automation',
    href: '/ai-automation',
    children: [
      ...automationServices.map((service) => ({
        label: service.shortName,
        href: `/ai-automation/${service.slug}`,
        description: service.category,
        icon: service.icon,
      })),
      {
        label: 'All automation services',
        href: '/ai-automation',
        description: 'See implementation paths, pricing and support.',
        icon: automationServices[0].icon,
      },
    ],
  },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileGroup, setMobileGroup] = useState<string | null>(null)
  const pathname = usePathname()
  const headerRef = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const mobilePanel = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
    setMobileGroup(null)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    mobilePanel.current?.querySelector('a')?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (mobileToggle.current?.getAttribute('aria-expanded') === 'true') mobileToggle.current.focus()
        setMobileOpen(false)
        setOpenMenu(null)
      }
    }
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [])

  const openDesktopMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenMenu(label)
  }

  const closeDesktopMenuSoon = () => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 150)
  }

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled || mobileOpen ? 'border-b py-2.5' : 'border-b border-transparent py-4'
      )}
      style={{
        backgroundColor: scrolled || mobileOpen ? 'var(--nav-bg)' : 'transparent',
        borderColor: scrolled || mobileOpen ? 'var(--border-glass)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(18px)' : 'none',
        WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(18px)' : 'none',
      }}
    >
      <nav className="container-page flex items-center justify-between gap-4" aria-label="Main navigation">
        <Logo />

        <div className="hidden items-center gap-0.5 lg:ml-auto lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href)
            if (!item.children) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-2.5 py-2 text-[0.79rem] font-medium transition-colors duration-200',
                    active
                      ? 'text-[color:var(--accent-orange)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {item.label}
                </Link>
              )
            }

            const expanded = openMenu === item.label
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => openDesktopMenu(item.label)}
                onMouseLeave={closeDesktopMenuSoon}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-full py-2 pl-2.5 pr-1 text-[0.79rem] font-medium transition-colors duration-200',
                      active
                        ? 'text-[color:var(--accent-orange)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    aria-controls={`nav-menu-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
                    aria-label={`${expanded ? 'Close' : 'Open'} ${item.label} menu`}
                    onClick={() => setOpenMenu(expanded ? null : item.label)}
                    className={cn(
                      'inline-flex size-6 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]',
                      active && 'text-[color:var(--accent-orange)]'
                    )}
                  >
                    <ChevronDown
                      size={13}
                      className={cn('transition-transform duration-200', expanded && 'rotate-180')}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      id={`nav-menu-${item.label.replace(/\s+/g, '-').toLowerCase()}`}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-3"
                    >
                      <div className="surface-strong overflow-hidden p-3">
                        <div className="grid grid-cols-1 gap-1">
                          {item.children.map((child) => {
                            const Icon = child.icon
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setOpenMenu(null)}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--surface-hover)]"
                              >
                                <span className="icon-tile size-9 rounded-lg">
                                  <Icon size={16} />
                                </span>
                                <span>
                                  <span className="block text-[0.83rem] font-semibold text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                                    {child.label}
                                  </span>
                                  <span className="mt-0.5 block text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                                    {child.description}
                                  </span>
                                </span>
                              </Link>
                            )
                          })}
                        </div>
                        <Link
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="mt-2 flex items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-brand-orange/40"
                        >
                          View {item.label.toLowerCase()}
                          <ArrowUpRight size={14} className="text-[color:var(--accent-orange)]" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/book-demo" className="btn btn-primary btn-sm">
            Book a Demo
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            id="medha-mobile-launcher"
            type="button"
            aria-label="Ask Medha"
            aria-haspopup="dialog"
            onClick={() => {
              setMobileOpen(false)
              window.dispatchEvent(new Event('medha:open'))
            }}
            className="inline-flex size-10 items-center justify-center rounded-xl text-[var(--accent-orange)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            <Bot size={20} aria-hidden="true" />
          </button>
          <ThemeToggle />
          <button
            ref={mobileToggle}
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-xl text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)]"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-[64px] z-40 cursor-default bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              ref={mobilePanel}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-64px)] overflow-y-auto border-t border-[var(--border-glass)] lg:hidden"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <div className="container-page py-6">
                <ul className="space-y-1">
                  {navItems.map((item) => {
                    const expanded = mobileGroup === item.label
                    const active = isActive(pathname, item.href)
                    return (
                      <li key={item.label}>
                        {item.children ? (
                          <>
                            <div className="flex items-center gap-2 border-b border-[var(--border-glass)]">
                              <Link
                                href={item.href}
                                className="flex flex-1 items-baseline gap-3 py-3.5"
                              >
                                <span
                                  className={cn(
                                    'font-display text-xl font-semibold',
                                    active
                                      ? 'text-[color:var(--accent-orange)]'
                                      : 'text-[var(--text-primary)]'
                                  )}
                                >
                                  {item.label}
                                </span>
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileGroup(expanded ? null : item.label)
                                }
                                aria-expanded={expanded}
                                aria-label={`${expanded ? 'Collapse' : 'Expand'} ${item.label}`}
                                className="flex size-10 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-hover)]"
                              >
                                <ChevronDown
                                  size={18}
                                  className={cn('transition-transform', expanded && 'rotate-180')}
                                />
                              </button>
                            </div>
                            <AnimatePresence>
                              {expanded && (
                                <motion.ul
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <li className="grid grid-cols-1 gap-1 py-3">
                                    {item.children.map((child) => {
                                      const Icon = child.icon
                                      return (
                                        <Link
                                          key={child.href}
                                          href={child.href}
                                          className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                                        >
                                          <Icon size={14} className="text-[color:var(--accent-orange)]" />
                                          {child.label}
                                        </Link>
                                      )
                                    })}
                                  </li>
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className="flex items-baseline gap-3 border-b border-[var(--border-glass)] py-3.5"
                          >
                            <span
                              className={cn(
                                'font-display text-xl font-semibold',
                                active
                                  ? 'text-[color:var(--accent-orange)]'
                                  : 'text-[var(--text-primary)]'
                              )}
                            >
                              {item.label}
                            </span>
                          </Link>
                        )}
                      </li>
                    )
                  })}
                    <li className="border-b border-[var(--border-glass)]">
                      <Link href="/portfolio" aria-current={pathname === '/portfolio' ? 'page' : undefined}
                        className="block py-3.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                        Portfolio
                      </Link>
                    </li>
                </ul>

                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/book-demo" className="btn btn-primary w-full">
                    Book a Demo <ArrowUpRight size={16} />
                  </Link>
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                    <MessageCircle size={16} aria-hidden="true" /> WhatsApp Us
                  </a>
                  <div className="flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                    <a href="mailto:shivajitiwari@medhavya.com" className="truncate hover:text-[color:var(--accent-orange)]">
                      shivajitiwari@medhavya.com
                    </a>
                    <a href="tel:+918595692452" className="shrink-0 hover:text-[color:var(--accent-orange)]">
                      +91 85956 92452
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
