import type { Agent } from '@/agents/core'
import { FRAGMENTS } from '@/data/story/fragments'

export interface ConversationInput { type: 'context' | 'status' }

export interface ConversationContext {
  fragmentTitles: string[]
  openQuestions: string[]
  roomsVisited: string[]
}

export interface ConversationOutput {
  /** False until the archive intelligence is awake (Phase 5). */
  available: boolean
  status: 'DORMANT'
  note: string
  /** The discovery context MARA will be given when conversation exists. */
  context: ConversationContext
}

/** Phase 3 stub with a real contract: reports that the intelligence is dormant and packages what the visitor knows. */
export const conversationAgent: Agent<ConversationInput, ConversationOutput> = {
  id: 'conversation',
  category: 'conversation',
  description: 'Interface to the archive intelligence. Dormant until Phase 5; already assembles discovery context.',
  run(_input, ctx) {
    const found = ctx.visitor.fragments.map((id) => FRAGMENTS[id])
    return {
      available: false,
      status: 'DORMANT',
      note: 'Awaiting late recipient.',
      context: { fragmentTitles: found.map((f) => f.title), openQuestions: found.map((f) => f.question), roomsVisited: [...ctx.visitor.visitedScenes] },
    }
  },
}
