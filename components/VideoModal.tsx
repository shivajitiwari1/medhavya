'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'

interface VideoModalProps {
  title: string
  videoUrl: string
  liveUrl?: string
  onClose: () => void
}

export default function VideoModal({ title, videoUrl, liveUrl, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[9998] flex items-center justify-center p-4 bg-black/88 backdrop-blur-sm"
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} — video walkthrough`}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl glass rounded-2xl overflow-hidden outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--border-glass)]">
          <h3 className="font-display font-semibold text-sm text-[var(--text-primary)] truncate">
            {title}
          </h3>
          <button
            onClick={onClose}
            aria-label="Close video"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/10 transition-colors duration-200 shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Video */}
        <video
          key={videoUrl}
          src={videoUrl}
          controls
          autoPlay
          playsInline
          className="w-full bg-black"
          style={{ maxHeight: '70vh' }}
        />

        {/* Footer */}
        {liveUrl && (
          <div className="px-4 py-3 border-t border-[var(--border-glass)]">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[color:var(--accent-orange)] hover:underline"
            >
              <ExternalLink size={12} />
              Open the live site
            </a>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
