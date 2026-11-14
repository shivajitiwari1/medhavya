'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { LinkedInIcon, XIcon } from '@/components/BrandIcons'

interface ShareButtonsProps {
  title: string
  url: string
  className?: string
}

export default function ShareButtons({ title, url, className }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('Copy this link:', url)
    }
  }

  const buttonClass =
    'inline-flex size-8 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors hover:border-brand-orange/35 hover:text-[color:var(--accent-orange)]'

  return (
    <div className={className}>
      <div className="flex items-center gap-1.5">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className={buttonClass}
        >
          <LinkedInIcon size={14} />
        </a>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className={buttonClass}
        >
          <XIcon size={13} />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Link copied' : 'Copy article link'}
          className={buttonClass}
        >
          {copied ? (
            <Check size={14} className="text-emerald-500" />
          ) : (
            <Copy size={14} />
          )}
        </button>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Link copied to clipboard' : ''}
      </span>
    </div>
  )
}
