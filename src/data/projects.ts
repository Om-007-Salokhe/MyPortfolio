export interface Project {
  id: string
  number: string
  title: string
  shortTitle: string
  category: string
  filterGroup: 'AI / ML' | 'Full-Stack' | 'Automation'
  image: string
  summary: string
  problem: string
  solution: string
  focusPoints: string[]
  tech: string[]
  /** Keep empty string when a verified public URL is unavailable */
  githubUrl: string
  /** Keep empty string when no live deployment exists yet */
  demoUrl: string
  status: string
}

export const PROJECTS: Project[] = [
  {
    id: 'kisan-nursery-connect',
    number: '01',
    title: 'Kisan Nursery Connect',
    shortTitle: 'Kisan Nursery Connect',
    category: 'Agritech Marketplace · Full-Stack Web',
    filterGroup: 'Full-Stack',
    image: '/images/projects/kisan-nursery.jpg',
    summary:
      'An agricultural marketplace platform connecting farmers directly with plant nurseries for transparent discovery and seedling booking.',
    problem:
      'Farmers frequently struggle to compare crop varieties, pricing, and real-time seedling availability across scattered regional nurseries before planting cycles.',
    solution:
      'Built a farmer-friendly digital marketplace centralizing nursery search, crop/variety discovery, transparent price comparison, availability details, booking workflows, and order tracking.',
    focusPoints: [
      'Crop and variety discovery tailored for agricultural sourcing',
      'Nursery search, price comparison & availability visibility',
      'Seedling booking flow with structured order tracking',
      'Clean, accessible, farmer-friendly interface',
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    githubUrl: 'https://github.com/Om-007-Salokhe/Kisan-Connect',
    demoUrl: '',
    status: 'Agricultural Platform',
  },
  {
    id: 'spam-detection',
    number: '02',
    title: 'Spam Detection',
    shortTitle: 'Spam Detection',
    category: 'NLP · Machine Learning',
    filterGroup: 'AI / ML',
    image: '/images/projects/spam-detection.jpg',
    summary:
      'A machine learning and natural language processing solution designed to classify and filter unwanted spam messages accurately.',
    problem:
      'Unfiltered spam messages degrade communication trust, waste user attention, and expose users to deceptive content across digital messaging channels.',
    solution:
      'Implemented an end-to-end NLP pipeline covering raw text cleaning, tokenization/preprocessing, vector feature extraction, supervised classification, and real-time spam prediction.',
    focusPoints: [
      'Structured text preprocessing & normalization pipeline',
      'NLP feature extraction transforming messages into model vectors',
      'Supervised ML classification separating spam vs legitimate text',
      'Clear evaluation diagnostics with Python data science libraries',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'NLP'],
    githubUrl: 'https://github.com/Om-007-Salokhe/Spam.Detection',
    demoUrl: '',
    status: 'ML / NLP Build',
  },
  {
    id: 'flipkart-automation',
    number: '03',
    title: 'Flipkart Automation',
    shortTitle: 'Flipkart Automation',
    category: 'Browser Automation · Python Selenium',
    filterGroup: 'Automation',
    image: '/images/projects/flipkart-automation.jpg',
    summary:
      'A browser automation and web testing project developed using Python and Selenium WebDriver to automate dynamic e-commerce flows.',
    problem:
      'Manually repeating multi-step browser checks across dynamic e-commerce interfaces is slow, error-prone, and difficult to verify consistently.',
    solution:
      'Engineered automated Selenium workflows handling browser launch, locator strategies, dynamic element interaction, timing waits, and repeatable end-to-end web testing.',
    focusPoints: [
      'Automated browser navigation across dynamic page layouts',
      'Resilient element interaction & explicit synchronization waits',
      'Repeatable automated workflow execution reducing manual effort',
      'Practical foundation in software testing & QA engineering',
    ],
    tech: ['Python', 'Selenium', 'Browser Automation', 'Software Testing'],
    githubUrl: '',
    demoUrl: '',
    status: 'Selenium Suite',
  },
  {
    id: 'civiccare',
    number: '04',
    title: 'CivicCare',
    shortTitle: 'CivicCare',
    category: 'Healthcare Application · Civic Tech',
    filterGroup: 'Full-Stack',
    image: '/images/projects/civiccare.jpg',
    summary:
      'A healthcare application designed to simplify civic health workflows with clear, accessible patient-oriented digital interactions.',
    problem:
      'Navigating civic healthcare touchpoints often involves fragmented information flows that confuse users seeking timely guidance or support.',
    solution:
      'Developed a clean, structured healthcare web application emphasizing readability, intuitive workflows, and dependable Python backend integration ready to expand with verified screenshots and modules.',
    focusPoints: [
      'Patient-friendly interface focused on clarity and accessibility',
      'Modular application layout built for maintainable growth',
      'Streamlined civic healthcare service interaction pathways',
    ],
    tech: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    githubUrl: '',
    demoUrl: '',
    status: 'Healthcare App',
  },
  {
    id: 'internship-platform',
    number: '05',
    title: 'AI-Powered Internship Allocation & Recommendation Platform',
    shortTitle: 'AI Internship Platform',
    category: 'AI / ML · Recommendation Architecture',
    filterGroup: 'AI / ML',
    image: '/images/projects/internship-platform.jpg',
    summary:
      'An intelligent platform engineered to assist internship matching, recommendation, and transparent allocation at scale.',
    problem:
      'Manual internship allocation struggles to align diverse student skill profiles fairly and efficiently with evolving industry role requirements.',
    solution:
      'Architected a recommendation and allocation workflow combining structured candidate profiles, skill-requirement mapping, ML scoring concepts, and coordinator visibility dashboards.',
    focusPoints: [
      'Clear problem formulation around fair, skill-aligned allocation',
      'AI/ML-driven recommendation workflow & structured scoring logic',
      'Modular platform architecture connecting applicants and roles',
      'Expandable slots for implementation screenshots & live deployment',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Flask', 'SQL'],
    githubUrl: '',
    demoUrl: '',
    status: 'Featured AI Platform',
  },
]
