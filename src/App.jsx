import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    ControlsComponent,
    SurfaceComponent,
    ShapePaletteComponent,
    MiniviewComponent,
    SurfaceProvider,
    ExportControlsComponent,
    useSurface
} from "@visuallyjs/browser-ui-react";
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
    EVENT_EDGE_REMOVED
} from "@visuallyjs/browser-ui";

import {
    DECISION,
    INPUT_DATA,
    DECISION_SERVICE,
    INFORMATION_REQUIREMENT,
    LOGIC_DECISION_TABLE,
    LOGIC_LITERAL_EXPRESSION,
    DEFAULT_DMN_NAME,
    DMN_SHAPES,
    getDMNRequirementTypes,
    resolveDmnEdgeType,
    evaluateDmnGraph,
    createDefaultDecisionTable,
    toCamelCase
} from "./dmn/index.js";
import { exportDmnXml, parseDmnXml } from "./dmn/xml/index.js";
import { attachInlineLabelEditor } from "./plugins/inline-label-editor.js";
import { DmnContextPad } from "./plugins/context-pad.jsx";
import DmnInspector from "./components/DmnInspector.jsx";
import DecisionTableEditor from "./components/DecisionTableEditor.jsx";
import LiteralExpressionEditor from "./components/LiteralExpressionEditor.jsx";
import "./dmn.css";

const imageDimensions = [
    { width: 3000 },
    { width: 1200 },
    { width: 800 }
];

function toDmnFilename(name) {
    const slug = String(name || "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    return `${slug || "diagram"}.dmn`;
}

function DmnWorkspace({ url, data }) {
    const surface = useSurface();
    const inlineEditorRef = useRef(null);
    const fileInputRef = useRef(null);

    const [diagramName, setDiagramName] = useState(data?.name || DEFAULT_DMN_NAME);
    const [activeView, setActiveView] = useState("drd"); // "drd" | decision node id
    const [selectedVertex, setSelectedVertex] = useState(null);
    const [simulationActive, setSimulationActive] = useState(false);
    const [modelRevision, setModelRevision] = useState(0);
    const [toast, setToast] = useState(null);

    const bumpRevision = useCallback(() => {
        setModelRevision((r) => r + 1);
    }, []);

    const showToast = useCallback((message) => {
        setToast(message);
        setTimeout(() => {
            setToast((curr) => (curr === message ? null : curr));
        }, 2800);
    }, []);

    // Attach inline canvas label editor & model listeners once surface is ready
    useEffect(() => {
        if (!surface) return;

        const editor = attachInlineLabelEditor(surface, {
            labelProperty: "label",
            multilineTypes: ["textAnnotation"],
            onCommit: () => bumpRevision()
        });
        inlineEditorRef.current = editor;

        let isBulkLoading = false;

        const onDataLoadStart = () => {
            isBulkLoading = true;
        };
        const onDataLoadEnd = () => {
            isBulkLoading = false;
            bumpRevision();
        };
        const onDataUpdated = () => bumpRevision();
        const onNodeRemoved = ({ node }) => {
            setSelectedVertex((prev) => (prev?.id === node?.id ? null : prev));
            setActiveView((prev) => (prev === node?.id ? "drd" : prev));
            bumpRevision();
        };
        const onGroupRemoved = ({ group }) => {
            setSelectedVertex((prev) => (prev?.id === group?.id ? null : prev));
            bumpRevision();
        };
        const onEdgeAdded = ({ edge }) => {
            if (isBulkLoading) return;
            // Auto-sync incoming Information Requirements into the target Decision's table
            const edgeType = edge?.data?.type;
            const src = edge?.source;
            const tgt = edge?.target;
            if (
                edgeType === INFORMATION_REQUIREMENT &&
                src &&
                tgt &&
                tgt.type === DECISION &&
                tgt.data?.logicType === LOGIC_DECISION_TABLE &&
                tgt.data?.decisionTable
            ) {
                const table = tgt.data.decisionTable;
                const existingInputs = table.inputs || [];
                const srcVar =
                    src.data?.variableName ||
                    src.data?.literalExpression?.variableName ||
                    src.data?.decisionTable?.outputs?.[0]?.name ||
                    toCamelCase(src.data?.label || src.id);
                const alreadyLinked = existingInputs.some(
                    (inp) => inp.sourceNodeId === src.id || inp.expression === srcVar
                );
                if (!alreadyLinked) {
                    const srcType =
                        src.data?.dataType ||
                        src.data?.literalExpression?.typeRef ||
                        src.data?.decisionTable?.outputs?.[0]?.typeRef ||
                        "string";
                    const newInput = {
                        id: `in_${Date.now()}_${existingInputs.length + 1}`,
                        sourceNodeId: src.id,
                        label: src.data?.label || srcVar,
                        expression: srcVar,
                        typeRef: srcType
                    };

                    const isSinglePlaceholder =
                        existingInputs.length === 1 &&
                        !existingInputs[0].sourceNodeId &&
                        (existingInputs[0].isPlaceholder === true ||
                            (existingInputs[0].label === "Input 1" && existingInputs[0].expression === "input1"));

                    const nextInputs = isSinglePlaceholder ? [newInput] : [...existingInputs, newInput];
                    const nextRules = (table.rules || []).map((r) => ({
                        ...r,
                        inputEntries: isSinglePlaceholder
                            ? [r.inputEntries?.[0] ?? "-"]
                            : [...(r.inputEntries || []), "-"]
                    }));

                    surface.model.updateNode(tgt, {
                        decisionTable: { ...table, inputs: nextInputs, rules: nextRules }
                    });
                }
            }
            onDataUpdated();
        };
        const onEdgeRemoved = ({ edge }) => {
            if (isBulkLoading) return;
            const edgeType = edge?.data?.type;
            const src = edge?.source;
            const tgt = edge?.target;
            if (
                edgeType === INFORMATION_REQUIREMENT &&
                src &&
                tgt &&
                tgt.type === DECISION &&
                tgt.data?.logicType === LOGIC_DECISION_TABLE &&
                tgt.data?.decisionTable
            ) {
                const table = tgt.data.decisionTable;
                const existingInputs = table.inputs || [];
                const hasLinked = existingInputs.some((inp) => inp.sourceNodeId === src.id);
                if (hasLinked) {
                    const srcLabel = src.data?.label || src.id;
                    const srcVar =
                        src.data?.variableName ||
                        src.data?.literalExpression?.variableName ||
                        src.data?.decisionTable?.outputs?.[0]?.name ||
                        toCamelCase(srcLabel);
                    const srcType =
                        src.data?.dataType ||
                        src.data?.literalExpression?.typeRef ||
                        src.data?.decisionTable?.outputs?.[0]?.typeRef ||
                        "string";
                    const nextInputs = existingInputs.map((inp) =>
                        inp.sourceNodeId === src.id
                            ? {
                                ...inp,
                                sourceNodeId: null,
                                label: srcLabel || inp.label,
                                expression: srcVar || inp.expression,
                                typeRef: srcType || inp.typeRef
                            }
                            : inp
                    );
                    surface.model.updateNode(tgt, {
                        decisionTable: { ...table, inputs: nextInputs }
                    });
                }
            }
            onDataUpdated();
        };

        surface.model.bind(EVENT_DATA_LOAD_START, onDataLoadStart);
        surface.model.bind(EVENT_DATA_LOAD_END, onDataLoadEnd);
        surface.model.bind(EVENT_NODE_ADDED, onDataUpdated);
        surface.model.bind(EVENT_NODE_UPDATED, onDataUpdated);
        surface.model.bind(EVENT_NODE_REMOVED, onNodeRemoved);
        surface.model.bind(EVENT_GROUP_ADDED, onDataUpdated);
        surface.model.bind(EVENT_GROUP_UPDATED, onDataUpdated);
        surface.model.bind(EVENT_GROUP_REMOVED, onGroupRemoved);
        surface.model.bind(EVENT_EDGE_ADDED, onEdgeAdded);
        surface.model.bind(EVENT_EDGE_REMOVED, onEdgeRemoved);

        bumpRevision();

        return () => {
            editor.destroy();
            inlineEditorRef.current = null;
            surface.model.unbind(EVENT_DATA_LOAD_START, onDataLoadStart);
            surface.model.unbind(EVENT_DATA_LOAD_END, onDataLoadEnd);
            surface.model.unbind(EVENT_NODE_ADDED, onDataUpdated);
            surface.model.unbind(EVENT_NODE_UPDATED, onDataUpdated);
            surface.model.unbind(EVENT_NODE_REMOVED, onNodeRemoved);
            surface.model.unbind(EVENT_GROUP_ADDED, onDataUpdated);
            surface.model.unbind(EVENT_GROUP_UPDATED, onDataUpdated);
            surface.model.unbind(EVENT_GROUP_REMOVED, onGroupRemoved);
            surface.model.unbind(EVENT_EDGE_ADDED, onEdgeAdded);
            surface.model.unbind(EVENT_EDGE_REMOVED, onEdgeRemoved);
        };
    }, [surface, bumpRevision]);

    // Snapshot nodes/edges from model whenever revision changes
    const graphSnapshot = useMemo(() => {
        void modelRevision;
        if (!surface?.model) return { nodes: [], edges: [] };
        const exported = surface.model.exportData() || {};
        return {
            nodes: exported.nodes || [],
            edges: exported.edges || []
        };
    }, [surface, modelRevision]);

    // Live DMN evaluation results across the entire DRD
    const evaluationResults = useMemo(() => {
        return evaluateDmnGraph(graphSnapshot.nodes, graphSnapshot.edges);
    }, [graphSnapshot]);

    const decisionNodes = useMemo(() => {
        return graphSnapshot.nodes.filter((n) => n.type === DECISION);
    }, [graphSnapshot.nodes]);

    const inputNodes = useMemo(() => {
        return graphSnapshot.nodes.filter((n) => n.type === INPUT_DATA);
    }, [graphSnapshot.nodes]);

    const activeDecisionObj = useMemo(() => {
        void modelRevision;
        if (activeView === "drd" || !surface?.model) return null;
        return surface.model.getNode(activeView) || null;
    }, [surface, activeView, modelRevision]);

    const upstreamVariables = useMemo(() => {
        if (!activeDecisionObj) return [];
        const nodeMap = new Map(graphSnapshot.nodes.map((n) => [n.id, n]));
        const incomingSources = graphSnapshot.edges
            .filter((e) => e.target === activeDecisionObj.id)
            .map((e) => nodeMap.get(e.source))
            .filter((n) => n && (n.type === INPUT_DATA || n.type === DECISION));

        return incomingSources.map((n) => ({
            id: n.id,
            label: n.label,
            varName:
                n.variableName ||
                n.literalExpression?.variableName ||
                n.decisionTable?.outputs?.[0]?.name ||
                toCamelCase(n.label),
            dataType:
                n.dataType ||
                n.literalExpression?.typeRef ||
                n.decisionTable?.outputs?.[0]?.typeRef ||
                "string",
            currentValue: evaluationResults[n.id]?.value
        }));
    }, [activeDecisionObj, graphSnapshot, evaluationResults]);

    const openLogicView = useCallback((nodeId) => {
        if (!surface?.model) return;
        const node = surface.model.getNode(nodeId);
        if (!node || node.type !== DECISION) return;
        if (
            node.data?.logicType === LOGIC_DECISION_TABLE ||
            node.data?.logicType === LOGIC_LITERAL_EXPRESSION
        ) {
            setSelectedVertex(null);
            setActiveView(nodeId);
        }
    }, [surface]);

    const handleEditLabel = useCallback((vertex) => {
        if (inlineEditorRef.current && vertex) {
            inlineEditorRef.current.editVertex(vertex);
        }
    }, []);

    // DMN connection rules + automatic requirement edge typing
    const beforeConnect = useCallback((source, target, payload) => {
        if (!source || !target || source.id === target.id) return false;
        const edgeType = resolveDmnEdgeType(source.type, target.type);
        if (!edgeType) {
            return false;
        }
        if (payload && typeof payload === "object") {
            payload.type = edgeType;
        }
        return true;
    }, []);

    const diagramOptions = useMemo(() => ({
        zoomToFit: true,
        grid: { size: { width: 10, height: 10 } },
        edges: {
            allowUnattached: false,
            connector: {
                type: CONNECTOR_TYPE_ORTHOGONAL,
                options: {
                    cornerRadius: 6,
                    stub: 20
                }
            },
            propertyMappings: getDMNRequirementTypes()
        },
        profile: {
            type: "diagram",
            snapLines: true,
            keyboardEvents: true,
            lasso: true,
            mediator: {
                canRotate: () => false,
                canDrop: (candidate, target, onCanvas) => {
                    if (onCanvas) return true;
                    if (!target) return false;
                    if (target.type === DECISION_SERVICE) {
                        return candidate.type === DECISION;
                    }
                    return false;
                }
            },
            edges: {
                showLabels: true,
                labelFont: {
                    size: 11,
                    style: "normal"
                }
            },
            cells: {
                events: {
                    tap: ({ obj, e }) => {
                        // Clicking the top-left logic badge on a Decision drills straight into its table/expression
                        if (obj?.type === DECISION && e?.target?.closest?.("[data-dmn-open-logic]")) {
                            openLogicView(obj.id);
                            return;
                        }
                        setSelectedVertex(obj || null);
                    },
                    dblclick: ({ obj }) => {
                        if (obj) {
                            handleEditLabel(obj);
                        }
                    }
                }
            }
        },
        events: {
            canvasClick: () => setSelectedVertex(null)
        },
        vertices: {
            dragOptions: { autoPan: true },
            shapes: {
                sets: DMN_SHAPES,
                font: {
                    size: 12
                }
            }
        }
    }), [openLogicView, handleEditLabel]);

    const modelOptions = useMemo(() => ({
        beforeConnect,
        modelLeftAttribute: "x",
        modelTopAttribute: "y"
    }), [beforeConnect]);

    // Export DMN 1.3 XML + DMNDI download
    const handleExportDmnXml = useCallback(() => {
        if (!surface?.model) return;
        const json = surface.model.exportData();
        const exportName = diagramName.trim() || DEFAULT_DMN_NAME;
        const filename = toDmnFilename(exportName);
        const xml = exportDmnXml(json, { name: exportName });
        const blob = new Blob([xml], { type: "application/xml;charset=utf-8" });
        const href = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = href;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(href);
        showToast(`Exported DMN 1.3 XML (${filename})`);
    }, [surface, diagramName, showToast]);

    // Import DMN 1.3 XML + DMNDI file
    const handleImportDmnXml = useCallback((e) => {
        const file = e.target.files?.[0];
        if (!file || !surface?.model) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = parseDmnXml(String(reader.result || ""));
                surface.model.clear();
                surface.model.load({ data: parsed });
                setDiagramName(parsed.name || file.name.replace(/\.(dmn|xml)$/i, "") || DEFAULT_DMN_NAME);
                setActiveView("drd");
                setSelectedVertex(null);
                setTimeout(() => surface.zoomToFit(), 50);
                showToast(`Imported ${file.name} (${parsed.nodes.length} elements)`);
            } catch (err) {
                showToast(`Import failed: ${err.message}`);
            }
        };
        reader.readAsText(file);
        e.target.value = "";
    }, [surface, showToast]);

    const handleDecisionTableChange = useCallback((nextTable) => {
        if (!surface?.model || !activeDecisionObj) return;
        surface.model.updateNode(activeDecisionObj, { decisionTable: nextTable });
        bumpRevision();
    }, [surface, activeDecisionObj, bumpRevision]);

    const handleLiteralExpressionChange = useCallback((nextExpr) => {
        if (!surface?.model || !activeDecisionObj) return;
        surface.model.updateNode(activeDecisionObj, { literalExpression: nextExpr });
        bumpRevision();
    }, [surface, activeDecisionObj, bumpRevision]);

    const handleSimInputChange = useCallback((nodeId, nextVal) => {
        if (!surface?.model) return;
        const node = surface.model.getNode(nodeId);
        if (!node) return;
        surface.model.updateNode(node, { testValue: nextVal });
        bumpRevision();
    }, [surface, bumpRevision]);

    const paletteDataGenerator = useCallback((el) => {
        if (el?.getAttribute("data-vjs-type") === DECISION) {
            return { decisionTable: createDefaultDecisionTable("New Decision") };
        }
        return {};
    }, []);

    return (
        <div className="vjs-dmn-shell">
            {/* Top Workspace Header + View Tabs */}
            <header className="vjs-dmn-topbar">
                <div className="vjs-dmn-brand">
                    <span className="vjs-dmn-brand-badge">DMN 1.3</span>
                    <input
                        type="text"
                        className="vjs-dmn-brand-title-input"
                        value={diagramName}
                        onChange={(e) => setDiagramName(e.target.value)}
                        aria-label="Diagram name"
                        title="Diagram name (used for DMN XML export)"
                    />
                </div>

                <nav className="vjs-dmn-tabs" aria-label="DMN views">
                    <button
                        type="button"
                        className={`vjs-dmn-tab ${activeView === "drd" ? "is-active" : ""}`}
                        onClick={() => setActiveView("drd")}
                    >
                        DRD Canvas
                    </button>
                    {decisionNodes
                        .filter((d) => d.logicType === LOGIC_DECISION_TABLE || d.logicType === LOGIC_LITERAL_EXPRESSION)
                        .map((d) => (
                            <button
                                key={d.id}
                                type="button"
                                className={`vjs-dmn-tab ${activeView === d.id ? "is-active" : ""}`}
                                onClick={() => setActiveView(d.id)}
                                title={`Open ${d.logicType === LOGIC_DECISION_TABLE ? "Decision Table" : "Literal Expression"} for ${d.label}`}
                            >
                                <span className={`vjs-dmn-tab-dot ${d.logicType === LOGIC_DECISION_TABLE ? "is-table" : "is-expr"}`} />
                                {d.label}
                            </button>
                        ))}
                </nav>

                <div className="vjs-dmn-topbar-actions">
                    <button
                        type="button"
                        className={`vjs-dmn-btn ${simulationActive ? "is-sim-active" : ""}`}
                        onClick={() => setSimulationActive((s) => !s)}
                        title="Toggle live decision evaluation"
                    >
                        <span className="vjs-dmn-sim-indicator" />
                        {simulationActive ? "Simulating" : "Simulate"}
                    </button>

                    <button
                        type="button"
                        className="vjs-dmn-btn"
                        onClick={() => fileInputRef.current?.click()}
                        title="Import DMN 1.3 XML (.dmn)"
                    >
                        Import .dmn
                    </button>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".dmn,.xml"
                        style={{ display: "none" }}
                        onChange={handleImportDmnXml}
                    />

                    <button
                        type="button"
                        className="vjs-dmn-btn is-primary"
                        onClick={handleExportDmnXml}
                        title="Export DMN 1.3 XML + DMNDI (.dmn)"
                    >
                        Export .dmn
                    </button>
                </div>
            </header>

            {/* Main Workspace Body */}
            <div className="vjs-dmn-body">
                {/* DRD View (kept mounted so Surface pan/zoom/selection persist across tab switches) */}
                <div className={`vjs-dmn-drd-layout ${activeView !== "drd" ? "is-hidden" : ""}`}>
                    <aside className="vjs-dmn-palette">
                        <ShapePaletteComponent showLabels={true} layout="list" dataGenerator={paletteDataGenerator} />
                    </aside>

                    <div className="vjs-dmn-canvas">
                        <SurfaceComponent
                            options={diagramOptions}
                            url={url}
                            data={data}
                            modelOptions={modelOptions}
                        >
                            <ControlsComponent />
                            <ExportControlsComponent imageOptions={{ dimensions: imageDimensions }} />
                            <MiniviewComponent />
                        </SurfaceComponent>

                        {/* Floating Context Pad for selected DRD vertex */}
                        {activeView === "drd" && (
                            <DmnContextPad
                                surface={surface}
                                selectedVertex={selectedVertex}
                                modelRevision={modelRevision}
                                onOpenLogic={openLogicView}
                                onEditLabel={handleEditLabel}
                                onAfterMutate={bumpRevision}
                            />
                        )}

                        {/* Live Simulation Tray */}
                        {simulationActive && (
                            <div className="vjs-dmn-sim-tray">
                                <div className="vjs-dmn-sim-tray-section">
                                    <div className="vjs-dmn-sim-tray-heading">Inputs</div>
                                    <div className="vjs-dmn-sim-inputs">
                                        {inputNodes.map((inp) => (
                                            <label key={inp.id} className="vjs-dmn-sim-input-chip">
                                                <span>{inp.label}</span>
                                                {inp.dataType === "boolean" ? (
                                                    <select
                                                        value={String(inp.testValue ?? "false")}
                                                        onChange={(e) => handleSimInputChange(inp.id, e.target.value === "true")}
                                                    >
                                                        <option value="true">true</option>
                                                        <option value="false">false</option>
                                                    </select>
                                                ) : (
                                                    <input
                                                        type={inp.dataType === "number" ? "number" : inp.dataType === "date" ? "date" : "text"}
                                                        value={inp.testValue ?? ""}
                                                        onChange={(e) => handleSimInputChange(inp.id, e.target.value)}
                                                    />
                                                )}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="vjs-dmn-sim-tray-divider" />

                                <div className="vjs-dmn-sim-tray-section">
                                    <div className="vjs-dmn-sim-tray-heading">Live Decision Outputs</div>
                                    <div className="vjs-dmn-sim-outputs">
                                        {decisionNodes.map((dec) => {
                                            const res = evaluationResults[dec.id];
                                            const val = res?.value;
                                            const display = val === undefined
                                                ? "—"
                                                : typeof val === "object"
                                                    ? JSON.stringify(val)
                                                    : String(val);
                                            return (
                                                <button
                                                    key={dec.id}
                                                    type="button"
                                                    className="vjs-dmn-sim-output-chip"
                                                    onClick={() => openLogicView(dec.id)}
                                                    title="Click to inspect decision logic"
                                                >
                                                    <span className="vjs-dmn-sim-output-name">{dec.label}</span>
                                                    <strong className="vjs-dmn-sim-output-val">{display}</strong>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <aside className="vjs-dmn-rhs">
                        <DmnInspector
                            surface={surface}
                            simulationActive={simulationActive}
                            evaluationResults={evaluationResults}
                            onOpenLogic={openLogicView}
                            onModelMutated={bumpRevision}
                        />
                    </aside>
                </div>

                {/* Drill-down Decision Table View */}
                {activeView !== "drd" && activeDecisionObj?.data?.logicType === LOGIC_DECISION_TABLE && (
                    <DecisionTableEditor
                        decisionNode={activeDecisionObj}
                        upstreamVariables={upstreamVariables}
                        onChange={handleDecisionTableChange}
                        onBackToDrd={() => setActiveView("drd")}
                        simulationActive={simulationActive}
                        evaluationResult={evaluationResults[activeDecisionObj.id]}
                    />
                )}

                {/* Drill-down Literal Expression View */}
                {activeView !== "drd" && activeDecisionObj?.data?.logicType === LOGIC_LITERAL_EXPRESSION && (
                    <LiteralExpressionEditor
                        decisionNode={activeDecisionObj}
                        upstreamVariables={upstreamVariables}
                        onChange={handleLiteralExpressionChange}
                        onBackToDrd={() => setActiveView("drd")}
                        simulationActive={simulationActive}
                        evaluationResult={evaluationResults[activeDecisionObj.id]}
                    />
                )}
            </div>

            {toast && <div className="vjs-dmn-toast">{toast}</div>}
        </div>
    );
}

export default function App({ url, data }) {
    return (
        <SurfaceProvider>
            <DmnWorkspace url={url} data={data} />
        </SurfaceProvider>
    );
}
