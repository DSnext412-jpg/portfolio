export interface Profile {
  name: string
  title: string
  email: string
  instagram: string
  location: string
  bio: string
  heroBio: string
  fullBio: string
  linkedIn: string
  github: string
  profileImage: string
}

export const navItems = [
  { path: 'home', label: 'Home' },
  { path: 'about', label: 'About' },
  { path: 'arcade', label: 'Arcade' },
  { path: 'education', label: 'Education' },
  { path: 'projects', label: 'Projects' },
  { path: 'experience', label: 'Experience' },
  { path: 'github-stats', label: 'GitHub' },
  { path: 'coding-profiles', label: 'Profiles' },
  { path: 'statistics', label: 'Stats' },
  { path: 'contact', label: 'Contact' },
]

export const profile: Profile = {
  name: 'Dipak Sonawane',
  title: 'AI Orchestrator & Developer',
  email: 'dipaksonwane412@gmail.com',
  instagram: 'https://www.instagram.com/ds_412_/',
  location: 'Nashik, Maharashtra',
  bio: 'I am a developer and creator driven by logic, curiosity, and innovation. Experienced in Python, java, C, and SQL, I focus on strengthening my core problem-solving through Data Structures and Algorithms while building next-generation AI applications. My current technical roadmap centers on Agentic AI workflows, RAG architectures, MCP, containerization with Docker, and scalable system design.',
  heroBio: "Code, curiosity, and AI engineering smart products with Python, DSA, and next-gen agent workflows. Designing sleek web experiences when I'm not building backends.",
  fullBio: `When I am not architecting code or working with data, I design web interfaces, edit videos, and craft visuals in Photoshop. I am always open to connecting with fellow engineers, learning from the tech community, and taking on ambitious projects that push my boundaries as an AI engineer and builder.`,
  linkedIn: 'https://www.linkedin.com/in/dipak-sonawane-511b5323a/',
  github: 'https://github.com/DSnext412-jpg',
  profileImage: '/images/profile.png',
}
