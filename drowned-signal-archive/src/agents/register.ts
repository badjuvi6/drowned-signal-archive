import { agentRegistry, type Agent } from '@/agents/core'
import { archiveNavigator } from '@/agents/archive/ArchiveNavigator'
import { memoryArchivist } from '@/agents/archive/MemoryArchivist'
import { signalDecoder } from '@/agents/archive/SignalDecoder'
import { storyReconstructor } from '@/agents/archive/StoryReconstructor'
import { conversationAgent } from '@/agents/interaction/ConversationAgent'
import { discoveryAgent } from '@/agents/interaction/DiscoveryAgent'

/** Registers every agent once. Safe to call repeatedly (hot reload). */
export function registerAgents(): void {
  // Each agent keeps its own typed contract; the registry stores them type-erased.
  const agents: Agent<any, any>[] = [discoveryAgent, archiveNavigator, signalDecoder, memoryArchivist, storyReconstructor, conversationAgent]
  for (const a of agents) {
    if (!agentRegistry.has(a.id)) agentRegistry.register(a)
  }
}
