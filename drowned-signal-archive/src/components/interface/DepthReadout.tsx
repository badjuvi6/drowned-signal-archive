import { useEffect, useRef, type CSSProperties } from 'react'
import type { SceneDefinition } from '@/scenes/sceneTypes'

/** Scene heading. Keyed by scene in SceneManager so its reveal replays on arrival. */
export function DepthReadout({ scene }: { scene: SceneDefinition }) {
  const heading = useRef<HTMLHeadingElement>(null)

  // The previously focused control is gone after a scene change; move focus to the new scene's heading.
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])

  return (
    <header
      className="reveal-fade ui-legible pointer-events-none absolute left-(--spacing-gutter) top-[max(1.25rem,env(safe-area-inset-top))] z-10 max-w-sm sm:top-[max(2.5rem,env(safe-area-inset-top))]"
      style={{ '--reveal-delay': '900ms' } as CSSProperties}
    >
      <p className="readout">Depth {scene.depthMeters} m</p>
      <h1 ref={heading} tabIndex={-1} className="mt-2 font-display text-3xl tracking-wide text-fog outline-none">{scene.title}</h1>
      <p className="mt-1 text-sm text-marine-200">{scene.subtitle}</p>
    </header>
  )
}
