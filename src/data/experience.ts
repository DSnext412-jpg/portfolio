export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  location: string
  description: string
  highlights: string[]
  tags: string[]
  type: 'work' | 'program' | 'community'
}

export const experience: ExperienceItem[] = [
  {
    id: 'python-sql-dev',
    role: 'Python / SQL Developer',
    organization: 'Freelance',
    period: '2024 — Present',
    location: 'Remote',
    description:
      'Designing and building data-driven applications, from schema design and optimized queries to Python automation and reporting.',
    highlights: [
      'Built relational schemas and complex SQL queries for reporting workflows',
      'Automated repetitive data tasks with Python scripts',
      'Delivered AI-assisted tooling with a focus on clear, maintainable code',
    ],
    tags: ['Python', 'SQL', 'PostgreSQL', 'MySQL', 'Automation'],
    type: 'work',
  },
  {
    id: 'google-arcade',
    role: 'Google Cloud Arcade Participant',
    organization: 'Google Cloud Skills Boost',
    period: '2024 — 2025',
    location: 'Online',
    description:
      'Completed hands-on labs and skill badges across cloud infrastructure, generative AI and data tooling.',
    highlights: [
      'Earned skill badges in cloud computing and AI/ML fundamentals',
      'Worked through guided labs on real Google Cloud environments',
      'Explored generative AI and prompt engineering workflows',
    ],
    tags: ['Google Cloud', 'AI/ML', 'Cloud', 'Prompt Engineering'],
    type: 'program',
  },
  {
    id: 'ai-automation',
    role: 'AI Application & Automation Builder',
    organization: 'Freelance & Personal Projects',
    period: '2023 — Present',
    location: 'Nashik, India',
    description:
      'Building AI-powered applications and automation workflows that turn repetitive tasks into reliable, intelligent systems.',
    highlights: [
      'Built AI applications with LLM APIs, retrieval and agent-based workflows',
      'Automated data and business processes with Python and scheduled jobs',
      'Designed practical interfaces around AI features with a focus on usability',
    ],
    tags: ['Python', 'LLM APIs', 'LangChain', 'Automation'],
    type: 'work',
  },
  {
    id: 'open-source',
    role: 'Open Source Contributor',
    organization: 'GitHub Community',
    period: '2023 — Present',
    location: 'Online',
    description:
      'Learning in public by sharing projects, experimenting with new tools and contributing to the developer community.',
    highlights: [
      'Maintained personal repositories with documented setups',
      'Explored AI tooling, developer utilities and web experiments',
      'Practiced code review and version control workflows',
    ],
    tags: ['Git', 'GitHub', 'Open Source'],
    type: 'community',
  },
  {
    id: 'ai-learner',
    role: 'AI & Data Science Learner',
    organization: 'Self-directed',
    period: '2022 — Present',
    location: 'Nashik, India',
    description:
      'Continuously studying data structures, machine learning and modern AI systems through projects and structured practice.',
    highlights: [
      'Strengthening DSA fundamentals in C++ and Python',
      'Building ML and computer vision projects with PyTorch and OpenCV',
      'Studying prompt engineering and LLM-based application design',
    ],
    tags: ['DSA', 'Machine Learning', 'PyTorch', 'OpenCV'],
    type: 'community',
  },
]
