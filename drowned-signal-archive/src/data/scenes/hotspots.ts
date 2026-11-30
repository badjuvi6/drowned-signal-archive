import type { HotspotDefinition, SceneId } from '@/scenes/sceneTypes'

/**
 * Positions are normalised coordinates of each scene's primary photograph (x right, y down),
 * placed on the objects visible in the image:
 *   marine.jpg     radio cabinet (.39,.34) · brass gauge cluster (.60,.54) · table (.42,.75) · oval hatch (.745,.64) · switch rack (.935,.56)
 *   aftermaths.jpg right rack chassis (.83,.55) · left drawer racks (.22,.52) · floor debris (.68,.80) · corridor end (.50,.34)
 */
export const HOTSPOTS: HotspotDefinition[] = [
  { id: 'COM-01', sceneId: 'signal-room', label: 'Communications receiver', hint: 'COM-01. A rack receiver, its dial set and marked.', at: { x: 0.39, y: 0.34 }, kind: 'equipment', action: { type: 'inspect', objectId: 'COM-01' } },
  { id: 'SON-01', sceneId: 'signal-room', label: 'Sonar console', hint: 'SON-01. Brass-ringed gauges, one still ticking.', at: { x: 0.6, y: 0.54 }, kind: 'equipment', action: { type: 'inspect', objectId: 'SON-01' } },
  { id: 'LOG-01', sceneId: 'signal-room', label: 'Facility logbook', hint: 'LOG-01. Left open on the table.', at: { x: 0.42, y: 0.755 }, kind: 'document', action: { type: 'inspect', objectId: 'LOG-01' } },
  { id: 'DOOR-01', sceneId: 'signal-room', label: 'Archive access, Seal 7', hint: 'DOOR-01. The oval hatch to the Archive Chamber.', at: { x: 0.745, y: 0.64 }, kind: 'door', action: { type: 'navigate', target: 'archive-chamber' }, availability: { access: ['archive-door'], whenUnmet: 'locked', lockedHint: 'Seal 7 will not open.' } },
  { id: 'CTRL-01', sceneId: 'signal-room', label: 'Control panel', hint: 'CTRL-01. Switch rack with a strip of tape on it.', at: { x: 0.935, y: 0.56 }, kind: 'panel', action: { type: 'inspect', objectId: 'CTRL-01' } },

  { id: 'REC-01', sceneId: 'archive-chamber', label: 'Storage records', hint: 'REC-01. Drawer racks, still indexed.', at: { x: 0.22, y: 0.52 }, kind: 'records', action: { type: 'inspect', objectId: 'REC-01' } },
  { id: 'REL-03', sceneId: 'archive-chamber', label: 'Relay R-3', hint: 'REL-03. A splice nobody labelled.', at: { x: 0.41, y: 0.6 }, kind: 'equipment', action: { type: 'inspect', objectId: 'REL-03' }, availability: { fragments: ['FRG-LOG-R3'], whenUnmet: 'hidden' } },
  { id: 'SEC-01', sceneId: 'archive-chamber', label: 'Sealed bulkhead', hint: 'SEC-01. The corridor ends at a restricted panel.', at: { x: 0.5, y: 0.34 }, kind: 'panel', action: { type: 'inspect', objectId: 'SEC-01' } },
  { id: 'DOC-01', sceneId: 'archive-chamber', label: 'Maintenance documents', hint: 'DOC-01. Papers fused to the floor by silt.', at: { x: 0.68, y: 0.8 }, kind: 'document', action: { type: 'inspect', objectId: 'DOC-01' } },
  { id: 'ARC-01', sceneId: 'archive-chamber', label: 'Archive terminal', hint: 'ARC-01. A chassis in the rack, its lights dark.', at: { x: 0.83, y: 0.55 }, kind: 'terminal', action: { type: 'inspect', objectId: 'ARC-01' } },
  { id: 'RETURN-SR', sceneId: 'archive-chamber', label: 'Back to the Signal Room', hint: 'The way you came in, behind you.', at: { x: 0.5, y: 0.93 }, kind: 'door', action: { type: 'navigate', target: 'signal-room' } },
]

export const hotspotsFor = (scene: SceneId): HotspotDefinition[] => HOTSPOTS.filter((h) => h.sceneId === scene)
