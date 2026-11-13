import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code, Database, Brain, FileCode, Globe, Users, Lightbulb, Clock, Target, Eye, Sparkles, BookOpen, FileText } from 'lucide-react'
import { profile } from '../data/profile.ts'
import InteractiveName from './InteractiveName.tsx'
import OrbitAvatar from './OrbitAvatar.tsx'

const coreSkills = [
  { name: 'Python', icon: Code },
  { name: 'SQL (MySQL, PostgreSQL, Firebase, MongoDB)', icon: Database },
  { name: 'C', icon: Code },
  { name: 'C++', icon: Code },
  { name: 'Java', icon: FileCode },
  { name: 'HTML', icon: Globe },
  { name: 'Prompt Engineering', icon: Brain },
  { name: 'Deep Learning', icon: Brain },
  { name: 'Data Structures', icon: Code },
  { name: 'PyTest', icon: Code },
  { name: 'REST APIs', icon: Globe },
  { name: 'Computer Networks', icon: Globe },
  { name: 'LangChain', icon: Brain },
  { name: 'Pinecone', icon: Code },
]

const softSkills = [
  { name: 'Problem Solving', icon: Lightbulb },
  { name: 'Critical Thinking', icon: Brain },
  { name: 'Communication', icon: Users },
  { name: 'Teamwork', icon: Users },
  { name: 'Leadership', icon: Target },
  { name: 'Time Management', icon: Clock },
  { name: 'Adaptability', icon: Sparkles },
  { name: 'Debugging', icon: Code },
  { name: 'Attention to Detail', icon: Eye },
  { name: 'Creativity', icon: Sparkles },
  { name: 'Continuous Learning', icon: BookOpen },
  { name: 'Documentation', icon: FileText },
]

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="pb-20 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <InteractiveName name="About Me" highlight="Me" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI Orchestrator & Developer
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mb-16 grid max-w-6xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-4"
        >
          <div className="glass-card relative order-2 overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Who I am</p>
            <p className="mb-5 text-base leading-relaxed text-muted-foreground">
              {profile.bio}
            </p>
            <div className="space-y-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {profile.fullBio}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="order-1 flex justify-center lg:order-1"
          >
            <OrbitAvatar photoTarget="about" stageTarget="about" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Core Skills</h3>
          <div className="flex flex-wrap gap-4 justify-center max-w-3xl mx-auto">
            {coreSkills.map((skill, index) => {
              const SkillIcon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 * (index + 1) }}
                  className="glassmorphism rounded-xl px-5 py-3 flex items-center gap-2"
                >
                  <SkillIcon className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{skill.name}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Soft Skills</h3>
          <div className="flex flex-wrap gap-4 justify-center max-w-3xl mx-auto">
            {softSkills.map((skill, index) => {
              const SkillIcon = skill.icon
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 * (index + 1) }}
                  className="glassmorphism rounded-xl px-5 py-3 flex items-center gap-2"
                >
                  <SkillIcon className="h-4 w-4 text-secondary" />
                  <span className="text-sm font-medium">{skill.name}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="mt-16 text-center"
        >
          <div className="glassmorphism rounded-xl p-8 max-w-2xl mx-auto relative">
            <div className="text-4xl text-primary/20 absolute -top-2 left-4 font-serif">"</div>
            <p className="text-lg italic text-muted-foreground leading-relaxed">
              Code is like humor. When you have to explain it, it's bad.
            </p>
            <div className="text-4xl text-primary/20 absolute -bottom-6 right-4 font-serif">"</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
