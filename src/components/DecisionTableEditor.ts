import { domElement } from '../dom'

import { HIT_POLICIES, DMN_DATA_TYPES, createDefaultDecisionTable, toCamelCase } from '../dmn/definitions.js'
/**
 * Spreadsheet-grade DMN 1.3 Decision Table editor.
 * Every mutation commits back to the VisuallyJS node via `onChange(nextTable)`.
 */
export default function DecisionTableEditor({
  decisionNode,
  upstreamVariables = [],
  onChange,
  onBackToDrd,
  simulationActive,
  evaluationResult,
}) {
  const table = decisionNode?.data?.decisionTable || createDefaultDecisionTable(decisionNode?.data?.label)
  const inputs = table.inputs || []
  const outputs = table.outputs || []
  const rules = table.rules || []
  const matchedIds = new Set(evaluationResult?.matchedRuleIds || [])
  const activeHitPolicy = HIT_POLICIES.find((h) => h.name === table.hitPolicy) || HIT_POLICIES[0]
  const upstreamById = new Map(upstreamVariables.map((u) => [u.id, u]))
  const unlinkedUpstream = upstreamVariables.filter((u) => !inputs.some((inp) => inp.sourceNodeId === u.id))
  const commit = (patch) => {
    onChange({
      ...table,
      ...patch,
    })
  }
  const updateInput = (idx, patch) => {
    const nextInputs = inputs.map((inp, i) =>
      i === idx
        ? {
            ...inp,
            ...patch,
            isPlaceholder: false,
          }
        : inp,
    )
    commit({
      inputs: nextInputs,
    })
  }
  const bindInputToSource = (idx, sourceNodeId) => {
    if (!sourceNodeId) {
      // Unlink into a custom derived FEEL expression column, snapshotting last synced values
      const current = inputs[idx]
      const prevUpstream = current.sourceNodeId ? upstreamById.get(current.sourceNodeId) : null
      updateInput(idx, {
        sourceNodeId: null,
        label: prevUpstream?.label || current.label || 'Custom Input',
        expression: prevUpstream?.varName || current.expression || '',
        typeRef: prevUpstream?.dataType || current.typeRef || 'string',
      })
      return
    }
    const upstream = upstreamById.get(sourceNodeId)
    if (!upstream) return
    updateInput(idx, {
      sourceNodeId: upstream.id,
      label: upstream.label,
      expression: upstream.varName,
      typeRef: upstream.dataType || 'string',
    })
  }
  const addInputFromUpstream = (upstream) => {
    const nextInputs = [
      ...inputs,
      {
        id: `in_${Date.now()}_${inputs.length + 1}`,
        sourceNodeId: upstream.id,
        label: upstream.label,
        expression: upstream.varName,
        typeRef: upstream.dataType || 'string',
      },
    ]
    const nextRules = rules.map((r) => ({
      ...r,
      inputEntries: [...(r.inputEntries || []), '-'],
    }))
    commit({
      inputs: nextInputs,
      rules: nextRules,
    })
  }
  const addInput = () => {
    const n = inputs.length + 1
    const nextInputs = [
      ...inputs,
      {
        id: `in_${Date.now()}_${n}`,
        sourceNodeId: null,
        label: `Expression ${n}`,
        expression: '',
        typeRef: 'string',
      },
    ]
    const nextRules = rules.map((r) => ({
      ...r,
      inputEntries: [...(r.inputEntries || []), '-'],
    }))
    commit({
      inputs: nextInputs,
      rules: nextRules,
    })
  }
  const removeInput = (idx) => {
    if (inputs.length <= 1) return
    commit({
      inputs: inputs.filter((_, i) => i !== idx),
      rules: rules.map((r) => ({
        ...r,
        inputEntries: (r.inputEntries || []).filter((_, i) => i !== idx),
      })),
    })
  }
  const updateOutput = (idx, patch) => {
    const nextOutputs = outputs.map((out, i) =>
      i === idx
        ? {
            ...out,
            ...patch,
          }
        : out,
    )
    commit({
      outputs: nextOutputs,
    })
  }
  const addOutput = () => {
    const n = outputs.length + 1
    const nextOutputs = [
      ...outputs,
      {
        id: `out_${Date.now()}_${n}`,
        label: `Output ${n}`,
        name: `output${n}`,
        typeRef: 'string',
      },
    ]
    const nextRules = rules.map((r) => ({
      ...r,
      outputEntries: [...(r.outputEntries || []), '""'],
    }))
    commit({
      outputs: nextOutputs,
      rules: nextRules,
    })
  }
  const removeOutput = (idx) => {
    if (outputs.length <= 1) return
    commit({
      outputs: outputs.filter((_, i) => i !== idx),
      rules: rules.map((r) => ({
        ...r,
        outputEntries: (r.outputEntries || []).filter((_, i) => i !== idx),
      })),
    })
  }
  const addRule = () => {
    commit({
      rules: [
        ...rules,
        {
          id: `rule_${Date.now()}_${rules.length + 1}`,
          inputEntries: inputs.map(() => '-'),
          outputEntries: outputs.map(() => '""'),
          annotation: '',
        },
      ],
    })
  }
  const removeRule = (idx) => {
    commit({
      rules: rules.filter((_, i) => i !== idx),
    })
  }
  const moveRule = (idx, delta) => {
    const target = idx + delta
    if (target < 0 || target >= rules.length) return
    const copy = [...rules]
    const [item] = copy.splice(idx, 1)
    copy.splice(target, 0, item)
    commit({
      rules: copy,
    })
  }
  const updateRuleEntry = (ruleIdx, kind, colIdx, value) => {
    const nextRules = rules.map((rule, rIdx) => {
      if (rIdx !== ruleIdx) return rule
      if (kind === 'annotation')
        return {
          ...rule,
          annotation: value,
        }
      const key = kind === 'input' ? 'inputEntries' : 'outputEntries'
      const nextEntries = [...(rule[key] || [])]
      nextEntries[colIdx] = value
      return {
        ...rule,
        [key]: nextEntries,
      }
    })
    commit({
      rules: nextRules,
    })
  }
  const formatEvalValue = (val) => {
    if (val === undefined) return 'No rule matched'
    if (typeof val === 'object' && val !== null) return JSON.stringify(val)
    return String(val)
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
            'Decision Table',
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
      domElement(
        'div',
        {
          className: 'vjs-dmn-logic-controls',
        },
        domElement(
          'label',
          {
            className: 'vjs-dmn-hit-policy-picker',
            title: activeHitPolicy.description,
          },
          domElement('span', {}, 'Hit Policy'),
          domElement(
            'select',
            {
              value: table.hitPolicy || 'UNIQUE',
              onChange: (e) =>
                commit({
                  hitPolicy: e.target.value,
                }),
            },
            HIT_POLICIES.map((hp) =>
              domElement(
                'option',
                {
                  key: hp.name,
                  value: hp.name,
                },
                hp.label,
              ),
            ),
          ),
        ),
        domElement(
          'button',
          {
            type: 'button',
            className: 'vjs-dmn-btn',
            onClick: addInput,
            title: 'Add a computed FEEL expression column derived from existing DRD inputs',
          },
          '+ Expression Column',
        ),
        domElement(
          'button',
          {
            type: 'button',
            className: 'vjs-dmn-btn',
            onClick: addOutput,
          },
          '+ Output',
        ),
        domElement(
          'button',
          {
            type: 'button',
            className: 'vjs-dmn-btn is-primary',
            onClick: addRule,
          },
          '+ Rule',
        ),
      ),
    ),
    unlinkedUpstream.length > 0 &&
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
          'Connected on DRD (not in table):',
        ),
        unlinkedUpstream.map((u) =>
          domElement(
            'button',
            {
              key: u.id,
              type: 'button',
              className: 'vjs-dmn-var-chip',
              onClick: () => addInputFromUpstream(u),
            },
            '+ ',
            u.label,
          ),
        ),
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
          'Live Evaluation',
        ),
        domElement(
          'div',
          {
            className: 'vjs-dmn-sim-summary',
          },
          domElement(
            'span',
            {},
            'Result:',
            ' ',
            domElement('strong', {}, formatEvalValue(evaluationResult?.value)),
          ),
          domElement(
            'span',
            {
              className: 'vjs-dmn-sim-sep',
            },
            '\u2022',
          ),
          domElement('span', {}, 'Matched rules:', ' ', domElement('strong', {}, matchedIds.size)),
          evaluationResult?.warning && [
            domElement(
              'span',
              {
                className: 'vjs-dmn-sim-sep',
              },
              '\u2022',
            ),
            domElement(
              'span',
              {
                style: {
                  color: '#b45309',
                  fontWeight: 600,
                },
              },
              '\u26A0 ',
              evaluationResult.warning,
            ),
          ],
        ),
      ),
    domElement(
      'div',
      {
        className: 'vjs-dmn-table-scroll',
      },
      domElement(
        'table',
        {
          className: 'vjs-dmn-table',
        },
        domElement(
          'thead',
          {},
          domElement(
            'tr',
            {
              className: 'vjs-dmn-table-group-row',
            },
            domElement(
              'th',
              {
                className: 'vjs-dmn-col-hit',
                rowSpan: 2,
                title: activeHitPolicy.description,
              },
              domElement(
                'span',
                {
                  className: 'vjs-dmn-hit-badge',
                },
                activeHitPolicy.code,
              ),
            ),
            domElement(
              'th',
              {
                className: 'vjs-dmn-group-input',
                colSpan: inputs.length,
              },
              'When (Inputs)',
            ),
            domElement(
              'th',
              {
                className: 'vjs-dmn-group-output',
                colSpan: outputs.length,
              },
              'Then (Outputs)',
            ),
            domElement(
              'th',
              {
                className: 'vjs-dmn-group-ann',
                rowSpan: 2,
              },
              'Annotations',
            ),
            domElement('th', {
              className: 'vjs-dmn-col-actions',
              rowSpan: 2,
            }),
          ),
          domElement(
            'tr',
            {
              className: 'vjs-dmn-table-col-row',
            },
            inputs.map((inp, idx) => {
              const linkedUpstream = inp.sourceNodeId ? upstreamById.get(inp.sourceNodeId) : null
              return domElement(
                'th',
                {
                  key: inp.id,
                  className: 'vjs-dmn-col-input',
                },
                domElement(
                  'div',
                  {
                    className: 'vjs-dmn-col-header-cell',
                  },
                  linkedUpstream
                    ? domElement(
                        'div',
                        {
                          className: 'vjs-dmn-col-linked-title',
                          title: 'Synced with DRD node label',
                        },
                        domElement(
                          'span',
                          {
                            className: 'vjs-dmn-col-link-badge',
                          },
                          'DRD',
                        ),
                        domElement('span', {}, linkedUpstream.label),
                      )
                    : domElement('input', {
                        className: 'vjs-dmn-col-name',
                        value: inp.label || '',
                        placeholder: 'Expression column label',
                        onChange: (e) =>
                          updateInput(idx, {
                            label: e.target.value,
                          }),
                      }),
                  upstreamVariables.length > 0 &&
                    domElement(
                      'select',
                      {
                        className: 'vjs-dmn-col-source-select',
                        value: linkedUpstream ? linkedUpstream.id : '',
                        onChange: (e) => bindInputToSource(idx, e.target.value),
                        title: 'Bind column to a connected DRD node or use a custom FEEL expression',
                      },
                      domElement(
                        'option',
                        {
                          value: '',
                        },
                        'Computed FEEL expression',
                      ),
                      upstreamVariables.map((u) => {
                        const usedElsewhere = inputs.some(
                          (other, otherIdx) => otherIdx !== idx && other.sourceNodeId === u.id,
                        )
                        return domElement(
                          'option',
                          {
                            key: u.id,
                            value: u.id,
                            disabled: usedElsewhere,
                          },
                          'DRD: ',
                          u.label,
                          usedElsewhere ? ' (in use)' : '',
                        )
                      }),
                    ),
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-col-meta',
                    },
                    domElement('input', {
                      className: 'vjs-dmn-col-expr',
                      value: linkedUpstream ? linkedUpstream.varName : inp.expression || '',
                      placeholder: 'variable / FEEL',
                      readOnly: Boolean(linkedUpstream),
                      title: linkedUpstream
                        ? 'Synced from connected DRD node (switch to Computed FEEL expression to edit)'
                        : 'FEEL input expression',
                      onChange: (e) =>
                        updateInput(idx, {
                          expression: e.target.value,
                        }),
                    }),
                    domElement(
                      'select',
                      {
                        className: 'vjs-dmn-col-type',
                        value: linkedUpstream ? linkedUpstream.dataType || 'string' : inp.typeRef || 'string',
                        disabled: Boolean(linkedUpstream),
                        title: linkedUpstream ? 'Synced from connected DRD node' : 'Input data type',
                        onChange: (e) =>
                          updateInput(idx, {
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
                  inputs.length > 1 &&
                    domElement(
                      'button',
                      {
                        type: 'button',
                        className: 'vjs-dmn-col-remove',
                        title: 'Remove input column',
                        onClick: () => removeInput(idx),
                      },
                      '\xD7',
                    ),
                ),
              )
            }),
            outputs.map((out, idx) =>
              domElement(
                'th',
                {
                  key: out.id,
                  className: 'vjs-dmn-col-output',
                },
                domElement(
                  'div',
                  {
                    className: 'vjs-dmn-col-header-cell',
                  },
                  domElement('input', {
                    className: 'vjs-dmn-col-name',
                    value: out.label || '',
                    placeholder: 'Output label',
                    onChange: (e) =>
                      updateOutput(idx, {
                        label: e.target.value,
                        name: toCamelCase(e.target.value) || out.name,
                      }),
                  }),
                  domElement(
                    'div',
                    {
                      className: 'vjs-dmn-col-meta',
                    },
                    domElement('input', {
                      className: 'vjs-dmn-col-expr',
                      value: out.name || '',
                      placeholder: 'varName',
                      onChange: (e) =>
                        updateOutput(idx, {
                          name: e.target.value,
                        }),
                    }),
                    domElement(
                      'select',
                      {
                        className: 'vjs-dmn-col-type',
                        value: out.typeRef || 'string',
                        onChange: (e) =>
                          updateOutput(idx, {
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
                  outputs.length > 1 &&
                    domElement(
                      'button',
                      {
                        type: 'button',
                        className: 'vjs-dmn-col-remove',
                        title: 'Remove output column',
                        onClick: () => removeOutput(idx),
                      },
                      '\xD7',
                    ),
                ),
              ),
            ),
          ),
        ),
        domElement(
          'tbody',
          {},
          rules.map((rule, ruleIdx) => {
            const isMatched = simulationActive && matchedIds.has(rule.id)
            return domElement(
              'tr',
              {
                key: rule.id,
                className: isMatched ? 'is-matched-rule' : '',
              },
              domElement(
                'td',
                {
                  className: 'vjs-dmn-rule-index',
                },
                ruleIdx + 1,
              ),
              inputs.map((inp, colIdx) =>
                domElement(
                  'td',
                  {
                    key: inp.id,
                    className: 'vjs-dmn-cell-input',
                  },
                  domElement('input', {
                    className: 'vjs-dmn-cell-field',
                    value: rule.inputEntries?.[colIdx] ?? '-',
                    placeholder: '-',
                    onChange: (e) => updateRuleEntry(ruleIdx, 'input', colIdx, e.target.value),
                  }),
                ),
              ),
              outputs.map((out, colIdx) =>
                domElement(
                  'td',
                  {
                    key: out.id,
                    className: 'vjs-dmn-cell-output',
                  },
                  domElement('input', {
                    className: 'vjs-dmn-cell-field',
                    value: rule.outputEntries?.[colIdx] ?? '',
                    placeholder: 'result',
                    onChange: (e) => updateRuleEntry(ruleIdx, 'output', colIdx, e.target.value),
                  }),
                ),
              ),
              domElement(
                'td',
                {
                  className: 'vjs-dmn-cell-ann',
                },
                domElement('input', {
                  className: 'vjs-dmn-cell-field is-annotation',
                  value: rule.annotation || '',
                  placeholder: 'Note...',
                  onChange: (e) => updateRuleEntry(ruleIdx, 'annotation', 0, e.target.value),
                }),
              ),
              domElement(
                'td',
                {
                  className: 'vjs-dmn-row-actions',
                },
                domElement(
                  'button',
                  {
                    type: 'button',
                    title: 'Move rule up',
                    disabled: ruleIdx === 0,
                    onClick: () => moveRule(ruleIdx, -1),
                  },
                  '\u2191',
                ),
                domElement(
                  'button',
                  {
                    type: 'button',
                    title: 'Move rule down',
                    disabled: ruleIdx === rules.length - 1,
                    onClick: () => moveRule(ruleIdx, 1),
                  },
                  '\u2193',
                ),
                domElement(
                  'button',
                  {
                    type: 'button',
                    className: 'is-danger',
                    title: 'Delete rule',
                    onClick: () => removeRule(ruleIdx),
                  },
                  '\xD7',
                ),
              ),
            )
          }),
        ),
      ),
    ),
    domElement(
      'div',
      {
        className: 'vjs-dmn-table-footer',
      },
      domElement(
        'span',
        {},
        'FEEL syntax supported: wildcards ',
        domElement('code', {}, '-'),
        ', ranges ',
        domElement('code', {}, '[10..20]'),
        ', comparisons',
        ' ',
        domElement('code', {}, '>= 100'),
        ', lists ',
        domElement('code', {}, '"A", "B"'),
        ', negation',
        ' ',
        domElement('code', {}, 'not("C")'),
        '.',
      ),
    ),
  )
}
