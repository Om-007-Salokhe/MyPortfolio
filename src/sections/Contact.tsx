import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { CONTACT_PURPOSES, PERSONAL } from '../data/personal'
import { SocialLinks } from '../components/SocialLinks/SocialLinks'
import MagneticButton from '../components/MagneticButton/MagneticButton'

const INITIAL = {
  fullName: '',
  email: '',
  purpose: CONTACT_PURPOSES[0] as string,
  subject: '',
  message: '',
  website: '', // honeypot spam trap
}

const STEPS = [
  { id: 1, label: 'Identity', title: 'Tell me who you are' },
  { id: 2, label: 'Purpose', title: 'How can we work together?' },
  { id: 3, label: 'Message', title: 'Share your idea or opportunity' },
]

export default function Contact() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(INITIAL)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [mode, setMode] = useState<'endpoint' | 'draft'>('draft')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [copiedDraft, setCopiedDraft] = useState(false)

  const update = (key: keyof typeof INITIAL, val: string) => {
    setForm((p) => ({ ...p, [key]: val }))
    if (error) setError('')
  }

  const validate = (s: number) => {
    if (s === 1) {
      if (!form.fullName.trim()) return 'Please enter your full name.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return 'Please enter a valid email address.'
      }
    }
    if (s === 2) {
      if (!form.purpose.trim()) return 'Please select a contact purpose.'
      if (!form.subject.trim()) return 'Please add a brief subject line.'
    }
    if (s === 3) {
      if (form.message.trim().length < 10) {
        return 'Please write at least 10 characters in your message.'
      }
    }
    return ''
  }

  const next = () => {
    const err = validate(step)
    if (err) return setError(err)
    setStep((s) => Math.min(3, s + 1))
  }

  const back = () => {
    setError('')
    setStep((s) => Math.max(1, s - 1))
  }

  const mailtoHref = () => {
    const subject = encodeURIComponent(`[${form.purpose}] ${form.subject}`)
    const body = encodeURIComponent(
      `Hi Om,\n\n${form.message}\n\nBest regards,\n${form.fullName}\n${form.email}`
    )
    return `mailto:${PERSONAL.contact.email}?subject=${subject}&body=${body}`
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Silent honeypot protection
    if (form.website.trim() !== '') return

    const err = validate(3)
    if (err) return setError(err)

    setSubmitting(true)
    setError('')

    if (PERSONAL.contact.endpoint) {
      try {
        const res = await fetch(PERSONAL.contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.fullName,
            email: form.email,
            purpose: form.purpose,
            subject: form.subject,
            message: form.message,
          }),
        })
        if (!res.ok) throw new Error('Form endpoint rejected submission')
        setMode('endpoint')
        setSubmitted(true)
      } catch {
        setError('Could not deliver via configured service. Please use the email draft or copy button below.')
        setMode('draft')
        setSubmitted(true)
      } finally {
        setSubmitting(false)
      }
      return
    }

    setMode('draft')
    setSubmitted(true)
    setSubmitting(false)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      // safe noop
    }
  }

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.contact.phone)
      setCopiedPhone(true)
      window.setTimeout(() => setCopiedPhone(false), 2000)
    } catch {
      // safe noop
    }
  }

  const copyDraft = async () => {
    const txt = `To: ${PERSONAL.contact.email}\nPurpose: ${form.purpose}\nSubject: ${form.subject}\nFrom: ${form.fullName} <${form.email}>\n\n${form.message}`
    try {
      await navigator.clipboard.writeText(txt)
      setCopiedDraft(true)
      window.setTimeout(() => setCopiedDraft(false), 2000)
    } catch {
      // safe noop
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-1/2 h-[480px] w-[560px] -translate-y-1/2 rounded-full bg-[#A879FF]/[0.08] blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Actual Photograph + Headline + Direct Channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5" data-gsap="reveal">
            <div className="space-y-6">
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#35D9FF] uppercase">
                08 / Contact &amp; Collaboration
              </span>

              {/* Smaller Real Photograph beside headline */}
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#35D9FF]/45 bg-[#111827] shadow-[0_0_28px_rgba(53,217,255,0.18)] sm:h-24 sm:w-24">
                  <img
                    src={PERSONAL.profilePhoto.src}
                    alt={PERSONAL.profilePhoto.alt}
                    className="portrait-grade h-full w-full object-cover object-[50%_6%]"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="block font-display text-lg font-bold text-[#F5F5F5]">
                    {PERSONAL.displayName}
                  </span>
                  <span className="block font-mono text-[10.5px] text-[#35D9FF]">
                    Available for Opportunities
                  </span>
                </div>
              </div>

              <h2 className="font-display text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F5F5F5]">
                {PERSONAL.contact.headline}
              </h2>

              <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-base">
                Whether you&apos;re hiring for Data Science, Python, AI/ML, or Automation Testing —
                or planning a freelance build — drop a note through the multi-step form.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Direct Phone Number */}
              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[#35D9FF]/50">
                <a href={PERSONAL.contact.phoneHref} className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#35D9FF]/20 to-[#A879FF]/20 text-[#35D9FF]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-[#999999] uppercase">
                      Phone / Call
                    </span>
                    <span className="block truncate font-display text-base font-semibold text-[#F5F5F5]">
                      {PERSONAL.contact.phone}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyPhone}
                  aria-label="Copy phone number"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-[#999999] hover:border-[#35D9FF] hover:text-[#35D9FF]"
                >
                  {copiedPhone ? <Check className="h-4 w-4 text-[#35D9FF]" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              {/* Direct Email */}
              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[#A879FF]/50">
                <a href={`mailto:${PERSONAL.contact.email}`} className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#35D9FF]/12 text-[#35D9FF]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-[#999999] uppercase">
                      Email {PERSONAL.contact.isPlaceholderEmail ? '(Placeholder)' : ''}
                    </span>
                    <span className="block truncate font-display text-sm font-medium text-[#F5F5F5]">
                      {PERSONAL.contact.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-[#999999] hover:border-[#35D9FF] hover:text-[#35D9FF]"
                >
                  {copiedEmail ? <Check className="h-4 w-4 text-[#35D9FF]" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#777777] uppercase">
                  Profiles
                </span>
                <SocialLinks variant="pills" showLabels />
              </div>
            </div>
          </div>

          {/* RIGHT: Multi-Step Contact Form */}
          <div className="lg:col-span-7" data-gsap="reveal">
            <div className="glass-panel rounded-3xl p-6 sm:p-10">
              {!submitted ? (
                <form onSubmit={submit} noValidate>
                  {/* Honeypot spam field (hidden from real users) */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update('website', e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Progress Indicator */}
                  <div className="mb-8 flex items-center gap-2">
                    {STEPS.map((s, idx) => {
                      const active = step === s.id
                      const done = step > s.id
                      return (
                        <div key={s.id} className="flex flex-1 items-center gap-2">
                          <button
                            type="button"
                            disabled={s.id > step}
                            onClick={() => s.id < step && setStep(s.id)}
                            className={`flex items-center gap-2 ${
                              active ? 'text-[#35D9FF]' : done ? 'text-[#F5F5F5]' : 'text-[#6B7280]'
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold ${
                                active
                                  ? 'border-transparent bg-gradient-to-br from-[#35D9FF] to-[#A879FF] text-[#080A12]'
                                  : done
                                    ? 'border-[#35D9FF] bg-[#35D9FF]/15 text-[#35D9FF]'
                                    : 'border-white/[0.14] bg-[#080A12] text-[#6B7280]'
                              }`}
                            >
                              {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                            </span>
                            <span className="hidden font-mono text-[10.5px] tracking-[0.14em] uppercase sm:inline">
                              {s.label}
                            </span>
                          </button>
                          {idx < STEPS.length - 1 && (
                            <div className="h-px flex-1 bg-white/[0.1]">
                              <div
                                className="h-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] transition-all duration-300"
                                style={{ width: step > s.id ? '100%' : '0%' }}
                              />
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {/* Step Panels */}
                  <div className="min-h-[265px]">
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="s1"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-5"
                        >
                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] text-[#999999] uppercase">
                              Step 01 / 03
                            </span>
                            <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                              {STEPS[0].title}
                            </h3>
                          </div>
                          <div>
                            <label htmlFor="c-name" className="mb-2 block font-mono text-[11px] text-[#D1D5DB] uppercase">
                              Full Name
                            </label>
                            <input
                              id="c-name"
                              type="text"
                              autoComplete="name"
                              value={form.fullName}
                              onChange={(e) => update('fullName', e.target.value)}
                              placeholder="Your full name"
                              className="w-full rounded-xl border border-white/[0.12] bg-[#080A12]/80 px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] focus:border-[#35D9FF] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label htmlFor="c-email" className="mb-2 block font-mono text-[11px] text-[#D1D5DB] uppercase">
                              Email Address
                            </label>
                            <input
                              id="c-email"
                              type="email"
                              autoComplete="email"
                              value={form.email}
                              onChange={(e) => update('email', e.target.value)}
                              placeholder="you@company.com"
                              className="w-full rounded-xl border border-white/[0.12] bg-[#080A12]/80 px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] focus:border-[#35D9FF] focus:outline-none"
                            />
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="s2"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-5"
                        >
                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] text-[#999999] uppercase">
                              Step 02 / 03
                            </span>
                            <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                              {STEPS[1].title}
                            </h3>
                          </div>
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {CONTACT_PURPOSES.map((purpose) => {
                              const active = form.purpose === purpose
                              return (
                                <button
                                  key={purpose}
                                  type="button"
                                  onClick={() => update('purpose', purpose)}
                                  className={`rounded-xl border p-3.5 text-left text-sm transition-all ${
                                    active
                                      ? 'border-[#35D9FF] bg-[#35D9FF]/12 font-medium text-[#35D9FF]'
                                      : 'border-white/[0.1] bg-[#080A12]/70 text-[#D1D5DB] hover:border-white/[0.25]'
                                  }`}
                                >
                                  {purpose}
                                </button>
                              )
                            })}
                          </div>
                          <div>
                            <label htmlFor="c-subject" className="mb-2 block font-mono text-[11px] text-[#D1D5DB] uppercase">
                              Subject
                            </label>
                            <input
                              id="c-subject"
                              type="text"
                              value={form.subject}
                              onChange={(e) => update('subject', e.target.value)}
                              placeholder="e.g., Data Science Internship / Web Automation Project"
                              className="w-full rounded-xl border border-white/[0.12] bg-[#080A12]/80 px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] focus:border-[#35D9FF] focus:outline-none"
                            />
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="s3"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -18 }}
                          transition={{ duration: 0.28 }}
                          className="space-y-5"
                        >
                          <div>
                            <span className="font-mono text-[10px] tracking-[0.2em] text-[#999999] uppercase">
                              Step 03 / 03
                            </span>
                            <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                              {STEPS[2].title}
                            </h3>
                          </div>
                          <div>
                            <label htmlFor="c-message" className="mb-2 block font-mono text-[11px] text-[#D1D5DB] uppercase">
                              Message
                            </label>
                            <textarea
                              id="c-message"
                              rows={5}
                              value={form.message}
                              onChange={(e) => update('message', e.target.value)}
                              placeholder="Share project goals, role details, or timeline..."
                              className="w-full resize-none rounded-xl border border-white/[0.12] bg-[#080A12]/80 px-4 py-3.5 text-sm text-[#F5F5F5] placeholder-[#6B7280] focus:border-[#35D9FF] focus:outline-none"
                            />
                          </div>
                          <div className="rounded-xl border border-white/[0.08] bg-[#080A12]/70 px-4 py-2.5 font-mono text-[11px] text-[#999999]">
                            {form.fullName} · {form.purpose} ·{' '}
                            <span className="text-[#35D9FF]">{form.subject}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={back}
                        className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-5 py-3 font-mono text-[11px] text-[#F5F5F5] uppercase hover:border-[#35D9FF] hover:text-[#35D9FF]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Back
                      </button>
                    ) : (
                      <span className="font-mono text-[10.5px] text-[#777777]">
                        Spam-protected · Quick 3 steps
                      </span>
                    )}

                    {step < 3 ? (
                      <MagneticButton
                        type="button"
                        onClick={next}
                        cursorLabel="NEXT"
                        className="rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-7 py-3 font-mono text-[11px] font-bold tracking-[0.1em] text-[#080A12] uppercase"
                      >
                        <span>Continue</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </MagneticButton>
                    ) : (
                      <MagneticButton
                        type="submit"
                        disabled={submitting}
                        cursorLabel="SEND"
                        className="rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-7 py-3 font-mono text-[11px] font-bold tracking-[0.1em] text-[#080A12] uppercase disabled:opacity-60"
                      >
                        <span>{submitting ? 'Submitting…' : 'Send Message'}</span>
                        <Send className="h-3.5 w-3.5" />
                      </MagneticButton>
                    )}
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[340px] flex-col items-start justify-center space-y-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#35D9FF] to-[#A879FF] text-[#080A12]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                      {mode === 'endpoint'
                        ? 'Message received — thank you!'
                        : 'Email draft ready to send.'}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#999999]">
                      {mode === 'endpoint'
                        ? 'Your message has been delivered via the configured contact form service.'
                        : `Set VITE_CONTACT_ENDPOINT in .env to enable direct inbox notifications (e.g., Formspree / Web3Forms). Until then, click below to open your formatted draft for ${PERSONAL.contact.email} or copy it directly.`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={mailtoHref()}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-6 py-3 font-mono text-xs font-bold text-[#080A12] uppercase"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email App
                    </a>
                    <button
                      type="button"
                      onClick={copyDraft}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] px-6 py-3 font-mono text-xs text-[#F5F5F5] uppercase hover:border-[#35D9FF] hover:text-[#35D9FF]"
                    >
                      {copiedDraft ? <Check className="h-4 w-4 text-[#35D9FF]" /> : <Copy className="h-4 w-4" />}
                      {copiedDraft ? 'Copied' : 'Copy Draft'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL)
                        setStep(1)
                        setSubmitted(false)
                      }}
                      className="px-4 py-3 font-mono text-xs text-[#999999] uppercase hover:text-[#F5F5F5]"
                    >
                      Send Another
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
