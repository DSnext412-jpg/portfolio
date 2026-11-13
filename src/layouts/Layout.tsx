import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollProgress from '../components/ScrollProgress'
import ThemeSwitcher from '../components/ThemeSwitcher'
import CursorEffect from '../components/CursorEffect'
import LoadingScreen from '../components/LoadingScreen'
import ParticleField from '../components/ParticleField'
import CommandPalette from '../components/CommandPalette'
import EasterEgg from '../components/EasterEgg'
import ProfileFlight, { type FlightRect } from '../components/ProfileFlight'
import { profile } from '../data/profile.ts'

const pageTitles: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/arcade': 'Google Arcade',
  '/education': 'Education',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/github-stats': 'GitHub',
  '/coding-profiles': 'Coding Profiles',
  '/statistics': 'Statistics',
  '/contact': 'Contact',
}

const toRect = (rect: DOMRect): FlightRect => ({
  top: rect.top,
  left: rect.left,
  width: rect.width,
  height: rect.height,
})

function Layout() {
  const location = useLocation()
  const previousPath = useRef(location.pathname)
  const pendingStart = useRef<{ rect: FlightRect; at: number } | null>(null)
  const [flight, setFlight] = useState<{ start: FlightRect; target: FlightRect | null } | null>(null)

  useEffect(() => {
    const captureStart = () => {
      if (location.pathname !== '/') return
      const sourcePhoto = document.querySelector<HTMLElement>('[data-photo-source="home"]')
      const source = sourcePhoto?.closest<HTMLElement>('[data-orbit-stage]') ?? sourcePhoto
      if (!source) return

      const rect = source.getBoundingClientRect()
      if (rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight) {
        pendingStart.current = { rect: toRect(rect), at: Date.now() }
      }
    }

    document.addEventListener('click', captureStart, true)
    return () => document.removeEventListener('click', captureStart, true)
  }, [location.pathname])

  useEffect(() => {
    const label = pageTitles[location.pathname] ?? 'Portfolio'
    document.title = `${label} · ${profile.name}`

    const previous = previousPath.current
    previousPath.current = location.pathname

    if (previous === '/' && location.pathname === '/about') {
      const pending = pendingStart.current
      if (pending && Date.now() - pending.at < 1500) {
        setFlight({ start: pending.rect, target: null })
      }
      pendingStart.current = null
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    if (!flight || flight.target) return

    let cancelled = false
    let frame = 0
    let settleTimer = 0
    const startedAt = performance.now()

    const waitForTarget = () => {
      if (cancelled) return
      const target = document.querySelector<HTMLElement>('[data-orbit-stage="about"]')

      if (target) {
        settleTimer = window.setTimeout(() => {
          if (cancelled) return
          const rect = target.getBoundingClientRect()
          if (rect.width > 0) {
            setFlight((current) => (current ? { ...current, target: toRect(rect) } : current))
          } else {
            setFlight(null)
          }
        }, 320)
        return
      }

      if (performance.now() - startedAt < 3000) {
        frame = requestAnimationFrame(waitForTarget)
      } else {
        setFlight(null)
      }
    }

    frame = requestAnimationFrame(waitForTarget)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      window.clearTimeout(settleTimer)
    }
  }, [flight])

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <ParticleField />
      <LoadingScreen />
      <ScrollProgress />
      <ThemeSwitcher />
      <CursorEffect />
      <CommandPalette />
      <EasterEgg />

      <Navbar />

      {flight && <ProfileFlight start={flight.start} target={flight.target} onComplete={() => setFlight(null)} />}

      <main className="relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  )
}

export default Layout
