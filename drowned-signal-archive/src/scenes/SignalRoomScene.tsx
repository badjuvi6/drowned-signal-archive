import { ArrivalLog } from '@/components/interface/ArrivalLog'

/** Viewport-level content for the Signal Room. The room itself (photograph, lighting, hotspots) lives in the spatial stage. */
export function SignalRoomScene({ active }: { active: boolean }) {
  if (!active) return null
  return <ArrivalLog place="DSA-07 / Signal Room" status="Signal intermittent" />
}
