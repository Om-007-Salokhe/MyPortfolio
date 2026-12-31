export type TimelineKind = 'education' | 'internship' | 'achievement' | 'certification'

export interface TimelineItem {
  id: string
  kind: TimelineKind
  label: string
  title: string
  organization: string
  /** Keep empty/descriptive when exact dates are not supplied */
  periodLabel: string
  description: string
  tags: string[]
  highlight?: boolean
}

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 'dyp-kolhapur',
    kind: 'education',
    label: 'Education',
    title: 'Engineering – Data Science',
    organization: "Dr. D. Y. Patil Pratishthan's College of Engineering, Kolhapur",
    periodLabel: 'Final Year',
    description:
      'Developing core engineering foundations across Python, C, C++, SQL, machine learning, data analytics, and software automation while driving hands-on project work.',
    tags: ['Data Science', 'Python', 'C / C++', 'SQL'],
    highlight: true,
  },
  {
    id: 'octazen-internship',
    kind: 'internship',
    label: 'Internship',
    title: 'Octazen Technology Internship',
    organization: 'Octazen Technology',
    periodLabel: 'Verified Experience',
    description:
      'Gained practical industry exposure applying software engineering, technical problem solving, and structured project execution workflows.',
    tags: ['Internship', 'Software Engineering', 'Applied Tech'],
  },
  {
    id: 'aicte-techsaksham',
    kind: 'internship',
    label: 'AI Internship',
    title: 'AICTE TechSaksham AI Internship',
    organization: 'AICTE · TechSaksham',
    periodLabel: 'Verified Experience',
    description:
      'Explored applied Artificial Intelligence and machine learning workflows, strengthening practical understanding of model building and real-world AI use cases.',
    tags: ['Artificial Intelligence', 'Machine Learning', 'AICTE'],
  },
  {
    id: 'infosys-springboard',
    kind: 'internship',
    label: 'Virtual Internship',
    title: 'Infosys Springboard Virtual Internship',
    organization: 'Infosys Springboard',
    periodLabel: 'Verified Experience',
    description:
      'Completed virtual internship training reinforcing core development skills, structured technical learning, and collaborative project discipline.',
    tags: ['Virtual Internship', 'Infosys Springboard', 'Tech Track'],
  },
  {
    id: 'deloitte-analytics',
    kind: 'internship',
    label: 'Virtual Experience',
    title: 'Data Analytics Virtual Experience',
    organization: 'Deloitte Australia',
    periodLabel: 'Verified Experience',
    description:
      'Practiced business-oriented data analytics, insight extraction, and executive communication aligned with real-world consulting scenarios.',
    tags: ['Data Analytics', 'Deloitte Australia', 'Business Insight'],
  },
  {
    id: 'gen-next-hackathon',
    kind: 'achievement',
    label: 'Hackathon',
    title: 'Gen-Next AI Hackathon — 4th Rank',
    organization: 'Gen-Next AI Hackathon',
    periodLabel: 'Selected & Finalist',
    description:
      'Selected for the Gen-Next AI Hackathon and secured 4th rank among the selected teams through rapid AI ideation, teamwork, and practical execution.',
    tags: ['Gen-Next AI Hackathon', '4th Rank', 'Selected Team'],
    highlight: true,
  },
]
