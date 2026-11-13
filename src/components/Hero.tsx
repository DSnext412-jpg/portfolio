import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Instagram, Linkedin } from 'lucide-react'
import { profile } from '../data/profile.ts'
import { skills } from '../data/skills.ts'
import InteractiveName from './InteractiveName.tsx'
import OrbitAvatar from './OrbitAvatar.tsx'

const Hero = () => {
  const marqueeSkills = [
    ...skills.slice(0, 1),
    { name: 'Java' },
    { name: 'OOP' },
    ...skills.slice(1),
  ]
  const marqueeItems = [...marqueeSkills, ...marqueeSkills]

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-10 pt-28">
      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:px-8">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex justify-center lg:justify-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              future is to be code it
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-4 text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl xl:text-7xl"
          >
            <InteractiveName name={profile.name} />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mb-6 min-h-[2.5rem] text-xl font-medium text-muted-foreground md:text-2xl"
          >
            <TypeAnimation
              sequence={[
                profile.title,
                2200,
                'Cloud & AI Enthusiast',
                2200,
                'Problem Solver',
                2200,
                'Building cool things for the web',
                2200,
              ]}
              wrapper="span"
              cursor
              repeat={Infinity}
              className="inline-block"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-muted-foreground lg:mx-0"
          >
            {profile.heroBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-center justify-center gap-3 lg:justify-start"
          >
            {[
              { href: profile.github, icon: Github, label: 'GitHub' },
              { href: profile.linkedIn, icon: Linkedin, label: 'LinkedIn' },
              { href: profile.instagram, icon: Instagram, label: 'Instagram' },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-background/40 text-muted-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            ))}
            <span className="ml-1 hidden text-xs text-muted-foreground sm:inline">
              Based in {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:max-w-none"
        >
          <OrbitAvatar photoSource="home" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="marquee rounded-2xl border border-border/50 bg-background/30 py-3 backdrop-blur-sm">
          <div className="marquee-track gap-8">
            {marqueeItems.map((skill, index) => (
              <span
                key={`${skill.name}-${index}`}
                className="flex items-center gap-3 whitespace-nowrap text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
