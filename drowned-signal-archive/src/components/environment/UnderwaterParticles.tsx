import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

interface Layer { count: number; size: [number, number]; speed: [number, number]; alpha: [number, number]; blur: number }

// Far -> near. Near particles are larger, softer and fainter (out of focus), not sharper "snow".
const LAYERS: Layer[] = [
  { count: 38, size: [0.6, 1.3], speed: [2.5, 5],  alpha: [0.08, 0.2],  blur: 0.2 },
  { count: 22, size: [1.2, 2.4], speed: [5, 9],    alpha: [0.07, 0.17], blur: 0.5 },
  { count: 7,  size: [4, 9],     speed: [9, 15],   alpha: [0.03, 0.07], blur: 1 },
]

interface P { x: number; y: number; r: number; v: number; a: number; phase: number; sway: number; layer: number }

const rand = (a: number, b: number) => a + Math.random() * (b - a)

/** Soft round sprite per blur level, drawn once and reused (cheap drawImage per particle). */
function makeSprite(blur: number): HTMLCanvasElement {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  const core = 1 - blur * 0.85
  grad.addColorStop(0, 'rgba(196, 220, 230, 1)')
  grad.addColorStop(Math.max(0.05, core * 0.6), 'rgba(196, 220, 230, 0.7)')
  grad.addColorStop(1, 'rgba(196, 220, 230, 0)')
  g.fillStyle = grad
  g.fillRect(0, 0, s, s)
  return c
}

/** Slow suspended-matter drift in three depth layers. Canvas, pauses when inactive or tab hidden. */
export function UnderwaterParticles({ active = true }: { active?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas || reduced || !active) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sprites = LAYERS.map((l) => makeSprite(l.blur))
    let w = 0, h = 0, dpr = 1, particles: P[] = []

    const build = () => {
      const narrow = w < 640
      const scale = narrow ? 0.4 : w < 1100 ? 0.75 : 1
      particles = LAYERS.flatMap((l, layer) =>
        Array.from({ length: Math.max(2, Math.round(l.count * scale)) }, () => ({
          x: rand(0, w), y: rand(0, h), r: rand(...l.size), v: rand(...l.speed),
          a: rand(...l.alpha), phase: rand(0, Math.PI * 2), sway: rand(0.15, 0.5), layer,
        })),
      )
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const widthChanged = Math.abs(rect.width - w) > 1
      w = rect.width; h = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (widthChanged || particles.length === 0) build()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let raf = 0, last = performance.now(), t = 0
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now; t += dt
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        // Gentle downward settle with a lateral current; wraps softly at edges.
        p.y += p.v * dt * 0.6
        p.x += (Math.sin(t * p.sway + p.phase) * 0.6 + 2.2) * dt * (0.4 + p.layer * 0.5)
        if (p.y > h + 12) { p.y = -12; p.x = rand(0, w) }
        if (p.x > w + 12) p.x = -12
        const twinkle = 0.75 + 0.25 * Math.sin(t * 0.7 + p.phase)
        ctx.globalAlpha = p.a * twinkle
        const d = p.r * 2
        ctx.drawImage(sprites[p.layer], p.x - p.r, p.y - p.r, d, d)
      }
      raf = requestAnimationFrame(frame)
    }

    const start = () => { last = performance.now(); raf = requestAnimationFrame(frame) }
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) start() }
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVis)
      ro.disconnect()
    }
  }, [active, reduced])

  if (reduced) return null
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />
}
