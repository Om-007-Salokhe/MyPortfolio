export type SocialPlatformId = 'github' | 'linkedin' | 'leetcode'

export interface SocialProfile {
  id: SocialPlatformId
  name: string
  handle: string
  url: string
  tagline: string
  description: string
  highlights: string[]
  accent: 'cyan' | 'violet' | 'mixed'
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: 'Om-007-Salokhe',
    url: 'https://github.com/Om-007-Salokhe',
    tagline: 'Source Code & Repositories',
    description:
      'Explore public repositories, Python automation scripts, machine learning experiments, and full-stack engineering builds.',
    highlights: [
      'Public repositories & source code',
      'Live fetched via GitHub public API',
      'AI, Python, Web & Automation projects',
    ],
    accent: 'cyan',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'om-salokhe-219a07345',
    url: 'https://www.linkedin.com/in/om-salokhe-219a07345',
    tagline: 'Professional Network & Career',
    description:
      'Connect for internships, full-time engineering roles, freelance engagements, certifications, and professional milestones.',
    highlights: [
      'Recruiter & hiring connections',
      'Internships & technical achievements',
      'Collaboration & networking',
    ],
    accent: 'violet',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    handle: 'Om_Salokhe',
    url: 'https://leetcode.com/u/Om_Salokhe/',
    tagline: 'Algorithms & Problem Solving',
    description:
      'Dedicated coding profile reflecting consistent practice in data structures, algorithmic thinking, and structured problem solving.',
    highlights: [
      'Algorithmic & DSA practice track',
      'Verified stats slot ready for live sync',
      'Python & C/C++ problem solving',
    ],
    accent: 'mixed',
  },
]

export const SOCIAL_MAP = {
  github: SOCIAL_PROFILES[0],
  linkedin: SOCIAL_PROFILES[1],
  leetcode: SOCIAL_PROFILES[2],
} as const

/**
 * Optional verified LeetCode statistics.
 * Leave null until populated from your verified profile — never invent numbers.
 */
export const LEETCODE_VERIFIED_STATS: {
  totalSolved: number | null
  easySolved: number | null
  mediumSolved: number | null
  hardSolved: number | null
  contestRating: number | null
  lastVerifiedNote: string
} = {
  totalSolved: null,
  easySolved: null,
  mediumSolved: null,
  hardSolved: null,
  contestRating: null,
  lastVerifiedNote: 'Live stats integration slot — no estimated counts displayed.',
}
