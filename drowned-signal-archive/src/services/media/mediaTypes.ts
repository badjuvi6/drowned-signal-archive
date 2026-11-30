export type MediaKind = 'image' | 'video'

export type MediaRole =
  | 'descent'
  | 'underwater-environment'
  | 'signal-room'
  | 'archive-chamber'
  | 'equipment-detail'
  | 'atmosphere'
  | 'needs-review'

/** Unverified visual judgement (no source metadata exists). Never display 'likely-rendered' assets as real photography. */
export type MediaProvenance = 'likely-photograph' | 'likely-rendered' | 'video-unverified'

export interface MediaAsset {
  id: string
  filename: string
  kind: MediaKind
  role: MediaRole
  alsoUsableFor?: MediaRole[]
  width: number
  height: number
  durationSec?: number
  provenance: MediaProvenance
  /** Description based on inspected visual content. */
  description: string
  notes?: string
  /** For videos: image asset id used as poster / fallback. */
  posterId?: string
  /** Id of the original this asset was generated from. */
  derivedFrom?: string
}
