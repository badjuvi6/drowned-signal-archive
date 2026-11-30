import { useState } from 'react'
import { applySwitch, SWITCHES } from '@/data/story/switches'
import type { SwitchId } from '@/data/story/ids'
import { reportSwitch } from '@/services/discovery/discoveryService'
import { visitorStore, useVisitorSelector } from '@/stores/visitorStore'

/** CTRL-01: four real switches. Interlocks refuse; cutting AUX POWER drops what depends on it. */
export function SwitchboardBody() {
  const equipment = useVisitorSelector((s) => s.equipment)
  const [message, setMessage] = useState('')

  const toggle = (id: SwitchId) => {
    const target = !equipment[id]
    const result = applySwitch(visitorStore.getState().equipment, id, target)
    const label = SWITCHES.find((s) => s.id === id)!.label
    if (!result.ok) { setMessage(result.reason); return }
    reportSwitch(id, target)
    const dropped = result.cascaded.map((c) => SWITCHES.find((s) => s.id === c)!.label)
    setMessage(`${label} ${target ? 'ON' : 'OFF'}${dropped.length ? `. ${dropped.join(' and ')} dropped with it.` : '.'}`)
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {SWITCHES.map((s) => {
          const on = equipment[s.id]
          return (
            <li key={s.id} className="border border-steel-500/35 p-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span aria-hidden className={`size-2.5 rounded-full transition-colors duration-(--duration-base) ${on ? 'bg-amber-muted-300' : 'bg-steel-700'}`} />
                  <span className="font-mono text-sm uppercase tracking-[0.18em] text-fog">{s.label}</span>
                </div>
                <button
                  type="button" role="switch" aria-checked={on} aria-label={s.label}
                  onClick={() => toggle(s.id)}
                  className="relative h-11 w-16 shrink-0 touch-manipulation rounded-sm border border-steel-500/60 bg-abyss-950/70 outline-offset-2"
                >
                  <span aria-hidden className={`absolute inset-y-1 w-7 rounded-[2px] border border-steel-300/60 transition-all duration-(--duration-base) ease-(--ease-tide) ${on ? 'left-[calc(100%-2rem)] bg-amber-muted-500/80' : 'left-1 bg-steel-500/60'}`} />
                  <span className="sr-only">{on ? 'On' : 'Off'}</span>
                </button>
              </div>
              <p className="mt-2 text-xs leading-snug text-marine-200">{s.effect}</p>
            </li>
          )
        })}
      </ul>
      <p aria-live="polite" role="status" className="min-h-5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-amber-muted-300">{message}</p>

      <p className="border border-dashed border-steel-500/50 bg-fog/[0.06] px-3 py-2 font-mono text-[0.78rem] tracking-[0.12em] text-fog/90 -rotate-[0.6deg]">
        ARCHIVE BUS: LEAVE OFF. <span className="text-steel-300">V.</span>
        <span className="mt-1 block text-[0.62rem] uppercase tracking-[0.2em] text-steel-300">Strip of tape across the lowest switch</span>
      </p>
    </div>
  )
}
