/**
 * Silent audio preparation. Browsers only allow audio after a user gesture, so the ENTER ARCHIVE
 * activation creates and resumes the context. Nothing is played; later phases build on this.
 */
let ctx: AudioContext | null = null

export function prepareAudio(): AudioContext | null {
  if (typeof window === 'undefined') return null
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    ctx ??= new Ctor()
    if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined)
    return ctx
  } catch {
    return null
  }
}
