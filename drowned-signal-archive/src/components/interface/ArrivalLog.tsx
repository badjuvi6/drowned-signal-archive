import { useEffect, useState, type CSSProperties } from 'react'

interface ArrivalLogProps { place: string; status: string }

/** Brief entry log shown when a room is entered; fades away so the photograph is left alone. */
export function ArrivalLog({ place, status }: ArrivalLogProps) {
  const [gone, setGone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGone(true), 9000); return () => clearTimeout(t) }, [])
  if (gone) return null
  const d = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties
  return (
    <aside aria-label="Entry log" className="ui-legible pointer-events-none absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-(--spacing-gutter) z-10 hidden max-w-xs sm:block sm:bottom-[max(2.5rem,env(safe-area-inset-bottom))]">
      <span aria-hidden className="reveal-line block h-px w-24 bg-steel-500/60" style={d(1400)} />
      <p className="readout reveal-fade mt-3" style={d(1700)}>Entry logged</p>
      <p className="reveal-up mt-1 font-mono text-sm tracking-[0.16em] text-fog" style={d(2000)}>{place}</p>
      <p className="reveal-fade mt-2 flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-steel-300" style={d(2400)}>
        <span aria-hidden className="status-intermittent size-1.5 rounded-full bg-amber-muted-500" />{status}
      </p>
    </aside>
  )
}
