import { domElement, panel, connected } from './dom'
import { getSurface, whenReady, canvas, controls, miniview, exportControls, shapePalette } from './diagram'
import {
  CONNECTOR_TYPE_ORTHOGONAL,
  EVENT_DATA_LOAD_START,
  EVENT_DATA_LOAD_END,
  EVENT_NODE_ADDED,
  EVENT_NODE_UPDATED,
  EVENT_NODE_REMOVED,
  EVENT_GROUP_ADDED,
  EVENT_GROUP_UPDATED,
  EVENT_GROUP_REMOVED,
  EVENT_EDGE_ADDED,
  EVENT_EDGE_REMOVED,
} from '@visuallyjs/browser-ui'
import {
  DECISION,
  INPUT_DATA,
  DECISION_SERVICE,
  INFORMATION_REQUIREMENT,
  LOGIC_DECISION_TABLE,
  LOGIC_LITERAL_EXPRESSION,
  DEFAULT_DMN_NAME,
  DMN_SHAPES,
  registerDMNIconTag,
  getDMNRequirementTypes,
  resolveDmnEdgeType,
  evaluateDmnGraph,
  createDefaultDecisionTable,
  toCamelCase,
} from './dmn/index.js'
import { exportDmnXml, parseDmnXml } from './dmn/xml/index.js'
import { attachInlineLabelEditor } from './plugins/inline-label-editor.js'
import { DmnContextPad } from './plugins/context-pad.ts'
import DmnInspector from './components/DmnInspector.ts'
import DecisionTableEditor from './components/DecisionTableEditor.ts'
import LiteralExpressionEditor from './components/LiteralExpressionEditor.ts'
import './dmn.css'
registerDMNIconTag()
const imageDimensions = [
  {
    width: 3000,
  },
  {
    width: 1200,
  },
  {
    width: 800,
  },
]
function toDmnFilename(name) {
  const slug = String(name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${slug || 'diagram'}.dmn`
}
function DmnWorkspace({ url, data }) {
  const inlineEditorRef = {
    current: null,
  }
  const fileInputRef = {
    current: null,
  }
  let diagramName = data?.name || DEFAULT_DMN_NAME
  function setDiagramName(next) {
    const value = typeof next === 'function' ? next(diagramName) : next
    if (!Object.is(diagramName, value)) {
      diagramName = value
      redraw()
    }
  }
  let activeView = 'drd'
  function setActiveView(next) {
    const value = typeof next === 'function' ? next(activeView) : next
    if (!Object.is(activeView, value)) {
      activeView = value
      redraw()
    }
  }
  let selectedVertex = null
  function setSelectedVertex(next) {
    const value = typeof next === 'function' ? next(selectedVertex) : next
    if (!Object.is(selectedVertex, value)) {
      selectedVertex = value
      redraw()
    }
  }
  let simulationActive = false
  function setSimulationActive(next) {
    const value = typeof next === 'function' ? next(simulationActive) : next
    if (!Object.is(simulationActive, value)) {
      simulationActive = value
      redraw()
    }
  }
  let modelRevision = 0
  function setModelRevision(next) {
    const value = typeof next === 'function' ? next(modelRevision) : next
    if (!Object.is(modelRevision, value)) {
      modelRevision = value
      redraw()
    }
  }
  let toast = null
  function setToast(next) {
    const value = typeof next === 'function' ? next(toast) : next
    if (!Object.is(toast, value)) {
      toast = value
      redraw()
    }
  }
  let started = false
  const { host, refresh: redraw, show } = panel('DmnWorkspace', draw)
  function draw() {
    if (!started)
      whenReady(() =>
        connected(host, () => {
          if (!getSurface()) return
          const editor = attachInlineLabelEditor(getSurface(), {
            labelProperty: 'label',
            multilineTypes: ['textAnnotation'],
            onCommit: () => bumpRevision(),
          })
          inlineEditorRef.current = editor
          let isBulkLoading = false
          const onDataLoadStart = () => {
            isBulkLoading = true
          }
          const onDataLoadEnd = () => {
            isBulkLoading = false
            bumpRevision()
          }
          const onDataUpdated = () => bumpRevision()
          const onNodeRemoved = ({ node }) => {
            setSelectedVertex((prev) => (prev?.id === node?.id ? null : prev))
            setActiveView((prev) => (prev === node?.id ? 'drd' : prev))
            bumpRevision()
          }
          const onGroupRemoved = ({ group }) => {
            setSelectedVertex((prev) => (prev?.id === group?.id ? null : prev))
            bumpRevision()
          }
          const onEdgeAdded = ({ edge }) => {
            if (isBulkLoading) return
            // Auto-sync incoming Information Requirements into the target Decision's table
            const edgeType = edge?.data?.type
            const src = edge?.source
            const tgt = edge?.target
            if (
              edgeType === INFORMATION_REQUIREMENT &&
              src &&
              tgt &&
              tgt.type === DECISION &&
              tgt.data?.logicType === LOGIC_DECISION_TABLE &&
              tgt.data?.decisionTable
            ) {
              const table = tgt.data.decisionTable
              const existingInputs = table.inputs || []
              const srcVar =
                src.data?.variableName ||
                src.data?.literalExpression?.variableName ||
                src.data?.decisionTable?.outputs?.[0]?.name ||
                toCamelCase(src.data?.label || src.id)
              const alreadyLinked = existingInputs.some(
                (inp) => inp.sourceNodeId === src.id || inp.expression === srcVar,
              )
              if (!alreadyLinked) {
                const srcType =
                  src.data?.dataType ||
                  src.data?.literalExpression?.typeRef ||
                  src.data?.decisionTable?.outputs?.[0]?.typeRef ||
                  'string'
                const newInput = {
                  id: `in_${Date.now()}_${existingInputs.length + 1}`,
                  sourceNodeId: src.id,
                  label: src.data?.label || srcVar,
                  expression: srcVar,
                  typeRef: srcType,
                }
                const isSinglePlaceholder =
                  existingInputs.length === 1 &&
                  !existingInputs[0].sourceNodeId &&
                  (existingInputs[0].isPlaceholder === true ||
                    (existingInputs[0].label === 'Input 1' && existingInputs[0].expression === 'input1'))
                const nextInputs = isSinglePlaceholder ? [newInput] : [...existingInputs, newInput]
                const nextRules = (table.rules || []).map((r) => ({
                  ...r,
                  inputEntries: isSinglePlaceholder
                    ? [r.inputEntries?.[0] ?? '-']
                    : [...(r.inputEntries || []), '-'],
                }))
                getSurface().model.updateNode(tgt, {
                  decisionTable: {
                    ...table,
                    inputs: nextInputs,
                    rules: nextRules,
                  },
                })
              }
            }
            onDataUpdated()
          }
          const onEdgeRemoved = ({ edge }) => {
            if (isBulkLoading) return
            const edgeType = edge?.data?.type
            const src = edge?.source
            const tgt = edge?.target
            if (
              edgeType === INFORMATION_REQUIREMENT &&
              src &&
              tgt &&
              tgt.type === DECISION &&
              tgt.data?.logicType === LOGIC_DECISION_TABLE &&
              tgt.data?.decisionTable
            ) {
              const table = tgt.data.decisionTable
              const existingInputs = table.inputs || []
              const hasLinked = existingInputs.some((inp) => inp.sourceNodeId === src.id)
              if (hasLinked) {
                const srcLabel = src.data?.label || src.id
                const srcVar =
                  src.data?.variableName ||
                  src.data?.literalExpression?.variableName ||
                  src.data?.decisionTable?.outputs?.[0]?.name ||
                  toCamelCase(srcLabel)
                const srcType =
                  src.data?.dataType ||
                  src.data?.literalExpression?.typeRef ||
                  src.data?.decisionTable?.outputs?.[0]?.typeRef ||
                  'string'
                const nextInputs = existingInputs.map((inp) =>
                  inp.sourceNodeId === src.id
                    ? {
                        ...inp,
                        sourceNodeId: null,
                        label: srcLabel || inp.label,
                        expression: srcVar || inp.expression,
                        typeRef: srcType || inp.typeRef,
                      }
                    : inp,
                )
                getSurface().model.updateNode(tgt, {
                  decisionTable: {
                    ...table,
                    inputs: nextInputs,
                  },
                })
              }
            }
            onDataUpdated()
          }
          getSurface().model.bind(EVENT_DATA_LOAD_START, onDataLoadStart)
          getSurface().model.bind(EVENT_DATA_LOAD_END, onDataLoadEnd)
          getSurface().model.bind(EVENT_NODE_ADDED, onDataUpdated)
          getSurface().model.bind(EVENT_NODE_UPDATED, onDataUpdated)
          getSurface().model.bind(EVENT_NODE_REMOVED, onNodeRemoved)
          getSurface().model.bind(EVENT_GROUP_ADDED, onDataUpdated)
          getSurface().model.bind(EVENT_GROUP_UPDATED, onDataUpdated)
          getSurface().model.bind(EVENT_GROUP_REMOVED, onGroupRemoved)
          getSurface().model.bind(EVENT_EDGE_ADDED, onEdgeAdded)
          getSurface().model.bind(EVENT_EDGE_REMOVED, onEdgeRemoved)
          bumpRevision()
          return () => {
            editor.destroy()
            inlineEditorRef.current = null
            getSurface().model.unbind(EVENT_DATA_LOAD_START, onDataLoadStart)
            getSurface().model.unbind(EVENT_DATA_LOAD_END, onDataLoadEnd)
            getSurface().model.unbind(EVENT_NODE_ADDED, onDataUpdated)
            getSurface().model.unbind(EVENT_NODE_UPDATED, onDataUpdated)
            getSurface().model.unbind(EVENT_NODE_REMOVED, onNodeRemoved)
            getSurface().model.unbind(EVENT_GROUP_ADDED, onDataUpdated)
            getSurface().model.unbind(EVENT_GROUP_UPDATED, onDataUpdated)
            getSurface().model.unbind(EVENT_GROUP_REMOVED, onGroupRemoved)
            getSurface().model.unbind(EVENT_EDGE_ADDED, onEdgeAdded)
            getSurface().model.unbind(EVENT_EDGE_REMOVED, onEdgeRemoved)
          }
        }),
      )
    started = true
    const bumpRevision = () => {
      setModelRevision((r) => r + 1)
    }
    const showToast = (message) => {
      setToast(message)
      setTimeout(() => {
        setToast((curr) => (curr === message ? null : curr))
      }, 2800)
    }
    // Attach inline canvas label editor & model listeners once surface is ready
    // Snapshot nodes/edges from model whenever revision changes
    const graphSnapshot = (() => {
      void modelRevision
      if (!getSurface()?.model)
        return {
          nodes: [],
          edges: [],
        }
      const exported = getSurface().model.exportData() || {}
      return {
        nodes: exported.nodes || [],
        edges: exported.edges || [],
      }
    })()
    // Live DMN evaluation results across the entire DRD
    const evaluationResults = (() => {
      return evaluateDmnGraph(graphSnapshot.nodes, graphSnapshot.edges)
    })()
    const decisionNodes = (() => {
      return graphSnapshot.nodes.filter((n) => n.type === DECISION)
    })()
    const inputNodes = (() => {
      return graphSnapshot.nodes.filter((n) => n.type === INPUT_DATA)
    })()
    const activeDecisionObj = (() => {
      void modelRevision
      if (activeView === 'drd' || !getSurface()?.model) return null
      return getSurface().model.getNode(activeView) || null
    })()
    const upstreamVariables = (() => {
      if (!activeDecisionObj) return []
      const nodeMap = new Map(graphSnapshot.nodes.map((n) => [n.id, n]))
      const incomingSources = graphSnapshot.edges
        .filter((e) => e.target === activeDecisionObj.id)
        .map((e) => nodeMap.get(e.source))
        .filter((n) => n && (n.type === INPUT_DATA || n.type === DECISION))
      return incomingSources.map((n) => ({
        id: n.id,
        label: n.label,
        varName:
          n.variableName ||
          n.literalExpression?.variableName ||
          n.decisionTable?.outputs?.[0]?.name ||
          toCamelCase(n.label),
        dataType:
          n.dataType || n.literalExpression?.typeRef || n.decisionTable?.outputs?.[0]?.typeRef || 'string',
        currentValue: evaluationResults[n.id]?.value,
      }))
    })()
    const openLogicView = (nodeId) => {
      if (!getSurface()?.model) return
      const node = getSurface().model.getNode(nodeId)
      if (!node || node.type !== DECISION) return
      if (
        node.data?.logicType === LOGIC_DECISION_TABLE ||
        node.data?.logicType === LOGIC_LITERAL_EXPRESSION
      ) {
        setSelectedVertex(null)
        setActiveView(nodeId)
      }
    }
    const handleEditLabel = (vertex) => {
      if (inlineEditorRef.current && vertex) {
        inlineEditorRef.current.editVertex(vertex)
      }
    }
    // DMN connection rules + automatic requirement edge typing
    const beforeConnect = (source, target, payload) => {
      if (!source || !target || source.id === target.id) return false
      const edgeType = resolveDmnEdgeType(source.type, target.type)
      if (!edgeType) {
        return false
      }
      if (payload && typeof payload === 'object') {
        payload.type = edgeType
      }
      return true
    }
    const diagramOptions = (() => ({
      zoomToFit: true,
      grid: {
        size: {
          width: 10,
          height: 10,
        },
      },
      edges: {
        allowUnattached: false,
        connector: {
          type: CONNECTOR_TYPE_ORTHOGONAL,
          options: {
            cornerRadius: 6,
            stub: 20,
          },
        },
        propertyMappings: getDMNRequirementTypes(),
      },
      profile: {
        type: 'diagram',
        snapLines: true,
        keyboardEvents: true,
        lasso: true,
        mediator: {
          canRotate: () => false,
          canDrop: (candidate, target, onCanvas) => {
            if (onCanvas) return true
            if (!target) return false
            if (target.type === DECISION_SERVICE) {
              return candidate.type === DECISION
            }
            return false
          },
        },
        edges: {
          showLabels: true,
          labelFont: {
            size: 11,
            style: 'normal',
          },
        },
        cells: {
          events: {
            tap: ({ obj, e }) => {
              // Clicking the top-left logic badge on a Decision drills straight into its table/expression
              if (obj?.type === DECISION && e?.target?.closest?.('[data-dmn-open-logic]')) {
                openLogicView(obj.id)
                return
              }
              setSelectedVertex(obj || null)
            },
            dblclick: ({ obj }) => {
              if (obj) {
                handleEditLabel(obj)
              }
            },
          },
        },
      },
      events: {
        canvasClick: () => setSelectedVertex(null),
      },
      vertices: {
        dragOptions: {
          autoPan: true,
        },
        shapes: {
          sets: DMN_SHAPES,
          font: {
            size: 12,
          },
        },
      },
    }))()
    const modelOptions = (() => ({
      beforeConnect,
      modelLeftAttribute: 'x',
      modelTopAttribute: 'y',
    }))()
    // Export DMN 1.3 XML + DMNDI download
    const handleExportDmnXml = () => {
      if (!getSurface()?.model) return
      const json = getSurface().model.exportData()
      const exportName = diagramName.trim() || DEFAULT_DMN_NAME
      const filename = toDmnFilename(exportName)
      const xml = exportDmnXml(json, {
        name: exportName,
      })
      const blob = new Blob([xml], {
        type: 'application/xml;charset=utf-8',
      })
      const href = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = href
      a.download = filename
      a.click()
      URL.revokeObjectURL(href)
      showToast(`Exported DMN 1.3 XML (${filename})`)
    }
    // Import DMN 1.3 XML + DMNDI file
    const handleImportDmnXml = (e) => {
      const file = e.target.files?.[0]
      if (!file || !getSurface()?.model) return
      const reader = new FileReader()
      reader.onload = () => {
        try {
          const parsed = parseDmnXml(String(reader.result || ''))
          getSurface().model.clear()
          getSurface().model.load({
            data: parsed,
          })
          setDiagramName(parsed.name || file.name.replace(/\.(dmn|xml)$/i, '') || DEFAULT_DMN_NAME)
          setActiveView('drd')
          setSelectedVertex(null)
          setTimeout(() => getSurface().zoomToFit(), 50)
          showToast(`Imported ${file.name} (${parsed.nodes.length} elements)`)
        } catch (err) {
          showToast(`Import failed: ${err.message}`)
        }
      }
      reader.readAsText(file)
      e.target.value = ''
    }
    const handleDecisionTableChange = (nextTable) => {
      if (!getSurface()?.model || !activeDecisionObj) return
      getSurface().model.updateNode(activeDecisionObj, {
        decisionTable: nextTable,
      })
      bumpRevision()
    }
    const handleLiteralExpressionChange = (nextExpr) => {
      if (!getSurface()?.model || !activeDecisionObj) return
      getSurface().model.updateNode(activeDecisionObj, {
        literalExpression: nextExpr,
      })
      bumpRevision()
    }
    const handleSimInputChange = (nodeId, nextVal) => {
      if (!getSurface()?.model) return
      const node = getSurface().model.getNode(nodeId)
      if (!node) return
      getSurface().model.updateNode(node, {
        testValue: nextVal,
      })
      bumpRevision()
    }
    const paletteDataGenerator = (el) => {
      if (el?.getAttribute('data-vjs-type') === DECISION) {
        return {
          decisionTable: createDefaultDecisionTable('New Decision'),
        }
      }
      return {}
    }
    return domElement(
      'div',
      {
        className: 'vjs-dmn-shell',
      },
      domElement(
        'header',
        {
          className: 'vjs-dmn-topbar',
        },
        domElement(
          'div',
          {
            className: 'vjs-dmn-brand',
          },
          domElement(
            'span',
            {
              className: 'vjs-dmn-brand-badge',
            },
            'DMN 1.3',
          ),
          domElement('input', {
            type: 'text',
            className: 'vjs-dmn-brand-title-input',
            value: diagramName,
            onChange: (e) => setDiagramName(e.target.value),
            'aria-label': 'Diagram name',
            title: 'Diagram name (used for DMN XML export)',
          }),
        ),
        domElement(
          'nav',
          {
            className: 'vjs-dmn-tabs',
            'aria-label': 'DMN views',
          },
          domElement(
            'button',
            {
              type: 'button',
              className: `vjs-dmn-tab ${activeView === 'drd' ? 'is-active' : ''}`,
              onClick: () => setActiveView('drd'),
            },
            'DRD Canvas',
          ),
          decisionNodes
            .filter((d) => d.logicType === LOGIC_DECISION_TABLE || d.logicType === LOGIC_LITERAL_EXPRESSION)
            .map((d) =>
              domElement(
                'button',
                {
                  key: d.id,
                  type: 'button',
                  className: `vjs-dmn-tab ${activeView === d.id ? 'is-active' : ''}`,
                  onClick: () => setActiveView(d.id),
                  title: `Open ${d.logicType === LOGIC_DECISION_TABLE ? 'Decision Table' : 'Literal Expression'} for ${d.label}`,
                },
                domElement('span', {
                  className: `vjs-dmn-tab-dot ${d.logicType === LOGIC_DECISION_TABLE ? 'is-table' : 'is-expr'}`,
                }),
                d.label,
              ),
            ),
        ),
        domElement(
          'div',
          {
            className: 'vjs-dmn-topbar-actions',
          },
          domElement(
            'button',
            {
              type: 'button',
              className: `vjs-dmn-btn ${simulationActive ? 'is-sim-active' : ''}`,
              onClick: () => setSimulationActive((s) => !s),
              title: 'Toggle live decision evaluation',
            },
            domElement('span', {
              className: 'vjs-dmn-sim-indicator',
            }),
            simulationActive ? 'Simulating' : 'Simulate',
          ),
          domElement(
            'button',
            {
              type: 'button',
              className: 'vjs-dmn-btn',
              onClick: () => fileInputRef.current?.click(),
              title: 'Import DMN 1.3 XML (.dmn)',
            },
            'Import .dmn',
          ),
          domElement('input', {
            ref: fileInputRef,
            type: 'file',
            accept: '.dmn,.xml',
            style: {
              display: 'none',
            },
            onChange: handleImportDmnXml,
          }),
          domElement(
            'button',
            {
              type: 'button',
              className: 'vjs-dmn-btn is-primary',
              onClick: handleExportDmnXml,
              title: 'Export DMN 1.3 XML + DMNDI (.dmn)',
            },
            'Export .dmn',
          ),
        ),
      ),
      domElement(
        'div',
        {
          className: 'vjs-dmn-body',
        },
        domElement(
          'div',
          {
            className: `vjs-dmn-drd-layout ${activeView !== 'drd' ? 'is-hidden' : ''}`,
          },
          domElement(
            'aside',
            {
              className: 'vjs-dmn-palette',
            },
            shapePalette({
              showLabels: true,
              layout: 'list',
              dataGenerator: paletteDataGenerator,
            }),
          ),
          domElement(
            'div',
            {
              className: 'vjs-dmn-canvas',
            },
            canvas(
              {
                options: diagramOptions,
                url,
                data,
                modelOptions,
              },
              controls({}),
              exportControls({
                imageOptions: {
                  dimensions: imageDimensions,
                },
              }),
              miniview({}),
            ),
            activeView === 'drd' &&
              DmnContextPad({
                surface: getSurface(),
                selectedVertex,
                modelRevision,
                onOpenLogic: openLogicView,
                onEditLabel: handleEditLabel,
                onAfterMutate: bumpRevision,
              }),
            simulationActive &&
              domElement(
                'div',
                {
                  className: 'vjs-dmn-sim-tray',
                },
                domElement(
                  'div',
                  {
                    className: 'vjs-dmn-sim-tray-section',
                  },
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-sim-tray-heading',
                    },
                    'Inputs',
                  ),
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-sim-inputs',
                    },
                    inputNodes.map((inp) =>
                      domElement(
                        'label',
                        {
                          key: inp.id,
                          className: 'vjs-dmn-sim-input-chip',
                        },
                        domElement('span', {}, inp.label),
                        inp.dataType === 'boolean'
                          ? domElement(
                              'select',
                              {
                                value: String(inp.testValue ?? 'false'),
                                onChange: (e) => handleSimInputChange(inp.id, e.target.value === 'true'),
                              },
                              domElement(
                                'option',
                                {
                                  value: 'true',
                                },
                                'true',
                              ),
                              domElement(
                                'option',
                                {
                                  value: 'false',
                                },
                                'false',
                              ),
                            )
                          : domElement('input', {
                              type:
                                inp.dataType === 'number'
                                  ? 'number'
                                  : inp.dataType === 'date'
                                    ? 'date'
                                    : 'text',
                              value: inp.testValue ?? '',
                              onChange: (e) => handleSimInputChange(inp.id, e.target.value),
                            }),
                      ),
                    ),
                  ),
                ),
                domElement('div', {
                  className: 'vjs-dmn-sim-tray-divider',
                }),
                domElement(
                  'div',
                  {
                    className: 'vjs-dmn-sim-tray-section',
                  },
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-sim-tray-heading',
                    },
                    'Live Decision Outputs',
                  ),
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-sim-outputs',
                    },
                    decisionNodes.map((dec) => {
                      const res = evaluationResults[dec.id]
                      const val = res?.value
                      const display =
                        val === undefined ? '—' : typeof val === 'object' ? JSON.stringify(val) : String(val)
                      return domElement(
                        'button',
                        {
                          key: dec.id,
                          type: 'button',
                          className: 'vjs-dmn-sim-output-chip',
                          onClick: () => openLogicView(dec.id),
                          title: 'Click to inspect decision logic',
                        },
                        domElement(
                          'span',
                          {
                            className: 'vjs-dmn-sim-output-name',
                          },
                          dec.label,
                        ),
                        domElement(
                          'strong',
                          {
                            className: 'vjs-dmn-sim-output-val',
                          },
                          display,
                        ),
                      )
                    }),
                  ),
                ),
              ),
          ),
          domElement(
            'aside',
            {
              className: 'vjs-dmn-rhs',
            },
            DmnInspector({
              surface: getSurface(),
              simulationActive,
              evaluationResults,
              onOpenLogic: openLogicView,
              onModelMutated: bumpRevision,
            }),
          ),
        ),
        activeView !== 'drd' &&
          activeDecisionObj?.data?.logicType === LOGIC_DECISION_TABLE &&
          DecisionTableEditor({
            decisionNode: activeDecisionObj,
            upstreamVariables,
            onChange: handleDecisionTableChange,
            onBackToDrd: () => setActiveView('drd'),
            simulationActive,
            evaluationResult: evaluationResults[activeDecisionObj.id],
          }),
        activeView !== 'drd' &&
          activeDecisionObj?.data?.logicType === LOGIC_LITERAL_EXPRESSION &&
          LiteralExpressionEditor({
            decisionNode: activeDecisionObj,
            upstreamVariables,
            onChange: handleLiteralExpressionChange,
            onBackToDrd: () => setActiveView('drd'),
            simulationActive,
            evaluationResult: evaluationResults[activeDecisionObj.id],
          }),
      ),
      toast &&
        domElement(
          'div',
          {
            className: 'vjs-dmn-toast',
          },
          toast,
        ),
    )
  }
  return show()
}
export default function App({ url, data = undefined }) {
  return DmnWorkspace({
    url,
    data,
  })
}
