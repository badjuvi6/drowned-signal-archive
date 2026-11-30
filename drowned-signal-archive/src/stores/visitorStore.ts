import { useMemo, useSyncExternalStore } from 'react'
import { loadVisitorState, saveVisitorState, clearVisitorState } from '@/services/storage/visitorStorage'
import { visitorReducer, type VisitorAction, type VisitorState } from './visitorState'

let state: VisitorState = loadVisitorState()
const listeners = new Set<() => void>()
let saveTimer: ReturnType<typeof setTimeout> | undefined

const emit = () => listeners.forEach((l) => l())
const scheduleSave = () => {
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => saveVisitorState(state), 200)
}

/** Single source of truth for visitor progress. Every change flows through `dispatch` and the reducer. */
export const visitorStore = {
  getState: () => state,
  subscribe(cb: () => void) { listeners.add(cb); return () => listeners.delete(cb) },
  dispatch(action: VisitorAction) {
    const next = visitorReducer(state, action, Date.now())
    if (next === state) return
    state = next
    emit()
    scheduleSave()
  },
  /** Clears saved progress and returns to a clean visitor. */
  reset() {
    clearTimeout(saveTimer)
    clearVisitorState()
    state = visitorReducer(state, { type: 'reset' }, Date.now())
    emit()
  },
}

if (typeof window !== 'undefined') {
  // Flush a pending debounced save when the page is hidden or closed.
  window.addEventListener('pagehide', () => { clearTimeout(saveTimer); saveVisitorState(state) })
}

export function useVisitorState(): VisitorState {
  return useSyncExternalStore(visitorStore.subscribe, visitorStore.getState)
}

export function useVisitorSelector<T>(select: (s: VisitorState) => T): T {
  return useSyncExternalStore(visitorStore.subscribe, () => select(state))
}

/** Memoised derived value from visitor state. */
export function useVisitorMemo<T>(fn: (s: VisitorState) => T): T {
  const s = useVisitorState()
  return useMemo(() => fn(s), [s])
}
