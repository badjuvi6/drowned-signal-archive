import type { SignalDecoderInput, SignalDecoderOutput } from '@/agents/archive/SignalDecoder'
import { useAgentQuery } from '@/hooks/useAgentQuery'

const DIAL_MIN = 350
const DIAL_MAX = 450
const DIAL_AT = 417.2

/** COM-01: a seized dial and what the carrier is doing. Reading only; tuning is a later phase. */
export function RadioBody() {
  const probe = useAgentQuery<SignalDecoderInput, SignalDecoderOutput>('signal-decoder', { action: 'probe', frequencyKhz: DIAL_AT })
  const r = probe?.action === 'probe' ? probe : null
  const angle = -80 + ((DIAL_AT - DIAL_MIN) / (DIAL_MAX - DIAL_MIN)) * 160
  const pt = (deg: number, rad: number) => [100 + rad * Math.sin((deg * Math.PI) / 180), 100 - rad * Math.cos((deg * Math.PI) / 180)]
  const ticks = Array.from({ length: 11 }, (_, i) => -80 + i * 16)

  return (
    <div className="space-y-4">
      <figure className="border border-steel-500/40 bg-abyss-950/60 p-3">
        <svg viewBox="0 0 200 118" role="img" aria-label={`Receiver dial seized at ${DIAL_AT} kilohertz, marked in pencil`} className="w-full">
          <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="currentColor" className="text-steel-500" strokeWidth="1" />
          {ticks.map((t, i) => { const [x1, y1] = pt(t, 72), [x2, y2] = pt(t, 80); return <line key={t} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" className="text-steel-300" strokeWidth={i % 5 === 0 ? 1.6 : 0.8} /> })}
          {[0, 5, 10].map((i) => { const [x, y] = pt(ticks[i], 62); return <text key={i} x={x} y={y} textAnchor="middle" fontSize="7" className="fill-steel-300 font-mono">{DIAL_MIN + i * 10}</text> })}
          <line x1="100" y1="100" x2={pt(angle, 70)[0]} y2={pt(angle, 70)[1]} stroke="currentColor" className="text-amber-muted-300" strokeWidth="1.4" />
          <circle cx="100" cy="100" r="4" className="fill-steel-700" stroke="currentColor" />
          {/* the pencil mark */}
          <path d={`M ${pt(angle - 5, 84)[0]} ${pt(angle - 5, 84)[1]} L ${pt(angle + 5, 84)[0]} ${pt(angle + 5, 84)[1]} M ${pt(angle - 5, 87)[0]} ${pt(angle - 5, 87)[1]} L ${pt(angle + 5, 87)[0]} ${pt(angle + 5, 87)[1]}`} stroke="currentColor" className="text-fog/70" strokeWidth="0.9" />
          <text x={pt(angle, 98)[0] + 14} y={pt(angle, 98)[1]} fontSize="8" className="fill-fog/80" fontStyle="italic" fontFamily="Georgia, serif">417.2</text>
        </svg>
        <figcaption className="mt-1 text-center font-mono text-[0.66rem] uppercase tracking-[0.2em] text-steel-300">Dial seized · it will not turn</figcaption>
      </figure>

      <dl className="space-y-2 font-mono text-xs uppercase tracking-[0.14em]">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-steel-300">Carrier on 417.2 kHz</dt>
          <dd className="flex items-center gap-2 text-fog">
            {r?.result === 'carrier' ? (
              <><span aria-hidden className="carrier-pulse size-2 rounded-full bg-amber-muted-300" />Present · pulse {r.pulseIntervalSec} s</>
            ) : r?.result === 'unpowered' ? (
              <><span aria-hidden className="size-2 rounded-full bg-steel-500" />Not routed</>
            ) : 'No signal'}
          </dd>
        </div>
      </dl>
      <p className="text-xs leading-relaxed text-marine-200">
        {r?.result === 'carrier'
          ? 'Under the static there is a carrier, faint and perfectly regular. It pulses once every eleven seconds. It does not wander, which nothing natural does.'
          : 'The receiver cannot hear anything it is not wired to. Power and routing are set from the control panel.'}
      </p>
    </div>
  )
}
