import { ArrowUpRight, Code2, ExternalLink, Loader2, Star } from 'lucide-react'
import { LEETCODE_VERIFIED_STATS, SOCIAL_PROFILES } from '../data/socialLinks'
import { useGitHubRepos } from '../hooks/useGitHubRepos'
import { PlatformIcon } from '../components/SocialLinks/SocialLinks'

export default function CodingProfiles() {
  const githubUsername = import.meta.env.VITE_GITHUB_USERNAME || 'Om-007-Salokhe'
  const { repos, loading, error } = useGitHubRepos(githubUsername)

  return (
    <section
      id="profiles"
      className="relative overflow-hidden border-b border-white/[0.06] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end" data-gsap="reveal">
          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#35D9FF] uppercase">
              07 / Coding &amp; Professional Profiles
            </span>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,4.8vw,4rem)] font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F5F5]">
              Explore my code, network &amp;{' '}
              <span className="text-gradient-accent">problem solving.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#999999] sm:text-base lg:col-span-5 lg:justify-self-end">
            Direct access to verified GitHub, LinkedIn, and LeetCode profiles — with live public
            GitHub repositories and honest stats slots.
          </p>
        </div>

        {/* 3 Official Profile Cards */}
        <div className="grid gap-6 lg:grid-cols-3" data-gsap="reveal">
          {SOCIAL_PROFILES.map((profile) => {
            const borderColor =
              profile.accent === 'cyan'
                ? 'hover:border-[#35D9FF]/60'
                : profile.accent === 'violet'
                  ? 'hover:border-[#A879FF]/60'
                  : 'hover:border-[#35D9FF]/50'
            const accentHex = profile.accent === 'violet' ? '#A879FF' : '#35D9FF'

            return (
              <article
                key={profile.id}
                className={`glass-panel flex flex-col justify-between rounded-3xl p-7 transition-colors ${borderColor}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.12] bg-[#080A12]"
                      style={{ color: accentHex }}
                    >
                      <PlatformIcon id={profile.id} className="h-5.5 w-5.5" />
                    </div>
                    <span className="rounded-full border border-white/[0.1] bg-[#080A12]/70 px-3 py-1 font-mono text-[10px] text-[#999999]">
                      @{profile.handle}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#F5F5F5]">
                    {profile.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs" style={{ color: accentHex }}>
                    {profile.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                    {profile.description}
                  </p>

                  {/* LeetCode Verified Stats Slot (no invented numbers) */}
                  {profile.id === 'leetcode' && (
                    <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#080A12]/70 p-4">
                      <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#A879FF] uppercase">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Verified Stats Slot</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="rounded-lg bg-[#111827] py-2">
                          <span className="block font-display text-lg font-bold text-[#F5F5F5]">
                            {LEETCODE_VERIFIED_STATS.totalSolved ?? '—'}
                          </span>
                          <span className="font-mono text-[9.5px] text-[#888888] uppercase">
                            Solved
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#111827] py-2">
                          <span className="block font-display text-lg font-bold text-[#35D9FF]">
                            {LEETCODE_VERIFIED_STATS.mediumSolved ?? '—'}
                          </span>
                          <span className="font-mono text-[9.5px] text-[#888888] uppercase">
                            Medium
                          </span>
                        </div>
                        <div className="rounded-lg bg-[#111827] py-2">
                          <span className="block font-display text-lg font-bold text-[#A879FF]">
                            {LEETCODE_VERIFIED_STATS.contestRating ?? '—'}
                          </span>
                          <span className="font-mono text-[9.5px] text-[#888888] uppercase">
                            Rating
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 font-mono text-[9.5px] text-[#6B7280]">
                        {LEETCODE_VERIFIED_STATS.lastVerifiedNote}
                      </p>
                    </div>
                  )}

                  {profile.id !== 'leetcode' && (
                    <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                      {profile.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2.5 text-xs text-[#D1D5DB]">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: accentHex }}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="VISIT"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#35D9FF] to-[#A879FF] px-5 py-3 font-mono text-xs font-bold tracking-[0.1em] text-[#080A12] uppercase transition-opacity hover:opacity-90"
                >
                  <span>Visit {profile.name} Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            )
          })}
        </div>

        {/* Live GitHub Public Repositories Feed (Real API — zero fabricated stats) */}
        <div className="mt-12 rounded-3xl border border-white/[0.09] bg-[#0C111E]/90 p-6 sm:p-8" data-gsap="reveal">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#35D9FF] uppercase">
                Live GitHub Public API
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                Public Repositories · {githubUsername}
              </h3>
            </div>
            <a
              href={`https://github.com/${githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-4 py-2 font-mono text-[11px] text-[#F5F5F5] hover:border-[#35D9FF] hover:text-[#35D9FF]"
            >
              <span>View All on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 py-10 font-mono text-xs text-[#999999]">
              <Loader2 className="h-4 w-4 animate-spin text-[#35D9FF]" />
              <span>Fetching live public repositories from GitHub…</span>
            </div>
          ) : error ? (
            <p className="py-6 text-sm text-[#999999]">
              Unable to load live repositories right now ({error}). Visit{' '}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#35D9FF] underline"
              >
                github.com/{githubUsername}
              </a>{' '}
              directly.
            </p>
          ) : repos.length === 0 ? (
            <p className="py-6 text-sm text-[#999999]">
              No public non-fork repositories returned yet. Explore{' '}
              <a
                href={`https://github.com/${githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#35D9FF] underline"
              >
                github.com/{githubUsername}
              </a>
              .
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111827]/70 p-5 transition-colors hover:border-[#35D9FF]/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="truncate font-display text-base font-bold text-[#F5F5F5] group-hover:text-[#35D9FF]">
                        {repo.name}
                      </h4>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#777777] group-hover:text-[#35D9FF]" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#999999]">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[10.5px] text-[#999999]">
                    <span className="text-[#A879FF]">{repo.language || 'Repository'}</span>
                    {repo.stargazers_count > 0 && (
                      <span className="inline-flex items-center gap-1 text-[#F5F5F5]">
                        <Star className="h-3 w-3 text-[#35D9FF]" />
                        {repo.stargazers_count}
                      </span>
                    )}
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
