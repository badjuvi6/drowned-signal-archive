import type { FragmentId, ObjectId, ThreadId } from './ids'

export type FragmentKind = 'frequency' | 'signal' | 'document' | 'record' | 'object' | 'location'

export interface Fragment {
  id: FragmentId
  title: string
  kind: FragmentKind
  /** What was actually found. */
  summary: string
  /** The question this discovery raises. Every fragment must open one. */
  question: string
  thread: ThreadId
  source: ObjectId | 'passage'
  /** Optional nudge toward where the thread continues. */
  lead?: string
}

export const FRAGMENTS: Record<FragmentId, Fragment> = {
  'FRG-DIAL-MARK': { id: 'FRG-DIAL-MARK', title: 'Pencilled dial mark: 417.2', kind: 'frequency', thread: 'signal', source: 'COM-01',
    summary: 'Beneath the receiver’s scale someone pencilled 417.2 and underlined it twice. The dial is seized at that mark.',
    question: 'Who was listening on 417.2, and for what?', lead: 'The receiver has no power. Check the control panel.' },
  'FRG-PULSE': { id: 'FRG-PULSE', title: 'Carrier pulse, every 11 seconds', kind: 'signal', thread: 'signal', source: 'COM-01',
    summary: 'With power routed, the receiver holds a faint carrier on 417.2. It pulses once every eleven seconds, without drift.',
    question: 'Who sent this transmission?' },
  'FRG-SONAR-RETURN': { id: 'FRG-SONAR-RETURN', title: 'Sonar return below the seabed chart', kind: 'signal', thread: 'signal', source: 'SON-01',
    summary: 'Sonar logs a return at bearing 214°, repeating every eleven seconds, the same rhythm as the carrier. The chart shows nothing there, and nothing beneath.',
    question: 'What is answering from below the chart?' },
  'FRG-NOTE-V': { id: 'FRG-NOTE-V', title: 'Taped note: ARCHIVE BUS, LEAVE OFF. V.', kind: 'document', thread: 'absence', source: 'CTRL-01',
    summary: 'A strip of tape on the panel, in handwriting: ARCHIVE BUS, LEAVE OFF. Signed with a single initial.',
    question: 'Who is V., and what were they keeping the archive from?' },
  'FRG-BUS-ON': { id: 'FRG-BUS-ON', title: 'Archive bus energised', kind: 'object', thread: 'archive', source: 'CTRL-01',
    summary: 'With the bus live, something far down the corridor began drawing power. The Archive Chamber’s index is answering.',
    question: 'What does the archive hold that someone wanted kept dark?', lead: 'The Archive Chamber will respond now.' },
  'FRG-LOG-R3': { id: 'FRG-LOG-R3', title: 'Logbook: relay R-3 re-terminated', kind: 'document', thread: 'archive', source: 'LOG-01',
    summary: 'A maintenance entry: relay R-3 rewired to the archive bus on Dr. Varga’s instruction. “No further work on R-3 to be logged.”',
    question: 'What is relay R-3 actually connected to?', lead: 'Relay R-3 should be somewhere in the Archive Chamber.' },
  'FRG-LOG-MISSING': { id: 'FRG-LOG-MISSING', title: 'Logbook pages 41–47 removed', kind: 'document', thread: 'absence', source: 'LOG-01',
    summary: 'Seven pages have been cut at the spine with a blade. The entry after the gap says: “We have stopped answering. The reply is still coming.”',
    question: 'Why is this record missing?' },
  'FRG-DOOR-NAMES': { id: 'FRG-DOOR-NAMES', title: 'Seal 7 stencil: authorised VARGA, REYES', kind: 'location', thread: 'station', source: 'passage',
    summary: 'The archive door carries a stencilled access list: I. VARGA, T. REYES. Nobody else.',
    question: 'Who else was inside when the station went quiet?' },
  'FRG-INDEX-DAMAGED': { id: 'FRG-INDEX-DAMAGED', title: 'Archive index: 6 of 212 respond', kind: 'record', thread: 'archive', source: 'ARC-01',
    summary: 'The terminal reports 212 indexed records. Six answer. The rest are marked UNRECOVERABLE, all after the same date.',
    question: 'What happened to the other 206?' },
  'FRG-ARCHIVE-DORMANT': { id: 'FRG-ARCHIVE-DORMANT', title: 'Archive intelligence: dormant, awaiting a late recipient', kind: 'record', thread: 'archive', source: 'ARC-01',
    summary: 'The terminal lists the resident intelligence as DORMANT, “awaiting late recipient”. The access list shows two names. You are logged as unregistered.',
    question: 'What is the archive intelligence waiting for?' },
  'FRG-OUTBOUND': { id: 'FRG-OUTBOUND', title: 'Outbound message #31', kind: 'record', thread: 'signal', source: 'REC-01',
    summary: 'The last outbound transmission: “We hear you. Please repeat.” No destination is recorded.',
    question: 'Who were they answering?' },
  'FRG-DIRECTIVE': { id: 'FRG-DIRECTIVE', title: 'Division directive 7-C: cease listening', kind: 'record', thread: 'station', source: 'REC-01',
    summary: 'The surface ordered the station to stop listening and seal array HA-3. The log shows the order acknowledged by “V.” and not obeyed.',
    question: 'Why did they keep listening?' },
  'FRG-LATE-REPLY': { id: 'FRG-LATE-REPLY', title: 'Inbound reply to #31, received fourteen years late', kind: 'record', thread: 'signal', source: 'REC-01',
    summary: 'Record R-0020 answers message #31. Its receipt time is fourteen years after the station last spoke to anyone. It is encrypted.',
    question: 'How can a reply arrive after everyone has gone?' },
  'FRG-NOT-ECHO': { id: 'FRG-NOT-ECHO', title: 'Maintenance note: “Not an echo.”', kind: 'document', thread: 'signal', source: 'DOC-01',
    summary: 'An engineer disconnected the hydrophone array. The eleven-second return continued. “Not an echo. Not from us.”',
    question: 'If it is not an echo, what is it?', lead: 'The note mentions a hydrophone gallery. No route is known.' },
  'FRG-INCOMING': { id: 'FRG-INCOMING', title: 'Relay R-3 carries an incoming line', kind: 'object', thread: 'archive', source: 'REL-03',
    summary: 'The splice at R-3 runs inward, not out. The archive was never storing what the station sent. It is being fed.',
    question: 'What is feeding the archive?' },
  'FRG-SECTOR9': { id: 'FRG-SECTOR9', title: 'Sector 9: sealed, signal authorisation required', kind: 'location', thread: 'absence', source: 'ARC-01',
    summary: 'A bulkhead at the end of the corridor is sealed. Its panel wants an authorisation derived from a transmission.',
    question: 'What is behind Sector 9?' },
}

export const THREAD_TITLES: Record<ThreadId, { title: string; question: string }> = {
  station: { title: 'The Station', question: 'What happened to DSA-07 and the people in it?' },
  signal: { title: 'The Signal', question: 'Who is transmitting, and why does it reach us so late?' },
  archive: { title: 'The Archive', question: 'What is stored here, and what is feeding it?' },
  absence: { title: 'The Absence', question: 'Who removed what, and why?' },
}
