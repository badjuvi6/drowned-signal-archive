import { useEffect, useRef, useState } from 'react'
import type { ConversationInput, ConversationOutput } from '@/agents/interaction/ConversationAgent'
import { useAgentQuery } from '@/hooks/useAgentQuery'
import { reportDiscoveryEvent } from '@/services/discovery/discoveryService'
import { useVisitorSelector } from '@/stores/visitorStore'

type Command = 'status' | 'index' | 'who' | 'sectors'
const COMMANDS: { id: Command; label: string }[] = [
  { id: 'status', label: 'STATUS' }, { id: 'index', label: 'INDEX' }, { id: 'who', label: 'WHO' }, { id: 'sectors', label: 'SECTORS' },
]

/** ARC-01: a fixed command set whose answers depend on the archive bus. Deterministic, no free text. */
export function TerminalBody() {
  const bus = useVisitorSelector((s) => s.equipment['archive-bus'])
  const mara = useAgentQuery<ConversationInput, ConversationOutput>('conversation', { type: 'status' })
  const [lines, setLines] = useState<string[]>(['DSA-07 ARCHIVE TERMINAL ARC-01', 'RUNNING ON RESERVE CELL. COMMANDS: STATUS INDEX WHO SECTORS'])
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [lines])

  const answer = (c: Command): string[] => {
    if (!bus && c !== 'status') return ['NO POWER ON ARCHIVE BUS.', 'THE BUS IS FED FROM CTRL-01 IN THE SIGNAL ROOM.']
    switch (c) {
      case 'status':
        return bus
          ? ['ARCHIVE BUS: LIVE', 'INDEX: DEGRADED', 'RECORDS RESPONDING: 6 OF 212', 'LAST WRITE: DATE UNREADABLE']
          : ['ARCHIVE BUS: DARK', 'INDEX: UNAVAILABLE', 'TERMINAL ON RESERVE CELL ONLY']
      case 'index':
        return ['INDEXED: 212', 'RESPONDING: 6', 'UNRECOVERABLE: 206, ALL AFTER ONE DATE', 'OPEN THE STORAGE RACKS (REC-01) FOR THE SIX']
      case 'who':
        return [`RESIDENT INTELLIGENCE: ${mara?.status ?? 'UNKNOWN'}`, `STATE: ${(mara?.note ?? '').toUpperCase()}`, 'ACCESS LIST: VARGA, I. / REYES, T.', 'CURRENT USER: UNREGISTERED']
      case 'sectors':
        return ['SECTORS 1-8: NO RESPONSE', 'SECTOR 9: SEALED. SIGNAL AUTHORISATION REQUIRED', 'ROUTE: END OF THIS CORRIDOR']
    }
  }

  const run = (c: Command) => {
    setLines((l) => [...l, `> ${c.toUpperCase()}`, ...answer(c)])
    reportDiscoveryEvent({ type: 'terminal-command', command: c })
  }

  return (
    <div className="space-y-3">
      <div role="log" aria-live="polite" aria-label="Terminal output" className="max-h-64 min-h-40 overflow-y-auto border border-steel-500/40 bg-abyss-950/80 p-3 font-mono text-[0.74rem] leading-relaxed tracking-wider text-teal-oxide-300">
        {lines.map((l, i) => <p key={i} className={l.startsWith('>') ? 'text-amber-muted-300' : ''}>{l}</p>)}
        <p aria-hidden>&gt; <span className="caret inline-block h-3 w-1.5 translate-y-0.5 bg-teal-oxide-300" /></p>
        <div ref={end} />
      </div>
      <div className="flex flex-wrap gap-2">
        {COMMANDS.map((c) => (
          <button key={c.id} type="button" onClick={() => run(c.id)}
            className="min-h-11 min-w-20 border border-steel-500/60 px-4 font-mono text-xs uppercase tracking-[0.2em] text-fog hover:border-amber-muted-300 hover:text-monitor-glow">
            {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}
