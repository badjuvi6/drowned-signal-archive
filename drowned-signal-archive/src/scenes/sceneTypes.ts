import type { AccessId, FragmentId, ObjectId, SwitchId } from '@/data/story/ids'

export type SceneId = 'descent' | 'signal-room' | 'archive-chamber'

export type HotspotKind = 'equipment' | 'document' | 'terminal' | 'records' | 'panel' | 'door'

export type HotspotAction =
  | { type: 'inspect'; objectId: ObjectId }
  | { type: 'navigate'; target: SceneId }

export interface AvailabilityRule {
  fragments?: FragmentId[]
  equipment?: Partial<Record<SwitchId, boolean>>
  access?: AccessId[]
  /** What the hotspot does while the rule is unmet. */
  whenUnmet: 'hidden' | 'locked'
  lockedHint?: string
}

/** A physical interaction point. `at` is in normalised coordinates of the scene's primary photograph, so it stays on its object at any viewport. */
export interface HotspotDefinition {
  id: string
  sceneId: SceneId
  label: string
  /** One line about the object, shown on hover/focus. */
  hint: string
  at: { x: number; y: number }
  kind: HotspotKind
  action: HotspotAction
  availability?: AvailabilityRule
}

export interface EstablishingView {
  /** Manifest id of a still shown first, then crossfaded into the main background. */
  assetId: string
  /** Minimum time the still stays before crossfading (ms). */
  holdMs?: number
  focus?: string
  focusNarrow?: string
}

export interface SceneBackground {
  /** Manifest id (image or video). */
  assetId: string
  /** Manifest id of image fallback for video failure / reduced motion. */
  fallbackId?: string
  focus?: string
  /** object-position for portrait / narrow viewports. */
  focusNarrow?: string
  loop?: boolean
  /** 'dip' fades a non-seamless video through darkness at the loop point instead of hard-cutting. */
  loopMode?: 'native' | 'dip'
  /** Slow drift on still images for life when no video is playing. */
  drift?: boolean
  /** Authentic exterior still shown before the main background (e.g. a video) takes over. */
  establishing?: EstablishingView
}

/** Marks a scene as an explorable photographic space. */
export interface SpatialConfig {
  /** Normalised point of the photograph to centre on when a narrow viewport enters the room. */
  start: { x: number; y: number }
}

export interface SceneDefinition {
  id: SceneId
  order: number
  title: string
  subtitle: string
  /** Atmospheric depth readout shown in the HUD. */
  depthMeters: number
  background: SceneBackground
  spatial?: SpatialConfig
  /** Scene ids to preload while this scene is active. */
  preloadNext?: SceneId[]
}
