export type ProjectCategory = 'AI/ML' | 'Web' | 'Data' | 'Systems'

export interface Project {
  id: string
  title: string
  tagline: string
  description: string
  category: ProjectCategory
  tags: string[]
  icon: 'brain' | 'globe' | 'database' | 'cpu' | 'code' | 'sparkles'
  gradient: string
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  year: string
  highlights: string[]
}

export const projectCategories: Array<'All' | ProjectCategory> = ['All', 'AI/ML', 'Web', 'Systems']

export const projects: Project[] = [
  {
    id: 'dragon-os',
    title: "D'ragon OS",
    tagline: 'A modern desktop environment built from the ground up',
    description:
      "D'ragon OS is a custom desktop operating-system-inspired application developed in C++ using the Windows API. It focuses on creating a modern desktop experience with its own window management, graphics, taskbar, start menu, applications, and system services.",
    category: 'Systems',
    tags: ['C++', 'Win32 API', 'CMake', 'Windows API', 'Visual Studio'],
    icon: 'cpu',
    gradient: 'from-neutral-900 via-neutral-700 to-neutral-600',
    githubUrl: 'https://github.com/DSnext412-jpg/D-ragon-OS',
    featured: true,
    year: '2026',
    highlights: [
      'Modular architecture covering Core, Graphics, Window Manager, Input, Desktop, and Services',
      'Custom desktop interface with taskbar, start menu, and window management',
      'Custom resource management system for assets, icons, and images',
    ],
  },
  {
    id: 'chess-multiplayer',
    title: 'Chess Multiplayer',
    tagline: 'A real-time chess experience with a clean, interactive interface',
    description:
      'A browser-based chess application designed to let two players join a session room and play chess without requiring a traditional backend game-room system. It features an interactive chessboard and customizable piece appearances.',
    category: 'Web',
    tags: ['JavaScript', 'HTML', 'CSS', 'Vite', 'Node.js', 'Render'],
    icon: 'globe',
    gradient: 'from-neutral-800 via-neutral-600 to-neutral-500',
    githubUrl: 'https://github.com/DSnext412-jpg/chess',
    liveUrl: 'https://chessy412.onrender.com/',
    featured: true,
    year: '2026',
    highlights: [
      'Multiplayer session-based chess experience',
      'Custom chess piece appearance options',
      'Interactive board with moves and promotion controls',
    ],
  },
  {
    id: 'nashik-comfort-stay',
    title: 'Nashik Comfort Stay',
    tagline: 'Simplifying hotel operations through a centralized management system',
    description:
      'A hotel management application designed for reception staff and administrators to manage room availability, guest bookings, check-ins, check-outs, payments, and hotel revenue. The project focuses on providing a simple, efficient interface suitable for everyday hotel operations.',
    category: 'Systems',
    tags: ['Desktop App', 'Database', 'UI/UX', 'Admin Dashboard'],
    icon: 'database',
    gradient: 'from-neutral-950 via-neutral-800 to-neutral-700',
    featured: true,
    year: '2026',
    highlights: [
      'Room management with vacant, occupied, and cleaning statuses',
      'Booking, guest management, check-in/check-out, invoices, and payment tracking',
      'Admin dashboard with revenue reports, analytics, and password protection',
    ],
  },
  {
    id: 'ai-sql-agent',
    title: 'AI SQL Database Agent',
    tagline: 'Interact with databases using natural language',
    description:
      'An AI-powered CLI application that allows users to communicate with a PostgreSQL database using natural-language instructions. It uses an agent-based architecture to inspect database schemas, interpret queries, and perform database operations.',
    category: 'AI/ML',
    tags: ['TypeScript', 'LangGraph', 'LangChain', 'Gemini', 'PostgreSQL', 'Node.js'],
    icon: 'database',
    gradient: 'from-neutral-800 via-neutral-700 to-neutral-500',
    featured: true,
    year: '2026',
    highlights: [
      'Natural-language-to-SQL interaction',
      'Database schema inspection and CRUD operations',
      'AI agent tool calling with conversation memory',
    ],
  },
  {
    id: 'simple-voting-system',
    title: 'Simple Voting System',
    tagline: 'A simple and secure platform for digital voting',
    description:
      'A Flask-based web application that allows registered users to log in, view candidates, and cast their votes. The system prevents users from voting multiple times and displays election results.',
    category: 'Web',
    tags: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'],
    icon: 'code',
    gradient: 'from-neutral-900 via-neutral-600 to-neutral-500',
    githubUrl: 'https://github.com/DSnext412-jpg/simple_voting_system',
    featured: false,
    year: '2026',
    highlights: [
      'User authentication and login/logout functionality',
      'One-vote-per-user restriction',
      'Election results, winner announcements, and tie detection',
    ],
  },
  {
    id: 'keen-ai',
    title: 'KEEN-AI',
    tagline: 'Your intelligent personal assistant for everyday digital tasks',
    description:
      'An AI-powered personal assistant designed to bring multiple productivity tools together, including file search, notes, calculations, weather, voice interaction, and AI-powered assistance.',
    category: 'AI/ML',
    tags: ['Vercel', 'Supabase', 'AI APIs', 'OCR', 'Voice AI'],
    icon: 'brain',
    gradient: 'from-neutral-950 via-neutral-700 to-neutral-600',
    featured: true,
    year: '2026',
    highlights: [
      'Unified assistant for everyday productivity tasks',
      'AI-powered document and PDF understanding',
      'Voice interaction and intelligent search capabilities',
    ],
  },
  {
    id: 'the-market-wala',
    title: 'The Market Wala',
    tagline: 'A modern digital marketplace built for seamless online shopping',
    description:
      'A web-based marketplace project designed with a modern shopping experience, product discovery, and online payment integration.',
    category: 'Web',
    tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Supabase', 'Razorpay'],
    icon: 'globe',
    gradient: 'from-neutral-800 via-neutral-600 to-neutral-500',
    featured: true,
    year: '2026',
    highlights: [
      'Modern React-based shopping interface',
      'Supabase integration for backend and data management',
      'Razorpay payment integration',
    ],
  },
  {
    id: 'java-ai-chatbot',
    title: 'Java AI Chatbot',
    tagline: 'An AI-powered conversational assistant built with Java',
    description:
      "A Java-based chatbot application designed to provide intelligent conversations through Google's Gemini API, supported by a Spring Boot backend and database integration.",
    category: 'AI/ML',
    tags: ['Java 21', 'Spring Boot', 'MySQL', 'Gemini API', 'Spring Security', 'BCrypt'],
    icon: 'brain',
    gradient: 'from-neutral-900 via-neutral-800 to-neutral-600',
    featured: true,
    year: '2026',
    highlights: [
      'AI-powered conversational functionality',
      'Spring Boot backend architecture',
      'Database integration and authentication/security features',
    ],
  },
  {
    id: 'my-clip-sync',
    title: 'My Clip Sync',
    tagline: 'A tool designed to simplify and synchronize your clipping workflow',
    description:
      'A software project focused on clipping and content synchronization, built to streamline how clips are organized and kept in sync.',
    category: 'Web',
    tags: ['Clipping', 'Synchronization', 'Workflow'],
    icon: 'code',
    gradient: 'from-neutral-700 via-neutral-600 to-neutral-500',
    featured: false,
    year: '2026',
    highlights: [
      'Clipping-focused workflow',
      'Content synchronization',
      'Streamlined organization',
    ],
  },
  {
    id: 'youtube-clipper',
    title: 'YouTube Clipper',
    tagline: 'Turn long-form videos into shorter, shareable content',
    description:
      'A project focused on clipping YouTube videos into shorter segments for content creation and sharing.',
    category: 'AI/ML',
    tags: ['YouTube', 'Video Clipping', 'Automation', 'Content Creation'],
    icon: 'sparkles',
    gradient: 'from-neutral-950 via-neutral-800 to-neutral-600',
    featured: true,
    year: '2026',
    highlights: [
      'YouTube video clipping workflow',
      'Short-form content creation',
      'Automation-ready pipeline',
    ],
  },
  {
    id: 'car-easy',
    title: 'Car Easy',
    tagline: 'Making car-related services and experiences easier through technology',
    description:
      'A web and software project related to car services and automotive solutions, focused on making everyday car-related tasks easier to manage.',
    category: 'Web',
    tags: ['Automotive', 'Web App', 'Services'],
    icon: 'globe',
    gradient: 'from-neutral-800 via-neutral-700 to-neutral-600',
    featured: false,
    year: '2026',
    highlights: [
      'Automotive-focused digital solution',
      'Service discovery and management',
      'Clean, user-friendly experience',
    ],
  },
  {
    id: 'employee-management-dashboard',
    title: 'Employee Management Dashboard',
    tagline: 'A centralized dashboard for streamlined employee management',
    description:
      'A management dashboard project intended to organize employee-related information and provide a centralized interface for managing workforce data.',
    category: 'Web',
    tags: ['Dashboard', 'Employee Management', 'Web App'],
    icon: 'database',
    gradient: 'from-neutral-900 via-neutral-700 to-neutral-500',
    githubUrl: 'https://github.com/DSnext412-jpg/Employee-Management-Dashboard-Syatem',
    featured: true,
    year: '2026',
    highlights: [
      'Employee management dashboard',
      'Centralized employee information',
      'Workforce overview and reporting',
    ],
  },
  {
    id: 'calchub',
    title: 'CalcHub',
    tagline: 'A centralized hub for useful calculation tools',
    description:
      'A calculator software project intended to bring multiple calculation utilities together in one place.',
    category: 'Web',
    tags: ['Calculator', 'Web App', 'Utilities'],
    icon: 'code',
    gradient: 'from-neutral-950 via-neutral-700 to-neutral-500',
    featured: false,
    year: '2026',
    highlights: [
      'Collection of calculation utilities',
      'Centralized calculator experience',
      'Simple, responsive interface',
    ],
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    tagline: 'A digital space showcasing my development journey and projects',
    description:
      'A personal portfolio website designed to showcase technical skills, projects, certificates, and professional information. The design focuses on a modern interface with interactive elements and an animated developer avatar.',
    category: 'Web',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    icon: 'globe',
    gradient: 'from-neutral-800 via-neutral-700 to-neutral-600',
    githubUrl: 'https://github.com/DSnext412-jpg/portfolio',
    liveUrl: 'https://dipak-sonawane.onrender.com/',
    featured: true,
    year: '2026',
    highlights: [
      'Dedicated sections for skills, about, certificates, contact, and projects',
      'Interactive developer avatar with cursor-following eye and head movement',
      'Modern visual design and responsive interface',
    ],
  },
]
