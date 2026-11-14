'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import { services } from '@/data/services'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Services', href: '/services', dropdown: true },
  { label: 'Work', href: '/portfolio' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

function isActive(pathname: string, href: string) {
  if (href === '/#pricing') return false
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        setServicesOpen(false)
      }
    }
    const onClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setServicesOpen(true)
  }

  const closeServicesSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120)
  }

  return (
    <header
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
      <nav className="container-page flex items-center justify-between gap-6" aria-label="Main navigation">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.dropdown ? (
              <div
                key={item.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={openServices}
                onMouseLeave={closeServicesSoon}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((open) => !open)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors duration-200',
                    isActive(pathname, item.href)
                      ? 'text-[color:var(--accent-orange)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {item.label}
                  <ChevronDown
                    size={13}
                    className={cn('transition-transform duration-200', servicesOpen && 'rotate-180')}
                  />
                </button>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      id="services-menu"
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                    >
                      <div className="surface-strong overflow-hidden p-3">
                        <div className="grid grid-cols-2 gap-1">
                          {services.map((service) => {
                            const Icon = service.icon
                            return (
                              <Link
                                key={service.id}
                                href={`/services/${service.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[var(--surface-hover)]"
                              >
                                <span className="icon-tile size-9 rounded-lg">
                                  <Icon size={16} />
                                </span>
                                <span>
                                  <span className="block text-[0.83rem] font-semibold text-[var(--text-primary)] group-hover:text-[color:var(--accent-orange)]">
                                    {service.title}
                                  </span>
                                  <span className="mt-0.5 block text-[0.72rem] leading-relaxed text-[var(--text-muted)]">
                                    {service.shortDesc}
                                  </span>
                                </span>
                              </Link>
                            )
                          })}
                        </div>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="mt-2 flex items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[var(--surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-brand-orange/40"
                        >
                          Explore all services
                          <ArrowUpRight size={15} className="text-[color:var(--accent-orange)]" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors duration-200',
                  isActive(pathname, item.href)
                    ? 'text-[color:var(--accent-orange)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/contact" className="btn btn-primary btn-sm">
            Start a project
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-[64px] z-40 cursor-default bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100svh-64px)] overflow-y-auto border-t border-[var(--border-glass)] lg:hidden"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              <div className="container-page py-6">
                <ul className="space-y-1">
                  {navItems.map((item, index) =>
                    item.dropdown ? (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((open) => !open)}
                          aria-expanded={mobileServicesOpen}
                          className="flex w-full items-center justify-between border-b border-[var(--border-glass)] py-3.5 text-left"
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="font-mono text-[0.65rem] text-[var(--text-dim)]">
                              0{index + 1}
                            </span>
                            <span className="font-display text-xl font-semibold text-[var(--text-primary)]">
                              {item.label}
                            </span>
                          </span>
                          <ChevronDown
                            size={18}
                            className={cn(
                              'text-[var(--text-muted)] transition-transform',
                              mobileServicesOpen && 'rotate-180'
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <li className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-2">
                                {services.map((service) => {
                                  const Icon = service.icon
                                  return (
                                    <Link
                                      key={service.id}
                                      href={`/services/${service.slug}`}
                                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
                                    >
                                      <Icon size={14} className="text-[color:var(--accent-orange)]" />
                                      {service.title}
                                    </Link>
                                  )
                                })}
                              </li>
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </li>
                    ) : (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                          className="flex items-baseline gap-3 border-b border-[var(--border-glass)] py-3.5"
                        >
                          <span className="font-mono text-[0.65rem] text-[var(--text-dim)]">
                            0{index + 1}
                          </span>
                          <span
                            className={cn(
                              'font-display text-xl font-semibold',
                              isActive(pathname, item.href)
                                ? 'text-[color:var(--accent-orange)]'
                                : 'text-[var(--text-primary)]'
                            )}
                          >
                            {item.label}
                          </span>
                        </Link>
                      </li>
                    )
                  )}
                </ul>

                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/contact" className="btn btn-primary w-full">
                    Start a project <ArrowUpRight size={16} />
                  </Link>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <a href="mailto:shivajitiwari@medhavya.com" className="hover:text-[color:var(--accent-orange)]">
                      shivajitiwari@medhavya.com
                    </a>
                    <a href="tel:+918595692452" className="hover:text-[color:var(--accent-orange)]">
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
