import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { PERSONAL } from '../data/personal'
import { ALL_TICKER_SKILLS } from '../data/skills'
import { SOCIAL_MAP } from '../data/socialLinks'
import type { ThemeMode } from '../hooks/useTheme'
import AmbientScene from '../components/AmbientScene/AmbientScene'
import MagneticButton from '../components/MagneticButton/MagneticButton'
import { GitHubIcon, SocialLinks } from '../components/SocialLinks/SocialLinks'

interface HeroProps {
  ready: boolean
  theme: ThemeMode
  onNavigate: (href: string) => void
}

export default function Hero({ ready, theme, onNavigate }: HeroProps) {
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % PERSONAL.rotatingRoles.length)
    }, 2800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28"
    >
      {/* Interactive Three.js cyan-violet wave field */}
      <AmbientScene theme={theme} />

      {/* Controlled atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 z-0 h-[500px] w-[500px] rounded-full bg-[#35D9FF]/[0.09] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 z-0 h-[540px] w-[540px] rounded-full bg-[#A879FF]/[0.12] blur-[150px]"
      />

      {/* Split-Screen Hero Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-5 py-6 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* LEFT SIDE (~55%): Identity, Statement, CTAs, Social Links */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          {/* Availability Beacon */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#35D9FF]/30 bg-[#111827]/80 px-4 py-2 backdrop-blur-md">
              <span className="animate-beacon h-2 w-2 rounded-full bg-[#35D9FF]" />
              <span className="font-mono text-[11px] tracking-[0.12em] text-[#F5F5F5] uppercase">
                {PERSONAL.availability.label}
              </span>
            </div>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-[#999999] uppercase sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-[#A879FF]" />
              Kolhapur, IN
            </span>
          </motion.div>

          {/* Greeting + Display Name */}
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '105%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : {}}
              transition={{ duration: 0.72, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-sm font-medium tracking-[0.26em] text-[#35D9FF] uppercase sm:text-base"
            >
              {PERSONAL.heroGreeting}
            </motion.p>
          </div>

          <div className="mt-2 overflow-hidden">
            <motion.h1
              initial={{ y: '105%', opacity: 0 }}
              animate={ready ? { y: '0%', opacity: 1 } : {}}
              transition={{ duration: 0.82, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.8rem,6.8vw,6.2rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#F5F5F5]"
            >
              {PERSONAL.displayName}
              <span className="text-gradient-accent">.</span>
            </motion.h1>
          </div>

          {/* Core Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.72, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl font-display text-[clamp(1.35rem,2.6vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[#E5E7EB]"
          >
            I build <span className="text-gradient-accent font-semibold">intelligent solutions</span>{' '}
            through code, data and AI.
          </motion.p>

          {/* Animated Rotating Roles */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.34 }}
            className="mt-6 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#111827]/65 px-4 py-2.5 backdrop-blur-md"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#999999] uppercase">
              Role
            </span>
            <span className="h-4 w-px bg-white/[0.14]" />
            <div className="relative h-6 w-[235px] overflow-hidden sm:w-[270px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PERSONAL.rotatingRoles[roleIdx]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 font-mono text-sm font-medium text-[#35D9FF]"
                >
                  {PERSONAL.rotatingRoles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.68, delay: 0.4 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[#999999] sm:text-base"
          >
            {PERSONAL.heroSubtext}
          </motion.p>

          {/* Primary CTAs + Prominent GitHub Button */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('#projects')
              }}
              cursorLabel="WORK"
              className="group rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-7 py-3.5 font-display text-sm font-bold text-[#080A12] shadow-[0_0_32px_rgba(53,217,255,0.28)] transition-opacity hover:opacity-92"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('#contact')
              }}
              cursorLabel="TALK"
              className="rounded-full border border-white/[0.18] bg-[#111827]/75 px-7 py-3.5 font-display text-sm font-medium text-[#F5F5F5] backdrop-blur-md transition-colors hover:border-[#A879FF] hover:text-[#A879FF]"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>

            <MagneticButton
              href={SOCIAL_MAP.github.url}
              target="_blank"
              rel="noopener noreferrer"
              cursorLabel="CODE"
              className="rounded-full border border-[#35D9FF]/35 bg-[#35D9FF]/10 px-5 py-3.5 font-mono text-xs font-semibold text-[#35D9FF] transition-colors hover:bg-[#35D9FF] hover:text-[#080A12]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </MagneticButton>
          </motion.div>

          {/* Official Social Icons Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.54 }}
            className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#777777] uppercase">
              Connect
            </span>
            <SocialLinks variant="icons" />
            <a
              href={PERSONAL.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111827]/70 px-3.5 py-2 font-mono text-[11px] text-[#E5E7EB] backdrop-blur-md transition-colors hover:border-[#35D9FF] hover:text-[#35D9FF]"
            >
              <Phone className="h-3.5 w-3.5 text-[#35D9FF]" />
              <span>{PERSONAL.contact.phone}</span>
            </a>
          </motion.div>
        </div>

        {/* RIGHT SIDE (~45%): Om Salokhe's REAL Professional Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="animate-float-slow relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[440px]">
            {/* Decorative outer dashed orbital ring (perimeter only, never covers face) */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute -inset-6 -z-10 rounded-full border border-dashed border-[#35D9FF]/25"
            />
            {/* Ambient cyan + violet halo directly behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-10 rounded-[36px] bg-gradient-to-tr from-[#35D9FF]/30 via-transparent to-[#A879FF]/35 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-[2px] -z-10 rounded-[30px] bg-gradient-to-br from-[#35D9FF]/75 via-white/[0.18] to-[#A879FF]/75 opacity-85"
            />

            {/* Sharp, Unaltered Real Portrait Frame */}
            <div className="relative overflow-hidden rounded-[28px] bg-[#0E1320] shadow-[0_32px_90px_rgba(0,0,0,0.68)]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={PERSONAL.profilePhoto.src}
                  alt={PERSONAL.profilePhoto.alt}
                  className="portrait-grade h-full w-full object-cover object-[50%_6%]"
                  loading="eager"
                />
              </div>

              {/* Subtle bottom vignette to blend seamlessly into dark UI without touching face */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080A12]/90 via-[#080A12]/35 to-transparent"
              />

              {/* Subtle futuristic cyan/violet edge rim tint (perimeter only) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/15"
              />

              {/* Compact identity tag anchored at bottom edge */}
              <div className="portrait-overlay-tag absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.14] bg-[#080A12]/72 px-4 py-3 backdrop-blur-xl">
                <div>
                  <span className="block font-display text-sm font-bold tracking-[0.04em] text-[#F5F5F5]">
                    {PERSONAL.displayName}
                  </span>
                  <span className="block font-mono text-[10px] tracking-[0.12em] text-[#35D9FF] uppercase">
                    Data Science · AI · Python
                  </span>
                </div>
                <span className="rounded-full border border-[#A879FF]/40 bg-[#A879FF]/15 px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[#D8C2FF] uppercase">
                  Final Year
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Hint & Kinetic Skills Ribbon */}
      <div className="relative z-10 mt-10">
        <div className="mx-auto mb-4 flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#expertise"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('#expertise')
            }}
            data-cursor="SCROLL"
            className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#999999] uppercase transition-colors hover:text-[#35D9FF]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.15] transition-colors group-hover:border-[#35D9FF]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
            <span>Scroll to explore skill doors</span>
          </a>

          <span className="hidden font-mono text-[11px] tracking-[0.14em] text-[#777777] uppercase sm:inline">
            {PERSONAL.education.program}
          </span>
        </div>

        <div className="overflow-hidden border-y border-white/[0.08] bg-[#0B0F1A]/85 py-3 backdrop-blur-sm">
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
            {[...ALL_TICKER_SKILLS, ...ALL_TICKER_SKILLS].map((skill, idx) => (
              <span
                key={`${skill}-${idx}`}
                className="flex items-center gap-8 font-mono text-[11px] tracking-[0.16em] text-[#999999] uppercase"
              >
                <span className="transition-colors hover:text-[#F5F5F5]">{skill}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${idx % 2 === 0 ? 'bg-[#35D9FF]' : 'bg-[#A879FF]'}`}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
