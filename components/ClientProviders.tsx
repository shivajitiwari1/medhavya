'use client'
import dynamic from 'next/dynamic'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from 'next-themes'
const ScrollProgress = dynamic(() => import('@/components/ScrollProgress'), { ssr: false })

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        {children}
      </MotionConfig>
    </ThemeProvider>
  )
}
