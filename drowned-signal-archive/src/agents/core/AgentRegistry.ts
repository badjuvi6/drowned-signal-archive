import type { Agent, AgentCategory, AgentId } from './agentTypes'

export class AgentRegistry {
  private readonly agents = new Map<AgentId, Agent<any, any>>()

  register<I, O>(agent: Agent<I, O>): this {
    if (this.agents.has(agent.id)) throw new Error(`Agent already registered: ${agent.id}`)
    this.agents.set(agent.id, agent)
    return this
  }

  get<I = unknown, O = unknown>(id: AgentId): Agent<I, O> {
    const a = this.agents.get(id)
    if (!a) throw new Error(`Unknown agent: ${id}`)
    return a as Agent<I, O>
  }

  has(id: AgentId): boolean { return this.agents.has(id) }

  byCategory(category: AgentCategory): Agent[] {
    return [...this.agents.values()].filter((a) => a.category === category)
  }

  list(): Agent[] { return [...this.agents.values()] }
}
