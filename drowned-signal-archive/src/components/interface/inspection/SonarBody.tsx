import { useVisitorSelector } from '@/stores/visitorStore'

const BEARING = 214
const RANGE = 0.64

/** SON-01: live sweep on reserve power; echo logging needs AUX POWER. */
export function SonarBody() {
  const logging = useVisitorSelector((s) => s.equipment['aux-power'])
  const rad = (BEARING * Math.PI) / 180
  const bx = 100 + 80 * RANGE * Math.sin(rad)
  const by = 100 - 80 * RANGE * Math.cos(rad)

  return (
    <div className="space-y-4">
      <figure className="border border-steel-500/40 bg-abyss-950/70 p-3">
        <svg viewBox="0 0 200 200" role="img" aria-label={logging ? `Sonar sweep with a repeating return at bearing ${BEARING} degrees` : 'Sonar sweep, no returns logged'} className="mx-auto w-full max-w-[18rem]">
          <defs>
            <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="rgb(224 179 106)" stopOpacity="0" />
              <stop offset="1" stopColor="rgb(224 179 106)" stopOpacity="0.38" />
            </linearGradient>
          </defs>
          {[20, 40, 60, 80].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" className="text-steel-500" strokeWidth="0.6" />)}
          <line x1="100" y1="16" x2="100" y2="184" stroke="currentColor" className="text-steel-500" strokeWidth="0.5" />
          <line x1="16" y1="100" x2="184" y2="100" stroke="currentColor" className="text-steel-500" strokeWidth="0.5" />
          {['N', 'E', 'S', 'W'].map((c, i) => <text key={c} x={[100, 192, 100, 8][i]} y={[10, 103, 198, 103][i]} textAnchor="middle" fontSize="7" className="fill-steel-300 font-mono">{c}</text>)}
          <g className="sonar-sweep">
            <path d="M 100 100 L 100 20 A 80 80 0 0 1 148 36 Z" fill="url(#sweep)" />
            <line x1="100" y1="100" x2="148" y2="36" stroke="rgb(224 179 106)" strokeWidth="0.9" opacity="0.8" />
          </g>
          {logging && (
            <>
              <circle cx={bx} cy={by} r="2.2" className="sonar-blip" fill="rgb(224 179 106)" />
              <circle cx={bx} cy={by} r="1.6" fill="rgb(224 179 106)" opacity="0.55" />
            </>
          )}
        </svg>
      </figure>

      <dl className="divide-y divide-steel-500/25 border-y border-steel-500/25 font-mono text-xs uppercase tracking-[0.14em]">
        {([
          ['Return logging', logging ? 'Active' : 'Suspended (aux power)'],
          ['Logged bearing', logging ? `${BEARING}°` : '—'],
          ['Return interval', logging ? '11 s' : '—'],
          ['Chart at bearing', logging ? 'Open water, no feature' : '—'],
          ['Ambient noise', 'Low'],
          ['Water temp', '3.1 °C'],
        ] as const).map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-steel-300">{k}</dt><dd className="text-right text-fog">{v}</dd></div>
        ))}
      </dl>
      <p className="text-xs leading-relaxed text-marine-200">
        The console is still receiving intermittent signals. {logging
          ? 'One return repeats at the same interval, from below where the chart says there is only sediment.'
          : 'On reserve power it can sweep but not keep a record. A logged return needs AUX POWER from the control panel.'}
      </p>
    </div>
  )
}
