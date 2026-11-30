import { useEffect, useRef, useState } from 'react'
import { EnvironmentalOverlay } from '@/components/environment/EnvironmentalOverlay'
import { UnderwaterParticles } from '@/components/environment/UnderwaterParticles'
import { EnterArchive } from '@/components/interface/EnterArchive'
import { FacilityIdentification } from '@/components/interface/FacilityIdentification'
import { OpeningTitle } from '@/components/interface/OpeningTitle'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { prepareAudio } from '@/services/audio/audioPrep'

interface DescentSceneProps {
  active: boolean
  /** Starts the transition into the facility. Returns false if one is already running. */
  onEnter: () => boolean
}

/** Opening sequence content layered over the Descent background. */
export function DescentScene({ active, onEnter }: DescentSceneProps) {
  const reduced = usePrefersReducedMotion()
  const [activated, setActivated] = useState(false)
  const [pulseKey, setPulseKey] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Reset if the visitor ever returns to the Descent.
  useEffect(() => { if (active) setActivated(false) }, [active])

  const activate = () => {
    prepareAudio() // silent; satisfies the user-gesture requirement for later audio
    setActivated(true)
    setPulseKey((k) => k + 1)
    // Let the identification interface fade out before the transition begins.
    timer.current = setTimeout(() => {
      if (!onEnter()) setActivated(false)
    }, reduced ? 250 : 1100)
  }

  if (!active) return null

  return (
    <>
      <EnvironmentalOverlay pulseKey={pulseKey} />
      <UnderwaterParticles active={active} />
      <div
        className={`ui-legible absolute inset-0 z-10 flex flex-col justify-between gap-6 px-(--spacing-gutter) pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-[max(2.5rem,env(safe-area-inset-top))] ${activated ? 'is-leaving' : ''}`}
      >
        <FacilityIdentification />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <OpeningTitle />
          <EnterArchive onActivate={activate} activated={activated} />
        </div>
      </div>
    </>
  )
}
