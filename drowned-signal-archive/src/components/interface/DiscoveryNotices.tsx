import { useEffect } from 'react'
import { uiStore, useUiState, type Notice } from '@/stores/uiStore'

const LABEL: Record<Notice['kind'], string> = { fragment: 'Fragment recovered', access: 'Plan updated', info: 'Noted' }

function NoticeItem({ n }: { n: Notice }) {
  useEffect(() => {
    const t = setTimeout(() => uiStore.dismiss(n.id), n.kind === 'fragment' ? 7500 : 4500)
    return () => clearTimeout(t)
  }, [n.id, n.kind])
  return (
    <li className="reveal-up border-l-2 border-amber-muted-300 bg-abyss-950/85 px-3 py-2" style={{ '--reveal-delay': '0ms' } as React.CSSProperties}>
      <button type="button" onClick={() => uiStore.dismiss(n.id)} className="block min-h-9 w-full text-left" aria-label={`Dismiss: ${n.title}`}>
        <span className="readout block">{LABEL[n.kind]}</span>
        <span className="mt-0.5 block text-sm text-fog">{n.title}</span>
        {n.body && <span className="mt-0.5 block text-xs italic text-marine-200">{n.body}</span>}
      </button>
    </li>
  )
}

/** Brief, polite announcements of finds. */
export function DiscoveryNotices() {
  const { notices } = useUiState()
  return (
    <ul aria-live="polite" aria-label="Discoveries" className="pointer-events-none absolute left-(--spacing-gutter) right-(--spacing-gutter) top-[calc(max(1.25rem,env(safe-area-inset-top))+4.25rem)] z-20 ml-auto w-auto max-w-sm space-y-2 sm:top-[calc(max(2.5rem,env(safe-area-inset-top))+4.25rem)] [&>li]:pointer-events-auto">
      {notices.map((n) => <NoticeItem key={n.id} n={n} />)}
    </ul>
  )
}
