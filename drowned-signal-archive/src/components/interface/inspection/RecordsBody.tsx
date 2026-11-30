import { useEffect, useState } from 'react'
import type { MemoryArchivistInput, MemoryArchivistOutput } from '@/agents/archive/MemoryArchivist'
import type { RecordId } from '@/data/story/ids'
import { useAgentQuery } from '@/hooks/useAgentQuery'
import { reportDiscoveryEvent } from '@/services/discovery/discoveryService'

const GLYPH: Record<string, string> = { RECOVERED: '●', PARTIAL: '◐', ENCRYPTED: '◇', REDACTED: '▬', CORRUPTED: '≈' }

/** REC-01: the records that still answer, and exactly how much of each can be read right now. */
export function RecordsBody() {
  const [open, setOpen] = useState<RecordId | null>(null)
  const list = useAgentQuery<MemoryArchivistInput, MemoryArchivistOutput>('memory-archivist', { action: 'list' })
  const detail = useAgentQuery<MemoryArchivistInput, MemoryArchivistOutput>('memory-archivist', open ? { action: 'open', recordId: open } : { action: 'list' })
  const records = list?.action === 'list' ? list.records : []
  const rec = open && detail?.action === 'open' ? detail.record : null

  // Reading a record the bus can actually serve counts as viewing it.
  useEffect(() => {
    if (open && rec && rec.locked !== 'bus-offline') reportDiscoveryEvent({ type: 'record-viewed', recordId: open })
  }, [open, rec?.locked]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="space-y-4">
      {list?.action === 'list' && !list.busLive && (
        <p className="border border-dashed border-steel-500/50 px-3 py-2 text-xs leading-relaxed text-marine-200">
          The archive bus is dark. The index tags can be read, the recordings behind them cannot.
        </p>
      )}
      <ul className="divide-y divide-steel-500/25 border-y border-steel-500/25">
        {records.map((r) => (
          <li key={r.id}>
            <button type="button" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}
              className="flex min-h-14 w-full items-start gap-3 py-2 text-left hover:bg-fog/[0.04]">
              <span aria-hidden className="mt-0.5 w-4 text-center font-mono text-sm text-amber-muted-300">{GLYPH[r.status]}</span>
              <span className="flex-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.16em] text-fog">{r.id}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel-300">{r.status}{r.viewed ? ' · read' : ''}</span>
                </span>
                <span className="mt-0.5 block text-sm text-fog">{r.title}</span>
                <span className="block text-xs text-steel-300">{r.index}</span>
              </span>
            </button>
            {open === r.id && rec && (
              <div className="mb-3 ml-7 space-y-2 border-l border-steel-500/40 pl-3 font-mono text-[0.78rem] leading-relaxed text-fog/90">
                {rec.locked === 'bus-offline' && <p className="text-amber-muted-300">{rec.lockedNote}</p>}
                {rec.body.map((l, i) => <p key={i}>{l}</p>)}
                {rec.locked === 'needs-key' && <p className="text-amber-muted-300">{rec.lockedNote}</p>}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
