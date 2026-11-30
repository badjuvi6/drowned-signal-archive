import { useMemo } from 'react'
import { agentOrchestrator, buildAgentContext } from '@/agents/core'
import { useVisitorState } from '@/stores/visitorStore'

/** Runs a synchronous agent against current visitor state; recomputes when progress changes. Null if the agent fails. */
export function useAgentQuery<I, O>(agentId: string, input: I): O | null {
  const visitor = useVisitorState()
  const key = JSON.stringify(input)
  return useMemo(() => {
    const res = agentOrchestrator.runSync<I, O>(agentId, input, buildAgentContext(visitor))
    return res.ok ? res.output : null
    // `input` is represented by `key`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitor, agentId, key])
}
