export interface SkillDoor {
  id: string
  index: string
  title: string
  shortTitle: string
  tagline: string
  description: string
  highlights: string[]
  technologies: string[]
  relatedProjects: { id: string; title: string }[]
  accent: 'cyan' | 'violet'
  icon: 'Terminal' | 'BrainCircuit' | 'Binary' | 'LineChart' | 'Workflow'
  codeLabel: string
}

export interface ExpertiseCategory {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  skills: string[]
  accent: 'cyan' | 'violet'
}

export const SKILL_DOORS: SkillDoor[] = [
  {
    id: 'python-development',
    index: '01',
    title: 'Python Development',
    shortTitle: 'Python',
    tagline: 'Clean architectures, Flask backends & rapid scripting.',
    description:
      'Designing maintainable Python codebases, Flask web applications, and data-centric utilities backed by solid foundations in C, C++, JavaScript, and SQL.',
    highlights: [
      'Modular backend logic and Flask web routing',
      'Structured scripting for ETL, automation & prototyping',
      'Cross-language fluency across C, C++, SQL & JS',
    ],
    technologies: ['Python', 'Flask', 'C', 'C++', 'SQL', 'JavaScript', 'HTML', 'CSS'],
    relatedProjects: [
      { id: 'kisan-nursery-connect', title: 'Kisan Nursery Connect' },
      { id: 'civiccare', title: 'CivicCare' },
    ],
    accent: 'cyan',
    icon: 'Terminal',
    codeLabel: 'CORE ENGINE',
  },
  {
    id: 'artificial-intelligence',
    index: '02',
    title: 'Artificial Intelligence',
    shortTitle: 'AI / ML',
    tagline: 'Intelligent models that classify, recommend & assist.',
    description:
      'Applying natural language processing, supervised machine learning, and intelligent recommendation workflows using Scikit-learn and TensorFlow.',
    highlights: [
      'NLP text preprocessing, feature extraction & classification',
      'AI-powered internship matching & recommendation architecture',
      'Hands-on model exploration with Scikit-learn & TensorFlow',
    ],
    technologies: ['Scikit-learn', 'TensorFlow', 'NLP', 'Python', 'NumPy'],
    relatedProjects: [
      { id: 'internship-platform', title: 'AI Internship Platform' },
      { id: 'spam-detection', title: 'Spam Detection' },
    ],
    accent: 'violet',
    icon: 'BrainCircuit',
    codeLabel: 'INTELLIGENCE',
  },
  {
    id: 'data-science',
    index: '03',
    title: 'Data Science',
    shortTitle: 'Data Science',
    tagline: 'Structured pipelines from raw signals to predictive insight.',
    description:
      'Turning messy real-world datasets into clean analytical pipelines, exploratory visualizations, and machine learning features using Python’s scientific stack.',
    highlights: [
      'Data cleaning, transformation & feature preparation',
      'Exploratory analysis & diagnostic plots with Matplotlib',
      'Predictive modeling mindset anchored in business context',
    ],
    technologies: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'SQL'],
    relatedProjects: [
      { id: 'spam-detection', title: 'Spam Detection' },
      { id: 'internship-platform', title: 'AI Internship Platform' },
    ],
    accent: 'cyan',
    icon: 'Binary',
    codeLabel: 'DISCOVERY',
  },
  {
    id: 'data-analytics',
    index: '04',
    title: 'Data Analytics',
    shortTitle: 'Analytics',
    tagline: 'Business intelligence, Microsoft Fabric & CX clarity.',
    description:
      'Translating operational and customer experience data into clear executive dashboards, automated spreadsheet tools, and KPI frameworks.',
    highlights: [
      'Interactive reporting with Power BI & Microsoft Fabric',
      'CX Metrics concepts: NPS, CSAT, App Drop-off & Support Tickets',
      'Automated reporting workflows powered by Excel VBA & SQL',
    ],
    technologies: ['Power BI', 'Microsoft Fabric', 'Excel VBA', 'SQL', 'CX Metrics'],
    relatedProjects: [{ id: 'kisan-nursery-connect', title: 'Marketplace Analytics View' }],
    accent: 'violet',
    icon: 'LineChart',
    codeLabel: 'INSIGHT',
  },
  {
    id: 'automation-testing',
    index: '05',
    title: 'Automation & Testing',
    shortTitle: 'Automation',
    tagline: 'Repeatable browser workflows & reliable QA execution.',
    description:
      'Building Python Selenium browser automation routines and structured software testing scripts to eliminate repetitive manual clicking and verify user flows.',
    highlights: [
      'End-to-end browser orchestration using Selenium WebDriver',
      'Robust element locators, dynamic waits & interaction flows',
      'Combining Python & Excel VBA for workflow automation',
    ],
    technologies: ['Python Automation', 'Selenium', 'Browser Automation', 'Software Testing', 'Excel VBA'],
    relatedProjects: [{ id: 'flipkart-automation', title: 'Flipkart Automation' }],
    accent: 'cyan',
    icon: 'Workflow',
    codeLabel: 'VELOCITY',
  },
]

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: 'cat-python',
    index: '01',
    title: 'Python Development',
    subtitle: 'Backend, Scripting & Core CS',
    description:
      'Core programming, modular Flask applications, database queries, and clean problem-solving across multiple languages.',
    skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL', 'HTML', 'CSS', 'Flask'],
    accent: 'cyan',
  },
  {
    id: 'cat-aiml',
    index: '02',
    title: 'Artificial Intelligence & Machine Learning',
    subtitle: 'NLP, Classification & Recommendations',
    description:
      'Applied ML pipelines, text preprocessing, feature extraction, recommendation logic, and model experimentation.',
    skills: ['Scikit-learn', 'TensorFlow', 'Natural Language Processing', 'Classification', 'Recommendation Logic'],
    accent: 'violet',
  },
  {
    id: 'cat-ds',
    index: '03',
    title: 'Data Science & Analytics',
    subtitle: 'Exploration, Modeling & Visualization',
    description:
      'Structured wrangling, numerical computing, statistical reasoning, and clear visual communication of findings.',
    skills: ['Pandas', 'NumPy', 'Matplotlib', 'SQL', 'Exploratory Data Analysis', 'Feature Engineering'],
    accent: 'cyan',
  },
  {
    id: 'cat-bi',
    index: '04',
    title: 'Business Intelligence & Microsoft Fabric',
    subtitle: 'Dashboards & Data Platforms',
    description:
      'Turning datasets into interactive dashboards, unified analytics workspaces, and automated business reporting.',
    skills: ['Power BI', 'Microsoft Fabric', 'Excel VBA', 'Data Storytelling', 'KPI Reporting'],
    accent: 'violet',
  },
  {
    id: 'cat-auto',
    index: '05',
    title: 'Automation & Software Testing',
    subtitle: 'Selenium & Workflow Reliability',
    description:
      'Repeatable browser automation, element interaction workflows, QA testing logic, and manual-effort reduction.',
    skills: ['Python Automation', 'Selenium', 'Browser Automation', 'Software Testing', 'WebDriver'],
    accent: 'cyan',
  },
  {
    id: 'cat-cx',
    index: '06',
    title: 'Customer Experience Analytics',
    subtitle: 'CX Measurement Concepts',
    description:
      'Understanding customer sentiment, friction points, and support demand through structured CX metrics frameworks.',
    skills: ['NPS (Net Promoter Score)', 'CSAT (Customer Satisfaction)', 'App Drop-off', 'Support Tickets'],
    accent: 'violet',
  },
]

export const ALL_TICKER_SKILLS = [
  'Python',
  'C',
  'C++',
  'JavaScript',
  'SQL',
  'Flask',
  'Pandas',
  'NumPy',
  'Matplotlib',
  'Scikit-learn',
  'TensorFlow',
  'Power BI',
  'Microsoft Fabric',
  'Excel VBA',
  'Selenium',
  'Software Testing',
  'NPS',
  'CSAT',
  'App Drop-off',
  'Support Tickets',
]

/**
 * ILLUSTRATIVE DEMO DATA for the interactive CX Analytics visualization.
 * Explicitly fictional sample values to demonstrate CX measurement concepts.
 * Do NOT present as real business results or personal achievements.
 */
export interface CXConcept {
  id: 'nps' | 'csat' | 'dropoff' | 'tickets'
  shortLabel: string
  fullName: string
  definition: string
  sampleValue: string
  unitLabel: string
  formulaNote: string
  trendSeries: { period: string; value: number }[]
  insight: string
  accent: 'cyan' | 'violet'
}

export const CX_DEMO_CONCEPTS: CXConcept[] = [
  {
    id: 'nps',
    shortLabel: 'NPS',
    fullName: 'Net Promoter Score',
    definition:
      'Measures customer loyalty by asking how likely users are to recommend a product (% Promoters minus % Detractors on a 0–10 scale).',
    sampleValue: '+42',
    unitLabel: 'Sample Score (Range −100 to +100)',
    formulaNote: '% Promoters (9–10) − % Detractors (0–6)',
    trendSeries: [
      { period: 'M1', value: 28 },
      { period: 'M2', value: 33 },
      { period: 'M3', value: 31 },
      { period: 'M4', value: 38 },
      { period: 'M5', value: 40 },
      { period: 'M6', value: 42 },
    ],
    insight: 'Illustrative demo trend: tracks whether product improvements turn passive users into advocates over time.',
    accent: 'cyan',
  },
  {
    id: 'csat',
    shortLabel: 'CSAT',
    fullName: 'Customer Satisfaction Score',
    definition:
      'Captures immediate satisfaction after a specific interaction, checkout, or support resolution — usually reported as a percentage.',
    sampleValue: '86%',
    unitLabel: 'Sample Positive Rating',
    formulaNote: '(Satisfied Responses ÷ Total Responses) × 100',
    trendSeries: [
      { period: 'M1', value: 78 },
      { period: 'M2', value: 80 },
      { period: 'M3', value: 79 },
      { period: 'M4', value: 83 },
      { period: 'M5', value: 85 },
      { period: 'M6', value: 86 },
    ],
    insight: 'Illustrative demo trend: helps teams isolate post-interaction satisfaction shifts per touchpoint.',
    accent: 'violet',
  },
  {
    id: 'dropoff',
    shortLabel: 'App Drop-off',
    fullName: 'App Drop-off Rate',
    definition:
      'Identifies the exact funnel step where users abandon onboarding, search, booking, or checkout flows without completing the goal.',
    sampleValue: '19%',
    unitLabel: 'Sample Funnel Abandonment',
    formulaNote: '(Abandoned Sessions ÷ Entered Step) × 100',
    trendSeries: [
      { period: 'Home', value: 100 },
      { period: 'Browse', value: 76 },
      { period: 'Detail', value: 54 },
      { period: 'Form', value: 34 },
      { period: 'Review', value: 25 },
      { period: 'Done', value: 19 },
    ],
    insight: 'Illustrative demo funnel: lower bars spotlight where UX friction or slow load times need engineering fixes.',
    accent: 'cyan',
  },
  {
    id: 'tickets',
    shortLabel: 'Support Tickets',
    fullName: 'Support Ticket Volume',
    definition:
      'Counts and categorizes incoming user help requests to surface recurring defects, documentation gaps, and resolution bottlenecks.',
    sampleValue: '140',
    unitLabel: 'Sample Monthly Volume',
    formulaNote: 'Grouped by Bug · How-To · Billing · Access',
    trendSeries: [
      { period: 'W1', value: 42 },
      { period: 'W2', value: 35 },
      { period: 'W3', value: 31 },
      { period: 'W4', value: 28 },
      { period: 'W5', value: 24 },
      { period: 'W6', value: 20 },
    ],
    insight: 'Illustrative demo volume: declining repeat tickets reflect clearer UI flows and proactive automation.',
    accent: 'violet',
  },
]
