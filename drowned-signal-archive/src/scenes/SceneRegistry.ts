import { SCENE_DEFINITIONS } from '@/data/scenes/sceneDefinitions'
import { getAsset } from '@/services/media/assetManifest'
import type { SceneDefinition, SceneId } from './sceneTypes'

const registry = new Map<SceneId, SceneDefinition>(SCENE_DEFINITIONS.map((s) => [s.id, s]))

// Fail fast on manifest drift: every scene background must exist.
for (const s of registry.values()) {
  getAsset(s.background.assetId)
  if (s.background.fallbackId) getAsset(s.background.fallbackId)
}

export const INITIAL_SCENE: SceneId = 'descent'

export function getScene(id: SceneId): SceneDefinition {
  const s = registry.get(id)
  if (!s) throw new Error(`Unknown scene: ${id}`)
  return s
}

export function listScenes(): SceneDefinition[] {
  return [...registry.values()].sort((a, b) => a.order - b.order)
}
