import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Medhavya — AI-Powered Software Development',
    short_name: 'Medhavya',
    description:
      'AI-first software studio building Next.js applications, AI automation, ERP systems, SaaS platforms and CRM solutions for global clients.',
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
