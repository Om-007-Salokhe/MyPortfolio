import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, RotateCw, ShieldCheck } from 'lucide-react'
import { PERSONAL } from '../data/personal'
import { SOCIAL_PROFILES } from '../data/socialLinks'
import { PlatformIcon } from '../components/SocialLinks/SocialLinks'

const CARD_SKILLS = [
  { group: 'Languages', items: ['Python', 'C', 'C++', 'JavaScript', 'SQL'] },
  { group: 'AI / Data', items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'TensorFlow'] },
  { group: 'BI & Web', items: ['Power BI', 'Microsoft Fabric', 'Excel VBA', 'Flask', 'HTML / CSS'] },
  { group: 'Automation & CX', items: ['Selenium', 'Software Testing', 'NPS', 'CSAT', 'App Drop-off'] },
]

export default function Ability() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 })
  const [flipped, setFlipped] = useState(false)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = wrapRef.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const onLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 })

  return (
    <section
      id="ability"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#35D9FF]/[0.07] blur-[150px]"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Narrative */}
          <div className="space-y-6 lg:col-span-5" data-gsap="reveal">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#35D9FF] uppercase">
                03 / My Ability Card
              </span>
              <h2 className="mt-4 font-display text-[clamp(2.1rem,4.5vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.035em] text-[#F5F5F5]">
                Interactive 3D{' '}
                <span className="text-gradient-accent">Digital ID.</span>
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[#999999] sm:text-base">
              Hover to tilt the identity card in 3D space and click to flip between my portrait
              profile and technical capabilities, education, and official platform links.
            </p>

            <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
              {PERSONAL.allIdentities.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-white/[0.1] bg-[#111827]/80 px-3 py-1.5 font-mono text-[10.5px] text-[#E5E7EB]"
                >
                  {role}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#35D9FF]/45 bg-[#35D9FF]/10 px-5 py-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#35D9FF] uppercase transition-colors hover:bg-[#35D9FF] hover:text-[#080A12]"
            >
              <RotateCw className={`h-3.5 w-3.5 transition-transform duration-500 ${flipped ? 'rotate-180' : ''}`} />
              <span>{flipped ? 'View Front Portrait' : 'Flip to Skills & Profiles'}</span>
            </button>
          </div>

          {/* 3D Tilt + Flip ID Card */}
          <div className="flex justify-center lg:col-span-7" data-gsap="reveal">
            <div
              ref={wrapRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              className="perspective-1400 w-full max-w-[440px]"
            >
              <motion.div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                aria-label={
                  flipped
                    ? 'Ability card back showing skills and links. Press Enter or click to flip.'
                    : 'Ability card front showing OM SALOKHE photograph. Press Enter or click to flip.'
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setFlipped((f) => !f)
                  }
                }}
                data-cursor="FLIP"
                animate={{
                  rotateX: tilt.rx,
                  rotateY: (flipped ? 180 : 0) + tilt.ry,
                }}
                transition={{ type: 'spring', stiffness: 170, damping: 20, mass: 0.6 }}
                className="preserve-3d relative aspect-[1/1.34] w-full select-none outline-none sm:aspect-[1/1.24]"
              >
                {/* FRONT — REAL PHOTOGRAPH */}
                <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#35D9FF]/35 bg-gradient-to-br from-[#131C31] via-[#0B101D] to-[#080A12] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.68)] sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-65"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(53,217,255,0.22), rgba(168,121,255,0.12) 38%, transparent 64%)`,
                    }}
                  />
                  <div aria-hidden="true" className="card-holo-sheen pointer-events-none absolute inset-0 opacity-35" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#35D9FF] uppercase">
                      <ShieldCheck className="h-4 w-4" />
                      ID · 001
                    </span>
                    <div className="h-2.5 w-14 rounded-full border border-white/[0.18] bg-[#080A12]" />
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#A879FF] uppercase">
                      {PERSONAL.education.stage}
                    </span>
                  </div>

                  {/* Real Portrait Focal Area */}
                  <div className="relative z-10 my-auto flex flex-col items-center text-center">
                    <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-2xl border border-white/[0.2] bg-[#080A12] shadow-[0_0_45px_rgba(53,217,255,0.22)] sm:w-48">
                      <img
                        src={PERSONAL.profilePhoto.src}
                        alt={PERSONAL.profilePhoto.alt}
                        className="portrait-grade h-full w-full object-cover object-[50%_6%]"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold tracking-[0.04em] text-[#F5F5F5] sm:text-3xl">
                      {PERSONAL.displayName}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] text-gradient-accent uppercase">
                      Data Science · AI · Python · Automation
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-white/[0.1] pt-4">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#999999] uppercase">
                      <MapPin className="h-3.5 w-3.5 text-[#35D9FF]" />
                      Kolhapur, IN
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#F5F5F5] uppercase">
                      <RotateCw className="h-3 w-3 text-[#A879FF]" />
                      Click to flip
                    </span>
                  </div>
                </div>

                {/* BACK — SKILLS, EDUCATION & ALL 3 OFFICIAL PROFILES */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#A879FF]/45 bg-gradient-to-br from-[#12182A] via-[#0B0F1A] to-[#080A12] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.68)] sm:p-7"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.1] pb-4">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#A879FF] uppercase">
                        Technical Profile
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F5F5F5]">
                        {PERSONAL.displayName}
                      </h3>
                    </div>
                    <span className="rounded-md border border-[#35D9FF]/35 bg-[#35D9FF]/10 px-2.5 py-1 font-mono text-[10px] text-[#35D9FF]">
                      CORE STACK
                    </span>
                  </div>

                  <div className="my-auto space-y-3.5 py-3">
                    {CARD_SKILLS.map((g) => (
                      <div key={g.group}>
                        <span className="mb-1.5 block font-mono text-[9.5px] tracking-[0.18em] text-[#999999] uppercase">
                          {g.group}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {g.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md border border-white/[0.09] bg-[#111827] px-2.5 py-1 font-mono text-[10px] text-[#F5F5F5]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}

                    <div className="rounded-xl border border-white/[0.08] bg-[#080A12]/70 p-3">
                      <span className="block font-mono text-[9.5px] tracking-[0.16em] text-[#35D9FF] uppercase">
                        Direct &amp; Education
                      </span>
                      <p className="mt-1 text-xs leading-snug text-[#E5E7EB]">
                        {PERSONAL.education.institution}
                      </p>
                      <a
                        href={PERSONAL.contact.phoneHref}
                        onClick={(e) => e.stopPropagation()}
                        className="mt-1.5 inline-block font-mono text-[10.5px] font-semibold text-[#35D9FF] hover:underline"
                      >
                        {PERSONAL.contact.phone}
                      </a>
                    </div>
                  </div>

                  {/* All 3 Official Links */}
                  <div className="grid grid-cols-3 gap-2 border-t border-white/[0.1] pt-4">
                    {SOCIAL_PROFILES.map((profile) => (
                      <a
                        key={profile.id}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#111827] py-2.5 font-mono text-[10.5px] text-[#F5F5F5] transition-colors hover:border-[#35D9FF] hover:text-[#35D9FF]"
                      >
                        <PlatformIcon id={profile.id} className="h-3.5 w-3.5" />
                        <span>{profile.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
