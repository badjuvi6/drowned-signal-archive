import type { SceneId } from '@/scenes/sceneTypes'
import {
  ACCESS_IDS, DOCUMENT_IDS, FRAGMENT_IDS, OBJECT_IDS, RECORD_IDS, SWITCH_IDS, TRANSMISSION_IDS,
  type AccessId, type AccessStatus, type DocumentId, type FragmentId, type ObjectId, type RecordId, type SwitchId,
  type TransmissionId, type TransmissionStatus,
} from '@/data/story/ids'
import { applySwitch, INITIAL_EQUIPMENT, type Equipment } from '@/data/story/switches'

/** Pure visitor-progress model: no React, no storage. Agents read it, the store applies actions to it. */
export interface LogEntry { t: number; type: string; subject: string }

export interface VisitorState {
  version: 1
  currentScene: SceneId
  visitedScenes: SceneId[]
  inspected: ObjectId[]
  equipment: Equipment
  viewedDocuments: DocumentId[]
  viewedRecords: RecordId[]
  /** Collected fragments in discovery order. */
  fragments: FragmentId[]
  transmissions: Partial<Record<TransmissionId, TransmissionStatus>>
  access: Partial<Record<AccessId, AccessStatus>>
  /** Traceable history of every state change (capped). */
  log: LogEntry[]
}

export type VisitorAction =
  | { type: 'visit'; scene: SceneId }
  | { type: 'inspect'; objectId: ObjectId }
  | { type: 'switch'; switchId: SwitchId; on: boolean }
  | { type: 'view-document'; documentId: DocumentId }
  | { type: 'view-record'; recordId: RecordId }
  | { type: 'award'; fragmentId: FragmentId }
  | { type: 'access'; accessId: AccessId; status: AccessStatus }
  | { type: 'transmission'; id: TransmissionId; status: TransmissionStatus }
  | { type: 'reset' }

const LOG_CAP = 150
const SCENES: SceneId[] = ['descent', 'signal-room', 'archive-chamber']

export function initialVisitorState(): VisitorState {
  return {
    version: 1, currentScene: 'descent', visitedScenes: [], inspected: [], equipment: { ...INITIAL_EQUIPMENT },
    viewedDocuments: [], viewedRecords: [], fragments: [], transmissions: {}, access: { 'archive-door': 'open' }, log: [],
  }
}

const withLog = (s: VisitorState, at: number, type: string, subject: string): VisitorState =>
  ({ ...s, log: [...s.log, { t: at, type, subject }].slice(-LOG_CAP) })
const addUnique = <T,>(list: T[], v: T) => (list.includes(v) ? list : [...list, v])

export function visitorReducer(state: VisitorState, action: VisitorAction, at: number): VisitorState {
  switch (action.type) {
    case 'visit': {
      const first = !state.visitedScenes.includes(action.scene)
      const next = { ...state, currentScene: action.scene, visitedScenes: addUnique(state.visitedScenes, action.scene) }
      return first ? withLog(next, at, 'visit', action.scene) : next
    }
    case 'inspect':
      return state.inspected.includes(action.objectId)
        ? state
        : withLog({ ...state, inspected: [...state.inspected, action.objectId] }, at, 'inspect', action.objectId)
    case 'switch': {
      const r = applySwitch(state.equipment, action.switchId, action.on)
      if (!r.ok || r.equipment === state.equipment) return state
      return withLog({ ...state, equipment: r.equipment }, at, action.on ? 'switch-on' : 'switch-off', [action.switchId, ...r.cascaded].join('+'))
    }
    case 'view-document':
      return state.viewedDocuments.includes(action.documentId)
        ? state
        : withLog({ ...state, viewedDocuments: [...state.viewedDocuments, action.documentId] }, at, 'document', action.documentId)
    case 'view-record':
      return state.viewedRecords.includes(action.recordId)
        ? state
        : withLog({ ...state, viewedRecords: [...state.viewedRecords, action.recordId] }, at, 'record', action.recordId)
    case 'award':
      return state.fragments.includes(action.fragmentId)
        ? state
        : withLog({ ...state, fragments: [...state.fragments, action.fragmentId] }, at, 'fragment', action.fragmentId)
    case 'access':
      return state.access[action.accessId] === action.status
        ? state
        : withLog({ ...state, access: { ...state.access, [action.accessId]: action.status } }, at, 'access', `${action.accessId}:${action.status}`)
    case 'transmission':
      return state.transmissions[action.id] === action.status
        ? state
        : withLog({ ...state, transmissions: { ...state.transmissions, [action.id]: action.status } }, at, 'transmission', `${action.id}:${action.status}`)
    case 'reset':
      return initialVisitorState()
  }
}

const known = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === 'string' && (list as readonly string[]).includes(v)
const knownList = <T extends string>(list: readonly T[], v: unknown): T[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is T => known(list, x)))] : [])

/** Defensive parse of persisted data: unknown ids are dropped, wrong shapes fall back to a clean state. */
export function parseVisitorState(raw: unknown): VisitorState | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  if (r.version !== 1) return null
  const base = initialVisitorState()
  const eq = (r.equipment && typeof r.equipment === 'object' ? r.equipment : {}) as Record<string, unknown>
  const equipment = { ...base.equipment }
  for (const id of SWITCH_IDS) if (eq[id] === true) equipment[id] = true
  // Re-validate interlocks so a hand-edited save cannot create an impossible panel.
  let verified = { ...INITIAL_EQUIPMENT }
  for (const id of ['aux-power', 'hull-lights', 'signal-relay', 'archive-bus'] as SwitchId[]) {
    if (equipment[id]) { const res = applySwitch(verified, id, true); if (res.ok) verified = res.equipment }
  }
  const mapOf = <V extends string>(ids: readonly string[], vals: readonly V[], v: unknown): Record<string, V> => {
    const out: Record<string, V> = {}
    if (v && typeof v === 'object') for (const [k, val] of Object.entries(v)) if (ids.includes(k) && known(vals, val)) out[k] = val
    return out
  }
  const access = { ...base.access, ...mapOf(ACCESS_IDS, ['discovered', 'open'] as const, r.access) } as VisitorState['access']
  return {
    version: 1,
    currentScene: known(SCENES, r.currentScene) ? r.currentScene : 'descent',
    visitedScenes: knownList(SCENES, r.visitedScenes),
    inspected: knownList(OBJECT_IDS, r.inspected),
    equipment: verified,
    viewedDocuments: knownList(DOCUMENT_IDS, r.viewedDocuments),
    viewedRecords: knownList(RECORD_IDS, r.viewedRecords),
    fragments: knownList(FRAGMENT_IDS, r.fragments),
    transmissions: mapOf(TRANSMISSION_IDS, ['detected', 'heard', 'decoded'] as const, r.transmissions) as VisitorState['transmissions'],
    access,
    log: Array.isArray(r.log)
      ? r.log.filter((e): e is LogEntry => !!e && typeof e.t === 'number' && typeof e.type === 'string' && typeof e.subject === 'string').slice(-LOG_CAP)
      : [],
  }
}
