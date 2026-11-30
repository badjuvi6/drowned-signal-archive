import { useVisitorSelector } from '@/stores/visitorStore'

/** SEC-01: states what is missing. Phase 4 supplies the means to meet it. */
export function RestrictedBody() {
  const tx = useVisitorSelector((s) => s.transmissions['TX-001'])
  const rows: [string, string][] = [
    ['Access', 'Denied'],
    ['Required', 'Signal authorisation'],
    ['Key source', tx ? 'Carrier detected, key not derived' : 'No transmission on file'],
    ['Archivist clearance', 'Not held'],
  ]
  return (
    <div className="space-y-4">
      <div className="border border-steel-500/50 bg-abyss-950/70 p-4 text-center">
        <p className="font-display text-xl tracking-[0.3em] text-fog">RESTRICTED</p>
        <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-steel-300">Sector 9 · Seal engaged</p>
      </div>
      <dl className="divide-y divide-steel-500/25 border-y border-steel-500/25 font-mono text-xs uppercase tracking-[0.14em]">
        {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-steel-300">{k}</dt><dd className="text-right text-fog">{v}</dd></div>)}
      </dl>
      <p className="text-xs leading-relaxed text-marine-200">Additional access privileges are required. The panel does not take a code. It is waiting for something that arrives on its own.</p>
    </div>
  )
}
