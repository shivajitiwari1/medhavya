'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import type { CSSProperties, FocusEvent, KeyboardEvent } from 'react'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ProductGallery } from '@/types'

const FRAME_ASPECT = 16 / 10
const PAN_DURATION_MS = 11_000
const STATIC_DURATION_MS = 7_500

interface ScreenshotSliderProps {
  gallery: ProductGallery
  className?: string
}

export default function ScreenshotSlider({
  gallery,
  className,
}: ScreenshotSliderProps) {
  const { screenshots, websiteUrl, websiteLabel } = gallery
  const slideCount = screenshots.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(true)
  const activeSlide = screenshots[active]

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const goTo = useCallback(
    (index: number) => {
      setActive((index + slideCount) % slideCount)
    },
    [slideCount]
  )

  useEffect(() => {
    if (paused || interacting || reducedMotion || slideCount < 2) return
    const delay =
      activeSlide.fit === 'pan' ? PAN_DURATION_MS : STATIC_DURATION_MS
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slideCount)
    }, delay)
    return () => window.clearTimeout(timer)
  }, [
    active,
    activeSlide.fit,
    interacting,
    paused,
    reducedMotion,
    slideCount,
  ])

  const handleBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setInteracting(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    goTo(active + (event.key === 'ArrowRight' ? 1 : -1))
  }

  return (
    <div className={cn('relative', className)}>
      <figure
        className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)]"
        role="region"
        aria-roledescription="carousel"
        aria-label="AI Lead Gen website screenshots. Use the left and right arrow keys to change slides."
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setInteracting(true)}
        onMouseLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)}
        onBlur={handleBlur}
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#07101a]">
          {screenshots.map((slide, index) => {
            const isActive = index === active
            const fit = slide.fit ?? 'contain'
            const scrollShift =
              fit === 'pan'
                ? Math.max(
                    0,
                    1 - (slide.width / slide.height) / FRAME_ASPECT
                  ) * 100
                : 0

            return (
              <div
                key={slide.src}
                id={`screenshot-panel-${index}`}
                aria-hidden={!isActive}
                className={cn(
                  'absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none',
                  isActive
                    ? 'z-10 opacity-100'
                    : 'pointer-events-none z-0 opacity-0'
                )}
              >
                <a
                  href={slide.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`Open full ${slide.label} screenshot in a new tab`}
                  className="group relative block h-full w-full overflow-hidden"
                >
                  {fit === 'pan' ? (
                    <div
                      key={isActive ? 'pan-active' : 'pan-idle'}
                      className={cn(
                        'screenshot-pan-track',
                        isActive && 'screenshot-pan-track--active'
                      )}
                      style={
                        {
                          '--screenshot-shift': `-${scrollShift.toFixed(2)}%`,
                        } as CSSProperties
                      }
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={slide.width}
                        height={slide.height}
                        sizes="(max-width: 639px) 92vw, (min-width: 1024px) and (max-width: 1359px) 44vw, 580px"
                        className="h-auto w-full"
                      />
                    </div>
                  ) : (
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 639px) 92vw, (min-width: 1024px) and (max-width: 1359px) 44vw, 580px"
                      className={cn(
                        fit === 'cover'
                          ? 'object-cover object-center'
                          : 'object-contain'
                      )}
                    />
                  )}
                  <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[0.62rem] font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand size={11} aria-hidden="true" /> Open full image
                  </span>
                </a>
              </div>
            )
          })}

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-2 bg-gradient-to-t from-[#04070c]/90 via-[#04070c]/45 to-transparent px-3 pb-3 pt-12">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous screenshot"
              className="pointer-events-auto flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/80 backdrop-blur transition-colors hover:bg-black/75 hover:text-white"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <div
              className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-black/50 px-1.5 py-1 backdrop-blur"
              aria-label="Choose a screenshot"
            >
              {screenshots.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Show ${slide.label}`}
                  aria-current={index === active ? 'true' : undefined}
                  className="group flex h-6 items-center px-0.5"
                >
                  <span
                    className={cn(
                      'block h-1.5 rounded-full transition-all',
                      index === active
                        ? 'w-6 bg-brand-orange'
                        : 'w-1.5 bg-white/35 group-hover:bg-white/70'
                    )}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next screenshot"
              className="pointer-events-auto flex size-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white/80 backdrop-blur transition-colors hover:bg-black/75 hover:text-white"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-label={
                paused
                  ? 'Resume the screenshot slideshow'
                  : 'Pause the screenshot slideshow'
              }
              aria-pressed={paused}
              className="absolute right-3 top-3 z-20 flex size-8 items-center justify-center rounded-full border border-white/15 bg-black/55 text-white/80 backdrop-blur transition-colors hover:bg-black/75 hover:text-white"
            >
              {paused ? (
                <Play size={13} aria-hidden="true" />
              ) : (
                <Pause size={13} aria-hidden="true" />
              )}
            </button>
          )}
        </div>

        <figcaption className="border-t border-[var(--border-glass)] px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--text-dim)]">
              {activeSlide.label} · {active + 1}/{slideCount}
            </span>
            <a
              href={activeSlide.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] underline underline-offset-4 hover:text-[color:var(--accent-orange)]"
            >
              Open full screenshot <Expand size={13} aria-hidden="true" />
            </a>
          </div>
        </figcaption>
      </figure>

      <div className="mt-3 flex justify-end">
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-orange)] underline underline-offset-4"
        >
          {websiteLabel} <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
