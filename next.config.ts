import type { NextConfig } from 'next'

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-XSS-Protection', value: '0' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000',
  },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-Permitted-Cross-Domain-Policies', value: 'none' },
  {
    // A partial CSP that hardens framing, forms and plugin embedding without
    // restricting Next.js' inline bootstrap scripts. Full nonce-based CSP is
    // possible later once all third-party embeds are enumerated.
    key: 'Content-Security-Policy',
    value:
      "base-uri 'self'; form-action 'self'; frame-ancestors 'self'; object-src 'none'",
  },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  outputFileTracingExcludes: {
    '/*': [
      '.env*', '.data/**', 'test-recordings/**', '.git/**', '.claude/**',
      '.vercel/**', '.agents/**', '.codex/**', '.aws/**', '.tmp-*', '*.pem',
    ],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    const privateHeaders = [
      { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
      { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
    ]
    return [
      {
        source: '/(.*)',
        headers: [
          ...securityHeaders,
          ...(process.env.NODE_ENV === 'production' ? [{
            key: 'Content-Security-Policy-Report-Only',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'",
          }] : []),
        ],
      },
      {
        source: '/api/:path*',
        headers: privateHeaders,
      },
      {
        source: '/admin/:path*',
        headers: privateHeaders,
      },
    ]
  },
}

export default nextConfig
