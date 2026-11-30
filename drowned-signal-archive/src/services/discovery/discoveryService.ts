import { agentOrchestrator, buildAgentContext } from '@/agents/core'
import type { DiscoveryOutcome } from '@/agents/interaction/DiscoveryAgent'
import type { DiscoveryEvent } from '@/data/story/discoveryRules'
import { FRAGMENTS } from '@/data/story/fragments'
import { visitorStore } from '@/stores/visitorStore'
import { uiStore } from '@/stores/uiStore'
import type { VisitorAction } from '@/stores/visitorState'

const ACCESS_NOTICE: Record<string, string> = {
  'sector-9': 'Sector 9 added to the facility plan.',
  'hydrophone-gallery': 'Hydrophone Gallery added to the facility plan.',
}

/** The state change an event implies. */
function actionFor(e: DiscoveryEvent): VisitorAction | null {
  switch (e.type) {
    case 'object-inspected': return { type: 'inspect', objectId: e.objectId }
    case 'switch-changed': return null // the panel already applied it through the same reducer path
    case 'document-viewed': return { type: 'view-document', documentId: e.documentId }
    case 'record-viewed': return { type: 'view-record', recordId: e.recordId }
    case 'scene-entered': return { type: 'visit', scene: e.scene }
    case 'terminal-command': return null
  }
}

/**
 * One entry point for "the visitor did something": apply it to state, ask the DiscoveryAgent what it turned up
 * (through the shared orchestrator), apply the outcome, and surface it.
 */
export function reportDiscoveryEvent(event: DiscoveryEvent): DiscoveryOutcome | null {
  const action = actionFor(event)
  if (action) visitorStore.dispatch(action)

  const res = agentOrchestrator.runSync<DiscoveryEvent, DiscoveryOutcome>('discovery', event, buildAgentContext(visitorStore.getState()))
  if (!res.ok) { console.warn('[discovery]', res.error); return null }
  const out = res.output

  for (const id of out.detects) visitorStore.dispatch({ type: 'transmission', id, status: 'detected' })
  for (const id of out.reveals) {
    visitorStore.dispatch({ type: 'access', accessId: id, status: 'discovered' })
    uiStore.notify({ kind: 'access', title: 'Facility plan updated', body: ACCESS_NOTICE[id] })
  }
  for (const id of out.grants) {
    if (visitorStore.getState().fragments.includes(id)) continue
    visitorStore.dispatch({ type: 'award', fragmentId: id })
    const f = FRAGMENTS[id]
    uiStore.notify({ kind: 'fragment', title: f.title, body: f.lead ?? f.question })
  }
  return out
}

/** Switch toggles are applied by the panel via the reducer; this reports the accepted change. */
export function reportSwitch(switchId: Extract<DiscoveryEvent, { type: 'switch-changed' }>['switchId'], on: boolean): DiscoveryOutcome | null {
  visitorStore.dispatch({ type: 'switch', switchId, on })
  return reportDiscoveryEvent({ type: 'switch-changed', switchId, on })
}
