'use client'
import { useEffect, useRef } from 'react'
import { X, ExternalLink } from 'lucide-react'

interface VideoModalProps {
  title: string
  videoUrl: string
  liveUrl?: string
  onClose: () => void
}

export default function VideoModal({ title, videoUrl, liveUrl, onClose }: VideoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const trigger = document.activeElement
    dialog?.showModal()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      dialog?.close()
      document.body.style.overflow = prevOverflow
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus()
    }
  }, [])

  return (
      <dialog
        ref={dialogRef}
        aria-label={`${title} — video walkthrough`}
        onCancel={(event) => {
          event.preventDefault()
          onClose()
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
        }}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-4xl overflow-hidden rounded-2xl border bg-[var(--bg-elevated)] text-[var(--text-primary)] backdrop:bg-black/85"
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
          preload="metadata"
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
      </dialog>
  )
}
