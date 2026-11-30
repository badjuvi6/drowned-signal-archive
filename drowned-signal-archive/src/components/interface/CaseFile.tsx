import { useId, useState } from 'react'
import type { StoryProgress } from '@/agents/archive/StoryReconstructor'
import type { ConversationInput, ConversationOutput } from '@/agents/interaction/ConversationAgent'
import { FRAGMENTS } from '@/data/story/fragments'
import { FRAGMENT_IDS } from '@/data/story/ids'
import { useAgentQuery } from '@/hooks/useAgentQuery'
import { uiStore, useUiState } from '@/stores/uiStore'
import { visitorStore, useVisitorSelector } from '@/stores/visitorStore'
import { PanelFrame } from './inspection/PanelFrame'

/** Corner control that opens the investigator's case file. */
export function CaseFileButton() {
  const count = useVisitorSelector((s) => s.fragments.length)
  const { caseFileOpen } = useUiState()
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={caseFileOpen}
      onClick={() => uiStore.toggleCaseFile(true)}
      className="readout absolute right-(--spacing-gutter) top-[max(1.25rem,env(safe-area-inset-top))] z-20 min-h-11 border border-steel-500/50 bg-abyss-950/60 px-3 text-fog hover:border-amber-muted-300 sm:top-[max(2.5rem,env(safe-area-inset-top))]"
    >
      <span className="hidden sm:inline">Case file · </span><span className="sm:hidden">File · </span>{count}/{FRAGMENT_IDS.length}
    </button>
  )
}

/** What the visitor knows, how it connects, and what is still missing. All derived by the StoryReconstructor. */
export function CaseFile() {
  const { caseFileOpen } = useUiState()
  const story = useAgentQuery<Record<string, never>, StoryProgress>('story-reconstructor', {})
  const mara = useAgentQuery<ConversationInput, ConversationOutput>('conversation', { type: 'status' })
  const titleId = useId()
  const [confirm, setConfirm] = useState(false)
  if (!caseFileOpen || !story) return null

  return (
    <PanelFrame titleId={titleId} focusKey="case-file" closeLabel="Close case file" onClose={() => { setConfirm(false); uiStore.toggleCaseFile(false) }}
      header={<>Case file<span className="text-steel-500"> · </span><span className="text-steel-300">DSA-07</span></>}>
      <div className="space-y-7 px-5 py-6">
        <header>
          <h2 id={titleId} className="font-display text-2xl tracking-wide text-fog">What we know</h2>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-steel-300">{story.found} of {story.total} fragments recovered</p>
          {mara && (
            <p className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel-300">
              Archive intelligence: <span className="text-amber-muted-300">{mara.status}</span> · {mara.note}
            </p>
          )}
        </header>

        <section aria-label="Connections">
          <h3 className="readout">What it adds up to</h3>
          {story.inferences.length || story.hypothesis ? (
            <ul className="mt-3 space-y-3">
              {story.inferences.map((t) => <li key={t} className="border-l border-teal-oxide-500 pl-3 text-sm leading-relaxed text-fog">{t}</li>)}
              {story.hypothesis && <li className="border-l border-amber-muted-300 pl-3 text-sm italic leading-relaxed text-monitor-glow">{story.hypothesis}</li>}
            </ul>
          ) : (
            <p className="mt-2 text-xs text-steel-300">Nothing connects yet. Keep looking, then check back.</p>
          )}
        </section>

        {story.leads.length > 0 && (
          <section aria-label="Leads">
            <h3 className="readout">Where to look</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-marine-200">{story.leads.map((l) => <li key={l}>{l}</li>)}</ul>
          </section>
        )}

        {story.threads.map((t) => (
          <section key={t.id} aria-label={t.title}>
            <h3 className="flex items-baseline justify-between gap-3 border-b border-steel-500/30 pb-1">
              <span className="font-display text-lg tracking-wide text-fog">{t.title}</span>
              <span className="font-mono text-[0.66rem] tracking-[0.2em] text-steel-300">{t.found.length}/{t.total}</span>
            </h3>
            <p className="mt-2 text-xs italic text-marine-200">{t.question}</p>
            <ul className="mt-3 space-y-3">
              {t.found.map((f) => (
                <li key={f} className="border-l border-amber-muted-500/70 pl-3">
                  <p className="text-sm text-fog">{FRAGMENTS[f].title}</p>
                  <p className="mt-0.5 text-xs text-marine-200">{FRAGMENTS[f].summary}</p>
                  <p className="mt-1 text-xs italic text-steel-300">Open question: {FRAGMENTS[f].question}</p>
                </li>
              ))}
              {t.total - t.found.length > 0 && (
                <li className="pl-3 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-steel-500">{t.total - t.found.length} unrecovered</li>
              )}
            </ul>
          </section>
        ))}

        <footer className="border-t border-steel-500/30 pt-4">
          {confirm ? (
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs text-marine-200">Erase all progress and start again?</p>
              <button type="button" className="readout min-h-11 border border-amber-muted-500 px-3 text-monitor-glow" onClick={() => { visitorStore.reset(); window.location.reload() }}>Erase</button>
              <button type="button" className="readout min-h-11 px-3 text-fog" onClick={() => setConfirm(false)}>Keep</button>
            </div>
          ) : (
            <button type="button" className="readout min-h-11 text-steel-300 hover:text-fog" onClick={() => setConfirm(true)}>Clear archive memory</button>
          )}
        </footer>
      </div>
    </PanelFrame>
  )
}
