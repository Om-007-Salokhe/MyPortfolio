export interface NavItem {
  label: string
  href: string
  index: string
}

export const PERSONAL = {
  displayName: 'OM SALOKHE',
  fullName: 'Om Salokhe',
  firstName: 'Om',
  monogram: 'OS',
  heroGreeting: "HI, I'M OM.",
  heroStatement: 'I build intelligent solutions through code, data and AI.',
  heroSubtext:
    'Final-Year Engineering Student focused on Data Science, Python Development, AI/ML, Analytics, and Software Automation — turning ideas into reliable, measurable software.',
  rotatingRoles: [
    'Python Developer',
    'Data Science Enthusiast',
    'AI/ML Enthusiast',
    'Automation Developer',
    'Data Analytics Enthusiast',
  ],
  allIdentities: [
    'Final-Year Engineering Student',
    'Aspiring Data Scientist',
    'Python Developer',
    'Artificial Intelligence and Machine Learning Enthusiast',
    'Data Analytics Enthusiast',
    'Automation Testing Developer',
    'AI and Software Automation Developer',
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Data Science',
    'Data Analytics',
    'Python Development',
    'Software Automation',
    'Business Intelligence',
    'Software Testing',
  ],
  education: {
    institution: "Dr. D. Y. Patil Pratishthan's College of Engineering, Kolhapur",
    program: 'Engineering – Data Science',
    stage: 'Final Year',
    location: 'Kolhapur, Maharashtra, India',
  },
  profilePhoto: {
    src: '/images/profile/om-salokhe-profile.jpg',
    alt: 'Professional portrait of OM SALOKHE in a grey blazer and white shirt',
  },
  availability: {
    open: true,
    label: 'Open to opportunities & collaborations',
  },
  contact: {
    email: 'omsalokhe2004@gmail.com',
    isPlaceholderEmail: false,
    phone: '+91 7058920742',
    phoneHref: 'tel:+917058920742',
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    headline: "Have an idea? Let's build something meaningful together.",
  },
  timezone: 'Asia/Kolkata',
  timezoneLabel: 'IST',
  resumeUrl: '', // Place a PDF in public/resume/ and set path e.g. '/resume/Om-Salokhe-Resume.pdf'
} as const

export const NAV_ITEMS: NavItem[] = [
  { index: '01', label: 'Expertise', href: '#expertise' },
  { index: '02', label: 'Story', href: '#story' },
  { index: '03', label: 'Ability', href: '#ability' },
  { index: '04', label: 'Projects', href: '#projects' },
  { index: '05', label: 'Skills & CX', href: '#skills-cx' },
  { index: '06', label: 'Profiles', href: '#profiles' },
  { index: '07', label: 'Contact', href: '#contact' },
]

export const CONTACT_PURPOSES = [
  'Job Opportunities',
  'Freelance Projects',
  'Technical Collaboration',
  'Other Enquiries',
] as const
