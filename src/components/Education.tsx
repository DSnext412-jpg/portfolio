import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { education } from '../data/education.ts'
import InteractiveName from './InteractiveName.tsx'

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="education" className="relative overflow-hidden pb-20 pt-28">
      <div className="pointer-events-none absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-primary">Academic path</p>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            <InteractiveName name="Education & Achievements" highlight="Achievements" />
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            The foundation behind how I think, build and keep learning.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-6 top-4 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-primary/70 via-border to-transparent md:left-1/2 md:-translate-x-1/2" />

          {education.map((edu, index) => {
            const isLeft = index % 2 === 0
            const degreeLabel = index === 0 ? 'Degree' : '12th Class'
            return (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 34 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * (index + 1) }}
                className="relative mb-10 pl-16 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
              >
                <div className="absolute left-6 top-7 z-10 -translate-x-1/2 md:left-1/2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-neutral-800 to-neutral-600 text-white shadow-lg ring-4 ring-background">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                </div>

                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className={`glass-card group relative overflow-hidden rounded-3xl p-7 sm:p-8 ${
                    isLeft ? 'md:col-start-1 md:mr-6' : 'md:col-start-2 md:ml-6'
                  }`}
                >
                  <div className="pointer-events-none absolute -right-5 -top-10 select-none text-[8rem] font-black leading-none tracking-tighter text-primary/[0.055]">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="relative">
                    <div className="mb-6 min-w-0">
                      <span className="mb-2 inline-flex rounded-full border border-border/70 bg-muted/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {edu.field}
                      </span>
                      <h3 className="text-xl font-bold leading-tight">{edu.institution}</h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5" />
                        {edu.location}
                      </p>
                    </div>

                    <div className="relative rounded-2xl border border-border/60 bg-muted/30 p-4">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        {degreeLabel}
                      </p>
                      <p className="text-sm font-semibold leading-snug text-foreground">{edu.degree}</p>
                    </div>

                    {edu.achievements.length > 0 && (
                      <ul className="mt-5 space-y-2">
                        {edu.achievements.map((achievement) => (
                          <li key={achievement} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </motion.article>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-14 flex justify-center"
        >
          <div className="glassmorphism inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Always building on the fundamentals
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
