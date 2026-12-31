import { ArrowUp, ArrowUpRight, Phone } from 'lucide-react'
import { NAV_ITEMS, PERSONAL } from '../../data/personal'
import { SOCIAL_PROFILES } from '../../data/socialLinks'
import { PlatformIcon } from '../SocialLinks/SocialLinks'

const YEAR = new Date().getFullYear()

interface FooterProps {
  onNavigate: (href: string) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#06080F] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Wordmark + Back to top */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-12">
          <div>
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#35D9FF] uppercase">
              Portfolio · Digital Identity
            </span>
            <h2 className="mt-2 font-display text-[clamp(2.4rem,7.8vw,6.4rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[#F5F5F5]">
              {PERSONAL.displayName}
              <span className="text-gradient-accent">.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('#top')}
            aria-label="Back to top"
            data-cursor="TOP"
            className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/[0.16] bg-[#111827] text-[#F5F5F5] transition-all hover:border-transparent hover:bg-gradient-to-br hover:from-[#35D9FF] hover:to-[#A879FF] hover:text-[#080A12]"
          >
            <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Balanced 3-Column Footer Grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
              Quick Navigation
            </span>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="inline-flex items-center gap-2 text-sm text-[#D1D5DB] transition-colors hover:text-[#35D9FF]"
                  >
                    <span className="font-mono text-[10px] text-[#6B7280]">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
              Official Profiles
            </span>
            <ul className="mt-4 space-y-3">
              {SOCIAL_PROFILES.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#D1D5DB] transition-colors hover:text-[#35D9FF]"
                  >
                    <PlatformIcon id={p.id} className="h-4 w-4 text-[#A879FF]" />
                    <span>{p.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-[#6B7280] uppercase">
              Contact &amp; Education
            </span>
            <a
              href={PERSONAL.contact.phoneHref}
              className="mt-4 inline-flex items-center gap-2 font-display text-base font-semibold text-[#F5F5F5] transition-colors hover:text-[#35D9FF]"
            >
              <Phone className="h-4 w-4 text-[#35D9FF]" />
              <span>{PERSONAL.contact.phone}</span>
            </a>
            <a
              href={`mailto:${PERSONAL.contact.email}`}
              className="mt-2 block truncate text-sm text-[#35D9FF] hover:underline"
            >
              {PERSONAL.contact.email}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#999999]">
              {PERSONAL.education.institution}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] text-[#6B7280]">
          <p>
            &copy; {YEAR} {PERSONAL.displayName}. All rights reserved.
          </p>
          <p>React · TypeScript · Tailwind · GSAP · Framer Motion · Three.js</p>
        </div>
      </div>
    </footer>
  )
}
