'use client'
import dynamic from 'next/dynamic'
import { MotionConfig } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { ThemeProvider } from 'next-themes'
import { useEffect } from 'react'
import WebVitals from '@/components/WebVitals'

const ScrollProgress = dynamic(() => import('@/components/ScrollProgress'), { ssr: false })

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const headings: HTMLElement[] = []
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add('section-enter')
        observer.unobserve(target)
      }
    }, { rootMargin: '0px 0px -32px' })

    for (const section of document.querySelectorAll('#main-content section')) {
      const heading = section.querySelector<HTMLElement>('h2')
      if (!heading || heading.closest('section') !== section) continue
      if (heading.getBoundingClientRect().top < window.innerHeight) continue
      headings.push(heading)
      observer.observe(heading)
    }

    return () => {
      observer.disconnect()
      for (const heading of headings) heading.classList.remove('section-enter')
    }
  }, [pathname])

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        <WebVitals />
        {children}
      </MotionConfig>
    </ThemeProvider>
  )
}
