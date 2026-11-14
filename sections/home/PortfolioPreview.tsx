'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Play } from 'lucide-react'
import BrowserFrame from '@/components/BrowserFrame'
import VideoModal from '@/components/VideoModal'
import SectionHeading from '@/components/SectionHeading'
import { projects } from '@/data/portfolio'
import type { Project } from '@/types'

function ProjectCard({
  project,
  featured,
  onPlay,
  index,
}: {
  project: Project
  featured: boolean
  onPlay: (project: Project) => void
  index: number
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)] p-3 transition-colors hover:border-brand-orange/30"
    >
      <div className="relative">
        <BrowserFrame
          src={project.imageUrl}
          alt={`${project.title} — project preview`}
          url={project.liveUrl ?? '#'}
          category={project.category}
          priority={featured}
        />
        {project.videoUrl && (
          <button
            type="button"
            onClick={() => onPlay(project)}
            aria-label={`Play ${project.title} walkthrough`}
            className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-brand-orange text-white shadow-xl">
              <Play size={20} fill="currentColor" className="ml-0.5" />
            </span>
          </button>
        )}
      </div>

      <div className={featured ? 'flex flex-1 flex-col p-4 sm:p-5' : 'flex flex-1 flex-col p-3 sm:p-4'}>
        <div className="flex items-center justify-between gap-3">
          <span className="chip">{project.category === 'ai' ? 'FinTech / AI' : project.category.toUpperCase()}</span>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-emerald-500">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          )}
        </div>

        <h3
          className={`mt-3 font-display font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-orange)] ${
            featured ? 'text-xl sm:text-2xl' : 'text-base'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-2 text-[var(--text-muted)] ${
            featured ? 'max-w-lg text-sm leading-relaxed' : 'line-clamp-2 text-xs leading-relaxed'
          }`}
        >
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, featured ? 4 : 3).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-5">
          {project.videoUrl && (
            <button
              type="button"
              onClick={() => onPlay(project)}
              className="btn btn-ghost btn-sm flex-1"
            >
              <Play size={12} fill="currentColor" /> Watch demo
            </button>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm flex-1"
            >
              Live site <ExternalLink size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function PortfolioPreview() {
  const [playing, setPlaying] = useState<Project | null>(null)
  const featured = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <section className="section border-y border-[var(--border-glass)] bg-[var(--bg-secondary)]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Products in production,
              <br />
              <span className="text-gradient">not just pixels.</span>
            </>
          }
          description="Every project below is live and used by real teams. Explore the walkthroughs to see the systems behind the screenshots."
          action={
            <Link href="/portfolio" className="btn btn-ghost btn-sm">
              All 16 projects <ArrowUpRight size={14} />
            </Link>
          }
        />

        <div className="grid gap-4 lg:grid-cols-[1.22fr_1fr]">
          {featured[0] && (
            <ProjectCard project={featured[0]} featured onPlay={setPlaying} index={0} />
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {featured.slice(1).map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={false}
                onPlay={setPlaying}
                index={index + 1}
              />
            ))}
          </div>
        </div>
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
