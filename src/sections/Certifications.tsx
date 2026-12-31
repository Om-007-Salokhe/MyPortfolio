import { motion } from 'framer-motion'
import { Award, BadgeCheck, ExternalLink, Trophy } from 'lucide-react'
import { CERTIFICATIONS, HACKATHON_HIGHLIGHTS } from '../data/certifications'

export default function Certifications() {
  const [rankCard, selectedCard] = HACKATHON_HIGHLIGHTS

  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end" data-gsap="reveal">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#A879FF] uppercase">
              06 / Certifications &amp; Achievements
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
              Verified learning &amp;{' '}
              <span className="text-gradient-accent">hackathon recognition.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-base lg:col-span-5 lg:justify-self-end">
            Verified technical certifications spanning Power BI, Business Intelligence,
            Cybersecurity, Agile Scrum, and AI DevOps — plus Gen-Next AI Hackathon honors.
          </p>
        </div>

        {/* Hackathon Achievements Spotlight */}
        <div className="mb-10 grid gap-6 lg:grid-cols-12" data-gsap="reveal">
          <motion.article
            whileHover={{ y: -3 }}
            className="relative overflow-hidden rounded-3xl border border-[#35D9FF]/45 bg-gradient-to-br from-[#0D1E31] via-[#111827] to-[#080A12] p-8 sm:p-10 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-[#35D9FF]/15 blur-3xl"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#35D9FF] to-[#A879FF] text-[#080A12]">
                <Trophy className="h-7 w-7" />
              </div>
              <span className="rounded-full border border-[#35D9FF]/45 bg-[#35D9FF]/12 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.16em] text-[#35D9FF] uppercase">
                {rankCard.badge}
              </span>
            </div>

            <div className="relative z-10 mt-8">
              <div className="font-display text-[clamp(3.2rem,6vw,5rem)] font-bold leading-none text-gradient-accent">
                {rankCard.metric}
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                {rankCard.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#35D9FF]">{rankCard.subtitle}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D1D5DB]">
                {rankCard.description}
              </p>
            </div>
          </motion.article>

          <motion.article
            whileHover={{ y: -3 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-8 sm:p-10 lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A879FF]/40 bg-[#A879FF]/12 text-[#A879FF]">
                <Award className="h-6 w-6" />
              </div>
              <span className="rounded-full border border-[#A879FF]/40 bg-[#A879FF]/10 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#D8C2FF] uppercase">
                {selectedCard.badge}
              </span>
            </div>
            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold text-[#F5F5F5]">
                {selectedCard.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#A879FF]">{selectedCard.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                {selectedCard.description}
              </p>
            </div>
            <div className="mt-6 border-t border-white/[0.08] pt-4 font-mono text-[10.5px] tracking-[0.12em] text-[#777777] uppercase">
              Gen-Next AI Hackathon Track
            </div>
          </motion.article>
        </div>

        {/* Certification Gallery */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-gsap="reveal">
          {CERTIFICATIONS.map((cert, idx) => {
            const isCyan = cert.accent === 'cyan'
            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[#35D9FF]/45"
              >
                <div>
                  {cert.imageUrl ? (
                    <div className="mb-4 aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#080A12]">
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.1] bg-[#080A12]"
                        style={{ color: isCyan ? '#35D9FF' : '#A879FF' }}
                      >
                        <BadgeCheck className="h-5 w-5" />
                      </span>
                      <span
                        className="rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase"
                        style={{
                          borderColor: isCyan ? 'rgba(53,217,255,0.35)' : 'rgba(168,121,255,0.35)',
                          backgroundColor: isCyan ? 'rgba(53,217,255,0.08)' : 'rgba(168,121,255,0.08)',
                          color: isCyan ? '#35D9FF' : '#D8C2FF',
                        }}
                      >
                        {cert.category}
                      </span>
                    </div>
                  )}

                  <h3 className="font-display text-lg font-bold leading-snug text-[#F5F5F5] transition-colors group-hover:text-[#35D9FF]">
                    {cert.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#999999]">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-mono text-[10px] text-[#777777]">{cert.issuerNote}</span>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#35D9FF] hover:underline"
                    >
                      Verify
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
