import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { ThemeMode } from '../../hooks/useTheme'

interface LivingBackgroundProps {
  theme: ThemeMode
}

interface NodeParticle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  depth: number
  hue: 'cyan' | 'violet'
  phase: number
}

interface ShockWave {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  color: string
}

/**
 * LivingBackground — Full-viewport animated neural constellation + drifting aurora orbs
 * + scroll-parallax rotating rings + click-triggered physics shockwaves.
 * Synchronizes seamlessly with Dark & Light themes and respects prefers-reduced-motion.
 */
export default function LivingBackground({ theme }: LivingBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const themeRef = useRef<ThemeMode>(theme)
  const { scrollYProgress } = useScroll()

  // Scroll-linked parallax for ambient aurora orbs and geometric rings
  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '36%'])
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-42%'])
  const orbThreeX = useTransform(scrollYProgress, [0, 1], ['-10%', '22%'])
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 240])
  const ringRotateRev = useTransform(scrollYProgress, [0, 1], [0, -180])

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const nodeCount = width < 768 ? 38 : width < 1280 ? 64 : 84
    const nodes: NodeParticle[] = Array.from({ length: nodeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.4 + Math.random() * 2.1,
      depth: 0.45 + Math.random() * 0.85,
      hue: idx % 2 === 0 ? 'cyan' : 'violet',
      phase: Math.random() * Math.PI * 2,
    }))

    const waves: ShockWave[] = []
    const pointer = { x: width * 0.5, y: height * 0.5, active: false }
    let lastScrollY = window.scrollY
    let scrollVelocity = 0

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.active = true
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    const onScroll = () => {
      const sy = window.scrollY
      scrollVelocity = Math.max(-28, Math.min(28, sy - lastScrollY))
      lastScrollY = sy
    }

    const onClickWave = (e: Event) => {
      const ce = e as CustomEvent<{ x: number; y: number }>
      const { x, y } = ce.detail || { x: width / 2, y: height / 2 }
      const isLight = themeRef.current === 'light'

      waves.push({
        x,
        y,
        radius: 12,
        maxRadius: Math.min(width, height) * 0.48,
        alpha: isLight ? 0.45 : 0.65,
        color: isLight ? '2, 132, 199' : '53, 217, 255',
      })

      // Push nearby particles radially outward from the click
      for (const n of nodes) {
        const dx = n.x - x
        const dy = n.y - y
        const dist = Math.hypot(dx, dy)
        if (dist > 0 && dist < 240) {
          const force = ((240 - dist) / 240) * 5.2 * n.depth
          n.vx += (dx / dist) * force
          n.vy += (dy / dist) * force
        }
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('portfolio-click-wave', onClickWave)

    let rafId = 0
    let tick = 0

    const draw = () => {
      rafId = window.requestAnimationFrame(draw)
      tick += 0.016
      scrollVelocity *= 0.9

      const isLight = themeRef.current === 'light'
      const cyanRgb = isLight ? '2, 132, 199' : '53, 217, 255'
      const violetRgb = isLight ? '124, 58, 237' : '168, 121, 255'
      const maxLinkDist = width < 768 ? 115 : 148

      ctx.clearRect(0, 0, width, height)

      // Update & draw particles
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]

        // Scroll parallax drift
        n.y -= scrollVelocity * 0.22 * n.depth

        // Smooth velocity damping back toward ambient cruise
        n.x += n.vx
        n.y += n.vy
        n.vx *= 0.975
        n.vy *= 0.975

        // Gentle organic wander
        n.vx += Math.sin(tick * 0.9 + n.phase) * 0.004
        n.vy += Math.cos(tick * 0.8 + n.phase) * 0.004

        // Magnetic pointer deflection / subtle attraction
        if (pointer.active) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const dist = Math.hypot(dx, dy)
          if (dist < 170 && dist > 18) {
            const pull = (1 - dist / 170) * 0.09
            n.vx += (dx / dist) * pull
            n.vy += (dy / dist) * pull
          }
        }

        // Wrap around viewport seamlessly
        if (n.x < -30) n.x = width + 30
        if (n.x > width + 30) n.x = -30
        if (n.y < -30) n.y = height + 30
        if (n.y > height + 30) n.y = -30

        const rgb = n.hue === 'cyan' ? cyanRgb : violetRgb
        const pulse = 0.72 + Math.sin(tick * 2.2 + n.phase) * 0.28
        const alpha = (isLight ? 0.34 : 0.62) * pulse * n.depth

        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`
        ctx.fill()

        // Connect neighboring nodes with synaptic lines
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const d = Math.hypot(dx, dy)
          if (d < maxLinkDist) {
            const lineAlpha = (1 - d / maxLinkDist) * (isLight ? 0.14 : 0.22)
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = `rgba(${n.hue === 'cyan' ? cyanRgb : violetRgb}, ${lineAlpha.toFixed(3)})`
            ctx.lineWidth = 0.85
            ctx.stroke()
          }
        }

        // Connect to active cursor
        if (pointer.active) {
          const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y)
          if (pd < 185) {
            const pa = (1 - pd / 185) * (isLight ? 0.28 : 0.45)
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.strokeStyle = `rgba(${cyanRgb}, ${pa.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Draw expanding click shockwaves
      for (let w = waves.length - 1; w >= 0; w--) {
        const wave = waves[w]
        wave.radius += 7.5
        wave.alpha *= 0.945
        if (wave.radius >= wave.maxRadius || wave.alpha < 0.015) {
          waves.splice(w, 1)
          continue
        }
        ctx.beginPath()
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${wave.color}, ${wave.alpha.toFixed(3)})`
        ctx.lineWidth = 1.6
        ctx.stroke()
      }
    }

    draw()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('portfolio-click-wave', onClickWave)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Scroll-linked drifting ambient aurora orbs */}
      <motion.div
        style={{ y: orbOneY }}
        animate={{ scale: [1, 1.14, 1], opacity: theme === 'light' ? 0.34 : 0.24 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 top-[8%] h-[540px] w-[540px] rounded-full bg-[#35D9FF] blur-[150px]"
      />
      <motion.div
        style={{ y: orbTwoY }}
        animate={{ scale: [1.08, 0.96, 1.08], opacity: theme === 'light' ? 0.26 : 0.22 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-32 top-[38%] h-[580px] w-[580px] rounded-full bg-[#A879FF] blur-[165px]"
      />
      <motion.div
        style={{ x: orbThreeX }}
        animate={{ scale: [0.95, 1.12, 0.95], opacity: theme === 'light' ? 0.22 : 0.16 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 left-[28%] h-[480px] w-[480px] rounded-full bg-[#3B82F6] blur-[150px]"
      />

      {/* Scroll-driven architectural corner telemetry rings */}
      <motion.div
        style={{ rotate: ringRotate }}
        className={`absolute -bottom-44 -left-44 h-[440px] w-[440px] rounded-full border border-dashed transition-colors ${
          theme === 'light' ? 'border-sky-600/20' : 'border-[#35D9FF]/15'
        }`}
      />
      <motion.div
        style={{ rotate: ringRotateRev }}
        className={`absolute -right-36 -top-36 hidden h-[380px] w-[380px] rounded-full border border-dashed transition-colors md:block ${
          theme === 'light' ? 'border-violet-600/20' : 'border-[#A879FF]/15'
        }`}
      />

      {/* Interactive neural constellation canvas */}
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
