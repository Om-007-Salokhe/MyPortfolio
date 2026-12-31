import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react'
import { PROJECTS, type Project } from '../data/projects'
import { GitHubIcon } from '../components/SocialLinks/SocialLinks'

const FILTERS = ['All', 'AI / ML', 'Full-Stack', 'Automation'] as const

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header & Filter */}
        <div
          className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          data-gsap="reveal"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#A879FF] uppercase">
              04 / Selected Projects
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
              Engineered for{' '}
              <span className="text-gradient-accent">real-world impact.</span>
            </h2>
          </div>

          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.12em] uppercase transition-all ${
                    active
                      ? 'border-transparent bg-gradient-to-r from-[#35D9FF] to-[#A879FF] font-bold text-[#080A12]'
                      : 'border-white/[0.12] bg-[#111827]/70 text-[#999999] hover:border-[#35D9FF]/50 hover:text-[#F5F5F5]'
                  }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const isWide = activeFilter === 'All' && idx === 4
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`glass-panel group flex flex-col overflow-hidden rounded-3xl transition-colors duration-300 hover:border-[#35D9FF]/50 ${
                    isWide ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual */}
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    data-cursor="VIEW"
                    className={`relative block overflow-hidden bg-[#080A12] text-left ${
                      isWide
                        ? 'aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[390px]'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <motion.img
                      src={project.image}
                      alt={`${project.title} visual artwork`}
                      initial={{ scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080A12]/80 via-transparent to-[#080A12]/25"
                    />
                    <div className="absolute left-5 top-5 flex items-center gap-2">
                      <span className="rounded-full border border-[#35D9FF]/40 bg-[#080A12]/80 px-3 py-1 font-mono text-[10px] font-semibold text-[#35D9FF] backdrop-blur-md">
                        {project.number}
                      </span>
                      <span className="rounded-full border border-white/[0.14] bg-[#080A12]/75 px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#F5F5F5] uppercase backdrop-blur-md">
                        {project.status}
                      </span>
                    </div>
                  </button>

                  {/* Copy */}
                  <div
                    className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                      isWide ? 'lg:col-span-5 lg:p-10' : ''
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#A879FF] uppercase">
                        {project.category}
                      </span>
                      <h3
                        className={`mt-2.5 font-display font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:text-[#35D9FF] ${
                          isWide ? 'text-2xl leading-[1.12] sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="text-left"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                        {project.summary}
                      </p>

                      {/* Mini Problem / Solution teaser */}
                      <div className="mt-4 space-y-2 rounded-xl border border-white/[0.06] bg-[#080A12]/55 p-3.5 text-xs leading-relaxed">
                        <p className="text-[#D1D5DB]">
                          <span className="font-mono font-semibold text-[#35D9FF] uppercase">
                            Problem:{' '}
                          </span>
                          <span className="line-clamp-2 inline text-[#999999]">
                            {project.problem}
                          </span>
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-white/[0.08] bg-[#111827] px-2.5 py-1 font-mono text-[10px] text-[#E5E7EB]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        data-cursor="OPEN"
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-4 py-2 font-mono text-[10.5px] font-bold tracking-[0.1em] text-[#080A12] uppercase transition-opacity hover:opacity-90"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.14] px-3.5 font-mono text-[10px] text-[#F5F5F5] hover:border-[#35D9FF] hover:text-[#35D9FF]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        ) : (
                          <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#080A12]/60 px-3 font-mono text-[10px] text-[#777777]">
                            <Layers className="h-3 w-3" />
                            <span>Case Study</span>
                          </span>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#35D9FF]/40 px-3.5 font-mono text-[10px] text-[#35D9FF] hover:bg-[#35D9FF] hover:text-[#080A12]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 font-mono text-[11px] text-[#777777]">
          Configure verified GitHub repository &amp; live demo URLs in{' '}
          <code className="text-[#999999]">src/data/projects.ts</code> — no placeholder URLs are
          disguised as live links.
        </p>
      </div>

      {/* Expandable Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="proj-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              key="proj-modal"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#35D9FF]/30 bg-[#0D1322] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.2] bg-[#080A12]/80 text-[#F5F5F5] backdrop-blur-md hover:border-[#35D9FF] hover:text-[#35D9FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#080A12]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-6 p-6 sm:p-9">
                <div>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#35D9FF] uppercase">
                    Project {selected.number} · {selected.category}
                  </span>
                  <h3
                    id="project-dialog-title"
                    className="mt-2 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
                  >
                    {selected.title}
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#080A12]/70 p-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#A879FF] uppercase">
                      Problem Statement
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
                      {selected.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-[#080A12]/70 p-4">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#35D9FF] uppercase">
                      Solution &amp; Approach
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#D1D5DB]">
                      {selected.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#999999] uppercase">
                    Key Implementation Focus
                  </h4>
                  <ul className="space-y-2">
                    {selected.focusPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm text-[#E5E7EB]">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/[0.12] bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-[#F5F5F5]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-[11px] text-[#888888]">
                    {selected.githubUrl || selected.demoUrl
                      ? 'Verified project links'
                      : 'Repository & screenshot links configurable in src/data/projects.ts'}
                  </span>
                  <div className="flex gap-3">
                    {selected.githubUrl && (
                      <a
                        href={selected.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-5 py-2.5 font-mono text-xs font-bold text-[#080A12] uppercase"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub Repo</span>
                      </a>
                    )}
                    {selected.demoUrl && (
                      <a
                        href={selected.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-5 py-2.5 font-mono text-xs text-[#F5F5F5] uppercase hover:border-[#35D9FF]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
