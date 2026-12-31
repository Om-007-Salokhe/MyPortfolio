import { SOCIAL_PROFILES, type SocialPlatformId } from '../../data/socialLinks'

export function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

export function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

export function LeetCodeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.1 6.2 12.7 2.8a1.6 1.6 0 0 0-2.3 0L4.1 9.1a4 4 0 0 0 0 5.7l6.3 6.3a1.6 1.6 0 0 0 2.3 0l3.4-3.4" />
      <path d="M11.5 12h9" />
      <path d="M14.5 9.2 11.7 12l2.8 2.8" />
    </svg>
  )
}

export function PlatformIcon({ id, className = 'h-4 w-4' }: { id: SocialPlatformId; className?: string }) {
  if (id === 'github') return <GitHubIcon className={className} />
  if (id === 'linkedin') return <LinkedInIcon className={className} />
  return <LeetCodeIcon className={className} />
}

interface SocialLinksProps {
  variant?: 'pills' | 'icons'
  className?: string
  showLabels?: boolean
}

export function SocialLinks({
  variant = 'icons',
  className = '',
  showLabels = false,
}: SocialLinksProps) {
  if (variant === 'pills') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {SOCIAL_PROFILES.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Om Salokhe on ${profile.name}`}
            data-cursor="VISIT"
            className="group inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#111827]/70 px-4 py-2 font-mono text-[11px] tracking-[0.08em] text-[#E5E7EB] backdrop-blur-md transition-all hover:border-[#35D9FF]/60 hover:bg-[#35D9FF]/10 hover:text-[#35D9FF]"
          >
            <PlatformIcon id={profile.id} className="h-3.5 w-3.5" />
            <span>{showLabels ? profile.name : profile.handle}</span>
          </a>
        ))}
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {SOCIAL_PROFILES.map((profile) => (
        <a
          key={profile.id}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit Om Salokhe on ${profile.name}`}
          title={`${profile.name} — ${profile.handle}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#111827]/80 text-[#E5E7EB] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#35D9FF] hover:text-[#35D9FF] hover:shadow-[0_0_20px_rgba(53,217,255,0.25)]"
        >
          <PlatformIcon id={profile.id} className="h-4 w-4" />
        </a>
      ))}
    </div>
  )
}
