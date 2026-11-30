import { ArrivalLog } from '@/components/interface/ArrivalLog'
import { useVisitorSelector } from '@/stores/visitorStore'

export function ArchiveChamberScene({ active }: { active: boolean }) {
  const bus = useVisitorSelector((s) => s.equipment['archive-bus'])
  if (!active) return null
  return <ArrivalLog place="DSA-07 / Archive Chamber" status={bus ? 'Archive bus live' : 'Archive bus dark'} />
}
