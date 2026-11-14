import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { GitHubIcon, LinkedInIcon, XIcon } from './BrandIcons'

const footerLinks = {
  Services: [
    { label: 'Web Development', href: '/services/web-development' },
    { label: 'Next.js Development', href: '/services/nextjs-development' },
    { label: 'AI Automation', href: '/services/ai-automation' },
    { label: 'ERP Systems', href: '/services/erp-systems' },
    { label: 'CRM Solutions', href: '/services/crm-solutions' },
    { label: 'SaaS Development', href: '/services/saas-development' },
  ],
  Studio: [
    { label: 'About us', href: '/about' },
    { label: 'Selected work', href: '/portfolio' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  Resources: [
    { label: 'Insights', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Refund policy', href: '/refund' },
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
        {/* Top */}
        <div className="grid gap-12 border-b border-[var(--border-glass)] py-14 lg:grid-cols-[1.4fr_2fr] lg:py-16">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
              An AI-first software studio building ERP, SaaS and automation products for
              businesses that have outgrown spreadsheets. Designed in India, shipped worldwide.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/8 px-3 py-1.5">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="text-[0.7rem] font-medium text-emerald-400">
                Accepting projects for Q1 2027
              </span>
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

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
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

        {/* Contact band */}
        <div className="grid gap-6 border-b border-[var(--border-glass)] py-8 sm:grid-cols-3">
          <a
            href="mailto:shivajitiwari@medhavya.com"
            className="group flex items-center gap-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="icon-tile size-9 rounded-lg">
              <Mail size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Email
              </span>
              shivajitiwari@medhavya.com
            </span>
          </a>
          <a
            href="tel:+918595692452"
            className="group flex items-center gap-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
          >
            <span className="icon-tile size-9 rounded-lg">
              <Phone size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Phone
              </span>
              +91 85956 92452
            </span>
          </a>
          <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]">
            <span className="icon-tile size-9 rounded-lg">
              <MapPin size={15} />
            </span>
            <span>
              <span className="block font-mono text-[0.6rem] uppercase tracking-wider text-[var(--text-dim)]">
                Studio
              </span>
              Lucknow, India · Remote worldwide
            </span>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-dim)]">
            © {new Date().getFullYear()} Medhavya. All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs text-[var(--text-dim)]">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              Built with care in India
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-[var(--text-muted)] transition-colors hover:text-[color:var(--accent-orange)]"
            >
              Start a project <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
