import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

type BurstKind = 'button' | 'link' | 'card' | 'input' | 'canvas'

interface ClickBurst {
  id: number
  x: number
  y: number
  kind: BurstKind
  angleOffset: number
}

const BUTTON_ANGLES = Array.from({ length: 12 }, (_, i) => i * 30)
const LINK_ANGLES = [0, 72, 144, 216, 288]

/**
 * ClickPulse — Global energetic click-effect system.
 * Every click also emits `portfolio-click-wave` so the LivingBackground constellation
 * ripples physically in unison with the foreground burst!
 */
export default function ClickPulse() {
  const [bursts, setBursts] = useState<ClickBurst[]>([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let nextId = 1

    const handleClick = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null
      let kind: BurstKind = 'canvas'

      if (target?.closest('input, textarea, select')) {
        kind = 'input'
      } else if (target?.closest('[role="button"], article')) {
        kind = 'card'
      } else if (target?.closest('button')) {
        kind = 'button'
      } else if (target?.closest('a')) {
        kind = 'link'
      }

      // Broadcast click coordinate to LivingBackground physics engine
      window.dispatchEvent(
        new CustomEvent('portfolio-click-wave', {
          detail: { x: e.clientX, y: e.clientY },
        })
      )

      const id = nextId++
      const angleOffset = (id * 31) % 360

      setBursts((prev) => [
        ...prev.slice(-8),
        { id, x: e.clientX, y: e.clientY, kind, angleOffset },
      ])

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id))
      }, 860)
    }

    window.addEventListener('pointerdown', handleClick, { passive: true })
    return () => window.removeEventListener('pointerdown', handleClick)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-[140] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            {/* BUTTON: Triple concentric shockwave + bright flash core + 12-particle neon starburst */}
            {burst.kind === 'button' && (
              <>
                <motion.span
                  initial={{ scale: 0.4, opacity: 1 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 0.34, ease: 'easeOut' }}
                  className="absolute inset-0 m-auto h-6 w-6 rounded-full bg-gradient-to-tr from-[#35D9FF] to-[#A879FF] blur-[3px]"
                />
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.95 }}
                  animate={{ scale: 2.8, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-14 w-14 rounded-full border-2 border-[#35D9FF]"
                />
                <motion.span
                  initial={{ scale: 0.15, opacity: 0.85 }}
                  animate={{ scale: 2.15, opacity: 0 }}
                  transition={{ duration: 0.56, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full border-[1.5px] border-[#A879FF]"
                />
                <motion.span
                  initial={{ scale: 0.1, opacity: 0.7 }}
                  animate={{ scale: 1.4, opacity: 0 }}
                  transition={{ duration: 0.44, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full border border-white/75"
                />
                {BUTTON_ANGLES.map((deg, idx) => {
                  const rad = ((deg + burst.angleOffset) * Math.PI) / 180
                  const dist = idx % 2 === 0 ? 58 : 36
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * dist,
                        y: Math.sin(rad) * dist,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                        idx % 3 === 0
                          ? 'bg-[#35D9FF] shadow-[0_0_8px_#35D9FF]'
                          : idx % 3 === 1
                            ? 'bg-[#A879FF] shadow-[0_0_8px_#A879FF]'
                            : 'bg-white'
                      }`}
                    />
                  )
                })}
              </>
            )}

            {/* LINK: Twin rotating elliptical plasma arcs + orbital sparks */}
            {burst.kind === 'link' && (
              <>
                <motion.span
                  initial={{ scale: 0.25, rotate: -35, opacity: 0.95 }}
                  animate={{ scale: 2.6, rotate: 60, opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-10 w-20 rounded-full border-2 border-[#35D9FF]"
                />
                <motion.span
                  initial={{ scale: 0.2, rotate: 45, opacity: 0.85 }}
                  animate={{ scale: 2.0, rotate: -50, opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 m-auto h-10 w-20 rounded-full border border-[#A879FF]"
                />
                {LINK_ANGLES.map((deg, idx) => {
                  const rad = ((deg + burst.angleOffset) * Math.PI) / 180
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                      animate={{
                        x: Math.cos(rad) * 44,
                        y: Math.sin(rad) * 32,
                        scale: 0,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.56, ease: 'easeOut' }}
                      className={`absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                        idx % 2 === 0 ? 'bg-[#35D9FF]' : 'bg-[#A879FF]'
                      }`}
                    />
                  )
                })}
              </>
            )}

            {/* CARD / DOOR: Dual counter-rotating diamond aperture + glow pulse */}
            {burst.kind === 'card' && (
              <>
                <motion.span
                  initial={{ scale: 0.2, rotate: 45, opacity: 0.9 }}
                  animate={{ scale: 2.55, rotate: 165, opacity: 0 }}
                  transition={{ duration: 0.66, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-14 w-14 rounded-lg border-2 border-[#A879FF]"
                />
                <motion.span
                  initial={{ scale: 0.15, rotate: 0, opacity: 0.85 }}
                  animate={{ scale: 2.1, rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.58, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-lg border border-[#35D9FF]"
                />
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.55 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#35D9FF]/40 to-[#A879FF]/40 blur-md"
                />
              </>
            )}

            {/* INPUT: Precision crosshair lock-on */}
            {burst.kind === 'input' && (
              <>
                <motion.span
                  initial={{ scale: 1.8, opacity: 0.85 }}
                  animate={{ scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-10 w-10 rounded-md border border-[#35D9FF]"
                />
              </>
            )}

            {/* CANVAS: Soft bioluminescent double ripple + micro sparks */}
            {burst.kind === 'canvas' && (
              <>
                <motion.span
                  initial={{ scale: 0.2, opacity: 0.65 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-12 w-12 rounded-full border border-[#35D9FF]/80"
                />
                <motion.span
                  initial={{ scale: 0.1, opacity: 0.45 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 rounded-full border border-[#A879FF]/70"
                />
                {[0, 90, 180, 270].map((deg) => {
                  const rad = ((deg + burst.angleOffset) * Math.PI) / 180
                  return (
                    <motion.span
                      key={deg}
                      initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
                      animate={{
                        x: Math.cos(rad) * 32,
                        y: Math.sin(rad) * 32,
                        opacity: 0,
                        scale: 0,
                      }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35D9FF]"
                    />
                  )
                })}
              </>
            )}
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
