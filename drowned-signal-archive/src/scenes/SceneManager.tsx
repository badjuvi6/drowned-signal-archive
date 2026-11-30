import { useCallback, useEffect, useMemo } from 'react'
import { agentOrchestrator, buildAgentContext } from '@/agents/core'
import type { ArchiveNavigatorInput, ArchiveNavigatorOutput } from '@/agents/archive/ArchiveNavigator'
import { ArchiveAmbient } from '@/components/environment/ArchiveAmbient'
import { SignalRoomAmbient } from '@/components/environment/SignalRoomAmbient'
import { CaseFile, CaseFileButton } from '@/components/interface/CaseFile'
import { DepthReadout } from '@/components/interface/DepthReadout'
import { DiscoveryNotices } from '@/components/interface/DiscoveryNotices'
import { FacilityLocator } from '@/components/interface/FacilityLocator'
import { InspectionHost } from '@/components/interface/inspection/InspectionHost'
import { SceneTransition } from '@/components/spatial/SceneTransition'
import { SceneViewport } from '@/components/spatial/SceneViewport'
import { useSceneTransition } from '@/hooks/useSceneTransition'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { reportDiscoveryEvent } from '@/services/discovery/discoveryService'
import { preloadStill } from '@/services/media/preload'
import { useSceneState } from '@/stores/sceneStore'
import { uiStore } from '@/stores/uiStore'
import { visitorStore } from '@/stores/visitorStore'
import { ArchiveChamberScene } from './ArchiveChamberScene'
import { DescentScene } from './DescentScene'
import { getScene, listScenes } from './SceneRegistry'
import { SceneNavigationContext, type SceneNavigation } from './SceneNavigation'
import { SignalRoomScene } from './SignalRoomScene'
import type { SceneId } from './sceneTypes'

/** Renders every scene layer; only the current and outgoing ones are visible/active. */
export function SceneManager() {
  const { current, previous, durationMs } = useSceneState()
  const reduced = usePrefersReducedMotion()
  const transition = useSceneTransition({ revealOnMount: true })
  const transitioning = previous !== null || transition.phase !== 'idle'
  const currentScene = getScene(current)
  const { transitionTo } = transition

  const goTo = useCallback((target: SceneId): boolean => {
    const res = agentOrchestrator.runSync<ArchiveNavigatorInput, ArchiveNavigatorOutput>(
      'archive-navigator', { action: 'caption', to: target }, buildAgentContext(visitorStore.getState()),
    )
    const caption = res.ok && res.output.action === 'caption' ? res.output.caption : undefined
    const started = transitionTo(target, caption)
    if (started) uiStore.closeAll()
    return started
  }, [transitionTo])

  const nav = useMemo<SceneNavigation>(() => ({ goTo, busy: transitioning }), [goTo, transitioning])

  // Entering a room is itself a discovery event and clears anything left open in the previous one.
  useEffect(() => {
    uiStore.closeAll()
    reportDiscoveryEvent({ type: 'scene-entered', scene: current })
  }, [current])

  useEffect(() => {
    for (const id of currentScene.preloadNext ?? []) {
      const bg = getScene(id).background
      preloadStill(bg.assetId, bg.fallbackId)
    }
  }, [currentScene])

  const pushing = transition.phase === 'closing' || transition.phase === 'holding'
  const pushMs = reduced ? 0 : transition.timings.closeMs + transition.timings.holdMs
  const inFacility = current !== 'descent'

  return (
    <SceneNavigationContext.Provider value={nav}>
      <main className="relative h-full w-full overflow-hidden bg-abyss-950">
        {listScenes().map((scene) => {
          const isCurrent = scene.id === current
          const visible = isCurrent || scene.id === previous
          return (
            <SceneViewport
              key={scene.id}
              scene={scene}
              active={isCurrent}
              visible={visible}
              transitionMs={durationMs}
              interactive={!transitioning}
              pushIn={isCurrent && pushing}
              pushInMs={pushMs}
              world={
                scene.id === 'signal-room' ? <SignalRoomAmbient />
                : scene.id === 'archive-chamber' ? <ArchiveAmbient active={isCurrent} />
                : undefined
              }
            >
              {scene.id === 'descent' && <DescentScene active={isCurrent} onEnter={() => goTo('signal-room')} />}
              {scene.id === 'signal-room' && <SignalRoomScene active={isCurrent} />}
              {scene.id === 'archive-chamber' && <ArchiveChamberScene active={isCurrent} />}
            </SceneViewport>
          )
        })}
        {inFacility && (
          <>
            <DepthReadout key={current} scene={currentScene} />
            <CaseFileButton />
            <FacilityLocator />
            <DiscoveryNotices />
            <InspectionHost />
            <CaseFile />
          </>
        )}
        <SceneTransition phase={transition.phase} timings={transition.timings} label={transition.label} onPhaseEnd={transition.onPhaseEnd} />
      </main>
    </SceneNavigationContext.Provider>
  )
}
