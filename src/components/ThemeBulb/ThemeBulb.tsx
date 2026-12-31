import { useCallback, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { ThemeMode } from '../../hooks/useTheme'

interface ThemeBulbProps {
  theme: ThemeMode
  onToggle: () => void
}

/** Synthesizes a subtle tactile pull-switch click via Web Audio (no asset needed). */
function playPullClick(turningOn: boolean) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(turningOn ? 620 : 410, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(turningOn ? 190 : 120, ctx.currentTime + 0.055)
    gain.gain.setValueAtTime(0.08, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.065)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.07)
    window.setTimeout(() => void ctx.close(), 150)
  } catch {
    // silently ignore if audio blocked
  }
}

/**
 * Interactive Hanging Edison Bulb with a pullable braided rope.
 * Pull down (drag) or click/press Enter to toggle Dark ↔ Light theme.
 */
export default function ThemeBulb({ theme, onToggle }: ThemeBulbProps) {
  const isLight = theme === 'light'
  const pullY = useMotionValue(0)
  const springY = useSpring(pullY, { stiffness: 360, damping: 18, mass: 0.9 })
  const ropeHeight = useTransform(springY, (y) => 78 + Math.max(0, y))
  const handleY = useTransform(springY, (y) => Math.max(0, y))

  const [swing, setSwing] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [hovered, setHovered] = useState(false)
  const startYRef = useRef<number | null>(null)
  const triggeredRef = useRef(false)
  const movedRef = useRef(false)

  const triggerToggle = useCallback(() => {
    playPullClick(!isLight)
    onToggle()
    // Gentle pendulum sway impulse
    setSwing((s) => (s >= 0 ? -7 : 7))
    window.setTimeout(() => setSwing(0), 650)
  }, [isLight, onToggle])

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    startYRef.current = e.clientY
    triggeredRef.current = false
    movedRef.current = false
    setDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (startYRef.current === null) return
    const delta = Math.max(0, Math.min(54, e.clientY - startYRef.current))
    if (delta > 4) movedRef.current = true
    pullY.set(delta)

    if (delta >= 26 && !triggeredRef.current) {
      triggeredRef.current = true
      triggerToggle()
    }
  }

  const handlePointerUp = () => {
    startYRef.current = null
    setDragging(false)
    // Treat short click/tap as pull action too
    if (!movedRef.current && !triggeredRef.current) {
      pullY.set(22)
      triggerToggle()
      window.setTimeout(() => pullY.set(0), 140)
    } else {
      pullY.set(0)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pullY.set(22)
      triggerToggle()
      window.setTimeout(() => pullY.set(0), 140)
    }
  }

  return (
    <div
      className="fixed right-3 top-0 z-[75] flex flex-col items-center select-none sm:right-6 md:right-8"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Ambient radial light burst when switched ON (Light Mode) */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isLight ? 0.85 : 0,
          scale: isLight ? 1 : 0.45,
        }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed -right-12 -top-12 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,214,102,0.45)_0%,rgba(255,194,71,0.18)_38%,transparent_72%)] blur-2xl"
      />

      {/* Ceiling mount canopy */}
      <div
        aria-hidden="true"
        className={`h-2.5 w-10 rounded-b-lg border-x border-b shadow-md transition-colors duration-300 ${
          isLight
            ? 'border-slate-300 bg-slate-800'
            : 'border-white/20 bg-gradient-to-b from-[#2A3348] to-[#111827]'
        }`}
      />

      {/* Pendulum assembly (cord + socket + bulb + pull rope) */}
      <motion.div
        style={{ transformOrigin: 'top center' }}
        animate={{ rotate: swing }}
        transition={{ type: 'spring', stiffness: 110, damping: 8, mass: 1 }}
        className="relative flex flex-col items-center"
      >
        {/* Top electrical pendant cord */}
        <div
          aria-hidden="true"
          className={`h-10 w-[2px] sm:h-12 transition-colors duration-300 ${
            isLight ? 'bg-slate-700' : 'bg-gradient-to-b from-[#3A455C] to-[#1E293B]'
          }`}
        />

        {/* Brass/slate socket cap */}
        <div
          aria-hidden="true"
          className={`relative z-10 flex flex-col items-center`}
        >
          <div
            className={`h-2.5 w-5 rounded-t-sm border transition-colors ${
              isLight
                ? 'border-amber-700/60 bg-gradient-to-r from-amber-700 via-amber-500 to-amber-700'
                : 'border-white/20 bg-gradient-to-r from-[#2D3748] via-[#4A5568] to-[#2D3748]'
            }`}
          />
          <div
            className={`h-3 w-7 rounded-t-md border-x border-t transition-colors ${
              isLight
                ? 'border-amber-800/40 bg-gradient-to-r from-[#785A28] via-[#C99B42] to-[#785A28]'
                : 'border-white/20 bg-gradient-to-r from-[#1F2937] via-[#374151] to-[#1F2937]'
            }`}
          />
        </div>

        {/* Interactive Glass Edison Bulb */}
        <motion.button
          type="button"
          onClick={triggerToggle}
          onKeyDown={handleKeyDown}
          aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          title={isLight ? 'Pull rope or click for Dark Mode' : 'Pull rope or click for Light Mode'}
          data-cursor="PULL"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="no-shimmer relative -mt-0.5 flex h-12 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D9FF]"
        >
          <svg
            viewBox="0 0 64 78"
            className="h-full w-full overflow-visible drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="bulb-glow-on" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#FFFBE0" />
                <stop offset="45%" stopColor="#FFD768" />
                <stop offset="85%" stopColor="#F59E0B" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#D97706" stopOpacity="0.88" />
              </radialGradient>
              <radialGradient id="bulb-glow-off" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#475569" stopOpacity="0.52" />
                <stop offset="55%" stopColor="#1E293B" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
              </radialGradient>
            </defs>

            {/* Glass envelope */}
            <path
              d="M21 6 C11 12 6 24 6 35 C6 54 17 70 32 70 C47 70 58 54 58 35 C58 24 53 12 43 6 Z"
              fill={isLight ? 'url(#bulb-glow-on)' : 'url(#bulb-glow-off)'}
              stroke={isLight ? '#FCD34D' : 'rgba(53,217,255,0.45)'}
              strokeWidth="2"
              className="transition-all duration-300"
            />

            {/* Internal glowing filament */}
            <path
              d="M25 8 L25 30 Q28 42 32 34 Q36 42 39 30 L39 8"
              fill="none"
              stroke={isLight ? '#FFFFFF' : '#64748B'}
              strokeWidth={isLight ? '2.8' : '1.7'}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                filter: isLight ? 'drop-shadow(0 0 8px #FFF4B8)' : 'none',
              }}
            />

            {/* Crisp specular highlight */}
            <path
              d="M17 22 Q13 36 18 48"
              fill="none"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>

        {/* Pullable Braided Rope Switch */}
        <div className="relative -mt-1 flex flex-col items-center">
          {/* Dynamic rope SVG stretching down as user drags */}
          <motion.div
            style={{ height: ropeHeight }}
            className="relative flex w-4 flex-col items-center"
            aria-hidden="true"
          >
            <div
              className="h-full w-[2.5px] rounded-full transition-colors duration-300"
              style={{
                background: isLight
                  ? 'repeating-linear-gradient(180deg,#78350F 0px,#78350F 4px,#B45309 4px,#B45309 8px)'
                  : 'repeating-linear-gradient(180deg,#35D9FF 0px,#35D9FF 3px,#64748B 3px,#64748B 7px)',
              }}
            />
          </motion.div>

          {/* Tactile Pull Bead Handle */}
          <motion.button
            type="button"
            style={{ y: handleY }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            aria-label={isLight ? 'Pull rope to switch to dark theme' : 'Pull rope to switch to light theme'}
            data-cursor="PULL"
            className={`no-shimmer group -mt-1.5 flex h-7 w-7 touch-none items-center justify-center rounded-full border-2 shadow-lg transition-all ${
              dragging ? 'scale-110 cursor-grabbing' : 'cursor-grab hover:scale-110'
            } ${
              isLight
                ? 'border-amber-700 bg-gradient-to-b from-amber-300 to-amber-600 shadow-amber-500/35'
                : 'border-[#35D9FF] bg-gradient-to-b from-[#1E293B] to-[#0F172A] shadow-[0_0_16px_rgba(53,217,255,0.45)]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isLight ? 'bg-amber-950/60' : 'bg-[#35D9FF]'
              }`}
            />
          </motion.button>

          {/* Subtle floating hint pill */}
          <motion.div
            initial={false}
            animate={{
              opacity: hovered || dragging ? 1 : 0.72,
              y: dragging ? 6 : 0,
            }}
            transition={{ duration: 0.25 }}
            className={`pointer-events-none mt-2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.12em] uppercase backdrop-blur-md transition-colors ${
              isLight
                ? 'border-amber-600/35 bg-white/85 text-amber-900 shadow-sm'
                : 'border-[#35D9FF]/35 bg-[#080A12]/80 text-[#35D9FF]'
            }`}
          >
            {isLight ? 'Pull · Dark' : 'Pull · Light'}
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}
