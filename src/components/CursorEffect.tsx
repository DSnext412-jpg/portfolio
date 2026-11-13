import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const CursorEffect = () => {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 })
  const dotX = useSpring(x, { stiffness: 900, damping: 45 })
  const dotY = useSpring(y, { stiffness: 900, damping: 45 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    setEnabled(true)

    const updatePosition = (event: MouseEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }

    const updateHover = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      setHovering(Boolean(target?.closest('a, button, input, textarea, select, [role="button"]')))
    }

    window.addEventListener('mousemove', updatePosition)
    window.addEventListener('mouseover', updateHover)

    return () => {
      window.removeEventListener('mousemove', updatePosition)
      window.removeEventListener('mouseover', updateHover)
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: hovering ? 1.9 : 1, opacity: hovering ? 1 : 0.65 }}
        transition={{ duration: 0.2 }}
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-primary/60 bg-primary/10 backdrop-blur-[1px]"
      />
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{ scale: hovering ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
        className="absolute -left-1 -top-1 h-2 w-2 rounded-full bg-gradient-to-br from-primary to-secondary"
      />
    </div>
  )
}

export default CursorEffect
