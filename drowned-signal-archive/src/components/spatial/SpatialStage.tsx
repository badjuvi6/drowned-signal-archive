import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { MediaBackground } from '@/components/environment/MediaBackground'
import { Hotspot } from '@/components/interactions/Hotspot'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { hotspotsFor } from '@/data/scenes/hotspots'
import { availabilityOf } from '@/scenes/availability'
import { useHotspotActions } from '@/scenes/useHotspotActions'
import type { SceneDefinition } from '@/scenes/sceneTypes'
import { getAsset } from '@/services/media/assetManifest'
import { useVisitorState } from '@/stores/visitorStore'

interface SpatialStageProps {
  scene: SceneDefinition
  visible: boolean
  active: boolean
  /** False while a scene transition is running. */
  interactive: boolean
  /** Layers drawn on the photograph, beneath the hotspots (lighting, indicators, particles). */
  world?: ReactNode
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/**
 * The photograph as a space. The image is sized to *cover* the viewport; whatever overflows can be
 * looked at by scrolling, dragging or touch-panning. Hotspots live in image coordinates, so they stay on
 * their objects at every aspect ratio, including portrait phones where only part of the room is visible.
 */
export function SpatialStage({ scene, visible, active, interactive, world }: SpatialStageProps) {
  const asset = getAsset(scene.background.assetId)
  const aspect = asset.width / asset.height
  const start = scene.spatial?.start ?? { x: 0.5, y: 0.5 }
  const scroller = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const visitor = useVisitorState()
  const reduced = usePrefersReducedMotion()
  const activate = useHotspotActions()
  const [usingFallback, setUsingFallback] = useState(false)
  const [edge, setEdge] = useState({ left: 0, right: 0, pannable: false })

  const shown = useMemo(
    () => hotspotsFor(scene.id).map((def) => ({ def, a: availabilityOf(def, visitor) })).filter((x): x is { def: typeof x.def; a: 'available' | 'locked' } => x.a !== 'hidden'),
    [scene.id, visitor],
  )

  const centreOn = useCallback((p: { x: number; y: number }, behavior: ScrollBehavior) => {
    const el = scroller.current
    if (!el) return
    el.scrollTo({
      left: clamp(p.x * el.scrollWidth - el.clientWidth / 2, 0, el.scrollWidth - el.clientWidth),
      top: clamp(p.y * el.scrollHeight - el.clientHeight / 2, 0, el.scrollHeight - el.clientHeight),
      behavior,
    })
  }, [])

  // Which hotspots are off-screen to the left/right (drives the "look around" cues).
  const measure = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const pannable = el.scrollWidth - el.clientWidth > 8
    let left = 0, right = 0
    if (pannable) {
      for (const { def } of shown) {
        const px = def.at.x * el.scrollWidth
        if (px < el.scrollLeft + 20) left++
        else if (px > el.scrollLeft + el.clientWidth - 20) right++
      }
    }
    setEdge((p) => (p.left === left && p.right === right && p.pannable === pannable ? p : { left, right, pannable }))
  }, [shown])

  const raf = useRef(0)
  const schedule = useCallback(() => { cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(measure) }, [measure])

  // Start framing each time the room becomes the active scene.
  useEffect(() => {
    if (!active) return
    const id = requestAnimationFrame(() => { centreOn(start, 'auto'); measure() })
    return () => cancelAnimationFrame(id)
  }, [active, centreOn, measure, start])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    const ro = new ResizeObserver(schedule)
    ro.observe(el)
    schedule()
    return () => { ro.disconnect(); cancelAnimationFrame(raf.current) }
  }, [schedule])

  const smooth: ScrollBehavior = reduced ? 'auto' : 'smooth'
  const lookBy = (dir: -1 | 1) => scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.6, behavior: smooth })

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = scroller.current
    if (!el || e.pointerType !== 'mouse' || e.button !== 0 || (e.target as HTMLElement).closest('button')) return
    drag.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop }
    el.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current, el = scroller.current
    if (!d || !el) return
    el.scrollLeft = d.left - (e.clientX - d.x)
    el.scrollTop = d.top - (e.clientY - d.y)
  }
  const endDrag = () => { drag.current = null }

  return (
    <>
      <div
        ref={scroller}
        data-spatial-scroll
        role="group"
        aria-label={`${scene.title}. Arrow keys look around.`}
        tabIndex={active ? 0 : -1}
        onScroll={schedule}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`spatial-scroll absolute inset-0 overflow-auto focus-visible:outline-offset-[-3px] ${edge.pannable ? 'cursor-grab active:cursor-grabbing' : ''}`}
        style={{ containerType: 'size' }}
      >
        <div
          className="relative"
          style={{ width: `max(100cqw, calc(100cqh * ${aspect}))`, height: `max(100cqh, calc(100cqw / ${aspect}))` }}
        >
          <MediaBackground {...scene.background} active={visible} onStillChange={(i) => setUsingFallback(i > 0)} />
          {visible && world}
          {active && !usingFallback && shown.map(({ def, a }) => (
            <Hotspot
              key={def.id}
              def={def}
              availability={a}
              seen={def.action.type === 'inspect' ? visitor.inspected.includes(def.action.objectId) : false}
              disabled={!interactive}
              onActivate={() => activate(def, a)}
              onFocusEl={(el) => el.scrollIntoView({ block: 'nearest', inline: 'center', behavior: smooth })}
            />
          ))}
        </div>
      </div>

      {active && edge.pannable && !usingFallback && (
        <>
          {edge.left > 0 && (
            <button type="button" onClick={() => lookBy(-1)} aria-label={`Look left. ${edge.left} more point${edge.left > 1 ? 's' : ''} of interest`}
              className="readout absolute left-1 top-1/2 z-20 grid min-h-12 min-w-12 -translate-y-1/2 place-items-center bg-abyss-950/55 px-2">
              ‹ {edge.left}
            </button>
          )}
          {edge.right > 0 && (
            <button type="button" onClick={() => lookBy(1)} aria-label={`Look right. ${edge.right} more point${edge.right > 1 ? 's' : ''} of interest`}
              className="readout absolute right-1 top-1/2 z-20 grid min-h-12 min-w-12 -translate-y-1/2 place-items-center bg-abyss-950/55 px-2">
              {edge.right} ›
            </button>
          )}
        </>
      )}

      {/* If the primary photograph failed, hotspots can't be placed on it: offer the same actions as a plain list. */}
      {active && usingFallback && (
        <ul aria-label="Points of interest" className="absolute bottom-24 left-(--spacing-gutter) z-20 space-y-1">
          {shown.map(({ def, a }) => (
            <li key={def.id}>
              <button type="button" disabled={!interactive} onClick={() => activate(def, a)} className="readout min-h-11 bg-abyss-950/70 px-3 text-left">{def.label}</button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
