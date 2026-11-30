import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { assetUrl, getAsset } from '@/services/media/assetManifest'
import type { EstablishingView } from '@/scenes/sceneTypes'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export interface MediaBackgroundProps {
  /** Manifest id of an image or video. */
  assetId: string
  /** Manifest id of an image used as fallback when a video fails or motion is reduced. Defaults to the video's posterId. */
  fallbackId?: string
  /** Inactive backgrounds do not load or play (lazy loading for inactive scenes). */
  active?: boolean
  loop?: boolean
  /** 'dip': for videos that don't loop seamlessly, fade through darkness at the end instead of hard-cutting. */
  loopMode?: 'native' | 'dip'
  /** Slow drift on stills when no video is playing. */
  drift?: boolean
  /** CSS object-position, e.g. "50% 40%". */
  focus?: string
  /** object-position for portrait / narrow viewports. */
  focusNarrow?: string
  /** Authentic still shown first, crossfaded into the main media once it is ready. */
  establishing?: EstablishingView
  /** Reports which still is showing: 0 = primary, >0 = a fallback took over. */
  onStillChange?: (index: number) => void
  className?: string
}

const DIP_MS = 1100
const DIP_LEAD_S = 1.1
const ESTABLISHING_FADE_MS = 2400
const ESTABLISHING_MAX_WAIT_MS = 12000

/** Full-bleed manifest-driven background: video with poster/fallback, or still image. */
export function MediaBackground({
  assetId, fallbackId, active = true, loop = true, loopMode = 'native', drift = false,
  focus = '50% 50%', focusNarrow, establishing, onStillChange, className = '',
}: MediaBackgroundProps) {
  const asset = getAsset(assetId)
  const reduced = usePrefersReducedMotion()
  const [videoFailed, setVideoFailed] = useState(false)
  const [stillIdx, setStillIdx] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [dipped, setDipped] = useState(false)
  const [estLoaded, setEstLoaded] = useState(false)
  const [holdDone, setHoldDone] = useState(false)
  const [estForced, setEstForced] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Still candidates in order. If one fails to load, the next is tried; if all fail, the dark base remains.
  const candidates = [...new Set(
    (asset.kind === 'image' ? [asset.id, fallbackId] : [fallbackId, asset.posterId]).filter((id): id is string => !!id),
  )]
  const still = candidates[stillIdx] ? getAsset(candidates[stillIdx]) : undefined
  const imageFailed = stillIdx >= candidates.length
  const useVideo = asset.kind === 'video' && !reduced && !videoFailed
  const manualLoop = useVideo && loop && loopMode === 'dip'

  useEffect(() => { onStillChange?.(stillIdx) }, [stillIdx, onStillChange])

  // Establishing still: hold once visible, then release when the main media is ready (or after a max wait).
  const est = establishing ? getAsset(establishing.assetId) : undefined
  const holdMs = reduced ? 1500 : (establishing?.holdMs ?? 4200)
  useEffect(() => {
    if (!est || !active || !estLoaded) return
    const t = setTimeout(() => setHoldDone(true), holdMs)
    return () => clearTimeout(t)
  }, [est, active, estLoaded, holdMs])
  useEffect(() => {
    if (!est || !active) return
    const t = setTimeout(() => setEstForced(true), ESTABLISHING_MAX_WAIT_MS)
    return () => clearTimeout(t)
  }, [est, active])

  // Pause when the scene is inactive; resume when active.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (active) {
      v.play().catch((e: unknown) => {
        // AbortError = play() interrupted by pause()/unmount, not a real failure.
        if (e instanceof DOMException && e.name === 'AbortError') return
        setVideoFailed(true)
      })
    } else {
      v.pause()
    }
  }, [active, useVideo])

  // Dip-to-dark loop: fade out just before the end, restart under darkness, fade back in.
  const onTimeUpdate = () => {
    const v = videoRef.current
    if (!v || !manualLoop || !Number.isFinite(v.duration)) return
    if (v.duration - v.currentTime < DIP_LEAD_S) setDipped(true)
    else if (v.currentTime < 0.6) setDipped(false)
  }
  const onEnded = () => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = 0
    v.play().catch(() => setVideoFailed(true))
  }

  const focusStyle = { '--focus': focus, '--focus-narrow': focusNarrow ?? focus } as CSSProperties
  const base = `media-focus absolute inset-0 h-full w-full object-cover ${className}`

  if (!active && !loaded) {
    return <div aria-hidden className="absolute inset-0 bg-abyss-950" />
  }

  const stillHidden = useVideo && videoPlaying
  const mainReady = useVideo ? videoPlaying : imgLoaded
  const establishingVisible = estLoaded && !((holdDone && mainReady) || estForced)
  const estFocusStyle = { '--focus': establishing?.focus ?? focus, '--focus-narrow': establishing?.focusNarrow ?? establishing?.focus ?? focusNarrow ?? focus } as CSSProperties
  const driftClass = drift && !reduced && !stillHidden ? 'media-drift' : ''

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-abyss-950">
      {still && !imageFailed && (
        <img
          key={still.id}
          src={assetUrl(still)}
          alt=""
          ref={(el) => { if (el?.complete && el.naturalWidth > 0) { setImgLoaded(true); setLoaded(true) } }}
          decoding="async"
          fetchPriority={active ? 'high' : 'auto'}
          loading={active ? 'eager' : 'lazy'}
          className={`${base} ${driftClass} transition-opacity ease-(--ease-sink)`}
          style={{ ...focusStyle, opacity: imgLoaded && !stillHidden ? 1 : 0, transitionDuration: `${DIP_MS}ms` }}
          onLoad={() => { setImgLoaded(true); setLoaded(true) }}
          onError={() => { setImgLoaded(false); setStillIdx((i) => i + 1) }}
        />
      )}
      {useVideo && (
        <video
          ref={videoRef}
          src={assetUrl(asset)}
          poster={still ? assetUrl(still) : undefined}
          className={`${base} transition-opacity ease-(--ease-sink)`}
          style={{ ...focusStyle, opacity: videoPlaying && !dipped ? 1 : 0, transitionDuration: `${DIP_MS}ms` }}
          muted
          playsInline
          loop={loop && !manualLoop}
          autoPlay={active}
          preload={active ? 'auto' : 'none'}
          disablePictureInPicture
          onPlaying={() => { setLoaded(true); setVideoPlaying(true) }}
          onWaiting={() => setVideoPlaying(false)}
          onTimeUpdate={onTimeUpdate}
          onEnded={onEnded}
          onError={() => { setVideoFailed(true); setVideoPlaying(false) }}
        />
      )}
      {est && (
        <img
          src={assetUrl(est)}
          alt=""
          ref={(el) => { if (el?.complete && el.naturalWidth > 0) { setEstLoaded(true); setLoaded(true) } }}
          decoding="async"
          fetchPriority="high"
          className={`media-focus absolute inset-0 h-full w-full object-cover transition-opacity ease-(--ease-sink) ${reduced ? '' : 'media-drift'}`}
          style={{ ...estFocusStyle, opacity: establishingVisible ? 1 : 0, transitionDuration: `${ESTABLISHING_FADE_MS}ms` }}
          onLoad={() => { setEstLoaded(true); setLoaded(true) }}
        />
      )}
    </div>
  )
}
