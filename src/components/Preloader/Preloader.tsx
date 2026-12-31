import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PERSONAL } from '../../data/personal'

interface PreloaderProps {
  onComplete: () => void
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const duration = 1150
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => setLeaving(true), 160)
        window.setTimeout(() => onComplete(), 760)
      }
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [onComplete])

  const letters = PERSONAL.displayName.split('')

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.68, ease: [0.76, 0, 0.24, 1] } }}
          role="status"
          aria-label="Loading OM SALOKHE portfolio"
          className="fixed inset-0 z-[110] flex flex-col justify-between overflow-hidden bg-[#080A12] px-6 py-8 md:px-12 md:py-10"
        >
          {/* Futuristic subtle aurora */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-[#35D9FF]/10 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1/4 right-1/4 h-[420px] w-[420px] rounded-full bg-[#A879FF]/10 blur-[140px]"
          />

          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#999999] uppercase">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#35D9FF]" />
              Initializing Portfolio
            </span>
            <span>Kolhapur · IN</span>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="overflow-hidden">
              <h1 className="flex flex-wrap items-center justify-center font-display text-[clamp(2.3rem,8.5vw,7rem)] font-bold leading-none tracking-[-0.04em] text-[#F5F5F5]">
                {letters.map((char, idx) => (
                  <motion.span
                    key={`${char}-${idx}`}
                    initial={{ y: '112%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={char === ' ' ? 'w-[0.3em]' : 'inline-block'}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </h1>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.34, duration: 0.5 }}
              className="mt-4 font-mono text-[11px] tracking-[0.26em] text-gradient-accent uppercase"
            >
              Code · Data · AI · Automation
            </motion.p>
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#999999] uppercase">
                Loading Experience
              </span>
              <span className="font-display text-3xl font-semibold tabular-nums text-gradient-accent md:text-5xl">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
