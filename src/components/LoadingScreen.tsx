import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MousePointer2 } from 'lucide-react'

type BootLine = {
  text: string
  tone: 'code' | 'run' | 'ok'
}

const bootLines: BootLine[] = [
  { text: 'import asyncio, portfolio', tone: 'code' },
  { text: 'from core import profile, projects, ui', tone: 'code' },
  { text: 'profile.load("Dipak Sonawane")', tone: 'run' },
  { text: 'identity mounted', tone: 'ok' },
  { text: 'projects.render(count=14)', tone: 'run' },
  { text: 'projects compiled', tone: 'ok' },
  { text: 'ui.compose(theme="monochrome")', tone: 'run' },
  { text: 'interface assembled', tone: 'ok' },
  { text: 'cursors.spawn(count=24)', tone: 'run' },
  { text: 'cursor swarm ready', tone: 'ok' },
  { text: 'ui.build("home")', tone: 'run' },
  { text: 'build sequence queued', tone: 'ok' },
]

const cursorLabels = ['ui', 'css', 'tsx', 'fx', 'svg', 'py', 'dom', 'ai']

interface CursorPath {
  points: Array<{ x: number; y: number }>
  targetX: number
  targetY: number
  delay: number
  duration: number
  rotate: number
  label: string
}

interface BuildBlock {
  top: string
  left: string
  width: string
  height: string
  delay: number
  radius?: string
  origin?: string
}

const buildBlocks: BuildBlock[] = [
  { top: '4%', left: '4%', width: '92%', height: '8%', delay: 0.35, radius: '14px' },
  { top: '20%', left: '7%', width: '14%', height: '3%', delay: 0.5, radius: '999px' },
  { top: '28%', left: '7%', width: '42%', height: '5%', delay: 0.62, radius: '10px' },
  { top: '35%', left: '7%', width: '33%', height: '5%', delay: 0.72, radius: '10px' },
  { top: '45%', left: '7%', width: '40%', height: '2.5%', delay: 0.84, radius: '999px' },
  { top: '49%', left: '7%', width: '35%', height: '2.5%', delay: 0.94, radius: '999px' },
  { top: '53%', left: '7%', width: '30%', height: '2.5%', delay: 1.04, radius: '999px' },
  { top: '61%', left: '7%', width: '16%', height: '4%', delay: 1.14, radius: '999px' },
  { top: '20%', left: '66%', width: '28%', height: '50%', delay: 0.55, radius: '9999px', origin: 'center' },
  { top: '17%', left: '62%', width: '8%', height: '3%', delay: 0.8, radius: '999px' },
  { top: '73%', left: '81%', width: '8%', height: '3%', delay: 1.08, radius: '999px' },
  { top: '86%', left: '4%', width: '92%', height: '7%', delay: 1.22, radius: '14px' },
]

const createCursorPaths = (): CursorPath[] => {
  const width = window.innerWidth
  const height = window.innerHeight
  const centerX = width / 2
  const centerY = height / 2
  const edgeRadius = Math.max(width, height) * 0.78

  return Array.from({ length: 24 }, (_, index) => {
    const angle = (Math.PI * 2 * index) / 24
    const startX = centerX + Math.cos(angle) * edgeRadius
    const startY = centerY + Math.sin(angle) * edgeRadius
    const targetX = width * (0.12 + Math.random() * 0.76)
    const targetY = height * (0.14 + Math.random() * 0.72)
    const controlX = (startX + targetX) / 2 + (Math.random() - 0.5) * width * 0.34
    const controlY = (startY + targetY) / 2 + (Math.random() - 0.5) * height * 0.34

    const points = Array.from({ length: 5 }, (_, step) => {
      const t = step / 4
      const inverse = 1 - t

      return {
        x: inverse * inverse * startX + 2 * inverse * t * controlX + t * t * targetX,
        y: inverse * inverse * startY + 2 * inverse * t * controlY + t * t * targetY,
      }
    })

    return {
      points,
      targetX,
      targetY,
      delay: 0.08 + Math.random() * 0.55,
      duration: 1.9 + Math.random() * 0.75,
      rotate: -14 + Math.random() * 28,
      label: cursorLabels[index % cursorLabels.length],
    }
  })
}

const CursorSwarm = ({ onComplete }: { onComplete: () => void }) => {
  const paths = useMemo(createCursorPaths, [])

  useEffect(() => {
    const timer = window.setTimeout(onComplete, 3600)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35 } }}
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
      aria-hidden
    >
      <motion.div
        initial={{ opacity: 0.62 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.1, delay: 0.2, ease: 'easeInOut' }}
        className="absolute inset-0 bg-background"
      />
      <div className="bg-grid absolute inset-0 opacity-40" />

      <motion.div
        initial={{ y: '-20vh' }}
        animate={{ y: '120vh' }}
        transition={{ duration: 2.4, delay: 0.25, repeat: 1, ease: 'linear' }}
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-foreground/[0.07] to-transparent"
      />

      <div className="absolute inset-0">
        {buildBlocks.map((block, index) => (
          <motion.div
            key={`block-${index}`}
            initial={{ opacity: 0, scaleX: 0.12, scaleY: 0.7 }}
            animate={{
              opacity: [0, 0.65, 0.65, 0],
              scaleX: [0.12, 1, 1, 1],
              scaleY: [0.7, 1, 1, 1],
            }}
            transition={{
              duration: 2.2,
              delay: block.delay,
              times: [0, 0.18, 0.72, 1],
              ease: 'easeOut',
            }}
            style={{
              top: block.top,
              left: block.left,
              width: block.width,
              height: block.height,
              borderRadius: block.radius,
              transformOrigin: block.origin ?? 'left center',
            }}
            className="absolute border border-foreground/20 bg-foreground/[0.045] backdrop-blur-[1px]"
          />
        ))}
      </div>

      {paths.map((path, index) => (
        <motion.span
          key={`ripple-${index}`}
          className="absolute h-3 w-3 rounded-full border border-foreground/50"
          style={{ x: path.targetX - 6, y: path.targetY - 6 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 0.5, 0], scale: [0, 1.8, 2.6] }}
          transition={{
            delay: path.delay + path.duration * 0.78,
            duration: 0.7,
            ease: 'easeOut',
          }}
        />
      ))}

      {paths.map((path, index) => (
        <motion.div
          key={`cursor-${index}`}
          className="absolute left-0 top-0 will-change-transform"
          initial={{
            x: path.points[0].x,
            y: path.points[0].y,
            opacity: 0,
            scale: 0.45,
            rotate: path.rotate,
          }}
          animate={{
            x: path.points.map((point) => point.x),
            y: path.points.map((point) => point.y),
            opacity: [0, 1, 1, 1, 0],
            scale: [0.45, 0.9, 1, 1, 0.75],
            rotate: [path.rotate, path.rotate + 5, path.rotate - 4, path.rotate + 2, path.rotate],
          }}
          transition={{
            duration: path.duration,
            delay: path.delay,
            ease: 'easeInOut',
          }}
        >
          <div className="relative">
            <MousePointer2 className="h-5 w-5 fill-foreground text-foreground drop-shadow-md" />
            <span className="absolute left-4 top-4 rounded-full border border-border/70 bg-background/80 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
              {path.label}
            </span>
          </div>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0, 1, 1, 0], y: [8, 0, 0, -6] }}
        transition={{ duration: 3.2, delay: 0.18, times: [0, 0.14, 0.78, 1] }}
        className="absolute inset-x-0 bottom-10 flex justify-center"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
          building home page
        </span>
      </motion.div>
    </motion.div>
  )
}

const LoadingScreen = () => {
  const [phase, setPhase] = useState<'loading' | 'building' | 'done'>('loading')
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    const timers = bootLines.map((_, index) =>
      window.setTimeout(() => setVisibleLines(index + 1), index * 240)
    )
    const finishTimer = window.setTimeout(() => setPhase('building'), 3200)

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      window.clearTimeout(finishTimer)
    }
  }, [])

  useEffect(() => {
    if (phase === 'done') return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [phase])

  const finishBuild = useCallback(() => setPhase('done'), [])

  const progress = Math.round((visibleLines / bootLines.length) * 100)

  return (
    <AnimatePresence>
      {phase === 'loading' && (
        <motion.div
          key="python-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)', transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-background p-4 sm:p-6"
          role="status"
          aria-label="Loading portfolio"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.06),transparent_55%)]" />

          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 text-neutral-200 shadow-[0_30px_120px_-40px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center gap-2 border-b border-neutral-800 bg-neutral-900/80 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-500" />
              <span className="ml-2 font-mono text-[11px] text-neutral-400">python3 boot.py</span>
              <span className="ml-auto flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neutral-300" />
                running
              </span>
            </div>

            <div className="p-5 font-mono text-[11px] leading-relaxed sm:p-6 sm:text-xs">
              <div className="mb-4 flex items-center gap-2 text-neutral-500">
                <span className="text-neutral-300">$</span>
                python3 boot.py
              </div>

              <div className="min-h-[13.5rem] space-y-1.5 sm:min-h-[15rem]">
                {bootLines.slice(0, visibleLines).map((line, index) => (
                  <motion.div
                    key={`${line.text}-${index}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18 }}
                    className="flex gap-2"
                  >
                    <span className="w-7 flex-shrink-0 text-neutral-600">
                      {line.tone === 'ok' ? '✓' : '>>>'}
                    </span>
                    <span
                      className={
                        line.tone === 'ok'
                          ? 'text-neutral-500'
                          : line.tone === 'code'
                            ? 'text-neutral-300'
                            : 'text-neutral-100'
                      }
                    >
                      {line.text}
                    </span>
                    {line.tone === 'ok' && <span className="ml-auto text-neutral-600">done</span>}
                  </motion.div>
                ))}

                {visibleLines < bootLines.length && (
                  <span className="ml-8 inline-block h-3.5 w-1.5 animate-pulse bg-neutral-400 align-middle" />
                )}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-neutral-800">
                  <motion.div
                    className="h-full rounded-full bg-neutral-300"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  />
                </div>
                <span className="w-8 text-right text-[10px] tabular-nums text-neutral-500">{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {phase === 'building' && <CursorSwarm key="cursor-swarm" onComplete={finishBuild} />}
    </AnimatePresence>
  )
}

export default LoadingScreen
