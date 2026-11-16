import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Medhavya — AI Automation, SaaS Products & Business Software',
    short_name: 'Medhavya',
    description:
      'AI automation, subscription-style business products and custom ERP, CRM and software for growing companies.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#070a12',
    theme_color: '#f97316',
    categories: ['business', 'developer', 'productivity'],
    icons: [
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
