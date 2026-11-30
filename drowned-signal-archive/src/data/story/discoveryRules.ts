import type { AccessId, DocumentId, FragmentId, ObjectId, RecordId, SwitchId, TransmissionId } from './ids'
import type { SceneId } from '@/scenes/sceneTypes'

export type DiscoveryEvent =
  | { type: 'object-inspected'; objectId: ObjectId }
  | { type: 'switch-changed'; switchId: SwitchId; on: boolean }
  | { type: 'document-viewed'; documentId: DocumentId }
  | { type: 'record-viewed'; recordId: RecordId }
  | { type: 'terminal-command'; command: string }
  | { type: 'scene-entered'; scene: SceneId }

export interface DiscoveryRule {
  id: string
  /** Event type plus any fields that must match exactly. */
  on: DiscoveryEvent['type']
  match?: Record<string, string | boolean>
  /** Conditions on visitor state *after* the event was applied. */
  requires?: { equipment?: Partial<Record<SwitchId, boolean>>; fragments?: FragmentId[] }
  grants?: FragmentId[]
  reveals?: AccessId[]
  detects?: TransmissionId[]
}

/** Data-driven: what each action in the facility can turn up. Phase 4+ adds rules without touching the agent. */
export const DISCOVERY_RULES: DiscoveryRule[] = [
  { id: 'dial-mark', on: 'object-inspected', match: { objectId: 'COM-01' }, grants: ['FRG-DIAL-MARK'] },
  { id: 'carrier-pulse', on: 'object-inspected', match: { objectId: 'COM-01' }, requires: { equipment: { 'aux-power': true, 'signal-relay': true } }, grants: ['FRG-PULSE'], detects: ['TX-001'] },
  { id: 'sonar-return', on: 'object-inspected', match: { objectId: 'SON-01' }, requires: { equipment: { 'aux-power': true } }, grants: ['FRG-SONAR-RETURN'] },
  { id: 'panel-note', on: 'object-inspected', match: { objectId: 'CTRL-01' }, grants: ['FRG-NOTE-V'] },
  { id: 'bus-live', on: 'switch-changed', match: { switchId: 'archive-bus', on: true }, grants: ['FRG-BUS-ON'] },
  { id: 'log-r3', on: 'document-viewed', match: { documentId: 'LOG-01/p2' }, grants: ['FRG-LOG-R3'] },
  { id: 'log-missing', on: 'document-viewed', match: { documentId: 'LOG-01/p4' }, grants: ['FRG-LOG-MISSING'] },
  { id: 'door-names', on: 'scene-entered', match: { scene: 'archive-chamber' }, grants: ['FRG-DOOR-NAMES'] },
  { id: 'index', on: 'terminal-command', match: { command: 'index' }, requires: { equipment: { 'archive-bus': true } }, grants: ['FRG-INDEX-DAMAGED'] },
  { id: 'who', on: 'terminal-command', match: { command: 'who' }, requires: { equipment: { 'archive-bus': true } }, grants: ['FRG-ARCHIVE-DORMANT'] },
  { id: 'sector', on: 'terminal-command', match: { command: 'sectors' }, requires: { equipment: { 'archive-bus': true } }, grants: ['FRG-SECTOR9'], reveals: ['sector-9'] },
  { id: 'outbound', on: 'record-viewed', match: { recordId: 'R-0019' }, grants: ['FRG-OUTBOUND'] },
  { id: 'directive', on: 'record-viewed', match: { recordId: 'R-0041' }, grants: ['FRG-DIRECTIVE'] },
  { id: 'late-reply', on: 'record-viewed', match: { recordId: 'R-0020' }, grants: ['FRG-LATE-REPLY'] },
  { id: 'not-echo', on: 'document-viewed', match: { documentId: 'DOC-01/mx-114' }, grants: ['FRG-NOT-ECHO'], reveals: ['hydrophone-gallery'] },
  { id: 'incoming', on: 'object-inspected', match: { objectId: 'REL-03' }, grants: ['FRG-INCOMING'] },
  { id: 'sector-panel', on: 'object-inspected', match: { objectId: 'SEC-01' }, grants: ['FRG-SECTOR9'], reveals: ['sector-9'] },
]
