import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { evaluateDmnGraph, evaluateFeelExpression, matchFeelUnaryTest } from '../src/dmn/evaluator.js'

const sample = () => JSON.parse(readFileSync(new URL('../public/dataset.json', import.meta.url)))

test('loan approval tracks eligibility, risk and matched rules', () => {
  const { nodes, edges } = sample()
  const approval = () => evaluateDmnGraph(nodes, edges).decision_approval
  assert.equal(approval().value, 'Auto-Approved')
  assert.deepEqual(approval().matchedRuleIds, ['r_app_2'])
  nodes.find(node => node.id === 'input_age').testValue = 20
  assert.equal(approval().value, 'Declined')
  assert.deepEqual(approval().matchedRuleIds, ['r_app_1'])
})

test('FEEL evaluates conditions, precedence, quoted text and ranges', () => {
  const expression = 'if a = 2 and b >= 3 then (a + b) * 4 else "try again"'
  assert.equal(evaluateFeelExpression(expression, { a: 2, b: 3 }), 20)
  assert.equal(evaluateFeelExpression(expression, { a: 1, b: 3 }), 'try again')
  assert.equal(evaluateFeelExpression('-2 + 3 * 4'), 10)
  assert.equal(matchFeelUnaryTest('[660..739]', 739), true)
  assert.equal(matchFeelUnaryTest('[660..739]', 740), false)
})

test('JavaScript calls stay inert in literal expressions and table outputs', () => {
  const { nodes, edges } = sample()
  const text = 'Math.sqrt(9)'
  const eligibility = nodes.find(node => node.id === 'decision_eligibility')
  const risk = nodes.find(node => node.id === 'decision_risk')
  eligibility.literalExpression.text = text
  risk.decisionTable.rules[0].outputEntries[0] = text
  const result = evaluateDmnGraph(nodes, edges)
  assert.equal(result.decision_eligibility.value, text)
  assert.equal(result.decision_risk.value, text)
})
