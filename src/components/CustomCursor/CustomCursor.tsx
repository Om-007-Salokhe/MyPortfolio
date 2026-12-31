import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false
    return (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
  })
  const [state, setState] = useState({
    visible: false,
    hovering: false,
    pressed: false,
    label: '',
  })

  useEffect(() => {
    if (!enabled) return
    document.body.classList.add('custom-cursor-active')

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: mouse.x, y: mouse.y }
    let rafId = 0
    let visible = false

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!visible) {
        visible = true
        ring.x = mouse.x
        ring.y = mouse.y
      }

      const target = e.target as HTMLElement | null
      const labeled = target?.closest?.('[data-cursor]')
      const interactive = target?.closest?.('a, button, [role="button"], input, textarea, select')
      const nextLabel = labeled?.getAttribute('data-cursor') || ''

      setState((prev) => {
        const nextHover = Boolean(interactive || nextLabel)
        if (prev.visible && prev.hovering === nextHover && prev.label === nextLabel) return prev
        return { ...prev, visible: true, hovering: nextHover, label: nextLabel }
      })
    }

    const onLeave = () => {
      visible = false
      setState((prev) => ({ ...prev, visible: false, hovering: false, label: '' }))
    }
    const onDown = () => setState((prev) => ({ ...prev, pressed: true }))
    const onUp = () => setState((prev) => ({ ...prev, pressed: false }))

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.16
      ring.y += (mouse.y - ring.y) * 0.16
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      document.body.classList.remove('custom-cursor-active')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  const hasLabel = Boolean(state.label)
  const size = hasLabel ? 82 : state.hovering ? 48 : 30

  return (
    <div className="pointer-events-none fixed inset-0 z-[130]" aria-hidden="true">
      <div
        ref={ringRef}
        style={{
          width: size,
          height: size,
          opacity: state.visible ? 1 : 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          transition:
            'width 0.28s cubic-bezier(0.22,1,0.36,1), height 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.24s ease, background-color 0.24s ease, border-color 0.24s ease',
        }}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border ${
          hasLabel
            ? 'border-[#35D9FF] bg-gradient-to-br from-[#35D9FF] to-[#A879FF] text-[#080A12]'
            : state.hovering
              ? 'border-[#35D9FF]/80 bg-[#35D9FF]/10'
              : 'border-[#F5F5F5]/35 bg-transparent'
        } ${state.pressed ? 'scale-90' : 'scale-100'}`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase">
            {state.label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        style={{
          opacity: state.visible && !hasLabel ? 1 : 0,
          transform: 'translate3d(-100px, -100px, 0) translate(-50%, -50%)',
          transition: 'opacity 0.2s ease',
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#35D9FF]"
      />
    </div>
  )
}
