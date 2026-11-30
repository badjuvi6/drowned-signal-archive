import { useEffect } from 'react'
import { OBJECTS } from '@/data/objects/objects'
import { FRAGMENTS } from '@/data/story/fragments'
import type { ObjectId } from '@/data/story/ids'
import { reportDiscoveryEvent } from '@/services/discovery/discoveryService'
import { uiStore, useUiState } from '@/stores/uiStore'
import { useVisitorState } from '@/stores/visitorStore'
import { DocumentBody, LogbookBody } from './DocumentBody'
import { InspectionPanel } from './InspectionPanel'
import { RadioBody } from './RadioBody'
import { RecordsBody } from './RecordsBody'
import { RestrictedBody } from './RestrictedBody'
import { SonarBody } from './SonarBody'
import { SwitchboardBody } from './SwitchboardBody'
import { TerminalBody } from './TerminalBody'

/** Renders the open object's record. Opening it is what counts as inspecting it. */
export function InspectionHost() {
  const { panel } = useUiState()
  const visitor = useVisitorState()

  useEffect(() => {
    if (panel) reportDiscoveryEvent({ type: 'object-inspected', objectId: panel })
  }, [panel])

  if (!panel || panel === 'DOOR-01') return null
  const obj = OBJECTS[panel]
  const findings = visitor.fragments.map((f) => FRAGMENTS[f]).filter((f) => f.source === panel)

  const body = {
    radio: <RadioBody />, sonar: <SonarBody />, switchboard: <SwitchboardBody />, logbook: <LogbookBody />, terminal: <TerminalBody />,
    records: <RecordsBody />, document: <DocumentBody documentId="DOC-01/mx-114" />, restricted: <RestrictedBody />, plain: null,
  }[obj.body]

  return (
    <InspectionPanel
      key={panel}
      designation={obj.id}
      name={obj.name}
      classification={obj.classification}
      status={obj.status(visitor)}
      description={obj.description}
      metadata={obj.metadata}
      findings={findings}
      related={(obj.related ?? []).filter((r): r is Exclude<ObjectId, 'DOOR-01'> => r !== 'DOOR-01').filter((r) => r in OBJECTS && OBJECTS[r].sceneId === obj.sceneId).map((r) => ({ id: r, name: OBJECTS[r].name }))}
      onRelated={(id) => uiStore.openObject(id as ObjectId)}
      onClose={() => uiStore.closePanel()}
    >
      {body}
    </InspectionPanel>
  )
}
