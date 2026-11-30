# MEDIA INVENTORY

Generated from the actual files on disk (dimensions and durations probed, not assumed). Paths are relative to `public/assets/media/` and match `src/services/media/assetManifest.ts` (served at `/assets/media/...`).

**Provenance:** none of the files contain camera/EXIF metadata, so photograph-vs-rendered judgements in the manifest are visual only. Several interior images look AI-rendered or illustrated (see list below); do not present them as documentary photographs.

**Totals:** 21 images (20 originals + 1 derived poster) and 2 videos, all categorised. No duplicates were found (exact SHA-256 and perceptual-hash comparison). No files were deleted; all 23 file hashes are identical before and after the move (the derived poster was added in Phase 2).

## Folder structure

```
public/assets/media/
  images/
    exterior/
    interiors/
    equipment/
    underwater/
    shipwrecks/
    miscellaneous/   (empty; kept with .gitkeep)
  videos/
    descent/
    exploration/
    atmosphere/      (empty; kept with .gitkeep)
```

## Inventory

### `images/exterior/` (4)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `R.jpg` | JPEG | 863×636 | — | 49 KB | `habitat-diver` | Diver beneath a corroded, algae-covered habitat structure on the seabed. | **Descent establishing view** (currently used): exterior approach before the wreck footage. |
| `aquarius.jpg` | JPEG | 640×425 | — | 58 KB | `habitat-pod` | Diver with camera beside a coral-encrusted habitat pod with a round porthole. | Exterior detail only after watermark is cropped/cleared. |
| `deep see.jpg` | JPEG | 780×568 | — | 74 KB | `habitat-platform` | Diver on a platform before a seabed habitat module; white hyperbaric pod and tanks. | Alternate establishing view or exterior detail inset. |
| `underwater.jpg` | JPEG | 1792×1024 | — | 179 KB | `abyss-facility` | Lit domed deep-sea facility with light shafts and small subs. Strong establishing shot. | Strong wide shot for a future surface/approach or loading moment; alternate Descent opener. |

### `images/interiors/` (10)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `submarine.jpg` | JPEG | 640×640 | — | 79 KB | `sub-red` | Submarine interior under red night lighting. Square crop. | Alarm / emergency state only (red lighting is outside the palette). |
| `signalroom.jpg` | JPEG | 2304×1792 | — | 393 KB | `signal-console-amber` | Curved bank of analog consoles with glowing amber round displays in a decayed, cabled room. | Alternate Signal Room background (not currently used; stylised/rendered, saturated). |
| `thesignalroom.jpg` | JPEG | 740×493 | — | 49 KB | `signal-room-warm` | Retro control room with central desk, dials and large round gauge; saturated orange. | Not recommended (see exclusions). |
| `signalroom3.jpg` | JPEG | 427×640 | — | 56 KB | `signal-room-vertical` | Cramped control station with panels, screens and blue seats. Portrait. | Not recommended as background (see exclusions). |
| `signalroom4jpg.jpg` | JPEG | 720×482 | — | 99 KB | `signal-room-brass` | Submarine compartment with pipes, valve wheels, gauges and central table in warm light. | **Signal Room fallback** (currently used) and detail view. |
| `marine.jpg` | JPEG | 1000×667 | — | 113 KB | `sub-control` | Submarine control room with instrument panels and overhead pipework. | **Signal Room primary background** (currently used). |
| `underwaterlab.jpg` | JPEG | 3840×2521 | — | 971 KB | `research-lab` | Researcher at benches in a modern vessel lab with a round porthole. | Not recommended (see exclusions). |
| `TheArchiveChamber.jpg` | JPEG | 740×493 | — | 60 KB | `flooded-library` | Vaulted flooded library with arches, full bookshelves and water across the floor. | **Archive Chamber fallback** (currently used) and records view. |
| `aftermaths.jpg` | JPEG | 1920×1080 | — | 254 KB | `server-corridor` | Long corridor of drowned equipment racks overgrown with anemones. | **Archive Chamber primary background** (currently used). |
| `TheIntelligence.jpg` | JPEG | 900×675 | — | 75 KB | `mara-core` | Retro CRT-faced machine at the centre of a round-windowed pod. Natural MARA visual. | MARA visual (Phase 5+); illustrative. |

### `images/equipment/` (3)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `surrounds.jpg` | JPEG | 2000×1500 | — | 333 KB | `rov-seabed` | ROV with floodlights moving along a dark rocky slope in deep blue water. | ROV encounter, equipment detail, or Descent beat. |
| `ocean.jpg` | JPEG | 2000×1331 | — | 398 KB | `rov-sampling` | Lit sampling robot on the seabed with cables against black water. | Equipment detail / signal-source imagery. |
| `oldradiogarage.jpg` | JPEG | 980×560 | — | 45 KB | `dial-closeup` | Macro of an analog radio tuning dial glowing amber. Ideal tuning-interaction art. | Tuning-interaction art (Phase 3). Treat as illustrative, not documentary. |

### `images/underwater/` (2)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `diver-exploring-archeological-underwater-building-ruins.jpg` | JPEG | 5376×3584 | — | 4.4 MB | `sunken-ruins` | Diver among drowned stone columns and arches with god-rays from above. | Archive Chamber approach / lost-world atmosphere; needs a runtime-sized derivative (4.5 MB source). |
| `water.jpg` | JPEG | 1199×677 | — | 152 KB | `cold-seabed` | Dark seabed with pale branching coral fans; sparse and quiet. | Quiet atmosphere layer or transition still. |

### `images/shipwrecks/` (2)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `chamber.jpg` | JPEG | 512×339 | — | 26 KB | `wreck-corridor` | Sunken wreck interior with open windows letting in blue light. | Small inset only (low resolution). |
| `descent-wreck-poster.jpg` | JPEG | 1280×720 | — | 73 KB | `wreck-swim-poster` | Frame at 1.0 s of the wreck video, used as its poster and non-motion fallback so both states match. | **Descent video poster / non-motion fallback** (currently used); frame extracted from the wreck video. |

### `images/miscellaneous/` (0)

_Empty. No asset fit this category with confidence._

### `videos/descent/` (1)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `foto_mania_moy_pindown.io_1795842334.mp4` | MP4 video | 1280×720 | 48.2 s | 13.5 MB | `wreck-swim` | First-person pass through a sunken wreck: bright windows, encrusted bulkheads, a diver ahead. | **Descent main background video** (currently used). |

### `videos/exploration/` (1)

| Filename | Type | Dimensions | Duration | Size | Asset ID | Visual description | Intended application use |
|---|---|---|---|---|---|---|---|
| `zaibatsu_pindown.io_1795842243.mp4` | MP4 video | 640×640 | 60.0 s | 18.5 MB | `cave-dive` | Divers moving through a flooded cave with pale formations and green haze. Square. | Future exploration / mid-descent beat. Square: needs object-fit cover and tight framing. Not currently loaded. |

### `videos/atmosphere/` (0)

_Empty. No asset fit this category with confidence._

## Assets that should NOT be used in the application

| File | Reason |
|---|---|
| `images/exterior/aquarius.jpg` | Visible photographer credit watermark in the lower-left corner; unsuitable until rights are cleared or the credit is cropped out. Only 640×425. |
| `images/interiors/thesignalroom.jpg` | 740×493 and heavily saturated orange; conflicts with the muted palette and would look soft full-bleed. |
| `images/interiors/signalroom3.jpg` | 427×640, far too small for any background; fine detail collapses when scaled. |
| `images/shipwrecks/chamber.jpg` | 512×339, too soft for full-bleed; faint credit text near the lower-right edge. Superseded as a video poster by the matched frame. |
| `images/interiors/underwaterlab.jpg` | Bright, modern research-vessel lab with a person in frame; tonally inconsistent with an abandoned facility unless graded heavily. |

## Use only with restrictions

| File | Restriction |
|---|---|
| `images/interiors/submarine.jpg` | Red-lit, 640×640; alarm/emergency state only. |
| `images/interiors/signalroom.jpg` | Strongly stylised and saturated; kept as an alternate Signal Room background only. |
| `images/equipment/oldradiogarage.jpg` | Dial numerals and printed text are garbled (typical of AI generation); use as illustrative tuning art, not as a documentary photograph. |
| `images/underwater/diver-exploring-archeological-underwater-building-ruins.jpg` | 4.5 MB source; create a runtime-sized derivative before use. Looks rendered. |
| `videos/descent/foto_mania_moy_pindown.io_1795842334.mp4`, `videos/exploration/zaibatsu_pindown.io_1795842243.mp4` | Filenames suggest third-party downloader sites; confirm usage rights. Both contain audio tracks (always play muted). The wreck video's derived poster inherits its rights status. |

## Likely rendered / illustrated (not documentary photographs)
`underwater.jpg`, `diver-exploring-…-ruins.jpg`, `signalroom.jpg`, `thesignalroom.jpg`, `TheArchiveChamber.jpg`, `TheIntelligence.jpg`, `oldradiogarage.jpg`. Note that the current Signal Room and Archive Chamber primary backgrounds are `marine.jpg` and `aftermaths.jpg`, which look photographic; the Archive Chamber *fallback* (`TheArchiveChamber.jpg`) is likely rendered.

## Current scene assignments
| Scene | Primary | Fallback / poster | Establishing |
|---|---|---|---|
| Descent | `videos/descent/foto_mania_moy_pindown.io_1795842334.mp4` | `images/shipwrecks/descent-wreck-poster.jpg` (frame from the same video) | `images/exterior/R.jpg` |
| Signal Room | `images/interiors/marine.jpg` | `images/interiors/signalroom4jpg.jpg` | — |
| Archive Chamber | `images/interiors/aftermaths.jpg` | `images/interiors/TheArchiveChamber.jpg` | — |
