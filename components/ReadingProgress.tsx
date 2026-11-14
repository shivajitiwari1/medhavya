'use client'

import { useEffect, useState } from 'react'

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const documentElement = document.documentElement
      const total = documentElement.scrollHeight - documentElement.clientHeight
      const next = total > 0 ? (documentElement.scrollTop / total) * 100 : 0
      setProgress(Math.min(100, Math.max(0, next)))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div
      className="fixed inset-x-0 top-0 z-[80] h-0.5 bg-transparent"
      aria-hidden="true"
    >
      <div
        className="h-full bg-[linear-gradient(90deg,#fb923c,#f97316,#ea580c)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}
