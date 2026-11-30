import type { SwitchId } from './ids'

export type Equipment = Record<SwitchId, boolean>

export interface SwitchDefinition {
  id: SwitchId
  label: string
  /** Plain statement of what it does. Every switch has a real, visible consequence. */
  effect: string
  /** Switches that must be on for this one to latch. */
  requires?: SwitchId[]
}

export const SWITCHES: SwitchDefinition[] = [
  { id: 'aux-power', label: 'AUX POWER', effect: 'Energises the Signal Room buses: receiver, sonar logging and indicator lamps.' },
  { id: 'hull-lights', label: 'HULL LIGHTS', effect: 'Restores the working lamps in this room.' },
  { id: 'signal-relay', label: 'SIGNAL RELAY', effect: 'Routes the receiver’s input from the line. Interlocked to AUX POWER.', requires: ['aux-power'] },
  { id: 'archive-bus', label: 'ARCHIVE BUS', effect: 'Feeds power to the Archive Chamber. Interlocked to AUX POWER.', requires: ['aux-power'] },
]

export const INITIAL_EQUIPMENT: Equipment = { 'aux-power': false, 'hull-lights': false, 'signal-relay': false, 'archive-bus': false }

export type SwitchResult =
  | { ok: true; equipment: Equipment; cascaded: SwitchId[] }
  | { ok: false; reason: string }

/** Deterministic panel logic shared by the reducer and the UI. Interlocks refuse; cutting AUX POWER drops dependants. */
export function applySwitch(equipment: Equipment, id: SwitchId, on: boolean): SwitchResult {
  if (equipment[id] === on) return { ok: true, equipment, cascaded: [] }
  const def = SWITCHES.find((s) => s.id === id)!
  if (on) {
    const missing = def.requires?.filter((r) => !equipment[r])
    if (missing?.length) {
      const names = missing.map((m) => SWITCHES.find((s) => s.id === m)!.label).join(', ')
      return { ok: false, reason: `INTERLOCK: ${names} REQUIRED` }
    }
    return { ok: true, equipment: { ...equipment, [id]: true }, cascaded: [] }
  }
  const next = { ...equipment, [id]: false }
  const cascaded: SwitchId[] = []
  for (const s of SWITCHES) if (next[s.id] && s.requires?.some((r) => !next[r])) { next[s.id] = false; cascaded.push(s.id) }
  return { ok: true, equipment: next, cascaded }
}
