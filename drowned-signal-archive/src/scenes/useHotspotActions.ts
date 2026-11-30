import { useCallback } from 'react'
import { uiStore } from '@/stores/uiStore'
import type { HotspotAvailability } from './availability'
import { useSceneNavigation } from './SceneNavigation'
import type { HotspotDefinition } from './sceneTypes'

/** Executes a hotspot's typed action: inspect an object, or cross to another room. */
export function useHotspotActions() {
  const nav = useSceneNavigation()
  return useCallback((h: HotspotDefinition, availability: HotspotAvailability) => {
    if (availability === 'locked') {
      uiStore.notify({ kind: 'info', title: h.label, body: h.availability?.lockedHint })
      return
    }
    if (h.action.type === 'inspect') uiStore.openObject(h.action.objectId)
    else nav.goTo(h.action.target)
  }, [nav])
}
