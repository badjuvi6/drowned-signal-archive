import { useRevealDelay } from '@/hooks/useRevealDelay'

interface Row { label: string; value: string; indicator?: 'steady' | 'intermittent' }

const ROWS: Row[] = [
  { label: 'Facility identification', value: 'DSA-07' },
  { label: 'Operational status', value: 'NO RESPONSE', indicator: 'steady' },
  { label: 'Signal status', value: 'INTERMITTENT', indicator: 'intermittent' },
]

/** Understated archival identification block, revealed row by row. */
export function FacilityIdentification({ startMs = 1200 }: { startMs?: number }) {
  const { style } = useRevealDelay()
  return (
    <aside aria-label="Facility identification" className="w-full max-w-[17rem]">
      <p className="readout leave-item reveal-fade" style={style(startMs, 0)}>Deep Sea Research Division</p>
      <span aria-hidden className="reveal-line leave-item mt-3 block h-px bg-steel-500/60" style={style(startMs + 200, 0)} />
      <dl className="mt-1">
        {ROWS.map((row, i) => (
          <div
            key={row.label}
            className="leave-item reveal-up border-b border-steel-500/35 py-2.5"
            style={style(startMs + 500 + i * 350, i * 80)}
          >
            <dt className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-steel-300">{row.label}</dt>
            <dd className="mt-1 flex items-center gap-2 font-mono text-sm tracking-[0.16em] text-fog">
              {row.indicator && (
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full bg-amber-muted-500 ${row.indicator === 'intermittent' ? 'status-intermittent' : ''}`}
                />
              )}
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
