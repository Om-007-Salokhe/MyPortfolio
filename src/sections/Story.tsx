import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Award, Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import { PERSONAL } from '../data/personal'
import { EXPERIENCE_TIMELINE } from '../data/experience'

gsap.registerPlugin(ScrollTrigger)

const ICON_MAP = {
  education: GraduationCap,
  internship: Briefcase,
  achievement: Award,
  certification: Sparkles,
}

export default function Story() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const beamRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (beamRef.current && timelineRef.current) {
        gsap.fromTo(
          beamRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 70%',
              end: 'bottom 80%',
              scrub: 0.4,
            },
          }
        )
      }
    }, timelineRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="story"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-14" data-gsap="reveal">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#A879FF] uppercase">
            02 / My Story
          </span>
          <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
            Driven by data, code &amp;{' '}
            <span className="text-gradient-accent">purposeful engineering.</span>
          </h2>
        </div>

        {/* Dedicated Personal Introduction Layout with REAL Photograph */}
        <div className="mb-20 grid items-center gap-10 lg:grid-cols-12 lg:gap-12" data-gsap="reveal">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[380px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[28px] bg-gradient-to-tr from-[#A879FF]/25 via-transparent to-[#35D9FF]/25 blur-2xl"
              />
              <div className="overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#111827] shadow-2xl">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={PERSONAL.profilePhoto.src}
                    alt={PERSONAL.profilePhoto.alt}
                    className="portrait-grade h-full w-full object-cover object-[50%_6%]"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-white/[0.08] bg-[#0B101D] px-5 py-4">
                  <p className="font-display text-base font-bold text-[#F5F5F5]">
                    {PERSONAL.displayName}
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-[#35D9FF]">
                    {PERSONAL.education.program} · {PERSONAL.education.stage}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <p className="font-display text-2xl font-medium leading-snug text-[#F5F5F5] sm:text-3xl">
              {PERSONAL.heroStatement}
            </p>
            <p className="text-sm leading-relaxed text-[#999999] sm:text-base">
              I&apos;m a Final-Year Engineering student in Data Science at{' '}
              <span className="text-[#F5F5F5]">{PERSONAL.education.institution}</span>. My technical
              journey combines software engineering fundamentals with applied AI/ML, analytical BI
              tooling, and Python Selenium automation — focused on solving real problems clearly
              and reliably.
            </p>
            <p className="text-sm leading-relaxed text-[#999999] sm:text-base">
              Across academic builds, internships at Octazen Technology and AICTE TechSaksham,
              virtual experiences with Infosys Springboard and Deloitte Australia, and securing{' '}
              <span className="font-semibold text-[#35D9FF]">
                4th rank at the Gen-Next AI Hackathon
              </span>
              , I continue sharpening my craft for high-impact roles and meaningful freelance
              collaborations.
            </p>

            {/* Professional Interests */}
            <div className="border-t border-white/[0.08] pt-6">
              <span className="mb-3 block font-mono text-[10px] tracking-[0.22em] text-[#999999] uppercase">
                Professional Interests
              </span>
              <div className="flex flex-wrap gap-2">
                {PERSONAL.interests.map((interest, idx) => (
                  <span
                    key={interest}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] ${
                      idx % 2 === 0
                        ? 'border-[#35D9FF]/30 bg-[#35D9FF]/10 text-[#C8F4FF]'
                        : 'border-[#A879FF]/30 bg-[#A879FF]/10 text-[#E5D4FF]'
                    }`}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-5xl pt-4">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-white/[0.1] md:left-1/2 md:-translate-x-1/2"
          />
          <div
            ref={beamRef}
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#35D9FF] via-[#8EB6FF] to-[#A879FF] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-9 sm:space-y-12">
            {EXPERIENCE_TIMELINE.map((item, idx) => {
              const Icon = ICON_MAP[item.kind]
              const isLeft = idx % 2 === 0
              const isCyan = idx % 2 === 0

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 pl-14 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Node icon */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border md:left-1/2 ${
                      item.highlight
                        ? 'border-transparent bg-gradient-to-br from-[#35D9FF] to-[#A879FF] text-[#080A12] shadow-[0_0_24px_rgba(53,217,255,0.4)]'
                        : 'border-white/[0.16] bg-[#111827] text-[#35D9FF]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:pr-6 md:text-right'
                        : 'md:col-start-2 md:pl-6 md:text-left'
                    }
                  >
                    <div
                      className={`glass-panel rounded-2xl p-6 transition-all duration-300 sm:p-7 ${
                        item.highlight
                          ? 'border-[#35D9FF]/40 hover:border-[#35D9FF]'
                          : 'hover:border-[#A879FF]/45'
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span
                          className={`rounded-full border px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase ${
                            isCyan
                              ? 'border-[#35D9FF]/35 bg-[#35D9FF]/10 text-[#35D9FF]'
                              : 'border-[#A879FF]/35 bg-[#A879FF]/10 text-[#C4A6FF]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#999999] uppercase">
                          {item.periodLabel}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#35D9FF]/90">
                        {item.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                        {item.description}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap gap-1.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.08] bg-[#080A12]/80 px-2.5 py-1 font-mono text-[10px] text-[#D1D5DB]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={isLeft ? 'hidden md:block md:col-start-2' : 'hidden md:block md:col-start-1'} />
                </motion.article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
