import type { Agent } from '@/agents/core'
import type { TransmissionId, TransmissionStatus } from '@/data/story/ids'
import { TRANSMISSIONS } from '@/data/transmissions/transmissions'

export type SignalDecoderInput =
  | { action: 'probe'; frequencyKhz: number }
  | { action: 'list' }

export type SignalDecoderOutput =
  | { action: 'probe'; result: 'no-signal' | 'unpowered' | 'carrier'; transmissionId?: TransmissionId; pulseIntervalSec?: number }
  | { action: 'list'; transmissions: { id: TransmissionId; title: string; status: TransmissionStatus | 'unknown' }[] }

/**
 * Phase 3: detection only. Phase 4 builds tuning, hearing and decoding on this same contract.
 * A transmission is only present when its required equipment is live.
 */
export const signalDecoder: Agent<SignalDecoderInput, SignalDecoderOutput> = {
  id: 'signal-decoder',
  category: 'signals',
  description: 'Resolves frequencies to transmissions and tracks their detection state.',
  run(input, ctx) {
    if (input.action === 'list') {
      return { action: 'list', transmissions: TRANSMISSIONS.map((t) => ({ id: t.id, title: t.title, status: ctx.visitor.transmissions[t.id] ?? 'unknown' })) }
    }
    const t = TRANSMISSIONS.find((x) => Math.abs(x.frequencyKhz - input.frequencyKhz) <= x.toleranceKhz)
    if (!t) return { action: 'probe', result: 'no-signal' }
    const live = t.requiresEquipment.every((e) => ctx.visitor.equipment[e])
    return live
      ? { action: 'probe', result: 'carrier', transmissionId: t.id, pulseIntervalSec: t.pulseIntervalSec }
      : { action: 'probe', result: 'unpowered', transmissionId: t.id }
  },
}
