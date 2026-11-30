import { useId, useState } from 'react'
import type { HotspotDefinition } from '@/scenes/sceneTypes'
import type { HotspotAvailability } from '@/scenes/availability'

interface HotspotProps {
  def: HotspotDefinition
  availability: Exclude<HotspotAvailability, 'hidden'>
  /** Already inspected / used. */
  seen: boolean
  disabled: boolean
  onActivate: () => void
  onFocusEl: (el: HTMLElement) => void
}

/**
 * A point on a physical object. Quiet by default (a small ring); hover or focus reveals the
 * object's label. Un-inspected points are amber, inspected ones settle to steel.
 */
export function Hotspot({ def, availability, seen, disabled, onActivate, onFocusEl }: HotspotProps) {
  const descId = useId()
  const [burst, setBurst] = useState(0)
  const locked = availability === 'locked'
  const isDoor = def.kind === 'door'
  const side = def.at.x > 0.72 ? 'right-0' : def.at.x < 0.22 ? 'left-0' : 'left-1/2 -translate-x-1/2'
  const vertical = def.at.y < 0.2 ? 'top-full mt-1' : 'bottom-full mb-1'

  return (
    <div className="absolute z-10" style={{ left: `${def.at.x * 100}%`, top: `${def.at.y * 100}%` }}>
      <button
        type="button"
        disabled={disabled}
        aria-describedby={descId}
        aria-label={`${def.label}${locked ? ', locked' : ''}${seen ? ', inspected' : ''}`}
        // Re-centre only for keyboard focus; doing it on pointer focus moves the target out from under a click.
        onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) onFocusEl(e.currentTarget) }}
        onClick={() => { setBurst((b) => b + 1); onActivate() }}
        className="group relative -translate-x-1/2 -translate-y-1/2 grid size-12 touch-manipulation cursor-pointer place-items-center rounded-full disabled:cursor-default"
      >
        {!seen && !locked && <span aria-hidden className="hs-breathe absolute size-5 rounded-full border border-amber-muted-300/70" />}
        {burst > 0 && <span key={burst} aria-hidden className="hs-burst absolute size-5 rounded-full border border-monitor-glow" />}
        <span
          aria-hidden
          className={`relative grid place-items-center border bg-abyss-950/45 backdrop-blur-[1px] transition-transform duration-(--duration-base) ease-(--ease-tide) group-hover:scale-125 group-focus-visible:scale-125 ${isDoor ? 'h-6 w-4 rounded-[3px]' : 'size-5 rounded-full'} ${locked ? 'border-dashed border-steel-500' : seen ? 'border-steel-300/80' : 'border-amber-muted-300'}`}
        >
          <span className={`block rounded-full ${isDoor ? 'h-px w-2' : 'size-1.5'} ${isDoor ? 'rounded-none' : ''} ${locked ? 'bg-steel-500' : seen ? 'bg-steel-300' : 'bg-amber-muted-300'}`} />
        </span>
        <span
          aria-hidden
          className={`pointer-events-none absolute ${side} ${vertical} z-20 w-max max-w-[15rem] border border-steel-500/40 bg-abyss-950/85 px-3 py-2 text-left opacity-0 transition-opacity duration-(--duration-base) group-hover:opacity-100 group-focus-visible:opacity-100`}
        >
          <span className="readout block">{def.id.replace('RETURN-SR', 'EXIT')}</span>
          <span className="mt-0.5 block font-display text-sm tracking-wide text-fog">{def.label}</span>
          <span className="mt-1 block text-[0.7rem] leading-snug text-marine-200">{locked ? def.availability?.lockedHint : def.hint}</span>
        </span>
      </button>
      <span id={descId} className="sr-only">{locked ? def.availability?.lockedHint : def.hint}</span>
    </div>
  )
}
