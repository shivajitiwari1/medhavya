import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  href?: string
  compact?: boolean
  className?: string
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[11px]',
        'bg-[linear-gradient(145deg,#fb923c_0%,#f97316_45%,#c2410c_100%)]',
        'shadow-[0_8px_24px_-10px_rgba(249,115,22,0.9)]',
        className
      )}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.5),transparent_55%)]" />
      <svg viewBox="0 0 24 24" fill="none" className="relative size-[19px] text-white">
        <path
          d="M4.5 18.5V7.2l7.5 6.1 7.5-6.1v11.3"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M17.5 5.2h2.2v2.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    </span>
  )
}

export default function Logo({ href = '/', compact = false, className }: LogoProps) {
  const content = (
    <>
      <LogoMark />
      {!compact && (
        <span className="font-display text-[1.15rem] font-bold leading-none tracking-tight">
          <span className="text-[var(--text-primary)]">Medh</span>
          <span className="text-[color:var(--accent-orange)]">avya</span>
        </span>
      )}
    </>
  )

  if (!href) {
    return <span className={cn('inline-flex items-center gap-2.5', className)}>{content}</span>
  }

  return (
    <Link
      href={href}
      aria-label="Medhavya — home"
      className={cn('inline-flex items-center gap-2.5 rounded-lg', className)}
    >
      {content}
    </Link>
  )
}
