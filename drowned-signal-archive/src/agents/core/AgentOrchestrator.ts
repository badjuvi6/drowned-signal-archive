import type { AgentRegistry } from './AgentRegistry'
import type { AgentContext, AgentId, AgentResult } from './agentTypes'

/** Runs agents with timing and error isolation. A failing agent never throws into the UI. */
export class AgentOrchestrator {
  constructor(private readonly registry: AgentRegistry) {}

  async run<I, O>(id: AgentId, input: I, ctx: AgentContext): Promise<AgentResult<O>> {
    const started = ctx.now()
    try {
      const agent = this.registry.get<I, O>(id)
      const output = await agent.run(input, ctx)
      return { ok: true, agentId: id, output, durationMs: ctx.now() - started }
    } catch (e) {
      return { ok: false, agentId: id, error: e instanceof Error ? e.message : String(e), durationMs: ctx.now() - started }
    }
  }

  /**
   * Synchronous path for agents that answer immediately (everything the UI derives while rendering).
   * Returns an error result, never throws, if the agent is async or fails.
   */
  runSync<I, O>(id: AgentId, input: I, ctx: AgentContext): AgentResult<O> {
    const started = ctx.now()
    try {
      const out = this.registry.get<I, O>(id).run(input, ctx)
      if (out instanceof Promise) throw new Error(`Agent ${id} is async; use run()`)
      return { ok: true, agentId: id, output: out, durationMs: ctx.now() - started }
    } catch (e) {
      return { ok: false, agentId: id, error: e instanceof Error ? e.message : String(e), durationMs: ctx.now() - started }
    }
  }

  /** Run independent agents concurrently with the same context. */
  runAll(requests: ReadonlyArray<{ id: AgentId; input: unknown }>, ctx: AgentContext): Promise<AgentResult<unknown>[]> {
    return Promise.all(requests.map((r) => this.run(r.id, r.input, ctx)))
  }
}
