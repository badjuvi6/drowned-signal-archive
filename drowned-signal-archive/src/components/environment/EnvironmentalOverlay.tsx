interface EnvironmentalOverlayProps {
  /** Increment to trigger a single soft signal response. */
  pulseKey?: number
  /** 'water': surface light falloff. 'abandoned': darker, cooler interior with heavier edges. */
  tone?: 'water' | 'abandoned'
}

/**
 * Restrained lighting layers over the photograph: faint surface-light falloff from above,
 * a base shade for type legibility, and an optional soft amber response when a signal is sent.
 * No beams, no colour grading of the photograph itself.
 */
export function EnvironmentalOverlay({ pulseKey = 0, tone = 'water' }: EnvironmentalOverlayProps) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {tone === 'water' ? (
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgb(120 168 190 / 0.10), transparent 38%)' }}
        />
      ) : (
        <>
          {/* Overall dimming + cool cast: the photograph itself is left unfiltered. */}
          <div className="absolute inset-0" style={{ background: 'rgb(5 13 23 / 0.38)' }} />
          <div className="absolute inset-0" style={{ background: 'rgb(29 74 75 / 0.10)', mixBlendMode: 'multiply' }} />
          <div
            className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at 50% 55%, transparent 25%, rgb(3 8 15 / 0.55) 100%)' }}
          />
        </>
      )}
      <div
        className="absolute inset-x-0 bottom-0 h-[55%]"
        style={{ background: 'linear-gradient(to top, rgb(3 8 15 / 0.62), transparent)' }}
      />
      {pulseKey > 0 && (
        <div
          key={pulseKey}
          className="env-pulse absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 78% 82%, rgb(224 179 106 / 0.14), transparent 55%)' }}
        />
      )}
    </div>
  )
}
