import type { SwitchId, TransmissionId } from '../story/ids'

export interface Transmission {
  id: TransmissionId
  title: string
  frequencyKhz: number
  toleranceKhz: number
  pulseIntervalSec: number
  /** Equipment that must be live for the carrier to be present. */
  requiresEquipment: SwitchId[]
}

/** Phase 3 only detects the carrier. Tuning, hearing and decoding arrive in Phase 4. */
export const TRANSMISSIONS: Transmission[] = [
  { id: 'TX-001', title: 'Eleven-second carrier', frequencyKhz: 417.2, toleranceKhz: 0.3, pulseIntervalSec: 11, requiresEquipment: ['aux-power', 'signal-relay'] },
]
