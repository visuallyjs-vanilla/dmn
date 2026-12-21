import { domElement } from '../dom'
import { getSurface, inspector, edgePicker, colorField } from '../diagram'
import { Node, Group, Edge } from '@visuallyjs/browser-ui'
import {
  DECISION,
  INPUT_DATA,
  BKM,
  KNOWLEDGE_SOURCE,
  DECISION_SERVICE,
  TEXT_ANNOTATION,
  LOGIC_DECISION_TABLE,
  LOGIC_LITERAL_EXPRESSION,
  LOGIC_NONE,
  LOGIC_TYPES,
  DMN_DATA_TYPES,
  createDefaultDecisionTable,
  createDefaultLiteralExpression,
} from '../dmn/definitions.js'
const COLOR_PALETTE = [
  '#ffffff',
  '#eef2ff',
  '#ecfdf5',
  '#f5f3ff',
  '#fffbeb',
  '#f8fafc',
  '#4f46e5',
  '#059669',
  '#7c3aed',
  '#d97706',
  '#334155',
  '#0f172a',
]
export default function DmnInspector({
  surface: _surface,
  simulationActive,
  evaluationResults,
  onOpenLogic,
  onModelMutated,
}) {
  const handleLogicTypeChange = (node, nextType) => {
    if (!getSurface()) return
    const patch: Record<string, unknown> = {
      logicType: nextType,
    }
    if (nextType === LOGIC_DECISION_TABLE && !node.data?.decisionTable) {
      patch.decisionTable = createDefaultDecisionTable(node.data?.label)
    }
    if (nextType === LOGIC_LITERAL_EXPRESSION && !node.data?.literalExpression) {
      patch.literalExpression = createDefaultLiteralExpression(node.data?.label)
    }
    getSurface().model.updateNode(node, patch)
    if (onModelMutated) onModelMutated()
  }
  const handleTestValueChange = (node, nextValue) => {
    if (!getSurface()) return
    getSurface().model.updateNode(node, {
      testValue: nextValue,
    })
    if (onModelMutated) onModelMutated()
  }
  const handleDataTypeChange = (node, nextType) => {
    if (!getSurface()) return
    const curr = node.data?.testValue
    let coerced: string | number | boolean = ''
    if (nextType === 'boolean') {
      coerced = curr === true || String(curr).toLowerCase() === 'true'
    } else if (nextType === 'number') {
      const n = Number(curr)
      coerced = curr !== '' && curr !== null && curr !== undefined && !Number.isNaN(n) ? n : ''
    } else if (nextType === 'date') {
      coerced = typeof curr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(curr) ? curr : ''
    } else {
      coerced = curr === null || curr === undefined ? '' : String(curr)
    }
    getSurface().model.updateNode(node, {
      dataType: nextType,
      testValue: coerced,
    })
    if (onModelMutated) onModelMutated()
  }
  return inspector(
    {
      className: 'vjs-dmn-inspector',
    },
    (current) => {
      if (!current) {
        return domElement(
          'div',
          {
            className: 'vjs-dmn-inspector-empty',
          },
          domElement(
            'div',
            {
              className: 'vjs-dmn-inspector-empty-title',
            },
            'No element selected',
          ),
          domElement(
            'p',
            {},
            'Click any DRD element or edge to inspect its properties, double-click a node to rename inline, or drag shapes from the left palette.',
          ),
        )
      }
      if (current.objectType === Edge.objectType) {
        return [
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Requirement / Association'),
            edgePicker({
              propertyName: 'type',
            }),
          ),
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Label'),
            domElement('input', {
              type: 'text',
              'vjs-att': 'label',
              placeholder: 'Optional edge label',
            }),
          ),
        ]
      }
      if (current.objectType === Group.objectType) {
        const dividerPct = Math.round((current.data?.dividerRatio ?? 0.5) * 100)
        return [
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, current.type === DECISION_SERVICE ? 'Decision Service' : 'Group'),
            domElement('input', {
              type: 'text',
              'vjs-att': 'label',
              'vjs-focus': 'true',
              placeholder: 'Name',
            }),
          ),
          current.type === DECISION_SERVICE &&
            domElement(
              'div',
              {
                className: 'vjs-inspector-section',
              },
              domElement('h4', {}, 'Compartment Divider (', dividerPct, '%)'),
              domElement('input', {
                type: 'range',
                min: '25',
                max: '75',
                value: dividerPct,
                onChange: (e) => {
                  if (!getSurface()) return
                  getSurface().model.updateGroup(current, {
                    dividerRatio: Number(e.target.value) / 100,
                  })
                  if (onModelMutated) onModelMutated()
                },
              }),
            ),
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Appearance'),
            domElement(
              'div',
              {
                className: 'vjs-dmn-color-row',
              },
              domElement('span', {}, 'Fill'),
              colorField({
                propertyName: 'fill',
                colors: COLOR_PALETTE,
                maxColors: 6,
              }),
            ),
            domElement(
              'div',
              {
                className: 'vjs-dmn-color-row',
              },
              domElement('span', {}, 'Outline'),
              colorField({
                propertyName: 'outline',
                colors: COLOR_PALETTE,
                maxColors: 6,
              }),
            ),
            domElement(
              'div',
              {
                className: 'vjs-dmn-color-row',
              },
              domElement('span', {}, 'Text'),
              colorField({
                propertyName: 'color',
                colors: COLOR_PALETTE,
                maxColors: 6,
              }),
            ),
          ),
        ]
      }
      if (current.objectType !== Node.objectType) return null
      const evalRes = evaluationResults?.[current.id]
      return [
        domElement(
          'div',
          {
            className: 'vjs-inspector-section',
          },
          domElement('h4', {}, current.type === TEXT_ANNOTATION ? 'Annotation Text' : 'Name'),
          current.type === TEXT_ANNOTATION
            ? domElement('textarea', {
                'vjs-att': 'label',
                rows: 3,
                placeholder: 'Annotation...',
              })
            : domElement('input', {
                type: 'text',
                'vjs-att': 'label',
                'vjs-focus': 'true',
                placeholder: 'Element name',
              }),
        ),
        current.type === DECISION &&
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Decision Logic'),
            domElement(
              'div',
              {
                className: 'vjs-dmn-radio-group',
              },
              LOGIC_TYPES.map((lt) =>
                domElement(
                  'label',
                  {
                    key: lt.id,
                    className: 'vjs-dmn-radio-option',
                  },
                  domElement('input', {
                    type: 'radio',
                    name: `logicType_${current.id}`,
                    checked: (current.data?.logicType || LOGIC_NONE) === lt.id,
                    onChange: () => handleLogicTypeChange(current, lt.id),
                  }),
                  domElement('span', {}, lt.label),
                ),
              ),
            ),
            (current.data?.logicType === LOGIC_DECISION_TABLE ||
              current.data?.logicType === LOGIC_LITERAL_EXPRESSION) &&
              domElement(
                'button',
                {
                  type: 'button',
                  className: 'vjs-dmn-btn is-primary vjs-dmn-full-btn',
                  onClick: () => onOpenLogic(current.id),
                },
                current.data.logicType === LOGIC_DECISION_TABLE
                  ? 'Open Decision Table →'
                  : 'Open Literal Expression →',
              ),
            simulationActive &&
              domElement(
                'div',
                {
                  className: 'vjs-dmn-eval-box',
                },
                domElement(
                  'span',
                  {
                    className: 'vjs-dmn-eval-label',
                  },
                  'Evaluated Value',
                ),
                domElement(
                  'strong',
                  {
                    className: 'vjs-dmn-eval-value',
                  },
                  evalRes?.value === undefined
                    ? 'No match'
                    : typeof evalRes.value === 'object'
                      ? JSON.stringify(evalRes.value)
                      : String(evalRes.value),
                ),
              ),
          ),
        current.type === INPUT_DATA &&
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Input Specification'),
            domElement(
              'label',
              {
                className: 'vjs-dmn-insp-field',
              },
              domElement('span', {}, 'Variable Name'),
              domElement('input', {
                type: 'text',
                'vjs-att': 'variableName',
                placeholder: 'e.g. inputValue',
              }),
            ),
            domElement(
              'label',
              {
                className: 'vjs-dmn-insp-field',
              },
              domElement('span', {}, 'Data Type'),
              domElement(
                'select',
                {
                  value: current.data?.dataType || 'string',
                  onChange: (e) => handleDataTypeChange(current, e.target.value),
                },
                DMN_DATA_TYPES.map((t) =>
                  domElement(
                    'option',
                    {
                      key: t,
                      value: t,
                    },
                    t,
                  ),
                ),
              ),
            ),
            domElement(
              'label',
              {
                className: 'vjs-dmn-insp-field',
              },
              domElement('span', {}, 'Simulation Value'),
              current.data?.dataType === 'boolean'
                ? domElement(
                    'select',
                    {
                      value: String(current.data?.testValue ?? 'false'),
                      onChange: (e) => handleTestValueChange(current, e.target.value === 'true'),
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
                      current.data?.dataType === 'number'
                        ? 'number'
                        : current.data?.dataType === 'date'
                          ? 'date'
                          : 'text',
                    value: current.data?.testValue ?? '',
                    onChange: (e) => handleTestValueChange(current, e.target.value),
                  }),
            ),
          ),
        current.type === BKM &&
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Encapsulated Function'),
            domElement('textarea', {
              'vjs-att': 'expression',
              rows: 3,
              placeholder: 'e.g. (amount * rate) / count',
            }),
          ),
        current.type === KNOWLEDGE_SOURCE &&
          domElement(
            'div',
            {
              className: 'vjs-inspector-section',
            },
            domElement('h4', {}, 'Authority Type'),
            domElement('input', {
              type: 'text',
              'vjs-att': 'authorityType',
              placeholder: 'Policy, Regulation, Expert...',
            }),
          ),
        domElement(
          'div',
          {
            className: 'vjs-inspector-section',
          },
          domElement('h4', {}, 'Appearance'),
          domElement(
            'div',
            {
              className: 'vjs-dmn-color-row',
            },
            domElement('span', {}, 'Fill'),
            colorField({
              propertyName: 'fill',
              colors: COLOR_PALETTE,
              maxColors: 6,
            }),
          ),
          domElement(
            'div',
            {
              className: 'vjs-dmn-color-row',
            },
            domElement('span', {}, 'Outline'),
            colorField({
              propertyName: 'outline',
              colors: COLOR_PALETTE,
              maxColors: 6,
            }),
          ),
          domElement(
            'div',
            {
              className: 'vjs-dmn-color-row',
            },
            domElement('span', {}, 'Text'),
            colorField({
              propertyName: 'color',
              colors: COLOR_PALETTE,
              maxColors: 6,
            }),
          ),
        ),
      ]
    },
  )
}
