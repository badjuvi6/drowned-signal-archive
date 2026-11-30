import type { Agent } from '@/agents/core'
import { FRAGMENTS, THREAD_TITLES } from '@/data/story/fragments'
import { FRAGMENT_IDS, type FragmentId, type ThreadId } from '@/data/story/ids'

export interface ThreadView {
  id: ThreadId
  title: string
  question: string
  found: FragmentId[]
  total: number
}

export interface StoryProgress {
  threads: ThreadView[]
  found: number
  total: number
  /** Connections drawn only from what the visitor actually holds. */
  inferences: string[]
  hypothesis: string | null
  /** Where to look next, derived from gaps. */
  leads: string[]
}

type Rule = { all: FragmentId[]; text: string }

const INFERENCES: Rule[] = [
  { all: ['FRG-DIRECTIVE'], text: 'The station was ordered to stop listening. It did not.' },
  { all: ['FRG-PULSE', 'FRG-SONAR-RETURN'], text: 'The carrier and the sonar return keep the same eleven-second rhythm. One signal, heard two ways.' },
  { all: ['FRG-NOT-ECHO', 'FRG-SONAR-RETURN'], text: 'Someone already ruled out an echo, and the rhythm outlived the equipment.' },
  { all: ['FRG-OUTBOUND', 'FRG-LATE-REPLY'], text: 'Message #31 asked for a repeat. A reply arrived fourteen years too late. Some messages take longer to reach us.' },
  { all: ['FRG-INCOMING', 'FRG-NOTE-V'], text: 'The archive was being fed from outside, and someone signing V. tried to starve it.' },
  { all: ['FRG-LOG-MISSING', 'FRG-DIRECTIVE'], text: 'Whoever cut the pages knew the directive had been ignored.' },
  { all: ['FRG-LATE-REPLY', 'FRG-SECTOR9'], text: 'The reply is encrypted. Sector 9 wants a key derived from a transmission. Both point at the carrier.' },
]

const LEADS: { missing: FragmentId; text: string }[] = [
  { missing: 'FRG-DIAL-MARK', text: 'The communications receiver in the Signal Room has not been examined.' },
  { missing: 'FRG-NOTE-V', text: 'The control panel in the Signal Room may say who last touched the power.' },
  { missing: 'FRG-LOG-R3', text: 'The facility logbook has a maintenance entry worth reading closely.' },
  { missing: 'FRG-BUS-ON', text: 'The archive bus is dark. A note says to leave it that way.' },
  { missing: 'FRG-INDEX-DAMAGED', text: 'With the bus live, the archive terminal will answer.' },
  { missing: 'FRG-NOT-ECHO', text: 'There are maintenance documents in the Archive Chamber.' },
  { missing: 'FRG-LATE-REPLY', text: 'Record R-0020 is an inbound message. Its index is worth opening.' },
]

/** Assembles what the visitor holds into a connected account, and says what is still missing. */
export const storyReconstructor: Agent<Record<string, never>, StoryProgress> = {
  id: 'story-reconstructor',
  category: 'archive',
  description: 'Connects collected fragments into threads, inferences and a working hypothesis.',
  run(_input, ctx) {
    const held = new Set(ctx.visitor.fragments)
    const threads = (Object.keys(THREAD_TITLES) as ThreadId[]).map((id): ThreadView => {
      const all = FRAGMENT_IDS.filter((f) => FRAGMENTS[f].thread === id)
      return { id, ...THREAD_TITLES[id], found: all.filter((f) => held.has(f)), total: all.length }
    })
    const found = held.size
    return {
      threads, found, total: FRAGMENT_IDS.length,
      inferences: INFERENCES.filter((r) => r.all.every((f) => held.has(f))).map((r) => r.text),
      hypothesis: found >= 10
        ? 'Working hypothesis: DSA-07 is not an archive of what was said. It is the receiving end of something that is still being said.'
        : null,
      leads: LEADS.filter((l) => !held.has(l.missing)).slice(0, 2).map((l) => l.text),
    }
  },
}
