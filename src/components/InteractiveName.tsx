import { Fragment, useCallback, useEffect, useRef } from 'react'

interface InteractiveNameProps {
  name: string
  highlight?: string
  className?: string
}

const colorAt = (t: number) =>
  `color-mix(in srgb, var(--foreground) ${Math.round(100 - t * 50)}%, var(--muted-foreground))`

const accentAt = (t: number) =>
  `color-mix(in srgb, var(--primary) ${Math.round((1 - t) * 100)}%, var(--secondary))`

const InteractiveName = ({ name, highlight, className }: InteractiveNameProps) => {
  const containerRef = useRef<HTMLSpanElement>(null)
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([])
  const centersRef = useRef<Array<{ x: number; y: number }>>([])
  const frameRef = useRef<number | undefined>(undefined)

  const measure = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const containerRect = container.getBoundingClientRect()
    centersRef.current = letterRefs.current.map((letter) => {
      if (!letter) return { x: 0, y: 0 }
      const rect = letter.getBoundingClientRect()
      return {
        x: rect.left + rect.width / 2 - containerRect.left,
        y: rect.top + rect.height / 2 - containerRect.top,
      }
    })
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    measure()
    const timer = window.setTimeout(measure, 400)
    document.fonts?.ready.then(measure).catch(() => undefined)
    window.addEventListener('resize', measure)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', measure)
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [measure])

  const reset = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    letterRefs.current.forEach((letter) => {
      if (!letter) return
      letter.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
      letter.style.filter = 'none'
    })
  }

  const handleMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    const container = containerRef.current
    if (!container) return

    const rect = container.getBoundingClientRect()
    const pointerX = event.clientX - rect.left
    const pointerY = event.clientY - rect.top
    const radius = Math.max(110, rect.width * 0.12)

    if (frameRef.current) cancelAnimationFrame(frameRef.current)

    frameRef.current = requestAnimationFrame(() => {
      letterRefs.current.forEach((letter, index) => {
        if (!letter) return
        const center = centersRef.current[index]
        if (!center) return

        const dx = center.x - pointerX
        const dy = center.y - pointerY
        const distance = Math.hypot(dx, dy)
        const force = distance < radius ? 1 - distance / radius : 0

        if (force > 0.01 && distance > 0.01) {
          const offsetX = (dx / distance) * force * 18
          const offsetY = (dy / distance) * force * 18
          const scale = 1 + force * 0.22
          const rotate = (dx / distance) * force * 10
          letter.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale}) rotate(${rotate}deg)`
          letter.style.filter = `drop-shadow(0 0 ${Math.round(force * 18)}px rgba(150, 150, 150, ${(
            force * 0.7
          ).toFixed(2)}))`
        } else {
          letter.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
          letter.style.filter = 'none'
        }
      })
    })
  }

  const accentStart = highlight ? name.lastIndexOf(highlight) : -1
  const accentEnd = accentStart >= 0 ? accentStart + (highlight?.length ?? 0) : -1

  let cursor = 0
  const words = name.split(' ')
  const renderedWords = words.map((word, wordIndex) => {
    const wordStart = cursor
    cursor += word.length + 1

    return (
      <Fragment key={`word-${wordIndex}`}>
        <span className="inline-block whitespace-nowrap">
          {word.split('').map((char, charIndex) => {
            const index = wordStart + charIndex
            const isAccent = index >= accentStart && index < accentEnd
            const color = isAccent
              ? accentAt((index - accentStart) / Math.max(accentEnd - accentStart - 1, 1))
              : colorAt(index / Math.max(name.length - 1, 1))

            return (
              <span
                key={`${char}-${index}`}
                ref={(element) => {
                  letterRefs.current[index] = element
                }}
                className="hero-letter inline-block will-change-transform"
                style={{
                  color,
                  transition: 'transform 0.18s ease-out, filter 0.25s ease-out',
                }}
              >
                {char}
              </span>
            )
          })}
        </span>
        {wordIndex < words.length - 1 && (
          <span className="inline-block w-[0.28em]" />
        )}
      </Fragment>
    )
  })

  return (
    <span
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`relative inline-block max-w-full cursor-default ${className ?? ''}`}
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden>{renderedWords}</span>
    </span>
  )
}

export default InteractiveName
