import type { VisitorState } from '@/stores/visitorState'
import type { AvailabilityRule, HotspotDefinition } from './sceneTypes'

export type HotspotAvailability = 'available' | 'locked' | 'hidden'

export function evaluateAvailability(rule: AvailabilityRule | undefined, s: VisitorState): HotspotAvailability {
  if (!rule) return 'available'
  const met =
    (rule.fragments ?? []).every((f) => s.fragments.includes(f)) &&
    Object.entries(rule.equipment ?? {}).every(([id, on]) => s.equipment[id as keyof VisitorState['equipment']] === on) &&
    (rule.access ?? []).every((a) => s.access[a] === 'open')
  return met ? 'available' : rule.whenUnmet
}

export const availabilityOf = (h: HotspotDefinition, s: VisitorState) => evaluateAvailability(h.availability, s)
