import { useId, type ReactNode } from 'react'
import { PanelFrame } from './PanelFrame'
import type { StatusTone } from '@/data/objects/objects'

interface InspectionPanelProps {
  designation: string
  name: string
  classification: string
  status: { label: string; tone: StatusTone }
  description?: string
  metadata?: [string, string][]
  /** Object-specific interaction. */
  children?: ReactNode
  /** What this object has turned up, with the question each find opens. */
  findings?: { id: string; title: string; question: string }[]
  related?: { id: string; name: string }[]
  onRelated: (id: string) => void
  onClose: () => void
}

const TONE: Record<StatusTone, string> = { live: 'bg-amber-muted-300', idle: 'bg-steel-300', off: 'bg-steel-500', sealed: 'bg-marine-400' }

/**
 * Archival record shell shared by every inspectable object. Docks to the side on wide screens
 * (so the room stays visible) and rises as a sheet on narrow ones. Traps focus; Escape closes.
 */
export function InspectionPanel({ designation, name, classification, status, description, metadata, children, findings, related, onRelated, onClose }: InspectionPanelProps) {
  const titleId = useId()

  return (
    <PanelFrame
      titleId={titleId}
      focusKey={designation}
      closeLabel="Close inspection"
      onClose={onClose}
      header={<>{designation}<span className="text-steel-500"> · </span><span className="text-steel-300">{classification}</span></>}
    >
      <div className="space-y-6 px-5 py-6">
        <header>
          <h2 id={titleId} className="font-display text-2xl tracking-wide text-fog">{name}</h2>
          <p className="mt-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-steel-300" role="status">
            <span aria-hidden className={`size-2 rounded-full ${TONE[status.tone]}`} />
            {status.label}
          </p>
        </header>

        {description && <p className="text-sm leading-relaxed text-marine-200">{description}</p>}

        {children}

        {metadata && metadata.length > 0 && (
          <dl className="divide-y divide-steel-500/25 border-y border-steel-500/25">
            {metadata.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2">
                <dt className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-steel-300">{k}</dt>
                <dd className="text-right font-mono text-xs tracking-wider text-fog">{v}</dd>
              </div>
            ))}
          </dl>
        )}

        <section aria-label="Findings">
          <h3 className="readout">Recovered here</h3>
          {findings && findings.length > 0 ? (
            <ul className="mt-3 space-y-3">
              {findings.map((f) => (
                <li key={f.id} className="border-l border-amber-muted-500/70 pl-3">
                  <p className="text-sm text-fog">{f.title}</p>
                  <p className="mt-1 text-xs italic text-marine-200">Open question: {f.question}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-steel-300">Nothing recovered from this yet.</p>
          )}
        </section>

        {related && related.length > 0 && (
          <nav aria-label="Related objects">
            <h3 className="readout">Wired to / refers to</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.id}>
                  <button type="button" onClick={() => onRelated(r.id)} className="min-h-11 border border-steel-500/50 px-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-fog hover:border-amber-muted-300 hover:text-monitor-glow">
                    {r.id} · {r.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </PanelFrame>
  )
}
