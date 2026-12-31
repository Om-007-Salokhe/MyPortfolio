import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, PERSONAL } from '../../data/personal'
import MagneticButton from '../MagneticButton/MagneticButton'

interface NavbarProps {
  onNavigate: (href: string) => void
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      let current = ''
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.href.slice(1))
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= window.innerHeight * 0.38 && r.bottom >= window.innerHeight * 0.2) {
          current = item.href
        }
      }
      setActiveHref(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleLink = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#080A12]/80 py-3 backdrop-blur-xl'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Scroll Progress Beam */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-[#35D9FF] via-[#8EB6FF] to-[#A879FF]"
        />

        {/* Extra right padding reserves clean breathing room for the hanging pull-rope bulb */}
        <div className="mx-auto flex max-w-[1440px] items-center justify-between pl-5 pr-20 sm:pl-8 sm:pr-24 lg:pl-12 lg:pr-28">
          {/* Monogram & Wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLink(e, '#top')}
            data-cursor="HOME"
            className="group flex items-center gap-3"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#35D9FF]/40 bg-[#111827] font-display text-sm font-bold text-[#F5F5F5] shadow-[0_0_20px_rgba(53,217,255,0.18)] transition-all group-hover:border-[#35D9FF] group-hover:bg-gradient-to-br group-hover:from-[#35D9FF] group-hover:to-[#A879FF] group-hover:text-[#080A12]">
              {PERSONAL.monogram}
            </span>
            <div className="hidden sm:block">
              <span className="block font-display text-sm font-bold tracking-[0.06em] text-[#F5F5F5]">
                {PERSONAL.displayName}
              </span>
              <span className="block font-mono text-[10px] tracking-[0.14em] text-[#999999] uppercase">
                AI · Data · Automation
              </span>
            </div>
          </a>

          {/* Desktop Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.09] bg-[#111827]/70 p-1.5 backdrop-blur-lg xl:flex"
          >
            {NAV_ITEMS.slice(0, 6).map((item) => {
              const active = activeHref === item.href
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors ${
                    active ? 'text-[#080A12] font-semibold' : 'text-[#999999] hover:text-[#F5F5F5]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF]"
                    />
                  )}
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <MagneticButton
              href="#contact"
              onClick={(e) => handleLink(e, '#contact')}
              cursorLabel="CHAT"
              className="hidden rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-5 py-2 font-mono text-[11px] font-bold tracking-[0.1em] text-[#080A12] uppercase transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#111827]/80 text-[#F5F5F5] transition-colors hover:border-[#35D9FF] hover:text-[#35D9FF] xl:hidden"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#080A12] px-6 pb-10 pt-24 xl:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-white/[0.08]">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLink(e, item.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.04 }}
                  className="group flex items-center justify-between py-4"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#35D9FF]">{item.index}</span>
                    <span className="font-display text-2xl font-semibold text-[#F5F5F5] transition-colors group-hover:text-[#35D9FF]">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#999999] transition-colors group-hover:text-[#A879FF]" />
                </motion.a>
              ))}
            </nav>

            <div className="border-t border-white/[0.08] pt-5">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#35D9FF] uppercase">
                <span className="animate-beacon h-2 w-2 rounded-full bg-[#35D9FF]" />
                <span>{PERSONAL.availability.label}</span>
              </div>
              <p className="mt-2 text-xs text-[#999999]">{PERSONAL.education.institution}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
