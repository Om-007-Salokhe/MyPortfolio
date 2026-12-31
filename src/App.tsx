import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Preloader from './components/Preloader/Preloader'
import CustomCursor from './components/CustomCursor/CustomCursor'
import Navbar from './components/Navbar/Navbar'
import ThemeBulb from './components/ThemeBulb/ThemeBulb'
import ClickPulse from './components/ClickPulse/ClickPulse'
import LivingBackground from './components/LivingBackground/LivingBackground'
import SectionRail from './components/SectionRail/SectionRail'
import { NavWarpOverlay, ThemeWaveOverlay } from './components/ClickPulse/TransitionEffects'
import { useTheme } from './hooks/useTheme'
import Hero from './sections/Hero'
import Expertise from './sections/Expertise'
import Story from './sections/Story'
import Ability from './sections/Ability'
import Projects from './sections/Projects'
import SkillsAndCX from './sections/SkillsAndCX'
import Certifications from './sections/Certifications'
import CodingProfiles from './sections/CodingProfiles'
import Contact from './sections/Contact'
import Footer from './components/Footer/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const [themePulseKey, setThemePulseKey] = useState(0)
  const [navWarp, setNavWarp] = useState({ key: 0, label: '' })
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!loaded) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]')
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40, scale: 0.985, filter: 'blur(6px)' },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: 'blur(0px)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        )
      })

      // Subtle scroll-linked parallax drift on major section headings
      const sections = gsap.utils.toArray<HTMLElement>('main section[id]:not(#top)')
      sections.forEach((section) => {
        const heading = section.querySelector('h2')
        if (!heading) return
        gsap.fromTo(
          heading,
          { y: 18 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        )
      })
    })

    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [loaded])

  const handleLoadComplete = useCallback(() => setLoaded(true), [])

  const handleToggleTheme = useCallback(() => {
    toggleTheme()
    setThemePulseKey((k) => k + 1)
  }, [toggleTheme])

  const handleNavigate = useCallback((href: string) => {
    const labelMap: Record<string, string> = {
      '#top': 'Back to Top',
      '#expertise': 'Skill Doors',
      '#story': 'My Story',
      '#ability': '3D Ability Card',
      '#projects': 'Selected Projects',
      '#skills-cx': 'Skills & CX Analytics',
      '#certifications': 'Certifications',
      '#profiles': 'Coding Profiles',
      '#contact': 'Contact & Collaborate',
    }
    setNavWarp((prev) => ({ key: prev.key + 1, label: labelMap[href] || 'Navigating' }))

    if (href === '#top') {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.05 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.querySelector(href)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -64, duration: 1.0 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080A12] text-[#F5F5F5]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#35D9FF] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-[#080A12]"
        >
          Skip to main content
        </a>

        <div className="grain-overlay" aria-hidden="true" />
        <LivingBackground theme={theme} />
        <CustomCursor />
        <ClickPulse />
        <ThemeWaveOverlay pulseKey={themePulseKey} theme={theme} />
        <NavWarpOverlay warpKey={navWarp.key} label={navWarp.label} />
        {!loaded && <Preloader onComplete={handleLoadComplete} />}
        <Navbar onNavigate={handleNavigate} />
        <SectionRail onNavigate={handleNavigate} />
        <ThemeBulb theme={theme} onToggle={handleToggleTheme} />

        <main id="main-content" className="cyber-grid relative z-10">
          <Hero ready={loaded} theme={theme} onNavigate={handleNavigate} />
          <Expertise onNavigate={handleNavigate} />
          <Story />
          <Ability />
          <Projects />
          <SkillsAndCX />
          <Certifications />
          <CodingProfiles />
          <Contact />
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  )
}
