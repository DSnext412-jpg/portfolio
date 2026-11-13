import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Briefcase, CheckCircle2, Users, type LucideIcon } from 'lucide-react'
import { experience, type ExperienceItem } from '../data/experience.ts'
import InteractiveName from './InteractiveName.tsx'

const typeMeta: Record<ExperienceItem['type'], { icon: LucideIcon; label: string; gradient: string }> = {
  work: { icon: Briefcase, label: 'Work', gradient: 'from-neutral-900 to-neutral-600' },
  program: { icon: Award, label: 'Program', gradient: 'from-neutral-700 to-neutral-500' },
  community: { icon: Users, label: 'Community', gradient: 'from-neutral-600 to-neutral-400' },
}

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="experience" className="relative pb-20 pt-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary mb-4">The journey</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <InteractiveName name="Experience & Milestones" highlight="Milestones" />
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A timeline of the work, programs and communities shaping how I build.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10">
            {experience.map((item, index) => {
              const meta = typeMeta[item.type]
              const Icon = meta.icon
              const isRight = index % 2 === 0
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className="relative pl-12 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  <div className="absolute left-4 top-6 z-10 -translate-x-1/2 md:left-1/2">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${meta.gradient} text-white shadow-lg ring-4 ring-background`}>
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`glass-card group relative w-full rounded-2xl p-6 ${
                      isRight ? 'md:col-start-2 md:pl-8' : 'md:col-start-1 md:pr-8'
                    }`}
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                        {meta.label}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground">{item.period}</span>
                    </div>

                    <h3 className="text-lg font-bold transition-colors group-hover:text-primary">{item.role}</h3>
                    <p className="mb-1 text-sm font-medium text-secondary">{item.organization}</p>
                    <p className="mb-3 text-xs text-muted-foreground">{item.location}</p>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

                    <ul className="mb-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
