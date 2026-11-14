import { ImageResponse } from 'next/og'

// Generates the Medhavya mark, served at /icon — used as the favicon and as the
// Organization logo in structured data (the old /logo.png was a 404).
export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #080C14 0%, #0D1422 55%, #111827 100%)',
          borderRadius: 96,
        }}
      >
        <span
          style={{
            color: '#F97316',
            fontSize: 340,
            fontWeight: 800,
            letterSpacing: -14,
            fontFamily: 'sans-serif',
            display: 'flex',
          }}
        >
          M
        </span>
      </div>
    ),
    { ...size }
  )
}
