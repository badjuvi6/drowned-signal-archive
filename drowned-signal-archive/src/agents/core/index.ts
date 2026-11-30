import type { VisitorState } from '@/stores/visitorState'
import { AgentOrchestrator } from './AgentOrchestrator'
import { AgentRegistry } from './AgentRegistry'
import type { AgentContext } from './agentTypes'

export * from './agentTypes'
export { AgentRegistry, AgentOrchestrator }

/** App-wide singletons. Agents are registered in agents/register.ts. */
export const agentRegistry = new AgentRegistry()
export const agentOrchestrator = new AgentOrchestrator(agentRegistry)

/** Builds the read-only context every agent receives from a visitor snapshot. */
export function buildAgentContext(visitor: VisitorState, signal?: AbortSignal): AgentContext {
  return {
    sceneId: visitor.currentScene,
    visitedScenes: visitor.visitedScenes,
    discoveredIds: visitor.fragments,
    visitor,
    now: () => Date.now(),
    signal,
  }
}
