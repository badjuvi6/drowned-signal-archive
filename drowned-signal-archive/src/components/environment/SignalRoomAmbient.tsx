import { useVisitorSelector } from '@/stores/visitorStore'

/** Lamps in marine.jpg, as normalised centre + size. Darkened while the hull lights are off. */
const LAMPS = [
  { x: 0.36, y: 0.15, w: 0.17, h: 0.13 }, { x: 0.73, y: 0.285, w: 0.15, h: 0.1 },
  { x: 0.68, y: 0.01, w: 0.28, h: 0.16 }, { x: 0.76, y: 0.405, w: 0.11, h: 0.07 },
]
/** Indicators that warm up with AUX POWER: radio dial, brass gauges, switch-rack lamps. */
const GLOWS = [
  { x: 0.385, y: 0.3, w: 0.15, h: 0.16 }, { x: 0.6, y: 0.53, w: 0.1, h: 0.14 }, { x: 0.65, y: 0.51, w: 0.09, h: 0.13 }, { x: 0.94, y: 0.5, w: 0.1, h: 0.3 },
]
const box = (p: { x: number; y: number; w: number; h: number }) => ({ left: `${(p.x - p.w / 2) * 100}%`, top: `${(p.y - p.h / 2) * 100}%`, width: `${p.w * 100}%`, height: `${p.h * 100}%` })

/**
 * Lighting for the Signal Room, drawn on the photograph (it scrolls with it).
 * The photo is never filtered: a dim, a cool cast and a vignette sit over it, and equipment state changes what is lit.
 */
export function SignalRoomAmbient() {
  const aux = useVisitorSelector((s) => s.equipment['aux-power'])
  const lights = useVisitorSelector((s) => s.equipment['hull-lights'])
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ background: 'rgb(5 13 23)', opacity: lights ? 0.2 : 0.5 }} />
      <div className="absolute inset-0" style={{ background: 'rgb(29 74 75 / 0.12)', mixBlendMode: 'multiply' }} />
      {LAMPS.map((l, i) => (
        <div key={i} className="absolute transition-opacity duration-[1400ms]"
          style={{ ...box(l), opacity: lights ? 0 : 0.9, background: 'radial-gradient(closest-side, rgb(5 13 23 / 0.92), rgb(5 13 23 / 0.55) 60%, transparent)' }} />
      ))}
      {GLOWS.map((g, i) => (
        <div key={i} className="absolute transition-opacity duration-[1600ms]" style={{ ...box(g), opacity: aux ? 1 : 0 }}>
          <div className="glow-drift h-full w-full" style={{ background: 'radial-gradient(closest-side, rgb(224 179 106 / 0.34), rgb(224 179 106 / 0.1) 60%, transparent)', mixBlendMode: 'screen', animationDelay: `${i * 0.9}s` }} />
        </div>
      ))}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 55%, transparent 30%, rgb(3 8 15 / 0.62) 100%)' }} />
    </div>
  )
}
