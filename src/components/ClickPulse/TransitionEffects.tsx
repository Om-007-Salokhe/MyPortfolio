import { motion, AnimatePresence } from 'framer-motion'
import type { ThemeMode } from '../../hooks/useTheme'

interface ThemeWaveOverlayProps {
  pulseKey: number
  theme: ThemeMode
}

/**
 * Full-screen radial light/dark shockwave expanding from the hanging bulb corner
 * whenever the user pulls the rope to toggle theme.
 */
export function ThemeWaveOverlay({ pulseKey, theme }: ThemeWaveOverlayProps) {
  if (pulseKey === 0) return null
  const goingLight = theme === 'light'

  return (
    <AnimatePresence>
      <motion.div
        key={pulseKey}
        aria-hidden="true"
        initial={{
          clipPath: 'circle(0% at 95% 8%)',
          opacity: 0.42,
        }}
        animate={{
          clipPath: 'circle(155% at 95% 8%)',
          opacity: 0,
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-none fixed inset-0 z-[105] ${
          goingLight
            ? 'bg-[radial-gradient(circle_at_95%_8%,rgba(255,220,120,0.65),rgba(255,255,255,0.45)_55%,transparent)]'
            : 'bg-[radial-gradient(circle_at_95%_8%,rgba(53,217,255,0.42),rgba(8,10,18,0.58)_55%,transparent)]'
        }`}
      />
    </AnimatePresence>
  )
}

interface NavWarpBarProps {
  warpKey: number
  label: string
}

/**
 * Sleek horizontal light-streak + floating destination badge fired when jumping
 * between sections via Navbar or Footer clicks.
 */
export function NavWarpOverlay({ warpKey, label }: NavWarpBarProps) {
  if (warpKey === 0) return null

  return (
    <AnimatePresence>
      <motion.div
        key={warpKey}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[115] overflow-hidden"
      >
        {/* Fast diagonal energy sweep */}
        <motion.div
          initial={{ x: '-110%', opacity: 0.7 }}
          animate={{ x: '115%', opacity: 0 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#35D9FF]/16 to-transparent"
        />

        {/* Floating destination pill indicator */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: [0, 1, 1, 0], y: [18, 0, 0, -14], scale: [0.92, 1, 1, 0.96] }}
          transition={{ duration: 0.72, times: [0, 0.2, 0.72, 1], ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full border border-[#35D9FF]/50 bg-[#080A12]/88 px-5 py-2 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#35D9FF] uppercase shadow-[0_0_28px_rgba(53,217,255,0.28)] backdrop-blur-xl"
        >
          {label}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
