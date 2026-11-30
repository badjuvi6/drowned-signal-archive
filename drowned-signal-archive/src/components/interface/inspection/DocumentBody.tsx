import { useEffect, useRef, useState } from 'react'
import { DOCUMENTS, LOGBOOK_PAGES } from '@/data/archive/documents'
import type { DocumentId } from '@/data/story/ids'
import { reportDiscoveryEvent } from '@/services/discovery/discoveryService'
import { useVisitorSelector } from '@/stores/visitorStore'
import { DocumentSheet } from './DocumentSheet'

/** Single-sheet viewer (maintenance record). Opening it counts as reading it. */
export function DocumentBody({ documentId }: { documentId: DocumentId }) {
  useEffect(() => { reportDiscoveryEvent({ type: 'document-viewed', documentId }) }, [documentId])
  return <DocumentSheet doc={DOCUMENTS[documentId]} />
}

/** Logbook: turn pages; each page you land on is marked read. */
export function LogbookBody() {
  const [page, setPage] = useState(0)
  const viewed = useVisitorSelector((s) => s.viewedDocuments)
  const id = LOGBOOK_PAGES[page]
  const prev = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  useEffect(() => { reportDiscoveryEvent({ type: 'document-viewed', documentId: id }) }, [id])

  // A button that just disabled itself drops focus; hand it to the one that still works.
  useEffect(() => {
    if (document.activeElement && document.activeElement !== document.body) return
    if (page === LOGBOOK_PAGES.length - 1) prev.current?.focus()
    else if (page === 0) next.current?.focus()
  }, [page])

  return (
    <div className="space-y-3">
      <DocumentSheet doc={DOCUMENTS[id]} />
      <div className="flex items-center justify-between gap-3">
        <button ref={prev} type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)}
          className="readout min-h-11 border border-steel-500/50 px-4 text-fog disabled:opacity-35">‹ Earlier</button>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-steel-300" aria-live="polite">
          Page {page + 1} of {LOGBOOK_PAGES.length}
          <span className="ml-2 inline-flex gap-1" aria-hidden>
            {LOGBOOK_PAGES.map((p) => <span key={p} className={`size-1.5 rounded-full ${viewed.includes(p) ? 'bg-steel-300' : 'bg-steel-700'}`} />)}
          </span>
        </p>
        <button ref={next} type="button" disabled={page === LOGBOOK_PAGES.length - 1} onClick={() => setPage((p) => p + 1)}
          className="readout min-h-11 border border-steel-500/50 px-4 text-fog disabled:opacity-35">Later ›</button>
      </div>
    </div>
  )
}
