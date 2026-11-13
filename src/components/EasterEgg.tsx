import { useEffect, useRef } from 'react'

interface ConfettiParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  rotation: number
  spin: number
  shape: 'rect' | 'circle'
  life: number
}

const colors = ['#fafafa', '#e5e5e5', '#d4d4d4', '#a3a3a3', '#737373', '#404040', '#171717']
const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

const EasterEgg = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<ConfettiParticle[]>([])
  const rafRef = useRef<number | undefined>(undefined)
  const runningRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const animate = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      ctx.clearRect(0, 0, width, height)

      particlesRef.current = particlesRef.current.filter((particle) => particle.life > 0)

      for (const particle of particlesRef.current) {
        particle.vy += 0.14
        particle.vx *= 0.995
        particle.x += particle.vx
        particle.y += particle.vy
        particle.rotation += particle.spin
        particle.life -= 1

        ctx.save()
        ctx.translate(particle.x, particle.y)
        ctx.rotate(particle.rotation)
        ctx.globalAlpha = Math.max(0, Math.min(1, particle.life / 40))
        ctx.fillStyle = particle.color
        if (particle.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2)
        }
        ctx.restore()
      }

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        runningRef.current = false
      }
    }

    const launch = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const count = 180
      particlesRef.current = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI - Math.PI / 2
        const speed = Math.random() * 9 + 5
        return {
          x: width / 2 + (Math.random() - 0.5) * width * 0.5,
          y: height * 0.35 + (Math.random() - 0.5) * 60,
          vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
          vy: Math.sin(angle) * speed - 4,
          size: Math.random() * 9 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.35,
          shape: Math.random() > 0.45 ? 'rect' : 'circle',
          life: 120 + Math.random() * 50,
        }
      })

      if (!runningRef.current) {
        runningRef.current = true
        rafRef.current = requestAnimationFrame(animate)
      }
    }

    let sequenceIndex = 0
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
      if (key === konami[sequenceIndex]) {
        sequenceIndex += 1
        if (sequenceIndex === konami.length) {
          sequenceIndex = 0
          launch()
        }
      } else {
        sequenceIndex = key === konami[0] ? 1 : 0
      }
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('launch-confetti', launch)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      runningRef.current = false
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('launch-confetti', launch)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[110]" />
}

export default EasterEgg
