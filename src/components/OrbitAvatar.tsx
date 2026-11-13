import { type CSSProperties } from 'react'
import { profile } from '../data/profile.ts'

const orbitChips = [
  { label: 'Python', orbit: 'a', start: '0%' },
  { label: 'Java', orbit: 'a', start: '25%' },
  { label: 'SQL', orbit: 'a', start: '50%' },
  { label: 'AI / ML', orbit: 'a', start: '75%' },
  { label: "API's", orbit: 'b', start: '0%' },
  { label: "LLM's", orbit: 'b', start: '33.33%' },
  { label: 'MCP', orbit: 'b', start: '66.66%' },
  { label: 'LangChain', orbit: 'c', start: '0%' },
  { label: 'Agents', orbit: 'c', start: '33.33%' },
  { label: 'RAG', orbit: 'c', start: '66.66%' },
] as const

const orbitDurations = { a: '40s', b: '54s', c: '68s' } as const

interface OrbitAvatarProps {
  photoSource?: string
  photoTarget?: string
  stageTarget?: string
  fill?: boolean
  className?: string
}

const OrbitAvatar = ({ photoSource, photoTarget, stageTarget, fill = false, className = '' }: OrbitAvatarProps) => {
  return (
    <div
      className={`orbit-stage relative flex items-center justify-center ${
        fill ? 'h-full w-full' : 'h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96'
      } ${className}`}
      data-orbit-stage={stageTarget ?? photoSource}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/30 via-secondary/20 to-transparent blur-3xl" />
      <div className="animate-spin-slow absolute inset-2 rounded-full bg-[conic-gradient(from_0deg,var(--primary),transparent_35%,var(--secondary),transparent_70%,var(--primary))] p-[2px]">
        <div className="h-full w-full rounded-full bg-background/80" />
      </div>
      <div className="animate-spin-reverse absolute inset-8 rounded-full border border-dashed border-primary/30" />

      <div
        data-photo-source={photoSource}
        data-photo-target={photoTarget}
        className="group/photo animate-float relative z-10 h-56 w-56 overflow-hidden rounded-full border-4 border-background/80 bg-gradient-to-br from-primary/20 to-secondary/20 shadow-2xl sm:h-64 sm:w-64 md:h-72 md:w-72"
      >
        <img
          src="/images/profile2.png"
          alt={profile.name}
          className="h-full w-full scale-[1.02] object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.08]"
          loading="eager"
        />
        <img
          src={profile.profileImage}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 ease-out group-hover/photo:scale-100 group-hover/photo:opacity-100"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
      </div>

      {orbitChips.map((chip) => (
        <span
          key={chip.label}
          aria-hidden
          className={`orbit-chip orbit-${chip.orbit} ${
            chip.orbit === 'b' ? 'orbit-reverse' : ''
          } pointer-events-none z-20 whitespace-nowrap rounded-full border border-border/70 bg-background/80 px-2.5 py-1 text-[10px] font-semibold shadow-lg backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-xs`}
          style={
            {
              '--orbit-start': chip.start,
              '--orbit-duration': orbitDurations[chip.orbit],
            } as CSSProperties
          }
        >
          {chip.label}
        </span>
      ))}
    </div>
  )
}

export default OrbitAvatar
