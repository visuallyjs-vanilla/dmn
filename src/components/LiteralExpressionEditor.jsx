import {
    DMN_DATA_TYPES,
    createDefaultLiteralExpression
} from "../dmn/definitions.js";

/**
 * DMN 1.3 Literal Expression editor with upstream variable chips and live evaluation preview.
 */
export default function LiteralExpressionEditor({
    decisionNode,
    upstreamVariables = [],
    onChange,
    onBackToDrd,
    simulationActive,
    evaluationResult
}) {
    const expr = decisionNode?.data?.literalExpression || createDefaultLiteralExpression(decisionNode?.data?.label);

    const commit = (patch) => {
        onChange({ ...expr, ...patch });
    };

    const insertVariable = (varName) => {
        const current = expr.text || "";
        const sep = current && !current.endsWith(" ") ? " " : "";
        commit({ text: `${current}${sep}${varName}` });
    };

    return (
        <div className="vjs-dmn-logic-view">
            <div className="vjs-dmn-logic-header">
                <div className="vjs-dmn-logic-title-group">
                    <button type="button" className="vjs-dmn-back-btn" onClick={onBackToDrd}>
                        ← DRD
                    </button>
                    <div>
                        <div className="vjs-dmn-logic-eyebrow">Literal Expression (FEEL)</div>
                        <h2 className="vjs-dmn-logic-title">{decisionNode?.data?.label || "Decision"}</h2>
                    </div>
                </div>
            </div>

            <div className="vjs-dmn-expr-card">
                <div className="vjs-dmn-expr-meta-row">
                    <label className="vjs-dmn-field">
                        <span>Output Variable</span>
                        <input
                            type="text"
                            value={expr.variableName || ""}
                            placeholder="variableName"
                            onChange={(e) => commit({ variableName: e.target.value })}
                        />
                    </label>
                    <label className="vjs-dmn-field">
                        <span>Data Type</span>
                        <select
                            value={expr.typeRef || "string"}
                            onChange={(e) => commit({ typeRef: e.target.value })}
                        >
                            {DMN_DATA_TYPES.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </label>
                </div>

                {upstreamVariables.length > 0 && (
                    <div className="vjs-dmn-var-chips">
                        <span className="vjs-dmn-var-chips-label">Available Inputs:</span>
                        {upstreamVariables.map((v) => (
                            <button
                                key={v.id}
                                type="button"
                                className="vjs-dmn-var-chip"
                                title={`Insert "${v.varName}" (${v.label})`}
                                onClick={() => insertVariable(v.varName)}
                            >
                                <code>{v.varName}</code>
                                {simulationActive && v.currentValue !== undefined && (
                                    <span className="vjs-dmn-var-chip-val">= {String(v.currentValue)}</span>
                                )}
                            </button>
                        ))}
                    </div>
                )}

                <label className="vjs-dmn-field vjs-dmn-expr-editor-wrap">
                    <span>Expression</span>
                    <textarea
                        className="vjs-dmn-expr-textarea"
                        rows={7}
                        value={expr.text || ""}
                        placeholder='e.g. if value >= 100 and active = true then "Approved" else "Declined"'
                        onChange={(e) => commit({ text: e.target.value })}
                    />
                </label>

                {simulationActive && (
                    <div className="vjs-dmn-sim-banner">
                        <div className="vjs-dmn-sim-pill">Evaluated Output</div>
                        <div className="vjs-dmn-sim-summary">
                            <strong>
                                {evaluationResult?.value === undefined
                                    ? "—"
                                    : String(evaluationResult.value)}
                            </strong>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
