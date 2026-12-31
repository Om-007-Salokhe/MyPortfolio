import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, Info } from 'lucide-react'
import { CX_DEMO_CONCEPTS, EXPERTISE_CATEGORIES } from '../data/skills'

export default function SkillsAndCX() {
  const [selectedCx, setSelectedCx] = useState(CX_DEMO_CONCEPTS[0].id)
  const activeCx = CX_DEMO_CONCEPTS.find((c) => c.id === selectedCx) || CX_DEMO_CONCEPTS[0]
  const maxVal = Math.max(...activeCx.trendSeries.map((d) => d.value))

  return (
    <section
      id="skills-cx"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end" data-gsap="reveal">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#35D9FF] uppercase">
              05 / Technical Skills &amp; CX Analytics
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
              Six expertise pillars &amp;{' '}
              <span className="text-gradient-accent">CX signal literacy.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-base lg:col-span-5 lg:justify-self-end">
            Organized across engineering, AI/ML, BI, automation, and customer experience measurement
            concepts — with zero fabricated proficiency percentages.
          </p>
        </div>

        {/* 6 Interactive Expertise Category Cards */}
        <div className="mb-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-gsap="reveal">
          {EXPERTISE_CATEGORIES.map((cat) => {
            const isCyan = cat.accent === 'cyan'
            return (
              <motion.article
                key={cat.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#35D9FF]/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] ${
                        isCyan ? 'text-[#35D9FF]' : 'text-[#A879FF]'
                      }`}
                    >
                      {cat.index}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: isCyan ? '#35D9FF' : '#A879FF' }} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#F5F5F5]">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10.5px] tracking-[0.06em] text-[#999999]">
                    {cat.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#999999]">{cat.description}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.09] bg-[#080A12]/80 px-2.5 py-1 font-mono text-[10.5px] text-[#E5E7EB]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Dedicated Interactive CX Metrics Analytics Mini-Dashboard (Demo Data Explicitly Labeled) */}
        <div
          className="overflow-hidden rounded-3xl border border-[#35D9FF]/30 bg-gradient-to-br from-[#0F172A]/95 via-[#0B101D]/95 to-[#080A12] p-6 sm:p-9 lg:p-11"
          data-gsap="reveal"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-[#35D9FF] uppercase">
                  <BarChart3 className="h-4 w-4" />
                  Customer Experience Analytics
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-amber-300 uppercase">
                  <Info className="h-3 w-3" />
                  Illustrative Demo Data
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                Interactive CX Metrics Explorer
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[#999999]">
                Explore how NPS, CSAT, App Drop-off, and Support Tickets measure customer
                experience. All figures shown below are fictional sample data for conceptual
                illustration — not real business or personal achievement metrics.
              </p>
            </div>
          </div>

          {/* Interactive Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select CX metric concept"
            className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {CX_DEMO_CONCEPTS.map((concept) => {
              const active = concept.id === activeCx.id
              const accentHex = concept.accent === 'cyan' ? '#35D9FF' : '#A879FF'
              return (
                <button
                  key={concept.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCx(concept.id)}
                  style={{ borderColor: active ? accentHex : undefined }}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'bg-[#111827] shadow-[0_0_24px_rgba(53,217,255,0.14)]'
                      : 'border-white/[0.08] bg-[#080A12]/60 hover:border-white/[0.22]'
                  }`}
                >
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-[#999999] uppercase">
                    {concept.shortLabel} (Demo)
                  </span>
                  <span
                    className="mt-1.5 block font-display text-2xl font-bold sm:text-3xl"
                    style={{ color: active ? accentHex : '#F5F5F5' }}
                  >
                    {concept.sampleValue}
                  </span>
                  <span className="mt-1 block truncate text-[11px] text-[#888888]">
                    {concept.fullName}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Metric Visualization */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCx.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="mt-8 grid items-end gap-8 lg:grid-cols-12"
            >
              <div className="space-y-4 lg:col-span-5">
                <span
                  className="font-mono text-[10.5px] tracking-[0.18em] uppercase"
                  style={{ color: activeCx.accent === 'cyan' ? '#35D9FF' : '#A879FF' }}
                >
                  {activeCx.unitLabel}
                </span>
                <h4 className="font-display text-2xl font-bold text-[#F5F5F5]">
                  {activeCx.fullName}
                </h4>
                <p className="text-sm leading-relaxed text-[#D1D5DB]">{activeCx.definition}</p>
                <div className="rounded-xl border border-white/[0.08] bg-[#080A12]/80 p-3.5 font-mono text-[11px] text-[#35D9FF]">
                  Formula: <span className="text-[#E5E7EB]">{activeCx.formulaNote}</span>
                </div>
                <p className="text-xs italic text-[#999999]">{activeCx.insight}</p>
              </div>

              {/* Clean Animated Bar Chart */}
              <div className="rounded-2xl border border-white/[0.08] bg-[#080A12]/70 p-6 lg:col-span-7">
                <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#777777] uppercase">
                  <span>Conceptual Trend · {activeCx.shortLabel}</span>
                  <span className="text-amber-300/90">Demo Figures Only</span>
                </div>
                <div className="grid h-48 grid-cols-6 items-end gap-3 sm:gap-4">
                  {activeCx.trendSeries.map((pt, i) => {
                    const heightPct = Math.max(12, Math.round((pt.value / maxVal) * 100))
                    return (
                      <div key={pt.period} className="flex h-full flex-col items-center justify-end gap-2">
                        <span className="font-mono text-[10px] text-[#D1D5DB]">{pt.value}</span>
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${heightPct}%` }}
                          transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                          className={`w-full rounded-t-lg ${
                            activeCx.accent === 'cyan'
                              ? 'bg-gradient-to-t from-[#35D9FF]/35 to-[#35D9FF]'
                              : 'bg-gradient-to-t from-[#A879FF]/35 to-[#A879FF]'
                          }`}
                        />
                        <span className="font-mono text-[10px] text-[#888888]">{pt.period}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
