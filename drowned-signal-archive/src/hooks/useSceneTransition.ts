import { useCallback, useEffect, useRef, useState } from 'react'
import type { SceneId } from '@/scenes/sceneTypes'
import { sceneStore } from '@/stores/sceneStore'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** idle: nothing; closing: fading to dark; holding: fully dark; opening: revealing. */
export type TransitionPhase = 'idle' | 'closing' | 'holding' | 'opening'

export interface TransitionTimings {
  closeMs: number
  holdMs: number
  openMs: number
}

const FULL: TransitionTimings = { closeMs: 1800, holdMs: 450, openMs: 2200 }
const REDUCED: TransitionTimings = { closeMs: 300, holdMs: 0, openMs: 300 }

/**
 * Drives a close -> swap scene -> open sequence. The scene change happens while the screen is fully dark.
 * Also plays the opening reveal on first mount ("emerging from darkness").
 */
export function useSceneTransition(opts: { revealOnMount?: boolean } = {}) {
  const reduced = usePrefersReducedMotion()
  const timings = reduced ? REDUCED : FULL
  const timingsRef = useRef(timings)
  timingsRef.current = timings

  const [phase, setPhase] = useState<TransitionPhase>(opts.revealOnMount ? 'opening' : 'idle')
  const [label, setLabel] = useState<string | undefined>()
  const target = useRef<SceneId | null>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const busy = useRef(false)
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  useEffect(() => () => clearTimeout(timer.current), [])

  /** Begin transition to `scene`. Ignored if one is already running. Returns false when ignored. */
  const transitionTo = useCallback((scene: SceneId, hudLabel?: string): boolean => {
    if (busy.current) return false
    busy.current = true
    target.current = scene
    setLabel(hudLabel)
    setPhase('closing')
    return true
  }, [])

  /** Called by the overlay when its CSS animation for the current phase finishes. */
  const onPhaseEnd = useCallback(() => {
    const t = timingsRef.current
    const p = phaseRef.current
    if (p === 'closing') {
      setPhase('holding')
      timer.current = setTimeout(() => {
        if (target.current) sceneStore.goTo(target.current, 60)
        setPhase('opening')
      }, t.holdMs)
    } else if (p === 'opening') {
      busy.current = false
      setLabel(undefined)
      setPhase('idle')
    }
  }, [])

  return { phase, label, timings, transitionTo, onPhaseEnd, busy: phase === 'closing' || phase === 'holding' }
}
