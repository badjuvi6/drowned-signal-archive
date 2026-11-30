/** Branded id unions for everything the visitor can find, inspect or change. Arrays double as runtime validators. */
export const OBJECT_IDS = ['COM-01', 'SON-01', 'CTRL-01', 'LOG-01', 'DOOR-01', 'ARC-01', 'REC-01', 'DOC-01', 'SEC-01', 'REL-03'] as const
export type ObjectId = (typeof OBJECT_IDS)[number]

export const SWITCH_IDS = ['aux-power', 'hull-lights', 'signal-relay', 'archive-bus'] as const
export type SwitchId = (typeof SWITCH_IDS)[number]

export const FRAGMENT_IDS = [
  'FRG-DIAL-MARK', 'FRG-PULSE', 'FRG-SONAR-RETURN', 'FRG-NOTE-V', 'FRG-BUS-ON', 'FRG-LOG-R3', 'FRG-LOG-MISSING',
  'FRG-DOOR-NAMES', 'FRG-INDEX-DAMAGED', 'FRG-ARCHIVE-DORMANT', 'FRG-OUTBOUND', 'FRG-DIRECTIVE', 'FRG-LATE-REPLY',
  'FRG-NOT-ECHO', 'FRG-INCOMING', 'FRG-SECTOR9',
] as const
export type FragmentId = (typeof FRAGMENT_IDS)[number]

export const ACCESS_IDS = ['archive-door', 'sector-9', 'hydrophone-gallery'] as const
export type AccessId = (typeof ACCESS_IDS)[number]
/** discovered: known to exist but not passable. open: passable. */
export type AccessStatus = 'discovered' | 'open'

export const DOCUMENT_IDS = ['LOG-01/p1', 'LOG-01/p2', 'LOG-01/p3', 'LOG-01/p4', 'DOC-01/mx-114'] as const
export type DocumentId = (typeof DOCUMENT_IDS)[number]

export const RECORD_IDS = ['R-0007', 'R-0019', 'R-0020', 'R-0041', 'R-0058', 'R-0112'] as const
export type RecordId = (typeof RECORD_IDS)[number]

export const TRANSMISSION_IDS = ['TX-001'] as const
export type TransmissionId = (typeof TRANSMISSION_IDS)[number]
/** Phase 4 advances these: detected -> heard -> decoded. */
export type TransmissionStatus = 'detected' | 'heard' | 'decoded'

export type ThreadId = 'station' | 'signal' | 'archive' | 'absence'
