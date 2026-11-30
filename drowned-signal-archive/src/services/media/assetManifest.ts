import type { MediaAsset, MediaRole } from './mediaTypes'

// Provenance labels are visual judgement only: none of the files carry EXIF/camera metadata,
// so nothing here is verified. 'likely-photograph' means it looks like a real photo.

/**
 * Layout: media/images/{exterior,interiors,equipment,underwater,shipwrecks,miscellaneous}
 * and media/videos/{descent,exploration,atmosphere}. `filename` is the path relative to this base.
 * The folder was renamed from "assests" to "assets" (folder only; files untouched).
 * Single source of truth for media URLs.
 */
export const MEDIA_BASE_PATH = '/assets/media'

const img = (a: Omit<MediaAsset, 'kind'>): MediaAsset => ({ ...a, kind: 'image' })

export const MEDIA_IMAGES: readonly MediaAsset[] = [
  // Descent / exterior
  img({ id: 'habitat-diver', filename: 'images/exterior/R.jpg', role: 'descent', width: 863, height: 636, provenance: 'likely-photograph',
    description: 'Diver beneath a corroded, algae-covered habitat structure on the seabed.' }),
  img({ id: 'habitat-pod', filename: 'images/exterior/aquarius.jpg', role: 'descent', width: 640, height: 425, provenance: 'likely-photograph',
    description: 'Diver with camera beside a coral-encrusted habitat pod with a round porthole.',
    notes: 'Visible photographer credit watermark in lower-left. Confirm rights or crop.' }),
  img({ id: 'habitat-platform', filename: 'images/exterior/deep see.jpg', role: 'descent', width: 780, height: 568, provenance: 'likely-photograph',
    description: 'Diver on a platform before a seabed habitat module; white hyperbaric pod and tanks.' }),
  img({ id: 'abyss-facility', filename: 'images/exterior/underwater.jpg', role: 'descent', alsoUsableFor: ['atmosphere'], width: 1792, height: 1024, provenance: 'likely-rendered',
    description: 'Lit domed deep-sea facility with light shafts and small subs. Strong establishing shot.' }),

  // Underwater environment
  img({ id: 'sunken-ruins', filename: 'images/underwater/diver-exploring-archeological-underwater-building-ruins.jpg', role: 'underwater-environment', alsoUsableFor: ['descent', 'archive-chamber'], width: 5376, height: 3584, provenance: 'likely-rendered',
    description: 'Diver among drowned stone columns and arches with god-rays from above.',
    notes: '4.5 MB source; create a <=2400px derivative for runtime.' }),
  img({ id: 'wreck-corridor', filename: 'images/shipwrecks/chamber.jpg', role: 'underwater-environment', alsoUsableFor: ['descent'], width: 512, height: 339, provenance: 'likely-photograph',
    description: 'Sunken wreck interior with open windows letting in blue light.', notes: 'Low resolution. Faint photographer credit text in lower-right corner; confirm rights or crop.' }),
  img({ id: 'rov-seabed', filename: 'images/equipment/surrounds.jpg', role: 'underwater-environment', alsoUsableFor: ['equipment-detail', 'descent'], width: 2000, height: 1500, provenance: 'likely-photograph',
    description: 'ROV with floodlights moving along a dark rocky slope in deep blue water.' }),
  img({ id: 'rov-sampling', filename: 'images/equipment/ocean.jpg', role: 'underwater-environment', alsoUsableFor: ['equipment-detail'], width: 2000, height: 1331, provenance: 'likely-photograph',
    description: 'Lit sampling robot on the seabed with cables against black water.' }),

  // Atmosphere
  img({ id: 'cold-seabed', filename: 'images/underwater/water.jpg', role: 'atmosphere', alsoUsableFor: ['underwater-environment'], width: 1199, height: 677, provenance: 'likely-photograph',
    description: 'Dark seabed with pale branching coral fans; sparse and quiet.' }),
  img({ id: 'sub-red', filename: 'images/interiors/submarine.jpg', role: 'atmosphere', alsoUsableFor: ['signal-room'], width: 640, height: 640, provenance: 'likely-photograph',
    description: 'Submarine interior under red night lighting. Square crop.', notes: 'Red is outside the palette; use for an alarm state.' }),

  // Signal Room
  img({ id: 'signal-console-amber', filename: 'images/interiors/signalroom.jpg', role: 'signal-room', width: 2304, height: 1792, provenance: 'likely-rendered',
    description: 'Curved bank of analog consoles with glowing amber round displays in a decayed, cabled room.',
    notes: 'Best match for warm analog monitor light. Primary Signal Room background.' }),
  img({ id: 'signal-room-warm', filename: 'images/interiors/thesignalroom.jpg', role: 'signal-room', width: 740, height: 493, provenance: 'likely-rendered',
    description: 'Retro control room with central desk, dials and large round gauge; saturated orange.',
    notes: 'Too saturated; needs grading. Low resolution.' }),
  img({ id: 'signal-room-vertical', filename: 'images/interiors/signalroom3.jpg', role: 'signal-room', alsoUsableFor: ['equipment-detail'], width: 427, height: 640, provenance: 'likely-photograph',
    description: 'Cramped control station with panels, screens and blue seats. Portrait.', notes: 'Low resolution.' }),
  img({ id: 'signal-room-brass', filename: 'images/interiors/signalroom4jpg.jpg', role: 'signal-room', alsoUsableFor: ['equipment-detail'], width: 720, height: 482, provenance: 'likely-photograph',
    description: 'Submarine compartment with pipes, valve wheels, gauges and central table in warm light.' }),
  img({ id: 'sub-control', filename: 'images/interiors/marine.jpg', role: 'signal-room', alsoUsableFor: ['equipment-detail'], width: 1000, height: 667, provenance: 'likely-photograph',
    description: 'Submarine control room with instrument panels and overhead pipework.' }),

  // Equipment detail
  img({ id: 'dial-closeup', filename: 'images/equipment/oldradiogarage.jpg', role: 'equipment-detail', alsoUsableFor: ['signal-room'], width: 980, height: 560, provenance: 'likely-rendered',
    description: 'Macro of an analog radio tuning dial glowing amber. Ideal tuning-interaction art.',
    notes: 'Dial numerals and printed text are garbled, a typical sign of AI generation. Do not present as a real photograph.' }),
  img({ id: 'research-lab', filename: 'images/interiors/underwaterlab.jpg', role: 'equipment-detail', alsoUsableFor: ['signal-room'], width: 3840, height: 2521, provenance: 'likely-photograph',
    description: 'Researcher at benches in a modern vessel lab with a round porthole.',
    notes: 'Bright and modern; grade heavily to match the aged facility.' }),

  // Archive Chamber
  img({ id: 'flooded-library', filename: 'images/interiors/TheArchiveChamber.jpg', role: 'archive-chamber', width: 740, height: 493, provenance: 'likely-rendered',
    description: 'Vaulted flooded library with arches, full bookshelves and water across the floor.',
    notes: 'Strongest thematic match; low resolution, consider upscaling.' }),
  img({ id: 'server-corridor', filename: 'images/interiors/aftermaths.jpg', role: 'archive-chamber', alsoUsableFor: ['underwater-environment'], width: 1920, height: 1080, provenance: 'likely-photograph',
    description: 'Long corridor of drowned equipment racks overgrown with anemones.',
    notes: 'High resolution; reads as machine memory. Primary Archive Chamber background.' }),
  img({ id: 'mara-core', filename: 'images/interiors/TheIntelligence.jpg', role: 'archive-chamber', alsoUsableFor: ['equipment-detail', 'signal-room'], width: 900, height: 675, provenance: 'likely-rendered',
    description: 'Retro CRT-faced machine at the centre of a round-windowed pod. Natural MARA visual.' }),
]

/** Derived assets (generated from originals; originals are never modified). The wreck poster lives beside the wreck imagery in images/shipwrecks/. */
export const MEDIA_DERIVED: readonly MediaAsset[] = [
  img({ id: 'wreck-swim-poster', filename: 'images/shipwrecks/descent-wreck-poster.jpg', role: 'descent', width: 1280, height: 720, provenance: 'likely-photograph',
    derivedFrom: 'wreck-swim',
    description: 'Frame at 1.0 s of the wreck video, used as its poster and non-motion fallback so both states match.',
    notes: 'Extracted with ffmpeg from foto_mania_moy_pindown.io_1795842334.mp4. Inherits that video\'s rights status.' }),
]

export const MEDIA_VIDEOS: readonly MediaAsset[] = [
  { id: 'wreck-swim', filename: 'videos/descent/foto_mania_moy_pindown.io_1795842334.mp4', kind: 'video', role: 'descent', alsoUsableFor: ['underwater-environment'],
    width: 1280, height: 720, durationSec: 48.2, provenance: 'video-unverified', posterId: 'wreck-swim-poster',
    description: 'First-person pass through a sunken wreck: bright windows, encrusted bulkheads, a diver ahead.',
    notes: '14 MB, has an audio track (play muted). Filename suggests a third-party download; verify rights.' },
  { id: 'cave-dive', filename: 'videos/exploration/zaibatsu_pindown.io_1795842243.mp4', kind: 'video', role: 'underwater-environment', alsoUsableFor: ['descent', 'atmosphere'],
    width: 640, height: 640, durationSec: 60.0, provenance: 'video-unverified', posterId: 'rov-seabed',
    description: 'Divers moving through a flooded cave with pale formations and green haze. Square.',
    notes: '19 MB, square; crop with object-fit: cover. Verify rights.' },
]

export const ALL_MEDIA: readonly MediaAsset[] = [...MEDIA_IMAGES, ...MEDIA_DERIVED, ...MEDIA_VIDEOS]

const byId = new Map(ALL_MEDIA.map((a) => [a.id, a]))

export function getAsset(id: string): MediaAsset {
  const a = byId.get(id)
  if (!a) throw new Error(`Unknown media asset: ${id}`)
  return a
}

export function assetUrl(asset: MediaAsset): string {
  return `${MEDIA_BASE_PATH}/${asset.filename.split('/').map(encodeURIComponent).join('/')}`
}

export function assetsByRole(role: MediaRole): MediaAsset[] {
  return ALL_MEDIA.filter((a) => a.role === role || a.alsoUsableFor?.includes(role))
}
