import {
    InspectorComponent,
    ColorPickerComponent,
    EdgeTypePickerComponent
} from "@visuallyjs/browser-ui-react";
import { Node, Group, Edge } from "@visuallyjs/browser-ui";
import {
    DECISION,
    INPUT_DATA,
    BKM,
    KNOWLEDGE_SOURCE,
    DECISION_SERVICE,
    TEXT_ANNOTATION,
    GROUP,
    LOGIC_DECISION_TABLE,
    LOGIC_LITERAL_EXPRESSION,
    LOGIC_NONE,
    LOGIC_TYPES,
    DMN_DATA_TYPES,
    createDefaultDecisionTable,
    createDefaultLiteralExpression
} from "../dmn/definitions.js";

const COLOR_PALETTE = [
    "#ffffff", "#eef2ff", "#ecfdf5", "#f5f3ff", "#fffbeb", "#f8fafc",
    "#4f46e5", "#059669", "#7c3aed", "#d97706", "#334155", "#0f172a"
];

export default function DmnInspector({
    surface,
    simulationActive,
    evaluationResults,
    onOpenLogic,
    onModelMutated
}) {
    const handleLogicTypeChange = (node, nextType) => {
        if (!surface) return;
        const patch = { logicType: nextType };
        if (nextType === LOGIC_DECISION_TABLE && !node.data?.decisionTable) {
            patch.decisionTable = createDefaultDecisionTable(node.data?.label);
        }
        if (nextType === LOGIC_LITERAL_EXPRESSION && !node.data?.literalExpression) {
            patch.literalExpression = createDefaultLiteralExpression(node.data?.label);
        }
        surface.model.updateNode(node, patch);
        if (onModelMutated) onModelMutated();
    };

    const handleTestValueChange = (node, nextValue) => {
        if (!surface) return;
        surface.model.updateNode(node, { testValue: nextValue });
        if (onModelMutated) onModelMutated();
    };

    const handleDataTypeChange = (node, nextType) => {
        if (!surface) return;
        const curr = node.data?.testValue;
        let coerced = "";
        if (nextType === "boolean") {
            coerced = curr === true || String(curr).toLowerCase() === "true";
        } else if (nextType === "number") {
            const n = Number(curr);
            coerced = curr !== "" && curr !== null && curr !== undefined && !Number.isNaN(n) ? n : "";
        } else if (nextType === "date") {
            coerced = typeof curr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(curr) ? curr : "";
        } else {
            coerced = curr === null || curr === undefined ? "" : String(curr);
        }
        surface.model.updateNode(node, { dataType: nextType, testValue: coerced });
        if (onModelMutated) onModelMutated();
    };

    return (
        <InspectorComponent className="vjs-dmn-inspector">
            {(current) => {
                if (!current) {
                    return (
                        <div className="vjs-dmn-inspector-empty">
                            <div className="vjs-dmn-inspector-empty-title">No element selected</div>
                            <p>
                                Click any DRD element or edge to inspect its properties, double-click a node to rename
                                inline, or drag shapes from the left palette.
                            </p>
                        </div>
                    );
                }

                if (current.objectType === Edge.objectType) {
                    return (
                        <>
                            <div className="vjs-inspector-section">
                                <h4>Requirement / Association</h4>
                                <EdgeTypePickerComponent propertyName="type" />
                            </div>
                            <div className="vjs-inspector-section">
                                <h4>Label</h4>
                                <input type="text" vjs-att="label" placeholder="Optional edge label" />
                            </div>
                        </>
                    );
                }

                if (current.objectType === Group.objectType) {
                    const dividerPct = Math.round((current.data?.dividerRatio ?? 0.5) * 100);
                    return (
                        <>
                            <div className="vjs-inspector-section">
                                <h4>{current.type === DECISION_SERVICE ? "Decision Service" : "Group"}</h4>
                                <input type="text" vjs-att="label" vjs-focus="true" placeholder="Name" />
                            </div>

                            {current.type === DECISION_SERVICE && (
                                <div className="vjs-inspector-section">
                                    <h4>Compartment Divider ({dividerPct}%)</h4>
                                    <input
                                        type="range"
                                        min="25"
                                        max="75"
                                        value={dividerPct}
                                        onChange={(e) => {
                                            if (!surface) return;
                                            surface.model.updateGroup(current, {
                                                dividerRatio: Number(e.target.value) / 100
                                            });
                                            if (onModelMutated) onModelMutated();
                                        }}
                                    />
                                </div>
                            )}

                            <div className="vjs-inspector-section">
                                <h4>Appearance</h4>
                                <div className="vjs-dmn-color-row">
                                    <span>Fill</span>
                                    <ColorPickerComponent propertyName="fill" colors={COLOR_PALETTE} maxColors={6} />
                                </div>
                                <div className="vjs-dmn-color-row">
                                    <span>Outline</span>
                                    <ColorPickerComponent propertyName="outline" colors={COLOR_PALETTE} maxColors={6} />
                                </div>
                                <div className="vjs-dmn-color-row">
                                    <span>Text</span>
                                    <ColorPickerComponent propertyName="color" colors={COLOR_PALETTE} maxColors={6} />
                                </div>
                            </div>
                        </>
                    );
                }

                if (current.objectType !== Node.objectType) return null;

                const evalRes = evaluationResults?.[current.id];

                return (
                    <>
                        <div className="vjs-inspector-section">
                            <h4>{current.type === TEXT_ANNOTATION ? "Annotation Text" : "Name"}</h4>
                            {current.type === TEXT_ANNOTATION ? (
                                <textarea vjs-att="label" rows={3} placeholder="Annotation..." />
                            ) : (
                                <input type="text" vjs-att="label" vjs-focus="true" placeholder="Element name" />
                            )}
                        </div>

                        {current.type === DECISION && (
                            <div className="vjs-inspector-section">
                                <h4>Decision Logic</h4>
                                <div className="vjs-dmn-radio-group">
                                    {LOGIC_TYPES.map((lt) => (
                                        <label key={lt.id} className="vjs-dmn-radio-option">
                                            <input
                                                type="radio"
                                                name={`logicType_${current.id}`}
                                                checked={(current.data?.logicType || LOGIC_NONE) === lt.id}
                                                onChange={() => handleLogicTypeChange(current, lt.id)}
                                            />
                                            <span>{lt.label}</span>
                                        </label>
                                    ))}
                                </div>

                                {(current.data?.logicType === LOGIC_DECISION_TABLE ||
                                    current.data?.logicType === LOGIC_LITERAL_EXPRESSION) && (
                                    <button
                                        type="button"
                                        className="vjs-dmn-btn is-primary vjs-dmn-full-btn"
                                        onClick={() => onOpenLogic(current.id)}
                                    >
                                        {current.data.logicType === LOGIC_DECISION_TABLE
                                            ? "Open Decision Table →"
                                            : "Open Literal Expression →"}
                                    </button>
                                )}

                                {simulationActive && (
                                    <div className="vjs-dmn-eval-box">
                                        <span className="vjs-dmn-eval-label">Evaluated Value</span>
                                        <strong className="vjs-dmn-eval-value">
                                            {evalRes?.value === undefined
                                                ? "No match"
                                                : typeof evalRes.value === "object"
                                                    ? JSON.stringify(evalRes.value)
                                                    : String(evalRes.value)}
                                        </strong>
                                    </div>
                                )}
                            </div>
                        )}

                        {current.type === INPUT_DATA && (
                            <div className="vjs-inspector-section">
                                <h4>Input Specification</h4>
                                <label className="vjs-dmn-insp-field">
                                    <span>Variable Name</span>
                                    <input type="text" vjs-att="variableName" placeholder="e.g. inputValue" />
                                </label>
                                <label className="vjs-dmn-insp-field">
                                    <span>Data Type</span>
                                    <select
                                        value={current.data?.dataType || "string"}
                                        onChange={(e) => handleDataTypeChange(current, e.target.value)}
                                    >
                                        {DMN_DATA_TYPES.map((t) => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </label>
                                <label className="vjs-dmn-insp-field">
                                    <span>Simulation Value</span>
                                    {current.data?.dataType === "boolean" ? (
                                        <select
                                            value={String(current.data?.testValue ?? "false")}
                                            onChange={(e) => handleTestValueChange(current, e.target.value === "true")}
                                        >
                                            <option value="true">true</option>
                                            <option value="false">false</option>
                                        </select>
                                    ) : (
                                        <input
                                            type={current.data?.dataType === "number" ? "number" : current.data?.dataType === "date" ? "date" : "text"}
                                            value={current.data?.testValue ?? ""}
                                            onChange={(e) => handleTestValueChange(current, e.target.value)}
                                        />
                                    )}
                                </label>
                            </div>
                        )}

                        {current.type === BKM && (
                            <div className="vjs-inspector-section">
                                <h4>Encapsulated Function</h4>
                                <textarea
                                    vjs-att="expression"
                                    rows={3}
                                    placeholder="e.g. (amount * rate) / count"
                                />
                            </div>
                        )}

                        {current.type === KNOWLEDGE_SOURCE && (
                            <div className="vjs-inspector-section">
                                <h4>Authority Type</h4>
                                <input type="text" vjs-att="authorityType" placeholder="Policy, Regulation, Expert..." />
                            </div>
                        )}

                        <div className="vjs-inspector-section">
                            <h4>Appearance</h4>
                            <div className="vjs-dmn-color-row">
                                <span>Fill</span>
                                <ColorPickerComponent propertyName="fill" colors={COLOR_PALETTE} maxColors={6} />
                            </div>
                            <div className="vjs-dmn-color-row">
                                <span>Outline</span>
                                <ColorPickerComponent propertyName="outline" colors={COLOR_PALETTE} maxColors={6} />
                            </div>
                            <div className="vjs-dmn-color-row">
                                <span>Text</span>
                                <ColorPickerComponent propertyName="color" colors={COLOR_PALETTE} maxColors={6} />
                            </div>
                        </div>
                    </>
                );
            }}
        </InspectorComponent>
    );
}
