import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import OrbitAvatar from './OrbitAvatar.tsx'

export interface FlightRect {
  top: number
  left: number
  width: number
  height: number
}

interface ProfileFlightProps {
  start: FlightRect
  target: FlightRect | null
  onComplete: () => void
}

const ProfileFlight = ({ start, target, onComplete }: ProfileFlightProps) => {
  const [settling, setSettling] = useState(false)

  useEffect(() => {
    document.body.classList.add('flight-active')
    return () => document.body.classList.remove('flight-active')
  }, [])

  const finishFlight = () => {
    if (!target || settling) return

    setSettling(true)
    document.body.classList.remove('flight-active')
    window.setTimeout(onComplete, 170)
  }

  return createPortal(
    <motion.div
      initial={{ x: start.left, y: start.top, width: start.width, height: start.height, opacity: 1 }}
      animate={
        target
          ? {
              x: target.left,
              y: target.top,
              width: target.width,
              height: target.height,
              opacity: settling ? 0 : 1,
            }
          : { x: start.left, y: start.top, width: start.width, height: start.height, opacity: 1 }
      }
      transition={
        settling
          ? { duration: 0.17, ease: 'easeOut' }
          : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
      }
      onAnimationComplete={finishFlight}
      className="pointer-events-none fixed left-0 top-0 z-[70]"
      data-photo-flight
      aria-hidden
    >
      <div className="relative h-full w-full">
        <OrbitAvatar fill />
      </div>
    </motion.div>,
    document.body
  )
}

export default ProfileFlight
