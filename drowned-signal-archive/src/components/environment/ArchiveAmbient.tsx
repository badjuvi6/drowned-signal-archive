import { UnderwaterParticles } from '@/components/environment/UnderwaterParticles'
import { useVisitorSelector } from '@/stores/visitorStore'

/** Lighting for the Archive Chamber. Quieter and older than the Signal Room; the terminal chassis wakes when the bus is live. */
export function ArchiveAmbient({ active }: { active: boolean }) {
  const bus = useVisitorSelector((s) => s.equipment['archive-bus'])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0" style={{ background: 'rgb(3 8 15 / 0.3)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 28%, rgb(3 8 15 / 0.65) 100%)' }} />
      <div className="absolute transition-opacity duration-[1800ms]" style={{ left: '78%', top: '48%', width: '10%', height: '14%', opacity: bus ? 1 : 0 }}>
        <div className="glow-drift h-full w-full" style={{ background: 'radial-gradient(closest-side, rgb(127 176 168 / 0.4), rgb(127 176 168 / 0.1) 60%, transparent)', mixBlendMode: 'screen' }} />
      </div>
      <UnderwaterParticles active={active} />
    </div>
  )
}
