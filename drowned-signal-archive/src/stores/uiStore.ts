import { useSyncExternalStore } from 'react'
import type { ObjectId } from '@/data/story/ids'

export interface Notice { id: number; kind: 'fragment' | 'access' | 'info'; title: string; body?: string }

interface UiState {
  panel: ObjectId | null
  caseFileOpen: boolean
  notices: Notice[]
}

let state: UiState = { panel: null, caseFileOpen: false, notices: [] }
const listeners = new Set<() => void>()
let nextId = 1
let returnFocus: HTMLElement | null = null
const emit = () => listeners.forEach((l) => l())
const set = (patch: Partial<UiState>) => { state = { ...state, ...patch }; emit() }

/** Ephemeral interface state (open panels, notices). Never persisted. */
export const uiStore = {
  getState: () => state,
  subscribe(cb: () => void) { listeners.add(cb); return () => listeners.delete(cb) },
  openObject(id: ObjectId) {
    if (!state.panel && document.activeElement instanceof HTMLElement) returnFocus = document.activeElement
    set({ panel: id, caseFileOpen: false })
  },
  closePanel() {
    set({ panel: null })
    returnFocus?.focus?.({ preventScroll: true }); returnFocus = null
  },
  toggleCaseFile(open?: boolean) {
    const next = open ?? !state.caseFileOpen
    if (next && document.activeElement instanceof HTMLElement) returnFocus = document.activeElement
    set({ caseFileOpen: next, panel: next ? null : state.panel })
    if (!next) { returnFocus?.focus?.({ preventScroll: true }); returnFocus = null }
  },
  /** Used when the room changes: nothing from the old room stays open. */
  closeAll() { returnFocus = null; set({ panel: null, caseFileOpen: false }) },
  notify(n: Omit<Notice, 'id'>) {
    const notice = { ...n, id: nextId++ }
    set({ notices: [...state.notices, notice].slice(-3) })
    return notice.id
  },
  dismiss(id: number) { set({ notices: state.notices.filter((n) => n.id !== id) }) },
}

export function useUiState(): UiState { return useSyncExternalStore(uiStore.subscribe, uiStore.getState) }
