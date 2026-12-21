import { domElement } from '../dom'
import { DMN_DATA_TYPES, createDefaultLiteralExpression } from '../dmn/definitions.js'
/**
 * DMN 1.3 Literal Expression editor with upstream variable chips and live evaluation preview.
 */
export default function LiteralExpressionEditor({
  decisionNode,
  upstreamVariables = [],
  onChange,
  onBackToDrd,
  simulationActive,
  evaluationResult,
}) {
  const expr =
    decisionNode?.data?.literalExpression || createDefaultLiteralExpression(decisionNode?.data?.label)
  const commit = (patch) => {
    onChange({
      ...expr,
      ...patch,
    })
  }
  const insertVariable = (varName) => {
    const current = expr.text || ''
    const sep = current && !current.endsWith(' ') ? ' ' : ''
    commit({
      text: `${current}${sep}${varName}`,
    })
  }
  return domElement(
    'div',
    {
      className: 'vjs-dmn-logic-view',
    },
    domElement(
      'div',
      {
        className: 'vjs-dmn-logic-header',
      },
      domElement(
        'div',
        {
          className: 'vjs-dmn-logic-title-group',
        },
        domElement(
          'button',
          {
            type: 'button',
            className: 'vjs-dmn-back-btn',
            onClick: onBackToDrd,
          },
          '\u2190 DRD',
        ),
        domElement(
          'div',
          {},
          domElement(
            'div',
            {
              className: 'vjs-dmn-logic-eyebrow',
            },
            'Literal Expression (FEEL)',
          ),
          domElement(
            'h2',
            {
              className: 'vjs-dmn-logic-title',
            },
            decisionNode?.data?.label || 'Decision',
          ),
        ),
      ),
    ),
    domElement(
      'div',
      {
        className: 'vjs-dmn-expr-card',
      },
      domElement(
        'div',
        {
          className: 'vjs-dmn-expr-meta-row',
        },
        domElement(
          'label',
          {
            className: 'vjs-dmn-field',
          },
          domElement('span', {}, 'Output Variable'),
          domElement('input', {
            type: 'text',
            value: expr.variableName || '',
            placeholder: 'variableName',
            onChange: (e) =>
              commit({
                variableName: e.target.value,
              }),
          }),
        ),
        domElement(
          'label',
          {
            className: 'vjs-dmn-field',
          },
          domElement('span', {}, 'Data Type'),
          domElement(
            'select',
            {
              value: expr.typeRef || 'string',
              onChange: (e) =>
                commit({
                  typeRef: e.target.value,
                }),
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
      ),
      upstreamVariables.length > 0 &&
        domElement(
          'div',
          {
            className: 'vjs-dmn-var-chips',
          },
          domElement(
            'span',
            {
              className: 'vjs-dmn-var-chips-label',
            },
            'Available Inputs:',
          ),
          upstreamVariables.map((v) =>
            domElement(
              'button',
              {
                key: v.id,
                type: 'button',
                className: 'vjs-dmn-var-chip',
                title: `Insert "${v.varName}" (${v.label})`,
                onClick: () => insertVariable(v.varName),
              },
              domElement('code', {}, v.varName),
              simulationActive &&
                v.currentValue !== undefined &&
                domElement(
                  'span',
                  {
                    className: 'vjs-dmn-var-chip-val',
                  },
                  '= ',
                  String(v.currentValue),
                ),
            ),
          ),
        ),
      domElement(
        'label',
        {
          className: 'vjs-dmn-field vjs-dmn-expr-editor-wrap',
        },
        domElement('span', {}, 'Expression'),
        domElement('textarea', {
          className: 'vjs-dmn-expr-textarea',
          rows: 7,
          value: expr.text || '',
          placeholder: 'e.g. if value >= 100 and active = true then "Approved" else "Declined"',
          onChange: (e) =>
            commit({
              text: e.target.value,
            }),
        }),
      ),
      simulationActive &&
        domElement(
          'div',
          {
            className: 'vjs-dmn-sim-banner',
          },
          domElement(
            'div',
            {
              className: 'vjs-dmn-sim-pill',
            },
            'Evaluated Output',
          ),
          domElement(
            'div',
            {
              className: 'vjs-dmn-sim-summary',
            },
            domElement(
              'strong',
              {},
              evaluationResult?.value === undefined ? '—' : String(evaluationResult.value),
            ),
          ),
        ),
    ),
  )
}
