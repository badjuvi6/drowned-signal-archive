import { useCallback } from 'react'
import type { CSSProperties } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/** Returns a style helper that sets the reveal delay, compressed under reduced motion. */
export function useRevealDelay() {
  const reduced = usePrefersReducedMotion()
  const scale = reduced ? 0.15 : 1
  const ms = useCallback((n: number) => Math.round(n * scale), [scale])
  const style = useCallback((n: number, leaveMs = 0): CSSProperties =>
    ({ '--reveal-delay': `${Math.round(n * scale)}ms`, '--leave-delay': `${leaveMs}ms` }) as CSSProperties, [scale])
  return { ms, style }
}
