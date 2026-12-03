import { ImageResponse } from 'next/og'
import { servicePages } from '@/data/servicePages'

export const alt = 'Medhavya — Business Software Service'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }))
}

export default async function ServiceOGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  const title = service?.title ?? 'Medhavya Service'
  const safeTitle = title.length > 48 ? `${title.slice(0, 45).trim()}…` : title

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #080C14 0%, #0D1422 50%, #111827 100%)',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(249,115,22,0.15)',
            filter: 'blur(80px)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(249,115,22,0.08)',
            filter: 'blur(60px)',
            display: 'flex',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
          <span style={{ color: '#F97316', fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>Medh</span>
          <span style={{ color: '#F8FAFC', fontSize: 52, fontWeight: 800, letterSpacing: -1 }}>avya</span>
        </div>
        <div
          style={{
            color: '#F8FAFC',
            fontSize: 40,
            fontWeight: 700,
            textAlign: 'center',
            maxWidth: 880,
            lineHeight: 1.3,
            marginBottom: 20,
          }}
        >
          {safeTitle}
        </div>
        <div
          style={{
            color: '#94A3B8',
            fontSize: 20,
            textAlign: 'center',
            maxWidth: 820,
          }}
        >
          Software Services from Medhavya
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            color: '#F97316',
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 1,
          }}
        >
          medhavya.com
        </div>
      </div>
    ),
    { ...size }
  )
}
