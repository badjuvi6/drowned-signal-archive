import { useRevealDelay } from '@/hooks/useRevealDelay'

/** Editorial title + supporting line. Real HTML text, never baked into media. */
export function OpeningTitle({ startMs = 2800 }: { startMs?: number }) {
  const { style } = useRevealDelay()
  return (
    <div>
      <h1
        className="leave-item reveal-title font-display text-[clamp(1.55rem,6.4vw,5.2rem)] font-normal uppercase leading-[1.08] tracking-[0.14em] text-fog"
        style={style(startMs, 120)}
      >
        <span className="block">The Drowned</span>
        <span className="block">Signal Archive</span>
      </h1>
      <p
        className="leave-item reveal-fade mt-4 max-w-[34ch] font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.28em] text-marine-200 sm:mt-5 sm:text-xs"
        style={style(startMs + 1500, 200)}
      >
        Some messages take longer to reach us.
      </p>
    </div>
  )
}
