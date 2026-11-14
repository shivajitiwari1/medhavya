'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    let seen = false
    try {
      seen = sessionStorage.getItem('medhavya-loaded') === '1'
    } catch {
      // Private browsing can block storage; show the intro only for this visit.
    }

    if (seen) return

    setShow(true)
    const timer = window.setTimeout(() => {
      setShow(false)
      try {
        sessionStorage.setItem('medhavya-loaded', '1')
      } catch {
        // Ignore storage failures.
      }
    }, 1100)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#080C14' }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="mb-7 font-display text-4xl font-bold tracking-tight"
          >
            <span className="text-gradient">Medh</span>
            <span className="text-white">avya</span>
          </motion.div>

          <div className="h-[3px] w-44 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.9, ease: 'easeInOut' }}
              className="h-full rounded-full bg-brand-orange"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
