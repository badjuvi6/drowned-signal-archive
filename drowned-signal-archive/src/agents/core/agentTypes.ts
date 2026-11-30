import type { VisitorState } from '@/stores/visitorState'

export type AgentId = string

export type AgentCategory = 'navigation' | 'discovery' | 'signals' | 'archive' | 'conversation'

/** Read-only snapshot passed to every agent run. Contains no React types. */
export interface AgentContext {
  readonly sceneId: string
  readonly visitedScenes: readonly string[]
  readonly discoveredIds: readonly string[]
  /** Immutable snapshot of visitor progress at the moment of the call. */
  readonly visitor: Readonly<VisitorState>
  /** Monotonic timestamp source, injectable for tests. */
  now(): number
  signal?: AbortSignal
}

/** Every agent declares its own typed request/response contract. */
export interface Agent<TInput = unknown, TOutput = unknown> {
  readonly id: AgentId
  readonly category: AgentCategory
  readonly description: string
  run(input: TInput, ctx: AgentContext): Promise<TOutput> | TOutput
}

export type AgentResult<T> =
  | { ok: true; agentId: AgentId; output: T; durationMs: number }
  | { ok: false; agentId: AgentId; error: string; durationMs: number }
