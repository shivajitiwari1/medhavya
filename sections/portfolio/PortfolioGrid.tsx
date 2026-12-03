'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Play } from 'lucide-react'
import BrowserFrame from '@/components/BrowserFrame'
import VideoModal from '@/components/VideoModal'
import { projects } from '@/data/portfolio'
import type { Project } from '@/types'
import { cn } from '@/lib/utils'

const filters = ['all', 'web', 'erp', 'ai', 'saas'] as const
type Filter = (typeof filters)[number]

export default function PortfolioGrid() {
  const [active, setActive] = useState<Filter>('all')
  const [playing, setPlaying] = useState<Project | null>(null)

  const filtered =
    active === 'all' ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="section pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter tabs */}
        <div className="mb-[var(--section-heading-gap)] flex flex-wrap justify-center gap-2 sm:gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              type="button"
              aria-pressed={active === f}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm font-medium capitalize transition-all duration-200 sm:px-5',
                active === f
                  ? 'bg-brand-orange text-[#210d04]'
                  : 'glass text-[var(--text-muted)] hover:text-[color:var(--accent-orange)]'
              )}
            >
              {f === 'all' ? 'All' : f === 'erp' ? 'ERP' : f === 'ai' ? 'AI' : f === 'saas' ? 'SaaS' : 'Web'}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence initial={false} mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl overflow-hidden group"
              >
                {/* Browser frame thumbnail — click to play the walkthrough */}
                <div className="relative">
                  <BrowserFrame
                    src={project.imageUrl}
                    alt={project.title}
                    url={project.liveUrl ?? '#'}
                    category={project.category}
                  />

                  {project.videoUrl && (
                    <button
                      onClick={() => setPlaying(project)}
                      aria-label={`Play ${project.title} video walkthrough`}
                      className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-300 cursor-pointer"
                    >
                      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-brand-orange text-[#210d04] shadow-xl">
                        <Play size={22} className="ml-0.5" fill="currentColor" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display font-semibold text-[var(--text-primary)] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-0.5 bg-brand-orange/10 text-[color:var(--accent-orange)] rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    {project.videoUrl && (
                      <button
                        onClick={() => setPlaying(project)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 glass rounded-lg font-medium text-[var(--text-primary)] hover:text-[color:var(--accent-orange)] transition-colors duration-200"
                      >
                        <Play size={12} fill="currentColor" />
                        Watch Demo
                      </button>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2 bg-brand-orange text-[#210d04] rounded-lg font-medium hover:bg-brand-glow transition-colors duration-200"
                      >
                        <ExternalLink size={12} />
                        Live Preview
                      </a>
                    ) : (
                      !project.videoUrl && (
                        <span className="flex-1 text-center text-xs py-2 glass rounded-lg text-[var(--text-dim)]">
                          Coming Soon
                        </span>
                      )
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {playing?.videoUrl && (
          <VideoModal
            key={playing.id}
            title={playing.title}
            videoUrl={playing.videoUrl}
            liveUrl={playing.liveUrl}
            onClose={() => setPlaying(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
