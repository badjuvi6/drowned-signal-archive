import { useSyncExternalStore } from 'react'
import { INITIAL_SCENE } from '@/scenes/SceneRegistry'
import { loadVisitorState } from '@/services/storage/visitorStorage'
import type { SceneId } from '@/scenes/sceneTypes'

export interface SceneState {
  current: SceneId
  /** Scene being faded out during a transition. */
  previous: SceneId | null
  /** Crossfade duration of the most recent change (ms); drives layer opacity transitions. */
  durationMs: number
}

/** A returning visitor resumes in the room they left; a new one starts at the Descent. */
let state: SceneState = { current: loadVisitorState().currentScene || INITIAL_SCENE, previous: null, durationMs: 1600 }
const listeners = new Set<() => void>()
let timer: ReturnType<typeof setTimeout> | undefined

const emit = () => listeners.forEach((l) => l())

export const sceneStore = {
  getState: () => state,
  subscribe(cb: () => void) { listeners.add(cb); return () => listeners.delete(cb) },
  goTo(id: SceneId, durationMs: number) {
    if (id === state.current) return
    clearTimeout(timer)
    state = { current: id, previous: state.current, durationMs }
    emit()
    timer = setTimeout(() => { state = { ...state, previous: null }; emit() }, durationMs)
  },
}

export function useSceneState(): SceneState {
  return useSyncExternalStore(sceneStore.subscribe, sceneStore.getState)
}
