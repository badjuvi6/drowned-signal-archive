import { useEffect, useRef, useState } from 'react'
import { useRevealDelay } from '@/hooks/useRevealDelay'

interface EnterArchiveProps {
  onActivate: () => void
  activated: boolean
  /** ms after mount before the control is revealed and focusable. */
  startMs?: number
}

/**
 * Integrated entry control: a signal node, a label and a hairline, not a boxed CTA.
 * Uses a real <button>: Enter/Space/touch all work. Re-activation is ignored while busy.
 */
export function EnterArchive({ onActivate, activated, startMs = 4800 }: EnterArchiveProps) {
  const { style, ms } = useRevealDelay()
  const [ready, setReady] = useState(false)
  const lock = useRef(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), ms(startMs))
    return () => clearTimeout(t)
  }, [ms, startMs])

  const handle = () => {
    if (lock.current || !ready) return
    lock.current = true
    onActivate()
  }

  return (
    <div className="reveal-fade shrink-0" style={style(startMs, 600)}>
      <button
        type="button"
        onClick={handle}
        aria-busy={activated}
        aria-disabled={activated || !ready}
        tabIndex={ready ? 0 : -1}
        className={`group relative flex min-h-14 w-full touch-manipulation items-center gap-4 border-t border-steel-500/30 py-3 text-left sm:w-auto sm:border-t-0 ${ready ? '' : 'pointer-events-none'} ${activated ? 'cursor-progress' : 'cursor-pointer'}`}
      >
        <span aria-hidden className="relative grid size-6 place-items-center">
          {activated && <span key="ring" className="signal-ring absolute inset-0 rounded-full border border-amber-muted-300" />}
          <span className={`size-2 rounded-full bg-amber-muted-300 transition-transform duration-(--duration-base) ease-(--ease-tide) ${activated ? 'scale-150' : 'group-hover:scale-125'}`} />
        </span>
        <span className="whitespace-nowrap font-mono text-[0.78rem] uppercase tracking-[0.34em] text-fog transition-colors duration-(--duration-base) group-hover:text-monitor-glow sm:text-sm">
          {activated ? 'Establishing link' : 'Enter archive'}
        </span>
        <span aria-hidden className="relative hidden h-px w-14 overflow-hidden bg-steel-500/40 transition-[width] duration-(--duration-slow) ease-(--ease-tide) group-hover:w-24 sm:block">
          <span
            className="absolute inset-y-0 left-0 w-full origin-left bg-amber-muted-300"
            style={{ transform: activated ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 1800ms var(--ease-sink)' }}
          />
        </span>
      </button>
      <span className="sr-only" role="status">{activated ? 'Establishing link. Entering the facility.' : ''}</span>
    </div>
  )
}
