import type { Agent } from '@/agents/core'
import { RECORDS, type RecoveryStatus } from '@/data/archive/records'
import type { RecordId } from '@/data/story/ids'

export type MemoryArchivistInput = { action: 'list' } | { action: 'open'; recordId: RecordId }

export interface RecordView {
  id: RecordId
  title: string
  kind: string
  status: RecoveryStatus
  index: string
  /** Why the body is unavailable, when it is. */
  locked: 'bus-offline' | 'needs-key' | null
  lockedNote?: string
  /** Lines readable right now. Empty when locked. */
  body: string[]
  viewed: boolean
}

export type MemoryArchivistOutput = { action: 'list'; records: RecordView[]; busLive: boolean } | { action: 'open'; record: RecordView | null; busLive: boolean }

/** Decides what of each archived record the visitor can currently read. */
export const memoryArchivist: Agent<MemoryArchivistInput, MemoryArchivistOutput> = {
  id: 'memory-archivist',
  category: 'archive',
  description: 'Resolves archive records into the portion currently recoverable, given power and keys.',
  run(input, ctx) {
    const busLive = ctx.visitor.equipment['archive-bus']
    const view = (id: RecordId): RecordView | null => {
      const r = RECORDS.find((x) => x.id === id)
      if (!r) return null
      const base = { id: r.id, title: r.title, kind: r.kind, status: r.status, index: r.index, viewed: ctx.visitor.viewedRecords.includes(r.id) }
      if (!busLive) return { ...base, locked: 'bus-offline', lockedNote: 'Index only. The archive bus is not energised.', body: [] }
      if (r.requiresTransmission && ctx.visitor.transmissions[r.requiresTransmission] !== 'decoded') {
        return { ...base, locked: 'needs-key', lockedNote: r.sealedNote, body: r.body.slice(0, 1) }
      }
      return { ...base, locked: null, body: r.body }
    }
    if (input.action === 'list') return { action: 'list', records: RECORDS.map((r) => view(r.id)!), busLive }
    return { action: 'open', record: view(input.recordId), busLive }
  },
}
