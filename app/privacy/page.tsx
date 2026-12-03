import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY_NAME } from '@/lib/site'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: 'How Medhavya collects, uses, and protects your personal information.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <div className="page-content">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-[var(--text-primary)] mb-2">Privacy Policy</h1>
        <p className="mb-[var(--section-heading-gap)] text-sm text-[var(--text-muted)]">Last updated: June 2026</p>

        <div className="prose prose-invert max-w-none space-y-6 text-[var(--text-muted)] leading-relaxed sm:space-y-7">

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">1. Information We Collect</h2>
            <p>When you use our contact form or communicate with us, we collect:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Your name and email address</li>
              <li>Phone number, which the demo form requires and the contact form accepts optionally</li>
              <li>Project details and messages you send us</li>
              <li>Browser type and IP address (via server logs)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">2. How We Use Your Information</h2>
            <p>We use the information you provide to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Respond to your enquiries and project requests</li>
              <li>Send project updates and deliverable notifications</li>
              <li>Invoice and manage client relationships</li>
              <li>Improve our website and services</li>
            </ul>
            <p className="mt-3">We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">3. Data Storage & Security</h2>
            <p>On our public website, form submissions travel over HTTPS. Medhavya uses the details to review and respond to the request. Depending on the service configuration, Medhavya may route the enquiry to its team inbox or store it in its private enquiry system.</p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">4. Cookies</h2>
            <p>The browser can remember your display preference and the current chat session. The website can count homepage consultation clicks and completed enquiries in aggregate without setting analytics cookies.</p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">5. Third-Party Services</h2>
            <p>This site is hosted on Vercel. By using our site you are also subject to <a href="https://vercel.com/legal/privacy-policy" className="text-brand-orange underline underline-offset-4 hover:underline-offset-2 hover:text-brand-deep" target="_blank" rel="noopener noreferrer">Vercel&apos;s Privacy Policy</a>. We may link to third-party tools (Calendly, WhatsApp) which have their own privacy policies.</p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">6. Your Rights</h2>
            <p>You have the right to request access to, correction of, or deletion of any personal data we hold about you. To exercise these rights, email us at <a href="mailto:shivajitiwari@medhavya.com" className="text-brand-orange underline underline-offset-4 hover:underline-offset-2 hover:text-brand-deep">shivajitiwari@medhavya.com</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-display font-semibold text-[var(--text-primary)] mb-3">7. Contact</h2>
            <p className="mb-3"><span className="font-semibold">Data controller:</span> {COMPANY_NAME} (Medhavya).</p>
            <p>For any privacy-related questions, contact us at <a href="mailto:shivajitiwari@medhavya.com" className="text-brand-orange underline underline-offset-4 hover:underline-offset-2 hover:text-brand-deep">shivajitiwari@medhavya.com</a>.</p>
          </section>
        </div>

        <div className="mt-8 border-t border-[var(--border-glass)] pt-5">
          <Link href="/" className="text-brand-orange underline underline-offset-4 hover:underline-offset-2 hover:text-brand-deep text-sm">← Back to Home</Link>
        </div>
      </div>
    </div>
  )
}
