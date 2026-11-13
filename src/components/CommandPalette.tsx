import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Cloud,
  Code2,
  Command,
  FolderGit2,
  Github,
  GraduationCap,
  Home,
  Instagram,
  Linkedin,
  Mail,
  PartyPopper,
  Search,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { navItems, profile } from '../data/profile.ts'

interface PaletteCommand {
  id: string
  label: string
  hint: string
  section: 'Navigate' | 'Connect' | 'Fun'
  icon: LucideIcon
  run: () => void
}

const iconByPath: Record<string, LucideIcon> = {
  home: Home,
  about: UserRound,
  arcade: Cloud,
  education: GraduationCap,
  projects: FolderGit2,
  experience: Briefcase,
  'github-stats': Github,
  'coding-profiles': Code2,
  statistics: BarChart3,
  contact: Mail,
}

const openExternal = (url: string) => {
  if (url) window.open(url, '_blank', 'noopener,noreferrer')
}

const CommandPalette = () => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const commands = useMemo<PaletteCommand[]>(() => {
    const navigation = navItems.map((item) => ({
      id: `nav-${item.path}`,
      label: item.label,
      hint: item.path === 'home' ? '/' : `/${item.path}`,
      section: 'Navigate' as const,
      icon: iconByPath[item.path] ?? ArrowRight,
      run: () => navigate(item.path === 'home' ? '/' : `/${item.path}`),
    }))

    const socials: PaletteCommand[] = [
      {
        id: 'github',
        label: 'GitHub Profile',
        hint: 'github.com',
        section: 'Connect',
        icon: Github,
        run: () => openExternal(profile.github),
      },
      {
        id: 'linkedin',
        label: 'LinkedIn Profile',
        hint: 'linkedin.com',
        section: 'Connect',
        icon: Linkedin,
        run: () => openExternal(profile.linkedIn),
      },
      {
        id: 'instagram',
        label: 'Instagram',
        hint: 'instagram.com',
        section: 'Connect',
        icon: Instagram,
        run: () => openExternal(profile.instagram),
      },
      {
        id: 'email',
        label: 'Send an Email',
        hint: profile.email,
        section: 'Connect',
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`
        },
      },
    ]

    const celebrate: PaletteCommand = {
      id: 'confetti',
      label: 'Celebrate',
      hint: 'launch confetti',
      section: 'Fun',
      icon: PartyPopper,
      run: () => window.dispatchEvent(new Event('launch-confetti')),
    }

    return [...navigation, ...socials, celebrate]
  }, [navigate])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (command) =>
        command.label.toLowerCase().includes(q) ||
        command.hint.toLowerCase().includes(q) ||
        command.section.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
      if (event.key === 'Escape') setOpen(false)
    }

    const openHandler = () => setOpen(true)

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('open-command-palette', openHandler)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('open-command-palette', openHandler)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const timeout = setTimeout(() => inputRef.current?.focus(), 40)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(timeout)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
    }
  }, [open])

  const runCommand = (command: PaletteCommand | undefined) => {
    if (!command) return
    command.run()
    setOpen(false)
  }

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((prev) => (prev + 1) % Math.max(filtered.length, 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((prev) => (prev - 1 + filtered.length) % Math.max(filtered.length, 1))
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      runCommand(filtered[activeIndex])
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border/70 bg-background/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-border/60 px-4">
              <Search className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search pages, profiles and links..."
                className="h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <kbd className="hidden rounded border border-border/70 bg-muted/50 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:block">
                ESC
              </kbd>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No results for "{query}"
                </div>
              ) : (
                (['Navigate', 'Connect', 'Fun'] as const).map((section) => {
                  const sectionItems = filtered.filter((command) => command.section === section)
                  if (sectionItems.length === 0) return null
                  return (
                    <div key={section} className="mb-1">
                      <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                        {section}
                      </p>
                      {sectionItems.map((command) => {
                        const index = filtered.indexOf(command)
                        const active = index === activeIndex
                        const Icon = command.icon
                        return (
                          <button
                            key={command.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(index)}
                            onClick={() => runCommand(command)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              active ? 'bg-primary/10' : 'hover:bg-muted/50'
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                                active ? 'bg-primary/15 text-primary' : 'bg-muted/50 text-muted-foreground'
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="flex-1 truncate text-sm font-medium">{command.label}</span>
                            <span className="hidden truncate text-xs text-muted-foreground sm:block">{command.hint}</span>
                            {active && <ArrowRight className="h-3.5 w-3.5 text-primary" />}
                          </button>
                        )
                      })}
                    </div>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/60 px-4 py-2.5 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Command className="h-3 w-3" /> Command palette
              </span>
              <span className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette
