import type { SceneDefinition } from '@/scenes/sceneTypes'

/** Foundation placeholders: backgrounds are assigned; content arrives in Phase 2+. */
export const SCENE_DEFINITIONS: readonly SceneDefinition[] = [
  {
    id: 'descent', order: 1, title: 'Descent', subtitle: 'Surface lost. Signal faint.', depthMeters: 212,
    background: { assetId: 'wreck-swim', fallbackId: 'wreck-swim-poster', focus: '58% 50%', focusNarrow: '72% 50%', loopMode: 'dip', drift: true,
      establishing: { assetId: 'habitat-diver', holdMs: 4600, focus: '45% 72%', focusNarrow: '30% 60%' } },
    preloadNext: ['signal-room'],
  },
  {
    id: 'signal-room', order: 2, title: 'Signal Room', subtitle: 'Something is still transmitting.', depthMeters: 238,
    background: { assetId: 'sub-control', fallbackId: 'signal-room-brass', focus: '45% 52%', focusNarrow: '40% 52%' },
    spatial: { start: { x: 0.52, y: 0.5 } },
    preloadNext: ['archive-chamber'],
  },
  {
    id: 'archive-chamber', order: 3, title: 'Archive Chamber', subtitle: 'Records the sea could not erase.', depthMeters: 251,
    background: { assetId: 'server-corridor', fallbackId: 'flooded-library', focus: '50% 50%' },
    spatial: { start: { x: 0.5, y: 0.5 } },
  },
]
