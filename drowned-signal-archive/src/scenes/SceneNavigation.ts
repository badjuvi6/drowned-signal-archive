import { createContext, useContext } from 'react'
import type { SceneId } from './sceneTypes'

export interface SceneNavigation {
  /** Starts the cinematic transition to a scene. Returns false if one is already running. */
  goTo(target: SceneId): boolean
  busy: boolean
}

export const SceneNavigationContext = createContext<SceneNavigation>({ goTo: () => false, busy: false })
export const useSceneNavigation = () => useContext(SceneNavigationContext)
