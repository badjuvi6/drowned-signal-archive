import type { ArchiveDocument } from '@/data/archive/documents'

/** A typed archival sheet: record number, stamp, status, body. */
export function DocumentSheet({ doc }: { doc: ArchiveDocument }) {
  return (
    <article aria-label={`${doc.recordNo}, ${doc.heading}`} className="border border-steel-500/40 bg-fog/[0.045] p-4">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-steel-500/30 pb-3">
        <p className="font-mono text-xs tracking-[0.18em] text-fog">{doc.recordNo}</p>
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.2em] text-amber-muted-300">{doc.status}</p>
      </header>
      <h4 className="mt-3 font-display text-lg tracking-wide text-fog">{doc.heading}</h4>
      <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-steel-300">
        {doc.stamp}{doc.author ? ` · ${doc.author}` : ''}
      </p>
      <div className="mt-4 space-y-3 font-mono text-[0.8rem] leading-relaxed text-fog/90">
        {doc.body.map((line, i) => <p key={i}>{line}</p>)}
      </div>
    </article>
  )
}
