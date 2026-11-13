import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  accent: boolean
}

const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0
    let particleColor = '#a3a3a3'
    let accentColor = '#fafafa'

    const resolveColors = () => {
      const styles = getComputedStyle(document.documentElement)
      particleColor = styles.getPropertyValue('--muted-foreground').trim() || '#a3a3a3'
      accentColor = styles.getPropertyValue('--foreground').trim() || '#fafafa'
    }

    resolveColors()

    const buildParticles = () => {
      const count = Math.min(110, Math.max(28, Math.floor((width * height) / 18000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.7,
        accent: Math.random() > 0.72,
      }))
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildParticles()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        if (!reduceMotion) {
          p.x += p.vx
          p.y += p.vy

          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < 140 && dist > 0.01) {
            const force = (140 - dist) / 140
            p.x += (dx / dist) * force * 1.4
            p.y += (dy / dist) * force * 1.4
          }

          if (p.x < -20) p.x = width + 20
          if (p.x > width + 20) p.x = -20
          if (p.y < -20) p.y = height + 20
          if (p.y > height + 20) p.y = -20
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.globalAlpha = p.accent ? 0.5 : 0.35
        ctx.fillStyle = p.accent ? accentColor : particleColor
        ctx.fill()
      }

      ctx.globalAlpha = 1

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.globalAlpha = 0.14 * (1 - dist / 120)
            ctx.strokeStyle = particleColor
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      ctx.globalAlpha = 1

      if (!reduceMotion) frame = requestAnimationFrame(draw)
    }

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    const onMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    const themeObserver = new MutationObserver(resolveColors)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      themeObserver.disconnect()
    }
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div
        className="aurora-blob -left-32 top-0 h-[28rem] w-[28rem] bg-primary/30"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="aurora-blob right-0 top-1/4 h-[24rem] w-[24rem] bg-secondary/25"
        style={{ animationDelay: '-11s' }}
      />
      <div
        className="aurora-blob bottom-0 left-1/3 h-[30rem] w-[30rem] bg-primary/20"
        style={{ animationDelay: '-17s' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />
    </div>
  )
}

export default ParticleField
