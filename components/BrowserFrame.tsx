import Image from 'next/image'

interface BrowserFrameProps {
  src: string
  alt: string
  url: string
  category: string
  className?: string
  priority?: boolean
  /** Override the badge label shown in the browser chrome. */
  badge?: string
  /** Override the badge colour classes (defaults to the category colour). */
  badgeClassName?: string
  /** CSS aspect-ratio for the screenshot area. Defaults to 16/9. */
  aspectRatio?: string
}

const categoryLabel: Record<string, string> = {
  web: 'Web',
  erp: 'ERP',
  ai: 'FinTech / AI',
  saas: 'SaaS',
}

const categoryColor: Record<string, string> = {
  web: 'bg-blue-500/90',
  erp: 'bg-orange-500/90',
  ai: 'bg-purple-500/90',
  saas: 'bg-teal-500/90',
}

export default function BrowserFrame({
  src,
  alt,
  url,
  category,
  className = '',
  priority = false,
  badge,
  badgeClassName,
  aspectRatio = '16 / 9',
}: BrowserFrameProps) {
  const domain = url.replace(/^https?:\/\//, '').replace(/\/.*$/, '')

  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#0a0f19] shadow-2xl ${className}`}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 bg-[#141a27] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="mx-2 flex flex-1 items-center justify-center rounded-md bg-[#0a0f19] px-3 py-1">
          <span className="truncate text-[10px] text-[#8b98ad]">{domain}</span>
        </div>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white ${
            badgeClassName ?? categoryColor[category] ?? 'bg-gray-500'
          }`}
        >
          {badge ?? categoryLabel[category] ?? category}
        </span>
      </div>

      {/* Screenshot */}
      <div className="relative overflow-hidden" style={{ aspectRatio }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.035]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
      </div>
    </div>
  )
}
