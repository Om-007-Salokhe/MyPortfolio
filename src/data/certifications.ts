export interface Certification {
  id: string
  title: string
  category: string
  description: string
  issuerNote: string
  /** Optional: place image in public/images/certifications/ and link here */
  imageUrl: string
  /** Optional: add verified credential URL when ready */
  verifyUrl: string
  accent: 'cyan' | 'violet'
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'power-bi-foundation',
    title: 'Data Analytics using Power BI Foundation',
    category: 'Business Intelligence',
    description:
      'Foundational hands-on learning in data modeling, interactive dashboard creation, and visual storytelling using Power BI.',
    issuerNote: 'Verified certification — add credential URL/image anytime',
    imageUrl: '',
    verifyUrl: '',
    accent: 'cyan',
  },
  {
    id: 'intro-bi',
    title: 'Introduction to Business Intelligence',
    category: 'Analytics & BI',
    description:
      'Core concepts in transforming raw operational data into actionable business intelligence, KPIs, and reporting frameworks.',
    issuerNote: 'Verified certification — add credential URL/image anytime',
    imageUrl: '',
    verifyUrl: '',
    accent: 'violet',
  },
  {
    id: 'tata-cybersecurity',
    title: 'Tata Cybersecurity Analyst Job Simulation',
    category: 'Security & IAM',
    description:
      'Practical simulation covering identity and access management (IAM) fundamentals, security alignment, and enterprise risk thinking.',
    issuerNote: 'Verified job simulation — add credential URL/image anytime',
    imageUrl: '',
    verifyUrl: '',
    accent: 'cyan',
  },
  {
    id: 'agile-scrum',
    title: 'Agile Scrum in Practice',
    category: 'Software Delivery',
    description:
      'Applied understanding of iterative sprint planning, backlog refinement, collaborative delivery, and Scrum ceremonies.',
    issuerNote: 'Verified certification — add credential URL/image anytime',
    imageUrl: '',
    verifyUrl: '',
    accent: 'violet',
  },
  {
    id: 'reliance-data-security-ai-devops',
    title: 'Reliance Data Security Management and AI DevOps',
    category: 'Security & AI DevOps',
    description:
      'Explored principles of data governance, security management, and modern AI DevOps practices bridging reliability and ML workflows.',
    issuerNote: 'Verified certification — add credential URL/image anytime',
    imageUrl: '',
    verifyUrl: '',
    accent: 'cyan',
  },
]

export const HACKATHON_HIGHLIGHTS = [
  {
    id: 'gen-next-rank',
    badge: '4TH RANK',
    metric: '04th',
    title: 'Gen-Next AI Hackathon',
    subtitle: 'Secured 4th Rank Among Selected Teams',
    description:
      'Selected from competing teams to build in the Gen-Next AI Hackathon and finished 4th overall among selected finalists through applied AI thinking and rapid execution.',
  },
  {
    id: 'gen-next-selected',
    badge: 'SELECTED',
    metric: 'TOP',
    title: 'Official Selection — Gen-Next AI',
    subtitle: 'Shortlisted Innovation Team',
    description:
      'Earned selection to compete on practical AI problem solving alongside peer builders and engineering teams.',
  },
]
