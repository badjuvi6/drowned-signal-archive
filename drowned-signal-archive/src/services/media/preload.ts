import { assetUrl, getAsset } from './assetManifest'

const warmed = new Set<string>()

/** Warm the HTTP cache with the still image of an asset (image itself, or a video's poster). Videos are never preloaded. */
export function preloadStill(assetId: string, fallbackId?: string): void {
  const a = getAsset(assetId)
  const stillId = a.kind === 'image' ? a.id : (fallbackId ?? a.posterId)
  if (!stillId || warmed.has(stillId)) return
  warmed.add(stillId)
  const img = new Image()
  img.decoding = 'async'
  img.src = assetUrl(getAsset(stillId))
}
