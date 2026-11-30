import type { RecordId, TransmissionId } from '../story/ids'

export type RecoveryStatus = 'RECOVERED' | 'PARTIAL' | 'ENCRYPTED' | 'REDACTED' | 'CORRUPTED'

export interface ArchiveRecord {
  id: RecordId
  title: string
  kind: string
  status: RecoveryStatus
  /** Index line shown even when the bus cannot read the record. */
  index: string
  body: string[]
  /** Phase 4 hook: the record opens once this transmission is decoded. */
  requiresTransmission?: TransmissionId
  /** Shown when the record cannot be opened. */
  sealedNote?: string
}

export const RECORDS: ArchiveRecord[] = [
  { id: 'R-0007', title: 'Hydrophone log HA-3, final week', kind: 'LOG', status: 'RECOVERED', index: 'HA-3 / 7 days / 4,312 events',
    body: ['Return interval: 11 s, 4,312 consecutive events.', 'Bearing 214°, range unresolved. No surface traffic. No biologic signature.', 'Last line: “It is getting closer to the middle of the interval.”'] },
  { id: 'R-0019', title: 'Outbound message #31', kind: 'TX', status: 'RECOVERED', index: 'Outbound / destination: none recorded',
    body: ['TX #31. Destination: none recorded.', '“We hear you. Please repeat.”'] },
  { id: 'R-0020', title: 'Inbound message, unscheduled', kind: 'RX', status: 'ENCRYPTED', index: 'Inbound / reply to #31 / cipher',
    body: ['Receipt time: fourteen years, three days after the station last answered anyone.', 'Cipher: carrier-derived key required.'],
    requiresTransmission: 'TX-001', sealedNote: 'The text is locked behind a key that only the carrier can supply.' },
  { id: 'R-0041', title: 'Division directive 7-C', kind: 'ORD', status: 'RECOVERED', index: 'Surface / order / acknowledged',
    body: ['CEASE LISTENING. SEAL ARRAY HA-3. ACKNOWLEDGE.', 'ACKNOWLEDGED: V.', 'Array not sealed. Listening continued for 4,312 further events.'] },
  { id: 'R-0058', title: 'Personnel roster, DSA-07', kind: 'HR', status: 'REDACTED', index: 'Roster / 9 names / 7 removed',
    body: ['VARGA, I. . . . . . . . . . . . . Communications lead', 'REYES, T. . . . . . . . . . . . . Maintenance', '[ seven names removed by a later hand ]'] },
  { id: 'R-0112', title: 'Audio: V., final entry', kind: 'AUD', status: 'CORRUPTED', index: 'Audio / 00:42 / 98% unreadable',
    body: ['[ 00:41 of 00:42 unreadable ]', '“… if you are hearing this late, do not answer it the way we …”'] },
]
