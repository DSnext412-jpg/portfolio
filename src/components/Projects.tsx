import { useEffect, useMemo, useState } from 'react'
import Tilt from 'react-parallax-tilt'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  Sparkles,
  Star,
  X,
  type LucideIcon,
} from 'lucide-react'
import { projects, projectCategories, type Project, type ProjectCategory } from '../data/projects.ts'
import InteractiveName from './InteractiveName.tsx'

const iconMap: Record<Project['icon'], LucideIcon> = {
  brain: Sparkles,
  globe: Globe,
  database: Database,
  cpu: Cpu,
  code: Code2,
  sparkles: Star,
}

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const visibleProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  )

  useEffect(() => {
    if (!selected) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="projects" className="relative pb-20 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary mb-4">Selected work</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <InteractiveName name="Projects & Experiments" highlight="Experiments" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Things I have built while learning, shipping and exploring new ideas.
          </p>
        </motion.div>

        {projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-12 flex flex-wrap justify-center gap-2"
          >
            {projectCategories.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-secondary"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </motion.div>
        )}

        {visibleProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="glass-card mx-auto max-w-2xl rounded-3xl p-10 text-center sm:p-12"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-border/70 bg-gradient-to-br from-neutral-800 to-neutral-600 text-white shadow-lg">
              <FolderGit2 className="h-7 w-7" />
            </div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.35em] text-primary">In progress</p>
            <h3 className="text-2xl font-bold sm:text-3xl">Projects coming soon</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              I&apos;m putting together a fresh set of projects and case studies. Check back soon, or follow along on GitHub
              in the meantime.
            </p>
            <a
              href="https://github.com/DSnext412-jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" />
              Follow on GitHub
            </a>
          </motion.div>
        ) : (
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const Icon = iconMap[project.icon]
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                >
                  <Tilt
                    tiltMaxAngleX={7}
                    tiltMaxAngleY={7}
                    glareEnable
                    glareMaxOpacity={0.12}
                    glareColor="#ffffff"
                    glarePosition="all"
                    scale={1.015}
                    transitionSpeed={1400}
                    className="h-full"
                  >
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="glass-card group flex h-full w-full flex-col overflow-hidden rounded-2xl text-left"
                    >
                      <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.4),transparent_45%)]" />
                        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />
                        <div className="absolute left-5 top-5 flex items-center gap-2">
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                              <Star className="h-3 w-3 fill-current" />
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="absolute right-5 top-5 rounded-full bg-black/25 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                          {project.year}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                            <Icon className="h-9 w-9 text-white" />
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </div>
                        <p className="mb-1 text-sm font-medium text-primary/80">{project.tagline}</p>
                        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>

                        <div className="mt-auto flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>
                  </Tilt>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
        )}

        {projects.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-14 flex justify-center"
          >
            <a
              href="https://github.com/DSnext412-jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/50 px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
            >
              <FolderGit2 className="h-4 w-4" />
              Browse more on GitHub
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} details`}
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border/70 bg-background/95 shadow-2xl backdrop-blur-xl"
            >
              <div className={`relative h-44 bg-gradient-to-br ${selected.gradient}`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.4),transparent_45%)]" />
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:28px_28px]" />
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="absolute right-4 top-4 rounded-full bg-black/25 p-2 text-white backdrop-blur transition-colors hover:bg-black/40"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                    {selected.category} · {selected.year}
                  </p>
                  <h3 className="mt-1 text-3xl font-bold text-white">{selected.title}</h3>
                  <p className="text-sm font-medium text-white/85">{selected.tagline}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="mb-6 leading-relaxed text-muted-foreground">{selected.description}</p>

                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground/80">
                  What it does
                </h4>
                <ul className="mb-6 space-y-2.5">
                  {selected.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground/80">
                  Tech stack
                </h4>
                <div className="mb-8 flex flex-wrap gap-2">
                  {selected.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
                    >
                      <Github className="h-4 w-4" />
                      View Code
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
