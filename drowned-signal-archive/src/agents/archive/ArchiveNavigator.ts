import type { Agent } from '@/agents/core'
import type { SceneId } from '@/scenes/sceneTypes'

export type NavNodeStatus = 'current' | 'open' | 'sealed' | 'unlisted'
export interface NavNode {
  id: 'signal-room' | 'archive-chamber' | 'sector-9' | 'hydrophone-gallery'
  label: string
  status: NavNodeStatus
  /** Present only for places the visitor can actually go. */
  target?: SceneId
  hint: string
}

export type ArchiveNavigatorInput = { action: 'map' } | { action: 'caption'; to: SceneId }
export type ArchiveNavigatorOutput =
  | { action: 'map'; here: SceneId; nodes: NavNode[]; previous: SceneId | null }
  | { action: 'caption'; caption: string }

/** Knows which parts of the facility exist for this visitor, which are passable, and how a passage should be introduced. */
export const archiveNavigator: Agent<ArchiveNavigatorInput, ArchiveNavigatorOutput> = {
  id: 'archive-navigator',
  category: 'navigation',
  description: 'Answers where the visitor is, where they can go, where they have been, and how each crossing is announced.',
  run(input, ctx) {
    const v = ctx.visitor
    if (input.action === 'caption') {
      if (input.to === 'archive-chamber') return { action: 'caption', caption: v.equipment['archive-bus'] ? 'Seal 7 · Archive bus live' : 'Seal 7 · Archive bus dark' }
      if (input.to === 'signal-room') return { action: 'caption', caption: 'Returning to the Signal Room' }
      return { action: 'caption', caption: 'Entering DSA-07' }
    }
    const here = v.currentScene
    const room = (id: 'signal-room' | 'archive-chamber', label: string, hint: string): NavNode => ({
      id, label, target: id, hint,
      status: here === id ? 'current' : v.visitedScenes.includes(id) || v.access['archive-door'] === 'open' ? 'open' : 'sealed',
    })
    const nodes: NavNode[] = [
      room('signal-room', 'Signal Room', 'Communications. Radio, sonar, controls.'),
      room('archive-chamber', 'Archive Chamber', 'Through Seal 7.'),
    ]
    if (v.access['sector-9']) nodes.push({ id: 'sector-9', label: 'Sector 9', status: 'sealed', hint: 'Sealed. Signal authorisation required.' })
    if (v.access['hydrophone-gallery']) nodes.push({ id: 'hydrophone-gallery', label: 'Hydrophone Gallery', status: 'unlisted', hint: 'Mentioned in a maintenance note. No route known.' })
    const visited = v.visitedScenes.filter((s) => s !== 'descent' && s !== here)
    return { action: 'map', here, nodes, previous: visited.length ? visited[visited.length - 1] : null }
  },
}
