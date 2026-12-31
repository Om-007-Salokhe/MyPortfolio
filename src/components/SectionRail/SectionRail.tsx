import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_ITEMS } from '../../data/personal'

interface SectionRailProps {
  onNavigate: (href: string) => void
}

/**
 * SectionRail — Sleek vertical scroll-linked navigation rail along the left edge (desktop).
 * Highlights the active section dynamically and lets visitors jump with one click.
 */
export default function SectionRail({ onNavigate }: SectionRailProps) {
  const [active, setActive] = useState('#top')

  useEffect(() => {
    const items = [{ href: '#top' }, ...NAV_ITEMS]
    const onScroll = () => {
      let current = '#top'
      for (const item of items) {
        const el = document.getElementById(item.href.slice(1))
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= window.innerHeight * 0.42 && r.bottom >= window.innerHeight * 0.16) {
          current = item.href
        }
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const railItems = [{ index: '00', label: 'Hero', href: '#top' }, ...NAV_ITEMS]

  return (
    <aside
      aria-label="Section quick-jump rail"
      className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 2xl:flex"
    >
      {railItems.map((item) => {
        const isActive = active === item.href
        return (
          <button
            key={item.href}
            type="button"
            onClick={() => onNavigate(item.href)}
            data-cursor={item.index}
            aria-label={`Jump to ${item.label}`}
            className="no-shimmer group flex items-center gap-2.5 text-left focus-visible:outline-none"
          >
            <motion.span
              animate={{
                width: isActive ? 26 : 8,
                opacity: isActive ? 1 : 0.45,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`block h-1.5 rounded-full transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-[#35D9FF] to-[#A879FF] shadow-[0_0_12px_rgba(53,217,255,0.65)]'
                  : 'bg-[#94A3B8] group-hover:bg-[#35D9FF]'
              }`}
            />
            <span
              className={`pointer-events-none font-mono text-[9.5px] tracking-[0.14em] uppercase transition-all ${
                isActive
                  ? 'translate-x-0 text-[#35D9FF] opacity-100'
                  : '-translate-x-1 text-[#999999] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </aside>
  )
}
