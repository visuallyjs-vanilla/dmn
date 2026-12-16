import {
    DECISION,
    INPUT_DATA,
    INFORMATION_REQUIREMENT,
    LOGIC_DECISION_TABLE,
    LOGIC_LITERAL_EXPRESSION,
    toCamelCase,
    resolveTableInput
} from "./definitions.js";

/**
 * Lightweight FEEL-subset evaluator for DMN Decision Tables and Literal Expressions.
 * Supports:
 *  - Wildcards: `-` or empty string
 *  - Numeric comparisons: `< 10`, `<= 10`, `> 5`, `>= 5`
 *  - Numeric ranges: `[10..20]`, `(10..20]`, `[10..20)`, `(10..20)`
 *  - Disjunctions: `"Low", "Medium"` or `1, 2, 3`
 *  - Negation: `not("High")`
 *  - Booleans, numbers, quoted strings
 *  - Literal expressions: `if <cond> then <expr> else <expr>`, arithmetic & comparison ops
 */

function parseScalar(raw) {
    if (raw === null || raw === undefined) return undefined;
    if (typeof raw === "number" || typeof raw === "boolean") return raw;
    const s = String(raw).trim();
    if (s === "") return "";
    if (s === "true") return true;
    if (s === "false") return false;
    if (s === "null") return null;
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        return s.slice(1, -1);
    }
    const n = Number(s);
    if (!Number.isNaN(n)) return n;
    return s;
}

function splitDisjunction(expr) {
    const parts = [];
    let current = "";
    let inQuotes = false;
    let quoteChar = "";
    let depth = 0;

    for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        if (inQuotes) {
            current += ch;
            if (ch === quoteChar && expr[i - 1] !== "\\") inQuotes = false;
        } else if (ch === '"' || ch === "'") {
            inQuotes = true;
            quoteChar = ch;
            current += ch;
        } else if (ch === "(" || ch === "[") {
            depth++;
            current += ch;
        } else if (ch === ")" || ch === "]") {
            depth = Math.max(0, depth - 1);
            current += ch;
        } else if (ch === "," && depth === 0) {
            parts.push(current.trim());
            current = "";
        } else {
            current += ch;
        }
    }
    if (current.trim() !== "") parts.push(current.trim());
    return parts;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function toComparableNumber(val) {
    if (val === "" || val === null || val === undefined) return NaN;
    if (typeof val === "number") return val;
    const s = String(val).trim();
    if (s === "") return NaN;
    if (ISO_DATE_RE.test(s)) {
        return Date.parse(`${s}T00:00:00Z`);
    }
    return Number(s);
}

function translateFeelToJs(raw) {
    // Mask quoted string literals so FEEL keywords inside strings are never rewritten
    const literals = [];
    const masked = raw.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, (match) => {
        const idx = literals.push(match) - 1;
        return `__VJS_STR_${idx}__`;
    });

    let jsExpr = masked
        .replace(/\bif\b/g, "(")
        .replace(/\bthen\b/g, " ? ")
        .replace(/\belse\b/g, " : ")
        .replace(/\band\b/g, " && ")
        .replace(/\bor\b/g, " || ")
        .replace(/(?<![<>!=])=(?!=)/g, " === ");

    const ifCount = (masked.match(/\bif\b/g) || []).length;
    for (let i = 0; i < ifCount; i++) {
        jsExpr += ")";
    }

    return jsExpr.replace(/__VJS_STR_(\d+)__/g, (_, i) => literals[Number(i)]);
}

export function matchFeelUnaryTest(testExpr, actualValue) {
    if (testExpr === null || testExpr === undefined) return true;
    const trimmed = String(testExpr).trim();
    if (trimmed === "" || trimmed === "-") return true;

    // Negation: not(...)
    const notMatch = trimmed.match(/^not\s*\((.+)\)$/i);
    if (notMatch) {
        return !matchFeelUnaryTest(notMatch[1], actualValue);
    }

    // Disjunction: a, b, c
    const parts = splitDisjunction(trimmed);
    if (parts.length > 1) {
        return parts.some((p) => matchFeelUnaryTest(p, actualValue));
    }

    // Interval: [a..b], (a..b], [a..b), (a..b) — supports numbers and ISO YYYY-MM-DD dates
    const rangeMatch = trimmed.match(/^([[(])\s*(-?\d+(?:\.\d+)?|\d{4}-\d{2}-\d{2})\s*\.\.\s*(-?\d+(?:\.\d+)?|\d{4}-\d{2}-\d{2})\s*([\])])$/);
    if (rangeMatch) {
        const num = toComparableNumber(actualValue);
        if (Number.isNaN(num)) return false;
        const [, leftBracket, loStr, hiStr, rightBracket] = rangeMatch;
        const lo = toComparableNumber(loStr);
        const hi = toComparableNumber(hiStr);
        if (Number.isNaN(lo) || Number.isNaN(hi)) return false;
        const loOk = leftBracket === "[" ? num >= lo : num > lo;
        const hiOk = rightBracket === "]" ? num <= hi : num < hi;
        return loOk && hiOk;
    }

    // Comparison: <=, >=, <, >, !=
    const cmpMatch = trimmed.match(/^(<=|>=|<|>|!=)\s*(.+)$/);
    if (cmpMatch) {
        const [, op, rhsRaw] = cmpMatch;
        const rhs = parseScalar(rhsRaw);
        const lhs = parseScalar(actualValue);
        if (op === "!=") return lhs !== rhs;
        const lhsNum = toComparableNumber(lhs);
        const rhsNum = toComparableNumber(rhs);
        if (Number.isNaN(lhsNum) || Number.isNaN(rhsNum)) return false;
        if (op === "<=") return lhsNum <= rhsNum;
        if (op === ">=") return lhsNum >= rhsNum;
        if (op === "<") return lhsNum < rhsNum;
        if (op === ">") return lhsNum > rhsNum;
    }

    // Exact match
    const expected = parseScalar(trimmed);
    const actual = parseScalar(actualValue);
    return expected === actual;
}

export function evaluateFeelExpression(expression, context = {}) {
    if (!expression || !String(expression).trim()) return undefined;
    const raw = String(expression).trim();

    // Direct variable lookup first
    if (Object.prototype.hasOwnProperty.call(context, raw)) {
        return context[raw];
    }

    // Simple scalar literal
    if (/^(".*"|'.*'|-?\d+(?:\.\d+)?|true|false|null)$/.test(raw)) {
        return parseScalar(raw);
    }

    // Convert FEEL `if A then B else C`, `and`, `or`, `=` into safe JS expression
    try {
        const jsExpr = translateFeelToJs(raw);
        const keys = Object.keys(context).filter((k) => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k));
        const values = keys.map((k) => context[k]);
        const fn = new Function(...keys, `"use strict"; return (${jsExpr});`);
        return fn(...values);
    } catch {
        return parseScalar(raw);
    }
}

export function evaluateDecisionTable(table, context, nodeById = null) {
    if (!table || !Array.isArray(table.rules)) {
        return { value: undefined, matchedRuleIds: [], outputs: {} };
    }

    const inputValues = (table.inputs || []).map((inp) => {
        const resolved = resolveTableInput(inp, nodeById);
        return evaluateFeelExpression(resolved.expression, context);
    });

    const matchedRules = [];
    for (const rule of table.rules) {
        const entries = rule.inputEntries || [];
        const allMatch = (table.inputs || []).every((_, idx) =>
            matchFeelUnaryTest(entries[idx], inputValues[idx])
        );
        if (allMatch) {
            matchedRules.push(rule);
        }
    }

    const matchedRuleIds = matchedRules.map((r) => r.id);
    if (matchedRules.length === 0) {
        return { value: undefined, matchedRuleIds: [], outputs: {} };
    }

    const hitPolicy = table.hitPolicy || "UNIQUE";
    const outputsMeta = table.outputs || [];

    const extractRuleOutput = (rule) => {
        const outObj = {};
        outputsMeta.forEach((o, idx) => {
            const key = o.name || toCamelCase(o.label) || `output${idx + 1}`;
            outObj[key] = evaluateFeelExpression(rule.outputEntries?.[idx], context);
        });
        return outObj;
    };

    if (hitPolicy === "COLLECT_COUNT") {
        return { value: matchedRules.length, matchedRuleIds, outputs: { count: matchedRules.length } };
    }

    if (hitPolicy.startsWith("COLLECT") || hitPolicy === "RULE ORDER") {
        const allOut = matchedRules.map(extractRuleOutput);
        const primaryKey = outputsMeta[0]?.name || toCamelCase(outputsMeta[0]?.label) || "output1";
        const vals = allOut.map((o) => o[primaryKey]);

        if (hitPolicy === "COLLECT_SUM") {
            const sum = vals.reduce((acc, v) => acc + (Number(v) || 0), 0);
            return { value: sum, matchedRuleIds, outputs: { [primaryKey]: sum } };
        }
        if (hitPolicy === "COLLECT_MIN") {
            const nums = vals.map(Number).filter((n) => !Number.isNaN(n));
            const min = nums.length > 0 ? Math.min(...nums) : undefined;
            return { value: min, matchedRuleIds, outputs: { [primaryKey]: min } };
        }
        if (hitPolicy === "COLLECT_MAX") {
            const nums = vals.map(Number).filter((n) => !Number.isNaN(n));
            const max = nums.length > 0 ? Math.max(...nums) : undefined;
            return { value: max, matchedRuleIds, outputs: { [primaryKey]: max } };
        }
        return { value: vals, matchedRuleIds, outputs: { [primaryKey]: vals } };
    }

    // UNIQUE / FIRST / PRIORITY / ANY -> take first matched rule, flagging policy violations
    const firstOut = extractRuleOutput(matchedRules[0]);
    const primaryKey = outputsMeta[0]?.name || toCamelCase(outputsMeta[0]?.label) || "output1";
    const primaryVal = outputsMeta.length === 1 ? firstOut[primaryKey] : firstOut;

    let warning = null;
    if (hitPolicy === "UNIQUE" && matchedRules.length > 1) {
        warning = `Hit policy UNIQUE violated: ${matchedRules.length} rules matched`;
    } else if (hitPolicy === "ANY" && matchedRules.length > 1) {
        const firstJson = JSON.stringify(firstOut);
        const allAgree = matchedRules.slice(1).every((r) => JSON.stringify(extractRuleOutput(r)) === firstJson);
        if (!allAgree) {
            warning = `Hit policy ANY violated: matched rules produced conflicting outputs`;
        }
    }

    return {
        value: primaryVal,
        matchedRuleIds,
        outputs: firstOut,
        warning
    };
}

/**
 * Evaluates all Input Data and Decision nodes in topological order across the DRD graph.
 * Returns a map `{ [nodeId]: { value, matchedRuleIds, outputs, context } }`.
 */
export function evaluateDmnGraph(nodes = [], edges = []) {
    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const incoming = new Map(nodes.map((n) => [n.id, []]));

    for (const edge of edges) {
        const edgeType = edge.data?.type || edge.type;
        if (edgeType === INFORMATION_REQUIREMENT || !edgeType) {
            if (incoming.has(edge.target)) {
                incoming.get(edge.target).push(edge.source);
            }
        }
    }

    const results = {};
    const visiting = new Set();

    function evalNode(nodeId) {
        if (results[nodeId]) return results[nodeId];
        if (visiting.has(nodeId)) return { value: undefined, matchedRuleIds: [], outputs: {} };
        visiting.add(nodeId);

        const node = nodeById.get(nodeId);
        if (!node) return { value: undefined, matchedRuleIds: [], outputs: {} };

        if (node.type === INPUT_DATA) {
            const val = coerceInputValue(node.testValue, node.dataType);
            const varName = node.variableName || toCamelCase(node.label);
            results[nodeId] = {
                value: val,
                matchedRuleIds: [],
                outputs: { [varName]: val }
            };
            visiting.delete(nodeId);
            return results[nodeId];
        }

        if (node.type === DECISION) {
            const ctx = {};
            for (const srcId of incoming.get(nodeId) || []) {
                const srcNode = nodeById.get(srcId);
                const srcRes = evalNode(srcId);
                if (srcNode) {
                    const key = srcNode.variableName || toCamelCase(srcNode.label);
                    if (key) ctx[key] = srcRes.value;
                    if (srcNode.label) ctx[srcNode.label] = srcRes.value;
                    Object.assign(ctx, srcRes.outputs);
                }
            }

            let evalRes = { value: undefined, matchedRuleIds: [], outputs: {}, context: ctx };
            if (node.logicType === LOGIC_DECISION_TABLE && node.decisionTable) {
                evalRes = { ...evaluateDecisionTable(node.decisionTable, ctx, nodeById), context: ctx };
            } else if (node.logicType === LOGIC_LITERAL_EXPRESSION && node.literalExpression) {
                const val = evaluateFeelExpression(node.literalExpression.text, ctx);
                const varName = node.literalExpression.variableName || toCamelCase(node.label);
                evalRes = {
                    value: val,
                    matchedRuleIds: [],
                    outputs: { [varName]: val },
                    context: ctx
                };
            }

            results[nodeId] = evalRes;
            visiting.delete(nodeId);
            return evalRes;
        }

        visiting.delete(nodeId);
        return { value: undefined, matchedRuleIds: [], outputs: {} };
    }

    for (const n of nodes) {
        if (n.type === INPUT_DATA || n.type === DECISION) {
            evalNode(n.id);
        }
    }

    return results;
}

function coerceInputValue(value, dataType) {
    if (value === "" || value === null || value === undefined) return value;
    if (dataType === "number") {
        const n = Number(value);
        return Number.isNaN(n) ? value : n;
    }
    if (dataType === "boolean") {
        if (typeof value === "boolean") return value;
        return String(value).toLowerCase() === "true";
    }
    return String(value);
}
