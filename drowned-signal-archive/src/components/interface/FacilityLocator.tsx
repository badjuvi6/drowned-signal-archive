import type { ArchiveNavigatorInput, ArchiveNavigatorOutput, NavNode } from '@/agents/archive/ArchiveNavigator'
import { useAgentQuery } from '@/hooks/useAgentQuery'
import { useSceneNavigation } from '@/scenes/SceneNavigation'

const MARK: Record<NavNode['status'], string> = { current: '◉', open: '○', sealed: '▪', unlisted: '·' }
const NOTE: Record<NavNode['status'], string> = { current: 'You are here', open: '', sealed: 'Sealed', unlisted: 'No route' }

/**
 * Small facility plan: where you are, which rooms you can reach, what is sealed, what has only been
 * mentioned. Rooms appear as the visitor learns they exist. Also the keyboard/screen-reader route between rooms.
 */
export function FacilityLocator() {
  const nav = useSceneNavigation()
  const map = useAgentQuery<ArchiveNavigatorInput, ArchiveNavigatorOutput>('archive-navigator', { action: 'map' })
  if (!map || map.action !== 'map') return null

  return (
    <nav aria-label="Facility plan" className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] right-(--spacing-gutter) z-20 sm:bottom-[max(2.5rem,env(safe-area-inset-bottom))]">
      <p className="readout mb-2 text-right text-steel-300">DSA-07 plan</p>
      <ol className="border-r border-steel-500/50 pr-3">
        {map.nodes.map((n) => {
          const content = (
            <>
              <span className="flex flex-col items-end">
                <span className={`font-mono text-[0.7rem] uppercase tracking-[0.16em] ${n.status === 'current' ? 'text-monitor-glow' : n.status === 'open' ? 'text-fog' : 'text-steel-500'}`}>{n.label}</span>
                {NOTE[n.status] && <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-steel-500">{NOTE[n.status]}</span>}
              </span>
              <span aria-hidden className={`w-3 text-center ${n.status === 'current' ? 'text-amber-muted-300' : 'text-steel-300'}`}>{MARK[n.status]}</span>
            </>
          )
          return (
            <li key={n.id}>
              {n.status === 'open' && n.target ? (
                <button type="button" disabled={nav.busy} aria-label={`Go to ${n.label}`} onClick={() => nav.goTo(n.target!)}
                  className="flex min-h-11 w-full items-center justify-end gap-2 text-right hover:[&_span]:text-monitor-glow disabled:opacity-50">{content}</button>
              ) : (
                <p aria-current={n.status === 'current' ? 'location' : undefined} title={n.hint} className="flex min-h-9 items-center justify-end gap-2 text-right">
                  {content}<span className="sr-only">{n.hint}</span>
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
