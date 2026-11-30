import type { TransitionPhase, TransitionTimings } from '@/hooks/useSceneTransition'

interface SceneTransitionProps {
  phase: TransitionPhase
  timings: TransitionTimings
  /** Small technical caption shown while fully dark. */
  label?: string
  onPhaseEnd: () => void
}

/**
 * Full-screen darkness overlay. Blocks input while the screen is (or is becoming) dark.
 * Pure presentation: sequencing lives in useSceneTransition.
 */
export function SceneTransition({ phase, timings, label, onPhaseEnd }: SceneTransitionProps) {
  const anim =
    phase === 'closing' ? `overlay-close ${timings.closeMs}ms var(--ease-sink) forwards`
    : phase === 'opening' ? `overlay-open ${timings.openMs}ms var(--ease-tide) forwards`
    : 'none'

  return (
    <div
      aria-hidden
      className="absolute inset-0 z-50 bg-abyss-950"
      style={{
        opacity: phase === 'holding' ? 1 : phase === 'idle' ? 0 : undefined,
        pointerEvents: phase === 'idle' ? 'none' : 'auto',
        animation: anim,
        visibility: phase === 'idle' ? 'hidden' : 'visible',
      }}
      onAnimationEnd={onPhaseEnd}
    >
      {label && (
        <p
          className="readout absolute inset-x-0 bottom-[18%] text-center"
          style={{
            opacity: phase === 'holding' || phase === 'closing' ? 1 : 0,
            transition: `opacity ${phase === 'opening' ? 600 : timings.closeMs}ms var(--ease-sink)`,
          }}
        >
          {label}
        </p>
      )}
    </div>
  )
}
