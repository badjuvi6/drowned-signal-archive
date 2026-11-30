import { initialVisitorState, parseVisitorState, type VisitorState } from '@/stores/visitorState'

export const STORAGE_KEY = 'dsa.visitor.v1'

let cached: VisitorState | null = null

/** Loads saved progress once. Any failure (blocked storage, corrupt JSON) yields a clean visitor. */
export function loadVisitorState(): VisitorState {
  if (cached) return cached
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    cached = (raw && parseVisitorState(JSON.parse(raw))) || initialVisitorState()
  } catch {
    cached = initialVisitorState()
  }
  return cached
}

export function saveVisitorState(state: VisitorState): void {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) } catch { /* storage unavailable: progress lasts for the session only */ }
}

export function clearVisitorState(): void {
  cached = null
  try { window.localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
}
