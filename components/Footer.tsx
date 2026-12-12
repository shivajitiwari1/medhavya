import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_E164,
  COMPANY_LOCATION,
  COMPANY_NAME,
  whatsappUrl,
} from '@/lib/site'

const footerLinks = {
  Products: [
    { label: 'StockFlow', href: '/products/stockflow' },
    { label: 'AI Lead Assistant', href: '/products/ai-lead-assistant' },
    { label: 'Document AI', href: '/products/document-ai' },
  ],
  Solutions: [
    { label: 'Inventory Management', href: '/products/stockflow' },
    { label: 'Business Automation', href: '/ai-automation' },
    { label: 'CRM and Lead Management', href: '/products/ai-lead-assistant' },
    { label: 'Custom ERP', href: '/services/erp-systems' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Directors', href: '/directors' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Contact', href: '/contact' },
  ],
  Resources: [
    { label: 'Blog', href: '/blog' },
    { label: 'FAQs', href: '/faq' },
    { label: 'Documentation', href: '/documentation' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms and Conditions', href: '/terms' },
    { label: 'Refund Policy', href: '/refund' },
  ],
}

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/medhavya', icon: LinkedInIcon },
  { label: 'X / Twitter', href: 'https://twitter.com/medhavya', icon: XIcon },
  { label: 'GitHub', href: 'https://github.com/shivajitiwari1', icon: GitHubIcon },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="pointer-events-none absolute -left-32 top-0 size-80 rounded-full bg-brand-orange/8 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 size-72 rounded-full bg-brand-orange/5 blur-[100px]" />

      <div className="container-page relative">
        <div className="grid gap-6 border-b border-[var(--border-glass)] py-8 lg:grid-cols-[1.2fr_2.2fr] lg:gap-10 lg:py-10">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-primary)]">{COMPANY_NAME}</span>{' '}
              (Medhavya) builds intelligent business software, subscription-based products
              and AI automation solutions that help businesses simplify operations,
              manage customers and grow faster.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/book-demo" className="btn btn-primary btn-sm">
                Book a Demo <ArrowUpRight size={13} />
              </Link>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
              >
                WhatsApp Us
              </a>
            </div>

            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-brand-orange/40 hover:text-[color:var(--accent-orange)]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="mb-4 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-dim)]">
                  {title}
                </h3>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 border-b border-[var(--border-glass)] py-5 sm:grid-cols-3">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group flex items-center gap-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="icon-tile size-9 rounded-lg">
              <Mail size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Email
              </span>
              {CONTACT_EMAIL}
            </span>
          </a>
          <a
            href={`tel:${CONTACT_PHONE_E164}`}
            className="group flex items-center gap-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="icon-tile size-9 rounded-lg">
              <Phone size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Phone
              </span>
              {CONTACT_PHONE}
            </span>
          </a>
          <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
            <span className="icon-tile size-9 rounded-lg">
              <MapPin size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Location
              </span>
              {COMPANY_LOCATION}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-12 py-4 text-center sm:px-0">
          <p className="text-xs text-[var(--text-dim)]">
            © {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved. Prices are indicative.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 text-xs text-[var(--text-dim)]">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              Built with care in India
            </span>
            <a href="#top" className="inline-flex min-h-9 items-center text-[var(--text-muted)] hover:text-[var(--accent-orange)] lg:hidden">
              Back to top
            </a>
            <Link
              href="/book-demo"
              className="inline-flex min-h-9 items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
            >
              Book a demo <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
