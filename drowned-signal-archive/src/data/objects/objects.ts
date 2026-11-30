import type { ObjectId } from '@/data/story/ids'
import type { SceneId } from '@/scenes/sceneTypes'
import type { VisitorState } from '@/stores/visitorState'

export type BodyKind = 'radio' | 'sonar' | 'switchboard' | 'logbook' | 'terminal' | 'records' | 'document' | 'restricted' | 'plain'
export type StatusTone = 'live' | 'idle' | 'off' | 'sealed'

export interface InspectableObject {
  id: ObjectId
  sceneId: SceneId
  name: string
  /** Record-type line under the name. */
  classification: string
  description: string
  body: BodyKind
  metadata: [label: string, value: string][]
  status: (s: VisitorState) => { label: string; tone: StatusTone }
  /** Other objects in the same room that this one is wired to or refers to. */
  related?: ObjectId[]
}

const liveCount = (s: VisitorState) => Object.values(s.equipment).filter(Boolean).length

export const OBJECTS: Record<Exclude<ObjectId, 'DOOR-01'>, InspectableObject> = {
  'COM-01': { id: 'COM-01', sceneId: 'signal-room', name: 'Communications receiver', classification: 'Equipment record · Receiver, long wave', body: 'radio',
    description: 'A rack-mounted receiver, bolted at head height. Its dial is seized at a single point. Beneath the scale, in pencil, someone has marked where it stopped, and underlined it twice.',
    metadata: [['Make', 'R-9 series, naval surplus'], ['Band', 'LF / 350 to 450 kHz'], ['Dial', 'Seized'], ['Last serviced', 'Not recorded']],
    related: ['CTRL-01', 'SON-01'],
    status: (s) => !s.equipment['aux-power'] ? { label: 'Standby · no power', tone: 'off' } : !s.equipment['signal-relay'] ? { label: 'Powered · no route', tone: 'idle' } : { label: 'Carrier present', tone: 'live' } },
  'SON-01': { id: 'SON-01', sceneId: 'signal-room', name: 'Sonar console', classification: 'Equipment record · Passive/active sonar repeater', body: 'sonar',
    description: 'A repeater console with brass-ringed gauges. The sweep runs on its own reserve cell, even now. It is still receiving something, at intervals, from a direction the chart does not account for.',
    metadata: [['Mode', 'Passive, reserve cell'], ['Sweep', '6.0 s'], ['Chart datum', 'DSA-07 / 238 m'], ['Logging', 'Needs AUX POWER']],
    related: ['CTRL-01', 'COM-01'],
    status: (s) => s.equipment['aux-power'] ? { label: 'Sweeping · logging', tone: 'live' } : { label: 'Sweeping · logging suspended', tone: 'idle' } },
  'CTRL-01': { id: 'CTRL-01', sceneId: 'signal-room', name: 'Control panel', classification: 'Equipment record · Distribution and interlock rack', body: 'switchboard',
    description: 'The room’s power distribution. Four switches, two of them interlocked to the first. Someone has taped a note across the lowest one.',
    metadata: [['Panel', 'Signal Room, bus A'], ['Switches', '4'], ['Interlocks', 'Relay and archive bus require AUX POWER']],
    related: ['COM-01', 'SON-01'],
    status: (s) => ({ label: `${liveCount(s)} of 4 switches live`, tone: liveCount(s) ? 'live' : 'off' }) },
  'LOG-01': { id: 'LOG-01', sceneId: 'signal-room', name: 'Facility logbook', classification: 'Archival document · Watch log', body: 'logbook',
    description: 'A bound watch log, swollen at the edges and still readable. It was left open on the chart table and nobody has closed it.',
    metadata: [['Binding', 'Sewn, cloth'], ['Pages', '48 recorded, 7 removed'], ['Custody', 'Unassigned']],
    related: ['CTRL-01'],
    status: () => ({ label: 'Custody unassigned', tone: 'idle' }) },
  'ARC-01': { id: 'ARC-01', sceneId: 'archive-chamber', name: 'Archive terminal', classification: 'Equipment record · Index terminal', body: 'terminal',
    description: 'A terminal chassis set into the rack. The screen is cracked, but the unit keeps a reserve cell and a short list of commands it will still answer.',
    metadata: [['Unit', 'ARC-01'], ['Interface', 'Command index'], ['Reserve cell', 'Present']],
    related: ['REC-01', 'SEC-01'],
    status: (s) => s.equipment['archive-bus'] ? { label: 'Online · index degraded', tone: 'live' } : { label: 'Standby · bus dark', tone: 'off' } },
  'REC-01': { id: 'REC-01', sceneId: 'archive-chamber', name: 'Storage records', classification: 'Archival store · Drawer racks', body: 'records',
    description: 'Drawer after drawer of recording media. Most of it is silt and growth. A few units still carry an index tag.',
    metadata: [['Capacity', '212 records indexed'], ['Responding', '6'], ['Condition', 'Degraded']],
    related: ['ARC-01', 'DOC-01'],
    status: (s) => s.equipment['archive-bus'] ? { label: 'Index live · 6 responding', tone: 'live' } : { label: 'Index only · bus dark', tone: 'off' } },
  'DOC-01': { id: 'DOC-01', sceneId: 'archive-chamber', name: 'Maintenance documents', classification: 'Archival document · Maintenance record', body: 'document',
    description: 'Sheets pressed flat against the deck by silt. One has survived, sealed in a clear sleeve.',
    metadata: [['Medium', 'Paper, sleeved'], ['Condition', 'Legible']],
    related: ['REC-01'],
    status: () => ({ label: 'Filed · not forwarded', tone: 'idle' }) },
  'SEC-01': { id: 'SEC-01', sceneId: 'archive-chamber', name: 'Restricted access panel', classification: 'Access control · Sector 9 bulkhead', body: 'restricted',
    description: 'At the end of the corridor, a bulkhead with a small panel. It is not broken. It is simply shut.',
    metadata: [['Sector', '9'], ['Seal', 'Engaged'], ['Authority', 'Signal authorisation']],
    related: ['ARC-01'],
    status: () => ({ label: 'Restricted', tone: 'sealed' }) },
  'REL-03': { id: 'REL-03', sceneId: 'archive-chamber', name: 'Relay R-3', classification: 'Equipment record · Splice and relay', body: 'plain',
    description: 'A relay housing with the cover off. The splice is neat, newer than everything around it, and unlabelled. Follow the line: it does not leave the facility. It arrives.',
    metadata: [['Relay', 'R-3'], ['Line direction', 'Inbound, to archive bus'], ['Last work', 'Not logged, by instruction']],
    related: ['ARC-01'],
    status: () => ({ label: 'Spliced · inbound', tone: 'idle' }) },
}
