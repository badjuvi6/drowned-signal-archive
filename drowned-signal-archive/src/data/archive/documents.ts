import type { DocumentId } from '../story/ids'

export interface ArchiveDocument {
  id: DocumentId
  /** Record identification printed on the document. */
  recordNo: string
  heading: string
  stamp: string
  author?: string
  status: string
  body: string[]
}

export const DOCUMENTS: Record<DocumentId, ArchiveDocument> = {
  'LOG-01/p1': { id: 'LOG-01/p1', recordNo: 'DSA07-LOG-A / 01', heading: 'Facility log, DSA-07', stamp: 'Opening page', status: 'CUSTODY: UNASSIGNED',
    body: ['Deep Sea Research Division. Station DSA-07. Hydroacoustic listening and relay.', 'Complement: nine. Log kept by the watch officer.', 'Entries after page 40 are irregular. Do not rely on them for dates.'] },
  'LOG-01/p2': { id: 'LOG-01/p2', recordNo: 'DSA07-LOG-A / 38', heading: 'Work order 0311', stamp: '11 MAR, 22:10', author: 'T. Reyes', status: 'FILED, DISPUTED',
    body: ['Relay R-3 re-terminated to ARCHIVE BUS per I. Varga. The old line to the surface relay is cut and capped.', 'Per instruction, no further work on R-3 is to be logged.', 'Hull lights are on the battery loop again. Varga wants the bus to have everything we can spare.'] },
  'LOG-01/p3': { id: 'LOG-01/p3', recordNo: 'DSA07-LOG-A / 40', heading: 'Watch note', stamp: '13 MAR, 04:55', author: 'T. Reyes', status: 'FILED',
    body: ['Interval holding at eleven seconds. Varga says we stay on 417.2 until it finishes.', 'Finishes what? Nobody will say.', 'The surface has stopped acknowledging us. We have not stopped listening.'] },
  'LOG-01/p4': { id: 'LOG-01/p4', recordNo: 'DSA07-LOG-A / 48', heading: 'Pages 41–47 removed', stamp: 'Undated', status: 'RECORD MISSING',
    body: ['[ Seven pages cut at the spine. The blade went through cleanly. ]', 'Entry 48, no date, no signature:', '“We have stopped answering. The reply is still coming.”'] },
  'DOC-01/mx-114': { id: 'DOC-01/mx-114', recordNo: 'MX-114', heading: 'Maintenance record, hydrophone array HA-3', stamp: '02 MAR, 03:42', author: 'T. Reyes', status: 'FILED, NOT FORWARDED',
    body: ['Array disconnected at 03:10. Physically unplugged, not just powered down.', 'Return at 214° persists at eleven-second intervals. Not an echo: echoes decay, and there is nothing left out there to bounce from. Not from us.', 'Varga has told me to leave the archive bus energised regardless. I have not told her it no longer needs the array to hear it.', 'I am filing this and I am not forwarding it.'] },
}

export const LOGBOOK_PAGES: DocumentId[] = ['LOG-01/p1', 'LOG-01/p2', 'LOG-01/p3', 'LOG-01/p4']
