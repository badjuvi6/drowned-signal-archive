import type { Agent } from '@/agents/core'
import { DISCOVERY_RULES, type DiscoveryEvent, type DiscoveryRule } from '@/data/story/discoveryRules'
import type { AccessId, FragmentId, TransmissionId } from '@/data/story/ids'
import type { VisitorState } from '@/stores/visitorState'

export interface DiscoveryOutcome {
  /** Fragments newly earned by this event (already-held fragments are excluded). */
  grants: FragmentId[]
  reveals: AccessId[]
  detects: TransmissionId[]
  /** Rule ids that fired, for tracing. */
  fired: string[]
}

const matches = (rule: DiscoveryRule, e: DiscoveryEvent): boolean =>
  rule.on === e.type && Object.entries(rule.match ?? {}).every(([k, v]) => (e as unknown as Record<string, unknown>)[k] === v)

const requirementsMet = (rule: DiscoveryRule, s: VisitorState): boolean =>
  Object.entries(rule.requires?.equipment ?? {}).every(([id, on]) => s.equipment[id as keyof VisitorState['equipment']] === on) &&
  (rule.requires?.fragments ?? []).every((f) => s.fragments.includes(f))

/** Turns what the visitor does into what they find. Evaluated against state after the action was applied. */
export const discoveryAgent: Agent<DiscoveryEvent, DiscoveryOutcome> = {
  id: 'discovery',
  category: 'discovery',
  description: 'Maps visitor actions to discoveries: fragments, revealed passages and detected transmissions.',
  run(event, ctx) {
    const out: DiscoveryOutcome = { grants: [], reveals: [], detects: [], fired: [] }
    for (const rule of DISCOVERY_RULES) {
      if (!matches(rule, event) || !requirementsMet(rule, ctx.visitor)) continue
      out.fired.push(rule.id)
      for (const f of rule.grants ?? []) if (!ctx.visitor.fragments.includes(f) && !out.grants.includes(f)) out.grants.push(f)
      for (const a of rule.reveals ?? []) if (!ctx.visitor.access[a] && !out.reveals.includes(a)) out.reveals.push(a)
      for (const t of rule.detects ?? []) if (!ctx.visitor.transmissions[t] && !out.detects.includes(t)) out.detects.push(t)
    }
    return out
  },
}
