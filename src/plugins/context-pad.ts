import { domElement, panel, connected } from '../dom'
import { EVENT_ZOOM, EVENT_PAN, EVENT_DRAG } from '@visuallyjs/browser-ui'
import {
  DECISION,
  BKM,
  KNOWLEDGE_SOURCE,
  TEXT_ANNOTATION,
  LOGIC_DECISION_TABLE,
  LOGIC_LITERAL_EXPRESSION,
  LOGIC_NONE,
  DMN_ELEMENT_DEFAULTS,
  resolveDmnEdgeType,
  createDefaultDecisionTable,
  createDefaultLiteralExpression,
} from '../dmn/definitions.js'
import { getDmnContextPadActions } from './context-pad-actions.js'
function ActionIcon({ name }) {
  switch (name) {
    case 'table':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
        },
        domElement('rect', {
          x: '2.5',
          y: '3',
          width: '15',
          height: '14',
          rx: '2',
        }),
        domElement('path', {
          d: 'M2.5 7.5h15M8 7.5V17M2.5 12h15',
        }),
      )
    case 'code':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M7 6l-4 4 4 4M13 6l4 4-4 4M11 4l-2 12',
        }),
      )
    case 'swap':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M4 7h12l-3-3M16 13H4l3 3',
        }),
      )
    case 'add-input':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
        },
        domElement('rect', {
          x: '2',
          y: '5.5',
          width: '16',
          height: '9',
          rx: '4.5',
        }),
        domElement('path', {
          d: 'M10 8v4M8 10h4',
          strokeLinecap: 'round',
        }),
      )
    case 'add-decision':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
        },
        domElement('rect', {
          x: '2.5',
          y: '4.5',
          width: '15',
          height: '11',
          rx: '2',
        }),
        domElement('path', {
          d: 'M10 7.5v5M7.5 10h5',
          strokeLinecap: 'round',
        }),
      )
    case 'add-bkm':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M6 4.5h11.5v7.5L14 15.5H2.5V8z',
        }),
      )
    case 'add-ks':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M3.5 3.5h13v10.5c-4-2.5-8 3-13 .5z',
        }),
      )
    case 'annotation':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinecap: 'round',
        },
        domElement('path', {
          d: 'M9 4H4v12h5M8 8h8M8 12h6',
        }),
      )
    case 'edit':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M13.5 3.5l3 3-9.5 9.5H4v-3z',
        }),
      )
    case 'trash':
      return domElement(
        'svg',
        {
          viewBox: '0 0 20 20',
          width: '14',
          height: '14',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: '1.75',
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        },
        domElement('path', {
          d: 'M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10',
        }),
      )
    default:
      return null
  }
}
export function DmnContextPad({
  surface,
  selectedVertex,
  modelRevision,
  onOpenLogic,
  onEditLabel,
  onAfterMutate,
}) {
  let pos = null
  function setPos(next) {
    const value = typeof next === 'function' ? next(pos) : next
    if (!Object.is(pos, value)) {
      pos = value
      redraw()
    }
  }
  let started = false
  const { host, refresh: redraw, show } = panel('DmnContextPad' + selectedVertex?.id + modelRevision, draw)
  function draw() {
    if (!started)
      connected(host, () => {
        recomputePosition()
        if (!surface || !selectedVertex) return
        surface.bind(EVENT_ZOOM, recomputePosition)
        surface.bind(EVENT_PAN, recomputePosition)
        surface.bind(EVENT_DRAG, recomputePosition)
        window.addEventListener('resize', recomputePosition)
        return () => {
          surface.unbind(EVENT_ZOOM, recomputePosition)
          surface.unbind(EVENT_PAN, recomputePosition)
          surface.unbind(EVENT_DRAG, recomputePosition)
          window.removeEventListener('resize', recomputePosition)
        }
      })
    started = true
    void modelRevision
    const recomputePosition = () => {
      if (!surface || !selectedVertex) {
        setPos(null)
        return
      }
      const el = surface.getRenderedElement(selectedVertex)
      if (!el) {
        setPos(null)
        return
      }
      const rect = el.getBoundingClientRect()
      setPos({
        left: rect.left + rect.width / 2,
        top: Math.max(rect.top - 12, 56),
      })
    }
    if (!surface || !selectedVertex || !pos) return null
    const helpers = {
      openLogicView: (vertex) => onOpenLogic(vertex.id),
      toggleDecisionLogic: (vertex) => {
        const current = vertex.data?.logicType || LOGIC_NONE
        const next = current === LOGIC_DECISION_TABLE ? LOGIC_LITERAL_EXPRESSION : LOGIC_DECISION_TABLE
        const patch: Record<string, unknown> = {
          logicType: next,
        }
        if (next === LOGIC_DECISION_TABLE && !vertex.data?.decisionTable) {
          patch.decisionTable = createDefaultDecisionTable(vertex.data?.label)
        }
        if (next === LOGIC_LITERAL_EXPRESSION && !vertex.data?.literalExpression) {
          patch.literalExpression = createDefaultLiteralExpression(vertex.data?.label)
        }
        surface.model.updateNode(vertex, patch)
        if (onAfterMutate) onAfterMutate()
      },
      appendConnectedNode: (anchorVertex, targetType, direction) => {
        const defaults = DMN_ELEMENT_DEFAULTS[targetType]
        const parentGroup = anchorVertex.group || null
        const gx = parentGroup?.data?.x ?? 0
        const gy = parentGroup?.data?.y ?? 0
        const ax = gx + (anchorVertex.data?.x ?? 0)
        const ay = gy + (anchorVertex.data?.y ?? 0)
        const aw = anchorVertex.data?.width ?? 170
        const ah = anchorVertex.data?.height ?? 72
        let nx = ax
        let ny = ay
        if (targetType === TEXT_ANNOTATION) {
          nx = ax + aw + 60
          ny = ay - 20
        } else if (direction === 'incoming') {
          nx = ax + (targetType === BKM ? -aw - 70 : targetType === KNOWLEDGE_SOURCE ? aw + 70 : 0)
          ny = ay + ah + 90
        } else {
          nx = ax
          ny = ay - defaults.height - 90
        }
        const newId = `${targetType}_${Date.now()}`
        const payload = {
          id: newId,
          type: targetType,
          ...defaults,
          x: Math.round(nx),
          y: Math.round(ny),
        }
        if (targetType === DECISION) {
          payload.decisionTable = createDefaultDecisionTable(payload.label)
        }
        surface.model.transaction(() => {
          const created = surface.model.addNode(payload)
          const sourceNode = direction === 'incoming' ? created : anchorVertex
          const targetNode = direction === 'incoming' ? anchorVertex : created
          const edgeType = resolveDmnEdgeType(sourceNode.type, targetNode.type)
          if (edgeType) {
            surface.model.addEdge({
              source: sourceNode,
              target: targetNode,
              data: {
                type: edgeType,
              },
            })
          }
        })
        if (onAfterMutate) onAfterMutate()
      },
      editLabel: (vertex) => onEditLabel(vertex),
      deleteVertex: (vertex) => {
        if (vertex.objectType === 'Group') {
          surface.model.removeGroup(vertex, false)
        } else {
          surface.model.removeNode(vertex)
        }
        if (onAfterMutate) onAfterMutate()
      },
    }
    const actions = getDmnContextPadActions(selectedVertex, helpers)
    return domElement(
      'div',
      {
        className: 'vjs-dmn-context-pad',
        style: {
          left: `${pos.left}px`,
          top: `${pos.top}px`,
        },
        onPointerDown: (e) => e.stopPropagation(),
        onMouseDown: (e) => e.stopPropagation(),
      },
      actions.map((action) =>
        domElement(
          'button',
          {
            key: action.id,
            type: 'button',
            className: `vjs-dmn-pad-btn ${action.primary ? 'is-primary' : ''} ${action.danger ? 'is-danger' : ''}`,
            title: action.title,
            onClick: action.onClick,
          },
          ActionIcon({
            name: action.icon,
          }),
          action.label && domElement('span', {}, action.label),
        ),
      ),
    )
  }
  return show()
}
