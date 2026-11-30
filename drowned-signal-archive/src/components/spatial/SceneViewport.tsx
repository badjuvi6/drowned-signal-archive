import type { ReactNode } from 'react'
import { MediaBackground } from '@/components/environment/MediaBackground'
import type { SceneDefinition } from '@/scenes/sceneTypes'
import { SpatialStage } from './SpatialStage'

interface SceneViewportProps {
  scene: SceneDefinition
  active: boolean
  /** Fades the layer; driven by SceneManager. */
  visible: boolean
  transitionMs: number
  /** False while a scene transition is running. */
  interactive: boolean
  /** Slow camera push-in on the background (used while leaving a scene). Duration in ms; 0 = off. */
  pushInMs?: number
  pushIn?: boolean
  /** Layers drawn on the photograph of a spatial scene, under its hotspots. */
  world?: ReactNode
  /** Viewport-level overlays. */
  children?: ReactNode
}

/** One scene layer. Spatial scenes get the explorable stage; others a plain background with tint and vignette. */
export function SceneViewport({ scene, active, visible, transitionMs, interactive, pushIn = false, pushInMs = 0, world, children }: SceneViewportProps) {
  return (
    <section
      aria-label={scene.title}
      aria-hidden={!active}
      className="absolute inset-0 transition-opacity ease-(--ease-sink)"
      style={{ opacity: visible ? 1 : 0, transitionDuration: `${transitionMs}ms`, pointerEvents: active ? 'auto' : 'none' }}
    >
      <div
        className="absolute inset-0 will-change-transform"
        style={{
          transform: pushIn && pushInMs > 0 ? 'scale(1.07)' : 'scale(1)',
          transition: pushInMs > 0 ? `transform ${pushInMs}ms cubic-bezier(0.4, 0, 0.6, 1)` : 'none',
        }}
      >
        {scene.spatial
          ? <SpatialStage scene={scene} visible={visible} active={active} interactive={interactive} world={world} />
          : <MediaBackground {...scene.background} active={visible} />}
      </div>
      {!scene.spatial && (
        <>
          <div aria-hidden className="scene-depth-tint absolute inset-0" />
          <div aria-hidden className="scene-vignette absolute inset-0" />
        </>
      )}
      {children}
    </section>
  )
}
