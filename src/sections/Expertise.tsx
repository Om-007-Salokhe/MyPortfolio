import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Binary,
  BrainCircuit,
  LineChart,
  Terminal,
  Workflow,
  X,
} from 'lucide-react'
import { SKILL_DOORS, type SkillDoor } from '../data/skills'

const ICON_MAP = {
  Terminal,
  BrainCircuit,
  Binary,
  LineChart,
  Workflow,
}

interface ExpertiseProps {
  onNavigate: (href: string) => void
}

export default function Expertise({ onNavigate }: ExpertiseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selected, setSelected] = useState<SkillDoor | null>(null)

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
      id="expertise"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end" data-gsap="reveal">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#35D9FF] uppercase">
              01 / Interactive Skill Doors
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
              Five futuristic doors.{' '}
              <span className="text-gradient-accent">One engineering vision.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-base lg:col-span-5 lg:justify-self-end">
            Hover over a door to unlock its visual identity and summary. Click to step inside for
            core technologies, capabilities, and related project builds.
          </p>
        </div>

        {/* Desktop Interactive Doors */}
        <div
          className="hidden h-[500px] gap-3 lg:flex"
          onMouseLeave={() => setHoveredId(null)}
          data-gsap="reveal"
        >
          {SKILL_DOORS.map((door) => {
            const Icon = ICON_MAP[door.icon]
            const isHovered = hoveredId === door.id
            const accentHex = door.accent === 'cyan' ? '#35D9FF' : '#A879FF'
            const accentRgb = door.accent === 'cyan' ? '53,217,255' : '168,121,255'

            return (
              <motion.button
                key={door.id}
                type="button"
                onMouseEnter={() => setHoveredId(door.id)}
                onFocus={() => setHoveredId(door.id)}
                onClick={() => setSelected(door)}
                data-cursor="OPEN"
                animate={{ flex: isHovered ? 2.9 : hoveredId ? 0.78 : 1 }}
                transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  borderColor: isHovered ? `rgba(${accentRgb}, 0.65)` : undefined,
                }}
                className="group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0E1320]/90 p-6 text-left transition-colors duration-300"
              >
                {/* Glow aura */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-25'
                  }`}
                  style={{
                    background: `radial-gradient(circle at 82% 18%, rgba(${accentRgb}, 0.2), transparent 58%)`,
                  }}
                />

                {/* Top row */}
                <div className="relative z-10 flex w-full items-start justify-between">
                  <span
                    className="font-mono text-xs tracking-[0.2em]"
                    style={{ color: accentHex }}
                  >
                    {door.index}
                  </span>
                  <div
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? accentHex : 'rgba(17,24,39,0.85)',
                      borderColor: isHovered ? accentHex : 'rgba(255,255,255,0.12)',
                      color: isHovered ? '#080A12' : accentHex,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Middle content */}
                <div className="relative z-10 my-auto py-4">
                  <AnimatePresence mode="wait">
                    {isHovered ? (
                      <motion.div
                        key={`${door.id}-open`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.32, delay: 0.06 }}
                        className="space-y-4"
                      >
                        <span
                          className="inline-block rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase"
                          style={{
                            borderColor: `rgba(${accentRgb}, 0.45)`,
                            backgroundColor: `rgba(${accentRgb}, 0.12)`,
                            color: accentHex,
                          }}
                        >
                          {door.codeLabel}
                        </span>
                        <p className="max-w-sm text-base leading-relaxed text-[#E5E7EB]">
                          {door.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {door.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.1] bg-[#080A12]/80 px-2.5 py-1 font-mono text-[11px] text-[#E5E7EB]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`${door.id}-idle`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex h-full items-center justify-center"
                      >
                        <span
                          className="whitespace-nowrap font-mono text-[11px] tracking-[0.28em] text-[#6B7280] uppercase"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {door.codeLabel}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer title */}
                <div className="relative z-10 flex w-full items-end justify-between gap-2 border-t border-white/[0.08] pt-5">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-xl font-bold text-[#F5F5F5]">
                      {isHovered ? door.title : door.shortTitle}
                    </h3>
                    {isHovered && (
                      <p className="mt-1 truncate font-mono text-[11px] text-[#999999]">
                        {door.tagline}
                      </p>
                    )}
                  </div>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? accentHex : 'transparent',
                      borderColor: isHovered ? accentHex : 'rgba(255,255,255,0.14)',
                      color: isHovered ? '#080A12' : '#999999',
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Mobile & Tablet Cards */}
        <div className="space-y-3 lg:hidden" data-gsap="reveal">
          {SKILL_DOORS.map((door) => {
            const Icon = ICON_MAP[door.icon]
            const accentHex = door.accent === 'cyan' ? '#35D9FF' : '#A879FF'
            return (
              <button
                key={door.id}
                type="button"
                onClick={() => setSelected(door)}
                className="glass-panel flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition-colors hover:border-[#35D9FF]/50"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0F1A]"
                    style={{ color: accentHex }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] tracking-[0.18em]" style={{ color: accentHex }}>
                      {door.index} · {door.codeLabel}
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-bold text-[#F5F5F5]">
                      {door.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-[#999999]">{door.tagline}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#999999]" />
              </button>
            )
          })}
        </div>
      </div>

      {/* Door Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="door-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="door-detail-title"
          >
            <motion.div
              key="door-dialog"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#35D9FF]/35 bg-[#0D1322] p-6 shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close skill door details"
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.15] bg-[#111827] text-[#F5F5F5] transition-colors hover:border-[#35D9FF] hover:text-[#35D9FF]"
              >
                <X className="h-4 w-4" />
              </button>

              {(() => {
                const ModalIcon = ICON_MAP[selected.icon]
                const accentHex = selected.accent === 'cyan' ? '#35D9FF' : '#A879FF'
                return (
                  <div className="space-y-7">
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl text-[#080A12]"
                        style={{ backgroundColor: accentHex }}
                      >
                        <ModalIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <span
                          className="font-mono text-[11px] tracking-[0.2em] uppercase"
                          style={{ color: accentHex }}
                        >
                          Door {selected.index} · {selected.codeLabel}
                        </span>
                        <h3
                          id="door-detail-title"
                          className="font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl"
                        >
                          {selected.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-base leading-relaxed text-[#D1D5DB]">{selected.description}</p>

                    <div>
                      <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#999999] uppercase">
                        Key Capabilities
                      </h4>
                      <ul className="space-y-2.5">
                        {selected.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3 text-sm text-[#F5F5F5]/90">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: accentHex }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#999999] uppercase">
                        Related Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selected.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.12] bg-[#111827] px-3.5 py-1.5 font-mono text-xs text-[#F5F5F5]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                      <div>
                        <span className="block font-mono text-[10px] tracking-[0.18em] text-[#999999] uppercase">
                          Related Projects
                        </span>
                        <span className="mt-1 block text-sm font-medium text-[#E5E7EB]">
                          {selected.relatedProjects.map((p) => p.title).join(' · ')}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(null)
                          window.setTimeout(() => onNavigate('#projects'), 120)
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.1em] text-[#080A12] uppercase"
                      >
                        Explore Projects
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
