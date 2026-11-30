import { useEffect, useRef, type ReactNode } from 'react'

const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"]),input,select,textarea'

interface PanelFrameProps {
  titleId: string
  /** Readout line in the sticky header. */
  header: ReactNode
  closeLabel: string
  /** Changing this moves focus back to the panel (e.g. switching objects). */
  focusKey: string
  onClose: () => void
  children: ReactNode
}

/**
 * Shared dialog shell: docks to the side on wide screens (the room stays visible) and rises as a sheet on narrow ones.
 * Traps focus, closes on Escape or backdrop, moves focus in on open.
 */
export function PanelFrame({ titleId, header, closeLabel, focusKey, onClose, children }: PanelFrameProps) {
  const root = useRef<HTMLElement>(null)
  useEffect(() => { root.current?.focus({ preventScroll: true }) }, [focusKey])

  // Document-level so Escape and Tab still work if focus is lost (e.g. the focused button became disabled).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (e.key !== 'Tab' || !root.current) return
      const items = [...root.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) { e.preventDefault(); return }
      const first = items[0], last = items[items.length - 1]
      const active = document.activeElement
      const inside = root.current.contains(active)
      if (!inside) { e.preventDefault(); (e.shiftKey ? last : first).focus() }
      else if (e.shiftKey && (active === first || active === root.current)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="absolute inset-0 z-30">
      <div aria-hidden className="absolute inset-0 bg-abyss-950/45 md:bg-abyss-950/25" onClick={onClose} />
      <section
        ref={root}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="panel-in absolute inset-x-0 bottom-0 max-h-[86dvh] overflow-y-auto overscroll-contain border-t border-steel-500/50 bg-abyss-900/96 pb-[max(1rem,env(safe-area-inset-bottom))] outline-none md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(31rem,44vw)] md:border-l md:border-t-0"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-steel-500/30 bg-abyss-900 px-5 py-3">
          <p className="readout">{header}</p>
          <button type="button" onClick={onClose} className="readout -mr-2 min-h-11 min-w-11 px-2 text-fog hover:text-monitor-glow" aria-label={closeLabel}>Close ✕</button>
        </div>
        {children}
      </section>
    </div>
  )
}
