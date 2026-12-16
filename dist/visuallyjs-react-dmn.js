import ft, { useState as xe, useCallback as oe, useEffect as ut, useRef as He, useMemo as me } from "react";
import { InspectorComponent as gt, EdgeTypePickerComponent as bt, ColorPickerComponent as Te, SurfaceProvider as vt, useSurface as xt, ShapePaletteComponent as yt, SurfaceComponent as jt, ControlsComponent as Nt, ExportControlsComponent as Et, MiniviewComponent as wt } from "@visuallyjs/browser-ui-react";
import { ELEMENT_RECT as ye, ELEMENT_PATH as je, DotOverlay as Tt, OpenArrowOverlay as Rt, PlainArrowOverlay as Dt, EVENT_ZOOM as Ve, EVENT_PAN as Be, EVENT_DRAG as Je, Edge as Ct, Group as _t, Node as kt, EVENT_DATA_LOAD_START as Qe, EVENT_DATA_LOAD_END as Ze, EVENT_NODE_ADDED as et, EVENT_NODE_UPDATED as tt, EVENT_NODE_REMOVED as nt, EVENT_GROUP_ADDED as st, EVENT_GROUP_UPDATED as it, EVENT_GROUP_REMOVED as ot, EVENT_EDGE_ADDED as rt, EVENT_EDGE_REMOVED as at, CONNECTOR_TYPE_ORTHOGONAL as At } from "@visuallyjs/browser-ui";
var qe = { exports: {} }, Ae = {};
var lt;
function Lt() {
  if (lt) return Ae;
  lt = 1;
  var t = /* @__PURE__ */ Symbol.for("react.transitional.element"), r = /* @__PURE__ */ Symbol.for("react.fragment");
  function n(C, g, E) {
    var T = null;
    if (E !== void 0 && (T = "" + E), g.key !== void 0 && (T = "" + g.key), "key" in g) {
      E = {};
      for (var d in g)
        d !== "key" && (E[d] = g[d]);
    } else E = g;
    return g = E.ref, {
      $$typeof: t,
      type: C,
      key: T,
      ref: g !== void 0 ? g : null,
      props: E
    };
  }
  return Ae.Fragment = r, Ae.jsx = n, Ae.jsxs = n, Ae;
}
var Le = {};
var dt;
function $t() {
  return dt || (dt = 1, process.env.NODE_ENV !== "production" && (function() {
    function t(o) {
      if (o == null) return null;
      if (typeof o == "function")
        return o.$$typeof === f ? null : o.displayName || o.name || null;
      if (typeof o == "string") return o;
      switch (o) {
        case a:
          return "Fragment";
        case b:
          return "Profiler";
        case u:
          return "StrictMode";
        case k:
          return "Suspense";
        case A:
          return "SuspenseList";
        case U:
          return "Activity";
        case W:
          return "ViewTransition";
      }
      if (typeof o == "object")
        switch (typeof o.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), o.$$typeof) {
          case h:
            return "Portal";
          case m:
            return o.displayName || "Context";
          case v:
            return (o._context.displayName || "Context") + ".Consumer";
          case L:
            var _ = o.render;
            return o = o.displayName, o || (o = _.displayName || _.name || "", o = o !== "" ? "ForwardRef(" + o + ")" : "ForwardRef"), o;
          case F:
            return _ = o.displayName || null, _ !== null ? _ : t(o.type) || "Memo";
          case P:
            _ = o._payload, o = o._init;
            try {
              return t(o(_));
            } catch {
            }
        }
      return null;
    }
    function r(o) {
      return "" + o;
    }
    function n(o) {
      try {
        r(o);
        var _ = !1;
      } catch {
        _ = !0;
      }
      if (_) {
        _ = console;
        var M = _.error, V = typeof Symbol == "function" && Symbol.toStringTag && o[Symbol.toStringTag] || o.constructor.name || "Object";
        return M.call(
          _,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          V
        ), r(o);
      }
    }
    function C(o) {
      if (o === a) return "<>";
      if (typeof o == "object" && o !== null && o.$$typeof === P)
        return "<...>";
      try {
        var _ = t(o);
        return _ ? "<" + _ + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function g() {
      var o = R.A;
      return o === null ? null : o.getOwner();
    }
    function E() {
      return Error("react-stack-top-frame");
    }
    function T(o) {
      if (j.call(o, "key")) {
        var _ = Object.getOwnPropertyDescriptor(o, "key").get;
        if (_ && _.isReactWarning) return !1;
      }
      return o.key !== void 0;
    }
    function d(o, _) {
      function M() {
        X || (X = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          _
        ));
      }
      M.isReactWarning = !0, Object.defineProperty(o, "key", {
        get: M,
        configurable: !0
      });
    }
    function l() {
      var o = t(this.type);
      return ae[o] || (ae[o] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), o = this.props.ref, o !== void 0 ? o : null;
    }
    function c(o, _, M, V, Q, ie) {
      var G = M.ref;
      return o = {
        $$typeof: i,
        type: o,
        key: _,
        props: M,
        _owner: V
      }, (G !== void 0 ? G : null) !== null ? Object.defineProperty(o, "ref", {
        enumerable: !1,
        get: l
      }) : Object.defineProperty(o, "ref", { enumerable: !1, value: null }), o._store = {}, Object.defineProperty(o._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(o, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(o, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: Q
      }), Object.defineProperty(o, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: ie
      }), Object.freeze && (Object.freeze(o.props), Object.freeze(o)), o;
    }
    function y(o, _, M, V, Q, ie) {
      var G = _.children;
      if (G !== void 0)
        if (V)
          if (w(G)) {
            for (V = 0; V < G.length; V++)
              p(G[V]);
            Object.freeze && Object.freeze(G);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else p(G);
      if (j.call(_, "key")) {
        G = t(o);
        var z = Object.keys(_).filter(function(q) {
          return q !== "key";
        });
        V = 0 < z.length ? "{key: someKey, " + z.join(": ..., ") + ": ...}" : "{key: someKey}", $[G + V] || (z = 0 < z.length ? "{" + z.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          V,
          G,
          z,
          G
        ), $[G + V] = !0);
      }
      if (G = null, M !== void 0 && (n(M), G = "" + M), T(_) && (n(_.key), G = "" + _.key), "key" in _) {
        M = {};
        for (var H in _)
          H !== "key" && (M[H] = _[H]);
      } else M = _;
      return G && d(
        M,
        typeof o == "function" ? o.displayName || o.name || "Unknown" : o
      ), c(
        o,
        G,
        M,
        g(),
        Q,
        ie
      );
    }
    function p(o) {
      D(o) ? o._store && (o._store.validated = 1) : typeof o == "object" && o !== null && o.$$typeof === P && (o._payload.status === "fulfilled" ? D(o._payload.value) && o._payload.value._store && (o._payload.value._store.validated = 1) : o._store && (o._store.validated = 1));
    }
    function D(o) {
      return typeof o == "object" && o !== null && o.$$typeof === i;
    }
    var s = ft, i = /* @__PURE__ */ Symbol.for("react.transitional.element"), h = /* @__PURE__ */ Symbol.for("react.portal"), a = /* @__PURE__ */ Symbol.for("react.fragment"), u = /* @__PURE__ */ Symbol.for("react.strict_mode"), b = /* @__PURE__ */ Symbol.for("react.profiler"), v = /* @__PURE__ */ Symbol.for("react.consumer"), m = /* @__PURE__ */ Symbol.for("react.context"), L = /* @__PURE__ */ Symbol.for("react.forward_ref"), k = /* @__PURE__ */ Symbol.for("react.suspense"), A = /* @__PURE__ */ Symbol.for("react.suspense_list"), F = /* @__PURE__ */ Symbol.for("react.memo"), P = /* @__PURE__ */ Symbol.for("react.lazy"), U = /* @__PURE__ */ Symbol.for("react.activity"), W = /* @__PURE__ */ Symbol.for("react.view_transition"), f = /* @__PURE__ */ Symbol.for("react.client.reference"), R = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, j = Object.prototype.hasOwnProperty, w = Array.isArray, S = console.createTask ? console.createTask : function() {
      return null;
    };
    s = {
      react_stack_bottom_frame: function(o) {
        return o();
      }
    };
    var X, ae = {}, ge = s.react_stack_bottom_frame.bind(
      s,
      E
    )(), x = S(C(E)), $ = {};
    Le.Fragment = a, Le.jsx = function(o, _, M) {
      var V = 1e4 > R.recentlyCreatedOwnerStacks++;
      if (V) {
        var Q = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var ie = Error("react-stack-top-frame");
        Error.stackTraceLimit = Q;
      } else ie = ge;
      return y(
        o,
        _,
        M,
        !1,
        ie,
        V ? S(C(o)) : x
      );
    }, Le.jsxs = function(o, _, M) {
      var V = 1e4 > R.recentlyCreatedOwnerStacks++;
      if (V) {
        var Q = Error.stackTraceLimit;
        Error.stackTraceLimit = 10;
        var ie = Error("react-stack-top-frame");
        Error.stackTraceLimit = Q;
      } else ie = ge;
      return y(
        o,
        _,
        M,
        !0,
        ie,
        V ? S(C(o)) : x
      );
    };
  })()), Le;
}
var ct;
function Mt() {
  return ct || (ct = 1, process.env.NODE_ENV === "production" ? qe.exports = Lt() : qe.exports = $t()), qe.exports;
}
var e = Mt();
const I = "decision", K = "inputData", Z = "bkm", ee = "knowledgeSource", te = "decisionService", J = "textAnnotation", Ne = "group", Me = "Decision Requirements Diagram", Ot = "http://visuallyjs.com/schema/dmn/1.3", ce = {
  [I]: {
    width: 180,
    height: 80,
    label: "New Decision",
    logicType: "decisionTable",
    fill: "#ffffff",
    outline: "#4f46e5",
    color: "#0f172a"
  },
  [K]: {
    width: 160,
    height: 54,
    label: "Input Data",
    dataType: "string",
    testValue: "",
    fill: "#ecfdf5",
    outline: "#059669",
    color: "#064e3b"
  },
  [Z]: {
    width: 170,
    height: 64,
    label: "Business Knowledge",
    expression: "",
    fill: "#f5f3ff",
    outline: "#7c3aed",
    color: "#2e1065"
  },
  [ee]: {
    width: 160,
    height: 72,
    label: "Knowledge Source",
    authorityType: "Policy",
    fill: "#fffbeb",
    outline: "#d97706",
    color: "#78350f"
  },
  [te]: {
    width: 320,
    height: 260,
    label: "Decision Service",
    dividerRatio: 0.5,
    fill: "rgba(241, 245, 249, 0.55)",
    outline: "#0f766e",
    color: "#0f172a"
  },
  [J]: {
    width: 170,
    height: 64,
    label: "Add annotation...",
    fill: "rgba(248, 250, 252, 0.85)",
    outline: "#64748b",
    color: "#334155"
  },
  [Ne]: {
    width: 260,
    height: 180,
    label: "Group",
    fill: "rgba(248, 250, 252, 0.35)",
    outline: "#64748b",
    color: "#334155"
  }
}, Y = "decisionTable", se = "literalExpression", Ge = "none", St = [
  { id: Y, label: "Decision Table" },
  { id: se, label: "Literal Expression" },
  { id: Ge, label: "None (Placeholder)" }
], Ye = [
  { code: "U", name: "UNIQUE", label: "Unique (U)", description: "No overlap is possible; all rules are disjoint. Only a single rule can match." },
  { code: "F", name: "FIRST", label: "First (F)", description: "Multiple rules can match; the first matching rule in row order wins." },
  { code: "P", name: "PRIORITY", label: "Priority (P)", description: "Multiple rules can match; the output with highest priority wins." },
  { code: "A", name: "ANY", label: "Any (A)", description: "Multiple rules may match only if they all produce the same output." },
  { code: "R", name: "RULE ORDER", label: "Rule Order (R)", description: "Returns all matching outputs in rule order." },
  { code: "C", name: "COLLECT", label: "Collect (C)", description: "Returns a list of all matching rule outputs." },
  { code: "C+", name: "COLLECT_SUM", label: "Collect Sum (C+)", aggregation: "SUM", description: "Sums all numeric outputs from matching rules." },
  { code: "C<", name: "COLLECT_MIN", label: "Collect Min (C<)", aggregation: "MIN", description: "Minimum numeric output among matching rules." },
  { code: "C>", name: "COLLECT_MAX", label: "Collect Max (C>)", aggregation: "MAX", description: "Maximum numeric output among matching rules." },
  { code: "C#", name: "COLLECT_COUNT", label: "Collect Count (C#)", aggregation: "COUNT", description: "Count of matching rules." }
], pe = "informationRequirement", _e = "knowledgeRequirement", ue = "authorityRequirement", Oe = "association", Fe = [
  "string",
  "number",
  "boolean",
  "date"
];
function pt(t, r) {
  return !t || !r ? null : t === J && r !== J || r === J && t !== J ? Oe : (t === K || t === I) && r === I ? pe : (t === Z || t === te) && (r === I || r === Z) ? _e : t === ee && (r === I || r === Z || r === ee || r === te) || (t === K || t === I) && r === ee ? ue : null;
}
function Se(t = "Decision") {
  const r = B(t) || "result";
  return {
    hitPolicy: "UNIQUE",
    aggregation: null,
    inputs: [
      {
        id: `in_${Date.now()}_1`,
        isPlaceholder: !0,
        label: "Input 1",
        expression: "input1",
        typeRef: "string"
      }
    ],
    outputs: [
      {
        id: `out_${Date.now()}_1`,
        label: t,
        name: r,
        typeRef: "string"
      }
    ],
    rules: [
      {
        id: `rule_${Date.now()}_1`,
        inputEntries: ["-"],
        outputEntries: ['""'],
        annotation: ""
      }
    ]
  };
}
function Ke(t = "Decision") {
  return {
    variableName: B(t) || "result",
    typeRef: "string",
    text: ""
  };
}
function B(t = "") {
  return t.replace(/[^a-zA-Z0-9]+(.)/g, (r, n) => n.toUpperCase()).replace(/^[A-Z]/, (r) => r.toLowerCase()).replace(/[^a-zA-Z0-9_]/g, "");
}
function ht(t, r) {
  const n = t?.sourceNodeId && r ? r.get(t.sourceNodeId) : null;
  if (!n)
    return {
      label: t?.label || "",
      expression: t?.expression || B(t?.label || ""),
      typeRef: t?.typeRef || "string",
      linked: !1
    };
  const C = n.data || n, g = C.label || t.label || n.id, E = C.variableName || C.literalExpression?.variableName || C.decisionTable?.outputs?.[0]?.name || B(g) || t.expression || "", T = C.dataType || C.literalExpression?.typeRef || C.decisionTable?.outputs?.[0]?.typeRef || t.typeRef || "string";
  return { label: g, expression: E, typeRef: T, linked: !0 };
}
const he = () => ({
  stroke: "currentColor",
  fill: "none",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
}), It = {
  id: Y,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 3, width: 20, height: 18, rx: 2 } },
    { tag: ye, atts: { x: 2, y: 3, width: 20, height: 5, rx: 1, fill: "currentColor", stroke: "none" } },
    { tag: je, atts: { d: "M 9 8 L 9 21 M 2 14 L 22 14" } }
  ]
}, Pt = {
  id: se,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 3, width: 20, height: 18, rx: 2 } },
    { tag: je, atts: { d: "M 6 9 L 11 9 M 6 13 L 18 13 M 6 17 L 14 17" } }
  ]
}, Ut = {
  id: I,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 5, width: 20, height: 14, rx: 2 } }
  ]
}, qt = {
  id: K,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 6, width: 20, height: 12, rx: 6 } }
  ]
}, Vt = {
  id: Z,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: je, atts: { d: "M 7 5 L 22 5 L 22 14 L 17 19 L 2 19 L 2 10 Z" } }
  ]
}, Bt = {
  id: ee,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: je, atts: { d: "M 3 4 L 21 4 L 21 17 C 16 14, 12 22, 3 19 Z" } }
  ]
}, Ft = {
  id: J,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: je, atts: { d: "M 10 4 L 4 4 L 4 20 L 10 20" } },
    { tag: je, atts: { d: "M 9 9 L 20 9 M 9 13 L 18 13 M 9 17 L 15 17", "stroke-width": 1.6 } }
  ]
}, Gt = {
  id: te,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 3, width: 20, height: 18, rx: 4 } },
    { tag: je, atts: { d: "M 2 12 L 22 12", "stroke-dasharray": "3 2" } }
  ]
}, Wt = {
  id: Ne,
  viewBox: { x: 0, y: 0, width: 24, height: 24 },
  atts: he(),
  shapes: [
    { tag: ye, atts: { x: 2, y: 4, width: 20, height: 16, rx: 4, "stroke-dasharray": "5 3 1 3" } }
  ]
}, Yt = [
  It,
  Pt,
  Ut,
  qt,
  Vt,
  Bt,
  Gt,
  Ft,
  Wt
];
function ve(t) {
  const { width: r, height: n, ...C } = ce[t];
  return { initialSize: { width: r, height: n }, payload: C };
}
const zt = {
  id: "dmn",
  name: "DMN 1.3",
  icons: Yt,
  shapes: [
    {
      type: I,
      label: "Decision",
      group: "Elements",
      description: "Determines an output value using a Decision Table or Literal Expression",
      ...ve(I),
      template: `<g class="vjs-dmn-shape-decision">
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="6" ry="6" data-vjs-perimeter="true"/>
                <rect x="0" y="0" width="{{width}}" height="5" rx="3" fill="{{outline || '#4f46e5'}}" stroke="none"/>
                <g class="vjs-dmn-logic-badge" data-dmn-open-logic="true" transform="translate(8, 11)">
                    <rect x="-2" y="-2" width="22" height="22" rx="4" fill="#eef2ff" stroke="none"/>
                </g>
                <vjs-include-icon key="logicType" x="0.06" y="0.16" size="0.22"/>
            </g>`
    },
    {
      type: K,
      label: "Input Data",
      group: "Elements",
      description: "Information used as input by one or more Decisions",
      ...ve(K),
      template: `<g class="vjs-dmn-shape-input">
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="{{height / 2}}" ry="{{height / 2}}" data-vjs-perimeter="true"/>
            </g>`
    },
    {
      type: Z,
      label: "Business Knowledge",
      group: "Elements",
      description: "Encapsulated reusable business logic or function (BKM)",
      ...ve(Z),
      template: `<g class="vjs-dmn-shape-bkm">
                <polygon points="16,0 {{width}},0 {{width}},{{height - 16}} {{width - 16}},{{height}} 0,{{height}} 0,16" stroke-linejoin="round" data-vjs-perimeter="true"/>
            </g>`
    },
    {
      type: ee,
      label: "Knowledge Source",
      group: "Elements",
      description: "An authority such as a policy, regulation, or domain expert",
      ...ve(ee),
      template: `<g class="vjs-dmn-shape-ks">
                <path d="M 0 0 L {{width}} 0 L {{width}} {{height - 12}} C {{width * 0.72}} {{height - 24}}, {{width * 0.28}} {{height + 4}}, 0 {{height - 10}} Z" stroke-linejoin="round" data-vjs-perimeter="true"/>
            </g>`
    },
    {
      type: te,
      label: "Decision Service",
      group: "Elements",
      objectType: "Group",
      description: "Reusable service exposing Output Decisions (top) and Encapsulated Decisions (bottom)",
      labelPosition: "top",
      ...ve(te),
      template: `<g class="vjs-dmn-shape-service">
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="14" ry="14" data-vjs-perimeter="true"/>
                <line x1="0" y1="{{height * (dividerRatio || 0.5)}}" x2="{{width}}" y2="{{height * (dividerRatio || 0.5)}}" stroke="{{outline || '#0f766e'}}" stroke-width="1.5" stroke-dasharray="6 4"/>
                <text x="12" y="18" font-size="10" font-weight="600" fill="#0f766e" stroke="none">Output Decisions</text>
                <text x="12" y="{{height * (dividerRatio || 0.5) + 16}}" font-size="10" font-weight="600" fill="#64748b" stroke="none">Encapsulated Decisions</text>
                <g data-vjs-group-content="true"></g>
            </g>`
    },
    {
      type: J,
      label: "Text Annotation",
      group: "Artifacts",
      description: "Descriptive note attached to DRD elements",
      ...ve(J),
      template: `<g class="vjs-dmn-shape-annotation">
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="3" fill="{{fill || 'rgba(248,250,252,0.85)'}}" stroke="none" data-vjs-perimeter="true"/>
                <path d="M 16 1 L 1 1 L 1 {{height - 1}} L 16 {{height - 1}}" fill="none" stroke="{{outline || '#64748b'}}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>`
    },
    {
      type: Ne,
      label: "Group",
      group: "Artifacts",
      description: "Visual dash-dot grouping artifact (DMN 1.3+)",
      labelPosition: "top",
      ...ve(Ne),
      template: `<g class="vjs-dmn-shape-group" pointer-events="none">
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="12" ry="12" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 6 2 6" pointer-events="none" data-vjs-perimeter="true"/>
                <rect x="0" y="0" width="{{width}}" height="{{height}}" rx="12" ry="12" stroke-width="14" stroke="transparent" fill="none" pointer-events="stroke"/>
            </g>`
    }
  ]
};
function Xt(t = 12, r = 10, n = 5) {
  return [
    {
      property: "type",
      mappings: {
        [pe]: {
          stroke: "#334155",
          strokeWidth: 1.75,
          targetMarker: {
            type: Dt.type,
            options: {
              location: 1,
              width: t,
              length: r
            }
          }
        },
        [_e]: {
          stroke: "#6d28d9",
          strokeWidth: 1.75,
          dashArray: "6 4",
          targetMarker: {
            type: Rt.type,
            options: {
              location: 1,
              width: t,
              length: r
            }
          }
        },
        [ue]: {
          stroke: "#b45309",
          strokeWidth: 1.75,
          dashArray: "6 4",
          targetMarker: {
            type: Tt.type,
            options: {
              location: 1,
              radius: n,
              hollow: !1
            }
          }
        },
        [Oe]: {
          stroke: "#64748b",
          strokeWidth: 1.5,
          dashArray: "2 4"
        }
      }
    }
  ];
}
function Ce(t) {
  if (t == null) return;
  if (typeof t == "number" || typeof t == "boolean") return t;
  const r = String(t).trim();
  if (r === "") return "";
  if (r === "true") return !0;
  if (r === "false") return !1;
  if (r === "null") return null;
  if (r.startsWith('"') && r.endsWith('"') || r.startsWith("'") && r.endsWith("'"))
    return r.slice(1, -1);
  const n = Number(r);
  return Number.isNaN(n) ? r : n;
}
function Kt(t) {
  const r = [];
  let n = "", C = !1, g = "", E = 0;
  for (let T = 0; T < t.length; T++) {
    const d = t[T];
    C ? (n += d, d === g && t[T - 1] !== "\\" && (C = !1)) : d === '"' || d === "'" ? (C = !0, g = d, n += d) : d === "(" || d === "[" ? (E++, n += d) : d === ")" || d === "]" ? (E = Math.max(0, E - 1), n += d) : d === "," && E === 0 ? (r.push(n.trim()), n = "") : n += d;
  }
  return n.trim() !== "" && r.push(n.trim()), r;
}
const Ht = /^\d{4}-\d{2}-\d{2}$/;
function $e(t) {
  if (t === "" || t === null || t === void 0) return NaN;
  if (typeof t == "number") return t;
  const r = String(t).trim();
  return r === "" ? NaN : Ht.test(r) ? Date.parse(`${r}T00:00:00Z`) : Number(r);
}
function Jt(t) {
  const r = [], n = t.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, (E) => `__VJS_STR_${r.push(E) - 1}__`);
  let C = n.replace(/\bif\b/g, "(").replace(/\bthen\b/g, " ? ").replace(/\belse\b/g, " : ").replace(/\band\b/g, " && ").replace(/\bor\b/g, " || ").replace(new RegExp("(?<![<>!=])=(?!=)", "g"), " === ");
  const g = (n.match(/\bif\b/g) || []).length;
  for (let E = 0; E < g; E++)
    C += ")";
  return C.replace(/__VJS_STR_(\d+)__/g, (E, T) => r[Number(T)]);
}
function ze(t, r) {
  if (t == null) return !0;
  const n = String(t).trim();
  if (n === "" || n === "-") return !0;
  const C = n.match(/^not\s*\((.+)\)$/i);
  if (C)
    return !ze(C[1], r);
  const g = Kt(n);
  if (g.length > 1)
    return g.some((c) => ze(c, r));
  const E = n.match(/^([[(])\s*(-?\d+(?:\.\d+)?|\d{4}-\d{2}-\d{2})\s*\.\.\s*(-?\d+(?:\.\d+)?|\d{4}-\d{2}-\d{2})\s*([\])])$/);
  if (E) {
    const c = $e(r);
    if (Number.isNaN(c)) return !1;
    const [, y, p, D, s] = E, i = $e(p), h = $e(D);
    if (Number.isNaN(i) || Number.isNaN(h)) return !1;
    const a = y === "[" ? c >= i : c > i, u = s === "]" ? c <= h : c < h;
    return a && u;
  }
  const T = n.match(/^(<=|>=|<|>|!=)\s*(.+)$/);
  if (T) {
    const [, c, y] = T, p = Ce(y), D = Ce(r);
    if (c === "!=") return D !== p;
    const s = $e(D), i = $e(p);
    if (Number.isNaN(s) || Number.isNaN(i)) return !1;
    if (c === "<=") return s <= i;
    if (c === ">=") return s >= i;
    if (c === "<") return s < i;
    if (c === ">") return s > i;
  }
  const d = Ce(n), l = Ce(r);
  return d === l;
}
function Xe(t, r = {}) {
  if (!t || !String(t).trim()) return;
  const n = String(t).trim();
  if (Object.prototype.hasOwnProperty.call(r, n))
    return r[n];
  if (/^(".*"|'.*'|-?\d+(?:\.\d+)?|true|false|null)$/.test(n))
    return Ce(n);
  try {
    const C = Jt(n), g = Object.keys(r).filter((d) => /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(d)), E = g.map((d) => r[d]);
    return new Function(...g, `"use strict"; return (${C});`)(...E);
  } catch {
    return Ce(n);
  }
}
function Qt(t, r, n = null) {
  if (!t || !Array.isArray(t.rules))
    return { value: void 0, matchedRuleIds: [], outputs: {} };
  const C = (t.inputs || []).map((s) => {
    const i = ht(s, n);
    return Xe(i.expression, r);
  }), g = [];
  for (const s of t.rules) {
    const i = s.inputEntries || [];
    (t.inputs || []).every(
      (a, u) => ze(i[u], C[u])
    ) && g.push(s);
  }
  const E = g.map((s) => s.id);
  if (g.length === 0)
    return { value: void 0, matchedRuleIds: [], outputs: {} };
  const T = t.hitPolicy || "UNIQUE", d = t.outputs || [], l = (s) => {
    const i = {};
    return d.forEach((h, a) => {
      const u = h.name || B(h.label) || `output${a + 1}`;
      i[u] = Xe(s.outputEntries?.[a], r);
    }), i;
  };
  if (T === "COLLECT_COUNT")
    return { value: g.length, matchedRuleIds: E, outputs: { count: g.length } };
  if (T.startsWith("COLLECT") || T === "RULE ORDER") {
    const s = g.map(l), i = d[0]?.name || B(d[0]?.label) || "output1", h = s.map((a) => a[i]);
    if (T === "COLLECT_SUM") {
      const a = h.reduce((u, b) => u + (Number(b) || 0), 0);
      return { value: a, matchedRuleIds: E, outputs: { [i]: a } };
    }
    if (T === "COLLECT_MIN") {
      const a = h.map(Number).filter((b) => !Number.isNaN(b)), u = a.length > 0 ? Math.min(...a) : void 0;
      return { value: u, matchedRuleIds: E, outputs: { [i]: u } };
    }
    if (T === "COLLECT_MAX") {
      const a = h.map(Number).filter((b) => !Number.isNaN(b)), u = a.length > 0 ? Math.max(...a) : void 0;
      return { value: u, matchedRuleIds: E, outputs: { [i]: u } };
    }
    return { value: h, matchedRuleIds: E, outputs: { [i]: h } };
  }
  const c = l(g[0]), y = d[0]?.name || B(d[0]?.label) || "output1", p = d.length === 1 ? c[y] : c;
  let D = null;
  if (T === "UNIQUE" && g.length > 1)
    D = `Hit policy UNIQUE violated: ${g.length} rules matched`;
  else if (T === "ANY" && g.length > 1) {
    const s = JSON.stringify(c);
    g.slice(1).every((h) => JSON.stringify(l(h)) === s) || (D = "Hit policy ANY violated: matched rules produced conflicting outputs");
  }
  return {
    value: p,
    matchedRuleIds: E,
    outputs: c,
    warning: D
  };
}
function Zt(t = [], r = []) {
  const n = new Map(t.map((d) => [d.id, d])), C = new Map(t.map((d) => [d.id, []]));
  for (const d of r) {
    const l = d.data?.type || d.type;
    (l === pe || !l) && C.has(d.target) && C.get(d.target).push(d.source);
  }
  const g = {}, E = /* @__PURE__ */ new Set();
  function T(d) {
    if (g[d]) return g[d];
    if (E.has(d)) return { value: void 0, matchedRuleIds: [], outputs: {} };
    E.add(d);
    const l = n.get(d);
    if (!l) return { value: void 0, matchedRuleIds: [], outputs: {} };
    if (l.type === K) {
      const c = en(l.testValue, l.dataType), y = l.variableName || B(l.label);
      return g[d] = {
        value: c,
        matchedRuleIds: [],
        outputs: { [y]: c }
      }, E.delete(d), g[d];
    }
    if (l.type === I) {
      const c = {};
      for (const p of C.get(d) || []) {
        const D = n.get(p), s = T(p);
        if (D) {
          const i = D.variableName || B(D.label);
          i && (c[i] = s.value), D.label && (c[D.label] = s.value), Object.assign(c, s.outputs);
        }
      }
      let y = { value: void 0, matchedRuleIds: [], outputs: {}, context: c };
      if (l.logicType === Y && l.decisionTable)
        y = { ...Qt(l.decisionTable, c, n), context: c };
      else if (l.logicType === se && l.literalExpression) {
        const p = Xe(l.literalExpression.text, c), D = l.literalExpression.variableName || B(l.label);
        y = {
          value: p,
          matchedRuleIds: [],
          outputs: { [D]: p },
          context: c
        };
      }
      return g[d] = y, E.delete(d), y;
    }
    return E.delete(d), { value: void 0, matchedRuleIds: [], outputs: {} };
  }
  for (const d of t)
    (d.type === K || d.type === I) && T(d.id);
  return g;
}
function en(t, r) {
  if (t === "" || t === null || t === void 0) return t;
  if (r === "number") {
    const n = Number(t);
    return Number.isNaN(n) ? t : n;
  }
  return r === "boolean" ? typeof t == "boolean" ? t : String(t).toLowerCase() === "true" : String(t);
}
function N(t) {
  return t == null ? "" : String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function Re(t, r = "id_") {
  const n = String(t || "").replace(/[^a-zA-Z0-9_.-]/g, "_");
  return /^[a-zA-Z_]/.test(n) ? n : `${r}${n}`;
}
function tn(t = "UNIQUE") {
  switch (t) {
    case "COLLECT_SUM":
      return { hitPolicy: "COLLECT", aggregation: "SUM" };
    case "COLLECT_MIN":
      return { hitPolicy: "COLLECT", aggregation: "MIN" };
    case "COLLECT_MAX":
      return { hitPolicy: "COLLECT", aggregation: "MAX" };
    case "COLLECT_COUNT":
      return { hitPolicy: "COLLECT", aggregation: "COUNT" };
    default:
      return { hitPolicy: t, aggregation: null };
  }
}
function nn(t, r = {}) {
  const n = t?.nodes || [], C = t?.groups || [], g = t?.edges || [], E = Re(r.id || `Definitions_${Date.now()}`), T = r.name || Me, d = r.namespace || Ot, l = new Map([...n, ...C].map((i) => [i.id, i])), c = new Map(C.map((i) => [i.id, i])), y = (i) => {
    const h = i?.group ? c.get(i.group) : null;
    return {
      x: (h?.x ?? 0) + (i?.x ?? 0),
      y: (h?.y ?? 0) + (i?.y ?? 0)
    };
  }, p = (i) => Re(i, "El_"), D = g.map((i, h) => {
    const a = i.data?.type || i.type || pe, u = Re(i.data?.id || `${a}_${h + 1}`, "Req_");
    return { edge: i, type: a, reqId: u };
  }), s = [];
  s.push('<?xml version="1.0" encoding="UTF-8"?>'), s.push(
    `<definitions xmlns="https://www.omg.org/spec/DMN/20191111/MODEL/" xmlns:dmndi="https://www.omg.org/spec/DMN/20191111/DMNDI/" xmlns:dc="http://www.omg.org/spec/DMN/20180521/DC/" xmlns:di="http://www.omg.org/spec/DMN/20180521/DI/" id="${N(E)}" name="${N(T)}" namespace="${N(d)}">`
  );
  for (const i of n.filter((h) => h.type === I)) {
    const h = p(i.id);
    s.push(`  <decision id="${N(h)}" name="${N(i.label || "Decision")}">`);
    const a = i.variableName || B(i.label || h), u = i.literalExpression?.typeRef || i.decisionTable?.outputs?.[0]?.typeRef || "string";
    s.push(`    <variable id="${N(h)}_var" name="${N(a)}" typeRef="${N(u)}" />`);
    for (const { edge: b, type: v, reqId: m } of D) {
      if (b.target !== i.id) continue;
      const L = l.get(b.source);
      if (!L) continue;
      const k = `#${p(L.id)}`;
      v === pe ? (s.push(`    <informationRequirement id="${N(m)}">`), L.type === K ? s.push(`      <requiredInput href="${N(k)}" />`) : s.push(`      <requiredDecision href="${N(k)}" />`), s.push("    </informationRequirement>")) : v === _e ? (s.push(`    <knowledgeRequirement id="${N(m)}">`), s.push(`      <requiredKnowledge href="${N(k)}" />`), s.push("    </knowledgeRequirement>")) : v === ue && (s.push(`    <authorityRequirement id="${N(m)}">`), s.push(`      <requiredAuthority href="${N(k)}" />`), s.push("    </authorityRequirement>"));
    }
    if (i.logicType === Y && i.decisionTable) {
      const b = i.decisionTable, { hitPolicy: v, aggregation: m } = tn(b.hitPolicy), L = m ? ` aggregation="${N(m)}"` : "";
      s.push(`    <decisionTable id="${N(h)}_table" hitPolicy="${N(v)}"${L}>`);
      for (const k of b.inputs || []) {
        const A = Re(k.id, "Input_"), F = ht(k, l);
        s.push(`      <input id="${N(A)}" label="${N(F.label)}">`), s.push(`        <inputExpression id="${N(A)}_expr" typeRef="${N(F.typeRef)}">`), s.push(`          <text>${N(F.expression)}</text>`), s.push("        </inputExpression>"), s.push("      </input>");
      }
      for (const k of b.outputs || []) {
        const A = Re(k.id, "Output_");
        s.push(
          `      <output id="${N(A)}" label="${N(k.label || "")}" name="${N(k.name || B(k.label || "output"))}" typeRef="${N(k.typeRef || "string")}" />`
        );
      }
      for (const k of b.rules || []) {
        const A = Re(k.id, "Rule_");
        s.push(`      <rule id="${N(A)}">`), k.annotation && s.push(`        <description>${N(k.annotation)}</description>`), (b.inputs || []).forEach((F, P) => {
          const U = k.inputEntries?.[P] ?? "-";
          s.push(`        <inputEntry id="${N(A)}_in_${P + 1}">`), s.push(`          <text>${N(U)}</text>`), s.push("        </inputEntry>");
        }), (b.outputs || []).forEach((F, P) => {
          const U = k.outputEntries?.[P] ?? "";
          s.push(`        <outputEntry id="${N(A)}_out_${P + 1}">`), s.push(`          <text>${N(U)}</text>`), s.push("        </outputEntry>");
        }), s.push("      </rule>");
      }
      s.push("    </decisionTable>");
    } else if (i.logicType === se && i.literalExpression) {
      const b = i.literalExpression;
      s.push(`    <literalExpression id="${N(h)}_expr" typeRef="${N(b.typeRef || "string")}">`), s.push(`      <text>${N(b.text || "")}</text>`), s.push("    </literalExpression>");
    }
    s.push("  </decision>");
  }
  for (const i of n.filter((h) => h.type === K)) {
    const h = p(i.id), a = i.variableName || B(i.label || h);
    s.push(`  <inputData id="${N(h)}" name="${N(i.label || "Input Data")}">`), s.push(`    <variable id="${N(h)}_var" name="${N(a)}" typeRef="${N(i.dataType || "string")}" />`), s.push("  </inputData>");
  }
  for (const i of n.filter((h) => h.type === Z)) {
    const h = p(i.id);
    s.push(`  <businessKnowledgeModel id="${N(h)}" name="${N(i.label || "Business Knowledge")}">`);
    for (const { edge: a, type: u, reqId: b } of D) {
      if (a.target !== i.id) continue;
      const v = l.get(a.source);
      if (!v) continue;
      const m = `#${p(v.id)}`;
      u === _e ? (s.push(`    <knowledgeRequirement id="${N(b)}">`), s.push(`      <requiredKnowledge href="${N(m)}" />`), s.push("    </knowledgeRequirement>")) : u === ue && (s.push(`    <authorityRequirement id="${N(b)}">`), s.push(`      <requiredAuthority href="${N(m)}" />`), s.push("    </authorityRequirement>"));
    }
    i.expression && (s.push(`    <encapsulatedLogic id="${N(h)}_logic">`), s.push(`      <literalExpression id="${N(h)}_expr">`), s.push(`        <text>${N(i.expression)}</text>`), s.push("      </literalExpression>"), s.push("    </encapsulatedLogic>")), s.push("  </businessKnowledgeModel>");
  }
  for (const i of n.filter((h) => h.type === ee)) {
    const h = p(i.id);
    s.push(`  <knowledgeSource id="${N(h)}" name="${N(i.label || "Knowledge Source")}">`), i.authorityType && s.push(`    <type>${N(i.authorityType)}</type>`);
    for (const { edge: a, type: u, reqId: b } of D) {
      if (a.target !== i.id || u !== ue) continue;
      const v = l.get(a.source);
      if (!v) continue;
      const m = `#${p(v.id)}`;
      s.push(`    <authorityRequirement id="${N(b)}">`), v.type === K ? s.push(`      <requiredInput href="${N(m)}" />`) : v.type === I ? s.push(`      <requiredDecision href="${N(m)}" />`) : s.push(`      <requiredAuthority href="${N(m)}" />`), s.push("    </authorityRequirement>");
    }
    s.push("  </knowledgeSource>");
  }
  for (const i of C.filter((h) => h.type === te)) {
    const h = p(i.id), a = (i.height ?? 260) * (i.dividerRatio ?? 0.5), u = n.filter((m) => m.group === i.id && m.type === I), b = u.filter((m) => (m.y ?? 0) + (m.height ?? 80) / 2 <= a), v = u.filter((m) => (m.y ?? 0) + (m.height ?? 80) / 2 > a);
    s.push(`  <decisionService id="${N(h)}" name="${N(i.label || "Decision Service")}">`);
    for (const m of b)
      s.push(`    <outputDecision href="#${N(p(m.id))}" />`);
    for (const m of v)
      s.push(`    <encapsulatedDecision href="#${N(p(m.id))}" />`);
    s.push("  </decisionService>");
  }
  for (const i of n.filter((h) => h.type === Ne)) {
    const h = p(i.id);
    s.push(`  <group id="${N(h)}" name="${N(i.label || "Group")}" />`);
  }
  for (const i of n.filter((h) => h.type === J)) {
    const h = p(i.id);
    s.push(`  <textAnnotation id="${N(h)}">`), s.push(`    <text>${N(i.label || "")}</text>`), s.push("  </textAnnotation>");
  }
  for (const { edge: i, type: h, reqId: a } of D)
    h === Oe && (s.push(`  <association id="${N(a)}">`), s.push(`    <sourceRef href="#${N(p(i.source))}" />`), s.push(`    <targetRef href="#${N(p(i.target))}" />`), s.push("  </association>"));
  s.push("  <dmndi:DMNDI>"), s.push(`    <dmndi:DMNDiagram id="${N(E)}_diagram">`);
  for (const i of C) {
    const h = p(i.id), a = Math.round(i.x ?? 0), u = Math.round(i.y ?? 0), b = Math.round(i.width ?? 280), v = Math.round(i.height ?? 200);
    if (s.push(`      <dmndi:DMNShape id="DMNShape_${N(h)}" dmnElementRef="${N(h)}">`), s.push(`        <dc:Bounds x="${a}" y="${u}" width="${b}" height="${v}" />`), i.type === te) {
      const m = Math.round(u + v * (i.dividerRatio ?? 0.5));
      s.push("        <dmndi:DMNDecisionServiceDividerLine>"), s.push(`          <di:waypoint x="${a}" y="${m}" />`), s.push(`          <di:waypoint x="${a + b}" y="${m}" />`), s.push("        </dmndi:DMNDecisionServiceDividerLine>");
    }
    s.push("      </dmndi:DMNShape>");
  }
  for (const i of n) {
    const h = p(i.id), a = y(i), u = Math.round(a.x), b = Math.round(a.y), v = Math.round(i.width ?? 160), m = Math.round(i.height ?? 72);
    s.push(`      <dmndi:DMNShape id="DMNShape_${N(h)}" dmnElementRef="${N(h)}">`), s.push(`        <dc:Bounds x="${u}" y="${b}" width="${v}" height="${m}" />`), s.push("      </dmndi:DMNShape>");
  }
  for (const { edge: i, reqId: h } of D) {
    const a = l.get(i.source), u = l.get(i.target);
    if (!a || !u) continue;
    const b = y(a), v = y(u), m = Math.round(b.x + (a.width ?? 160) / 2), L = Math.round(b.y + (a.height ?? 72) / 2), k = Math.round(v.x + (u.width ?? 160) / 2), A = Math.round(v.y + (u.height ?? 72) / 2);
    s.push(`      <dmndi:DMNEdge id="DMNEdge_${N(h)}" dmnElementRef="${N(h)}">`), s.push(`        <di:waypoint x="${m}" y="${L}" />`), s.push(`        <di:waypoint x="${k}" y="${A}" />`), s.push("      </dmndi:DMNEdge>");
  }
  return s.push("    </dmndi:DMNDiagram>"), s.push("  </dmndi:DMNDI>"), s.push("</definitions>"), s.join(`
`);
}
function le(t, r) {
  return Array.from(t.getElementsByTagName("*")).filter((n) => n.localName === r);
}
function O(t, r) {
  return Array.from(t.children || []).filter((n) => n.localName === r);
}
function fe(t, r) {
  const n = O(t, r)[0];
  return n ? (n.textContent || "").trim() : "";
}
function de(t = "") {
  return t.replace(/^#/, "");
}
function sn(t = "UNIQUE", r = "") {
  if (t === "COLLECT" && r) {
    if (r === "SUM") return "COLLECT_SUM";
    if (r === "MIN") return "COLLECT_MIN";
    if (r === "MAX") return "COLLECT_MAX";
    if (r === "COUNT") return "COLLECT_COUNT";
  }
  return t || "UNIQUE";
}
function on(t) {
  const n = new DOMParser().parseFromString(t, "application/xml");
  if (n.querySelector("parsererror"))
    throw new Error("Invalid DMN XML document");
  const g = n.documentElement, E = g?.getAttribute("name") || Me, T = g?.getAttribute("id") || void 0, d = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  for (const a of le(n, "DMNShape")) {
    const u = a.getAttribute("dmnElementRef"), b = O(a, "Bounds")[0];
    if (u && b) {
      d.set(u, {
        x: Number(b.getAttribute("x")) || 0,
        y: Number(b.getAttribute("y")) || 0,
        width: Number(b.getAttribute("width")) || 160,
        height: Number(b.getAttribute("height")) || 72
      });
      const v = O(a, "DMNDecisionServiceDividerLine")[0], m = v ? O(v, "waypoint")[0] : null;
      m && l.set(u, Number(m.getAttribute("y")));
    }
  }
  const c = [], y = [], p = [];
  let D = 0;
  const s = (a, u, b) => {
    if (d.has(a)) return d.get(a);
    const v = D % 3, m = Math.floor(D / 3);
    return D++, {
      x: 80 + v * 240,
      y: 80 + m * 140,
      width: u,
      height: b
    };
  };
  for (const a of le(n, "decision")) {
    const u = a.getAttribute("id") || `decision_${c.length + 1}`, b = a.getAttribute("name") || "Decision", v = s(u, 180, 80), m = O(a, "variable")[0];
    let L = Ge, k = null, A = null;
    const F = O(a, "decisionTable")[0], P = O(a, "literalExpression")[0];
    if (F) {
      L = Y;
      const W = O(F, "input").map((j, w) => {
        const S = O(j, "inputExpression")[0], X = S ? fe(S, "text") : "";
        return {
          id: j.getAttribute("id") || `${u}_in_${w + 1}`,
          label: j.getAttribute("label") || X || `Input ${w + 1}`,
          expression: X || B(j.getAttribute("label") || `input${w + 1}`),
          typeRef: S?.getAttribute("typeRef") || "string"
        };
      }), f = O(F, "output").map((j, w) => ({
        id: j.getAttribute("id") || `${u}_out_${w + 1}`,
        label: j.getAttribute("label") || j.getAttribute("name") || `Output ${w + 1}`,
        name: j.getAttribute("name") || B(j.getAttribute("label") || `output${w + 1}`),
        typeRef: j.getAttribute("typeRef") || "string"
      })), R = O(F, "rule").map((j, w) => ({
        id: j.getAttribute("id") || `${u}_rule_${w + 1}`,
        inputEntries: O(j, "inputEntry").map((S) => fe(S, "text") || "-"),
        outputEntries: O(j, "outputEntry").map((S) => fe(S, "text") || ""),
        annotation: fe(j, "description")
      }));
      k = {
        hitPolicy: sn(F.getAttribute("hitPolicy"), F.getAttribute("aggregation")),
        inputs: W,
        outputs: f,
        rules: R
      };
    } else P && (L = se, A = {
      variableName: m?.getAttribute("name") || B(b),
      typeRef: P.getAttribute("typeRef") || m?.getAttribute("typeRef") || "string",
      text: fe(P, "text")
    });
    const U = ce[I];
    c.push({
      id: u,
      type: I,
      label: b,
      variableName: m?.getAttribute("name") || B(b),
      logicType: L,
      decisionTable: k,
      literalExpression: A,
      fill: U.fill,
      outline: U.outline,
      color: U.color,
      ...v
    });
    for (const W of O(a, "informationRequirement")) {
      const f = O(W, "requiredInput")[0] || O(W, "requiredDecision")[0];
      f && p.push({
        source: de(f.getAttribute("href")),
        target: u,
        data: { id: W.getAttribute("id"), type: pe }
      });
    }
    for (const W of O(a, "knowledgeRequirement")) {
      const f = O(W, "requiredKnowledge")[0];
      f && p.push({
        source: de(f.getAttribute("href")),
        target: u,
        data: { id: W.getAttribute("id"), type: _e }
      });
    }
    for (const W of O(a, "authorityRequirement")) {
      const f = O(W, "requiredAuthority")[0];
      f && p.push({
        source: de(f.getAttribute("href")),
        target: u,
        data: { id: W.getAttribute("id"), type: ue }
      });
    }
  }
  for (const a of le(n, "inputData")) {
    const u = a.getAttribute("id") || `input_${c.length + 1}`, b = a.getAttribute("name") || "Input Data", v = O(a, "variable")[0], m = ce[K];
    c.push({
      id: u,
      type: K,
      label: b,
      variableName: v?.getAttribute("name") || B(b),
      dataType: v?.getAttribute("typeRef") || "string",
      testValue: "",
      fill: m.fill,
      outline: m.outline,
      color: m.color,
      ...s(u, m.width, m.height)
    });
  }
  for (const a of le(n, "businessKnowledgeModel")) {
    const u = a.getAttribute("id") || `bkm_${c.length + 1}`, b = a.getAttribute("name") || "Business Knowledge", v = O(a, "encapsulatedLogic")[0], m = v ? O(v, "literalExpression")[0] : null, L = ce[Z];
    c.push({
      id: u,
      type: Z,
      label: b,
      expression: m ? fe(m, "text") : "",
      fill: L.fill,
      outline: L.outline,
      color: L.color,
      ...s(u, L.width, L.height)
    });
    for (const k of O(a, "knowledgeRequirement")) {
      const A = O(k, "requiredKnowledge")[0];
      A && p.push({
        source: de(A.getAttribute("href")),
        target: u,
        data: { id: k.getAttribute("id"), type: _e }
      });
    }
    for (const k of O(a, "authorityRequirement")) {
      const A = O(k, "requiredAuthority")[0];
      A && p.push({
        source: de(A.getAttribute("href")),
        target: u,
        data: { id: k.getAttribute("id"), type: ue }
      });
    }
  }
  for (const a of le(n, "knowledgeSource")) {
    const u = a.getAttribute("id") || `ks_${c.length + 1}`, b = a.getAttribute("name") || "Knowledge Source", v = ce[ee];
    c.push({
      id: u,
      type: ee,
      label: b,
      authorityType: fe(a, "type") || v.authorityType,
      fill: v.fill,
      outline: v.outline,
      color: v.color,
      ...s(u, v.width, v.height)
    });
    for (const m of O(a, "authorityRequirement")) {
      const L = O(m, "requiredInput")[0] || O(m, "requiredDecision")[0] || O(m, "requiredAuthority")[0];
      L && p.push({
        source: de(L.getAttribute("href")),
        target: u,
        data: { id: m.getAttribute("id"), type: ue }
      });
    }
  }
  const i = new Map(c.map((a) => [a.id, a]));
  for (const a of le(n, "decisionService")) {
    const u = a.getAttribute("id") || `ds_${y.length + 1}`, b = a.getAttribute("name") || "Decision Service", v = ce[te], m = s(u, v.width, v.height), L = l.get(u), k = L != null && m.height > 0 ? Math.min(0.85, Math.max(0.15, (L - m.y) / m.height)) : v.dividerRatio;
    y.push({
      id: u,
      type: te,
      label: b,
      dividerRatio: k,
      fill: v.fill,
      outline: v.outline,
      color: v.color,
      ...m
    });
    const A = [
      ...O(a, "outputDecision"),
      ...O(a, "encapsulatedDecision")
    ];
    for (const F of A) {
      const P = de(F.getAttribute("href")), U = i.get(P);
      U && (U.group = u, U.x = Math.max(12, (U.x ?? 0) - m.x), U.y = Math.max(24, (U.y ?? 0) - m.y));
    }
  }
  for (const a of le(n, "group")) {
    const u = a.getAttribute("id") || `group_${c.length + 1}`, b = a.getAttribute("name") || "Group", v = ce[Ne];
    c.push({
      id: u,
      type: Ne,
      label: b,
      fill: v.fill,
      outline: v.outline,
      color: v.color,
      ...s(u, v.width, v.height)
    });
  }
  for (const a of le(n, "textAnnotation")) {
    const u = a.getAttribute("id") || `ann_${c.length + 1}`, b = ce[J];
    c.push({
      id: u,
      type: J,
      label: fe(a, "text") || "Annotation",
      fill: b.fill,
      outline: b.outline,
      color: b.color,
      ...s(u, b.width, b.height)
    });
  }
  for (const a of le(n, "association")) {
    const u = O(a, "sourceRef")[0], b = O(a, "targetRef")[0];
    u && b && p.push({
      source: de(u.getAttribute("href")),
      target: de(b.getAttribute("href")),
      data: { id: a.getAttribute("id"), type: Oe }
    });
  }
  const h = /* @__PURE__ */ new Map();
  for (const a of p) {
    if (a.data?.type !== pe) continue;
    const u = i.get(a.source);
    u && (h.has(a.target) || h.set(a.target, []), h.get(a.target).push(u));
  }
  for (const a of c) {
    if (a.type !== I || !a.decisionTable?.inputs) continue;
    const u = h.get(a.id) || [], b = /* @__PURE__ */ new Set();
    for (const v of a.decisionTable.inputs) {
      const m = u.find((L) => {
        if (b.has(L.id)) return !1;
        const k = L.variableName || L.literalExpression?.variableName || L.decisionTable?.outputs?.[0]?.name || B(L.label);
        return v.expression && k && v.expression === k || v.label && L.label && v.label === L.label;
      });
      m && (v.sourceNodeId = m.id, b.add(m.id));
    }
  }
  return { id: T, name: E, nodes: c, groups: y, edges: p };
}
function rn(t, r = {}) {
  const n = r.labelProperty || "label", C = new Set(r.multilineTypes || ["textAnnotation"]), g = r.onCommit || null;
  let E = null, T = null, d = "";
  function l(D) {
    if (!E || !T) return;
    const s = E, i = T, h = s.value.trim();
    if (E = null, T = null, s.parentNode && s.parentNode.removeChild(s), D && h !== d) {
      const a = { [n]: h || d };
      i.objectType === "Group" ? t.model.updateGroup(i, a) : t.model.updateNode(i, a), g && g(i, h || d);
    }
  }
  function c(D) {
    if (!t || !D) return;
    E && l(!0);
    const s = t.getRenderedElement(D);
    if (!s) return;
    const i = s.getBoundingClientRect(), h = C.has(D.type), a = document.createElement(h ? "textarea" : "input");
    h || (a.type = "text"), d = D.data?.[n] ?? "", a.value = d, a.className = `vjs-inline-label-editor ${h ? "vjs-inline-label-editor-multiline" : ""}`;
    const u = h ? 12 : 8, b = Math.max(i.width - u * 2, 100), v = h ? Math.max(i.height - 12, 44) : Math.min(Math.max(i.height * 0.45, 28), 36);
    Object.assign(a.style, {
      position: "fixed",
      left: `${i.left + (i.width - b) / 2}px`,
      top: `${i.top + (i.height - v) / 2}px`,
      width: `${b}px`,
      height: `${v}px`,
      zIndex: "9999",
      textAlign: h ? "left" : "center"
    }), a.addEventListener("keydown", (m) => {
      m.stopPropagation(), m.key === "Escape" ? (m.preventDefault(), l(!1)) : m.key === "Enter" && (!h || !m.shiftKey) && (m.preventDefault(), l(!0));
    }), a.addEventListener("pointerdown", (m) => m.stopPropagation()), a.addEventListener("mousedown", (m) => m.stopPropagation()), a.addEventListener("blur", () => l(!0)), document.body.appendChild(a), E = a, T = D, a.focus(), a.select();
  }
  const y = () => l(!0);
  t?.bind && (t.bind(Ve, y), t.bind(Be, y));
  function p() {
    l(!1), t?.unbind && (t.unbind(Ve, y), t.unbind(Be, y));
  }
  return {
    editVertex: c,
    close: l,
    destroy: p
  };
}
function an(t, r) {
  if (!t) return [];
  const { type: n, data: C } = t, g = [];
  return n === I ? (C?.logicType === Y ? g.push({
    id: "open-table",
    label: "Edit Table",
    title: "Open Decision Table editor",
    primary: !0,
    icon: "table",
    onClick: () => r.openLogicView(t)
  }) : C?.logicType === se && g.push({
    id: "open-expression",
    label: "Edit Expression",
    title: "Open Literal Expression editor",
    primary: !0,
    icon: "code",
    onClick: () => r.openLogicView(t)
  }), g.push({
    id: "toggle-logic",
    title: C?.logicType === Y ? "Switch to Literal Expression" : "Switch to Decision Table",
    icon: "swap",
    onClick: () => r.toggleDecisionLogic(t)
  }), g.push({
    id: "append-input",
    title: "Add required Input Data",
    icon: "add-input",
    onClick: () => r.appendConnectedNode(t, K, "incoming")
  }), g.push({
    id: "append-decision",
    title: "Add downstream Decision",
    icon: "add-decision",
    onClick: () => r.appendConnectedNode(t, I, "outgoing")
  }), g.push({
    id: "append-bkm",
    title: "Add Business Knowledge Model",
    icon: "add-bkm",
    onClick: () => r.appendConnectedNode(t, Z, "incoming")
  }), g.push({
    id: "append-ks",
    title: "Add Knowledge Source",
    icon: "add-ks",
    onClick: () => r.appendConnectedNode(t, ee, "incoming")
  })) : n === K ? g.push({
    id: "append-decision",
    label: "+ Decision",
    title: "Connect to new Decision",
    primary: !0,
    icon: "add-decision",
    onClick: () => r.appendConnectedNode(t, I, "outgoing")
  }) : n === Z || n === te ? g.push({
    id: "append-decision",
    label: "+ Decision",
    title: "Connect to new Decision",
    primary: !0,
    icon: "add-decision",
    onClick: () => r.appendConnectedNode(t, I, "outgoing")
  }) : n === ee && g.push({
    id: "append-decision",
    label: "+ Decision",
    title: "Govern a new Decision",
    primary: !0,
    icon: "add-decision",
    onClick: () => r.appendConnectedNode(t, I, "outgoing")
  }), n !== J && g.push({
    id: "append-annotation",
    title: "Add Text Annotation",
    icon: "annotation",
    onClick: () => r.appendConnectedNode(t, J, "outgoing")
  }), g.push({
    id: "rename",
    title: "Rename inline (double-click)",
    icon: "edit",
    onClick: () => r.editLabel(t)
  }), g.push({
    id: "delete",
    title: "Delete element",
    danger: !0,
    icon: "trash",
    onClick: () => r.deleteVertex(t)
  }), g;
}
function ln({ name: t }) {
  switch (t) {
    case "table":
      return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", children: [
        /* @__PURE__ */ e.jsx("rect", { x: "2.5", y: "3", width: "15", height: "14", rx: "2" }),
        /* @__PURE__ */ e.jsx("path", { d: "M2.5 7.5h15M8 7.5V17M2.5 12h15" })
      ] });
    case "code":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M7 6l-4 4 4 4M13 6l4 4-4 4M11 4l-2 12" }) });
    case "swap":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M4 7h12l-3-3M16 13H4l3 3" }) });
    case "add-input":
      return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", children: [
        /* @__PURE__ */ e.jsx("rect", { x: "2", y: "5.5", width: "16", height: "9", rx: "4.5" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10 8v4M8 10h4", strokeLinecap: "round" })
      ] });
    case "add-decision":
      return /* @__PURE__ */ e.jsxs("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", children: [
        /* @__PURE__ */ e.jsx("rect", { x: "2.5", y: "4.5", width: "15", height: "11", rx: "2" }),
        /* @__PURE__ */ e.jsx("path", { d: "M10 7.5v5M7.5 10h5", strokeLinecap: "round" })
      ] });
    case "add-bkm":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M6 4.5h11.5v7.5L14 15.5H2.5V8z" }) });
    case "add-ks":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M3.5 3.5h13v10.5c-4-2.5-8 3-13 .5z" }) });
    case "annotation":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M9 4H4v12h5M8 8h8M8 12h6" }) });
    case "edit":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M13.5 3.5l3 3-9.5 9.5H4v-3z" }) });
    case "trash":
      return /* @__PURE__ */ e.jsx("svg", { viewBox: "0 0 20 20", width: "14", height: "14", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e.jsx("path", { d: "M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" }) });
    default:
      return null;
  }
}
function dn({ surface: t, selectedVertex: r, modelRevision: n, onOpenLogic: C, onEditLabel: g, onAfterMutate: E }) {
  const [T, d] = xe(null), l = oe(() => {
    if (!t || !r) {
      d(null);
      return;
    }
    const p = t.getRenderedElement(r);
    if (!p) {
      d(null);
      return;
    }
    const D = p.getBoundingClientRect();
    d({
      left: D.left + D.width / 2,
      top: Math.max(D.top - 12, 56)
    });
  }, [t, r]);
  if (ut(() => {
    if (l(), !(!t || !r))
      return t.bind(Ve, l), t.bind(Be, l), t.bind(Je, l), window.addEventListener("resize", l), () => {
        t.unbind(Ve, l), t.unbind(Be, l), t.unbind(Je, l), window.removeEventListener("resize", l);
      };
  }, [t, r, l]), !t || !r || !T) return null;
  const y = an(r, {
    openLogicView: (p) => C(p.id),
    toggleDecisionLogic: (p) => {
      const s = (p.data?.logicType || Ge) === Y ? se : Y, i = { logicType: s };
      s === Y && !p.data?.decisionTable && (i.decisionTable = Se(p.data?.label)), s === se && !p.data?.literalExpression && (i.literalExpression = Ke(p.data?.label)), t.model.updateNode(p, i), E && E();
    },
    appendConnectedNode: (p, D, s) => {
      const i = ce[D], h = p.group || null, a = h?.data?.x ?? 0, u = h?.data?.y ?? 0, b = a + (p.data?.x ?? 0), v = u + (p.data?.y ?? 0), m = p.data?.width ?? 170, L = p.data?.height ?? 72;
      let k = b, A = v;
      D === J ? (k = b + m + 60, A = v - 20) : s === "incoming" ? (k = b + (D === Z ? -m - 70 : D === ee ? m + 70 : 0), A = v + L + 90) : (k = b, A = v - i.height - 90);
      const P = {
        id: `${D}_${Date.now()}`,
        type: D,
        ...i,
        x: Math.round(k),
        y: Math.round(A)
      };
      D === I && (P.decisionTable = Se(P.label)), t.model.transaction(() => {
        const U = t.model.addNode(P), W = s === "incoming" ? U : p, f = s === "incoming" ? p : U, R = pt(W.type, f.type);
        R && t.model.addEdge({
          source: W,
          target: f,
          data: { type: R }
        });
      }), E && E();
    },
    editLabel: (p) => g(p),
    deleteVertex: (p) => {
      p.objectType === "Group" ? t.model.removeGroup(p, !1) : t.model.removeNode(p), E && E();
    }
  });
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "vjs-dmn-context-pad",
      style: { left: `${T.left}px`, top: `${T.top}px` },
      onPointerDown: (p) => p.stopPropagation(),
      onMouseDown: (p) => p.stopPropagation(),
      children: y.map((p) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: `vjs-dmn-pad-btn ${p.primary ? "is-primary" : ""} ${p.danger ? "is-danger" : ""}`,
          title: p.title,
          onClick: p.onClick,
          children: [
            /* @__PURE__ */ e.jsx(ln, { name: p.icon }),
            p.label && /* @__PURE__ */ e.jsx("span", { children: p.label })
          ]
        },
        p.id
      ))
    }
  );
}
const De = [
  "#ffffff",
  "#eef2ff",
  "#ecfdf5",
  "#f5f3ff",
  "#fffbeb",
  "#f8fafc",
  "#4f46e5",
  "#059669",
  "#7c3aed",
  "#d97706",
  "#334155",
  "#0f172a"
];
function cn({
  surface: t,
  simulationActive: r,
  evaluationResults: n,
  onOpenLogic: C,
  onModelMutated: g
}) {
  const E = (l, c) => {
    if (!t) return;
    const y = { logicType: c };
    c === Y && !l.data?.decisionTable && (y.decisionTable = Se(l.data?.label)), c === se && !l.data?.literalExpression && (y.literalExpression = Ke(l.data?.label)), t.model.updateNode(l, y), g && g();
  }, T = (l, c) => {
    t && (t.model.updateNode(l, { testValue: c }), g && g());
  }, d = (l, c) => {
    if (!t) return;
    const y = l.data?.testValue;
    let p = "";
    if (c === "boolean")
      p = y === !0 || String(y).toLowerCase() === "true";
    else if (c === "number") {
      const D = Number(y);
      p = y !== "" && y !== null && y !== void 0 && !Number.isNaN(D) ? D : "";
    } else c === "date" ? p = typeof y == "string" && /^\d{4}-\d{2}-\d{2}$/.test(y) ? y : "" : p = y == null ? "" : String(y);
    t.model.updateNode(l, { dataType: c, testValue: p }), g && g();
  };
  return /* @__PURE__ */ e.jsx(gt, { className: "vjs-dmn-inspector", children: (l) => {
    if (!l)
      return /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-inspector-empty", children: [
        /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-inspector-empty-title", children: "No element selected" }),
        /* @__PURE__ */ e.jsx("p", { children: "Click any DRD element or edge to inspect its properties, double-click a node to rename inline, or drag shapes from the left palette." })
      ] });
    if (l.objectType === Ct.objectType)
      return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Requirement / Association" }),
          /* @__PURE__ */ e.jsx(bt, { propertyName: "type" })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Label" }),
          /* @__PURE__ */ e.jsx("input", { type: "text", "vjs-att": "label", placeholder: "Optional edge label" })
        ] })
      ] });
    if (l.objectType === _t.objectType) {
      const y = Math.round((l.data?.dividerRatio ?? 0.5) * 100);
      return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
          /* @__PURE__ */ e.jsx("h4", { children: l.type === te ? "Decision Service" : "Group" }),
          /* @__PURE__ */ e.jsx("input", { type: "text", "vjs-att": "label", "vjs-focus": "true", placeholder: "Name" })
        ] }),
        l.type === te && /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
          /* @__PURE__ */ e.jsxs("h4", { children: [
            "Compartment Divider (",
            y,
            "%)"
          ] }),
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "range",
              min: "25",
              max: "75",
              value: y,
              onChange: (p) => {
                t && (t.model.updateGroup(l, {
                  dividerRatio: Number(p.target.value) / 100
                }), g && g());
              }
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
          /* @__PURE__ */ e.jsx("h4", { children: "Appearance" }),
          /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
            /* @__PURE__ */ e.jsx("span", { children: "Fill" }),
            /* @__PURE__ */ e.jsx(Te, { propertyName: "fill", colors: De, maxColors: 6 })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
            /* @__PURE__ */ e.jsx("span", { children: "Outline" }),
            /* @__PURE__ */ e.jsx(Te, { propertyName: "outline", colors: De, maxColors: 6 })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
            /* @__PURE__ */ e.jsx("span", { children: "Text" }),
            /* @__PURE__ */ e.jsx(Te, { propertyName: "color", colors: De, maxColors: 6 })
          ] })
        ] })
      ] });
    }
    if (l.objectType !== kt.objectType) return null;
    const c = n?.[l.id];
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: l.type === J ? "Annotation Text" : "Name" }),
        l.type === J ? /* @__PURE__ */ e.jsx("textarea", { "vjs-att": "label", rows: 3, placeholder: "Annotation..." }) : /* @__PURE__ */ e.jsx("input", { type: "text", "vjs-att": "label", "vjs-focus": "true", placeholder: "Element name" })
      ] }),
      l.type === I && /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Decision Logic" }),
        /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-radio-group", children: St.map((y) => /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-radio-option", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "radio",
              name: `logicType_${l.id}`,
              checked: (l.data?.logicType || Ge) === y.id,
              onChange: () => E(l, y.id)
            }
          ),
          /* @__PURE__ */ e.jsx("span", { children: y.label })
        ] }, y.id)) }),
        (l.data?.logicType === Y || l.data?.logicType === se) && /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "vjs-dmn-btn is-primary vjs-dmn-full-btn",
            onClick: () => C(l.id),
            children: l.data.logicType === Y ? "Open Decision Table →" : "Open Literal Expression →"
          }
        ),
        r && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-eval-box", children: [
          /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-eval-label", children: "Evaluated Value" }),
          /* @__PURE__ */ e.jsx("strong", { className: "vjs-dmn-eval-value", children: c?.value === void 0 ? "No match" : typeof c.value == "object" ? JSON.stringify(c.value) : String(c.value) })
        ] })
      ] }),
      l.type === K && /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Input Specification" }),
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-insp-field", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Variable Name" }),
          /* @__PURE__ */ e.jsx("input", { type: "text", "vjs-att": "variableName", placeholder: "e.g. inputValue" })
        ] }),
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-insp-field", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Data Type" }),
          /* @__PURE__ */ e.jsx(
            "select",
            {
              value: l.data?.dataType || "string",
              onChange: (y) => d(l, y.target.value),
              children: Fe.map((y) => /* @__PURE__ */ e.jsx("option", { value: y, children: y }, y))
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-insp-field", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Simulation Value" }),
          l.data?.dataType === "boolean" ? /* @__PURE__ */ e.jsxs(
            "select",
            {
              value: String(l.data?.testValue ?? "false"),
              onChange: (y) => T(l, y.target.value === "true"),
              children: [
                /* @__PURE__ */ e.jsx("option", { value: "true", children: "true" }),
                /* @__PURE__ */ e.jsx("option", { value: "false", children: "false" })
              ]
            }
          ) : /* @__PURE__ */ e.jsx(
            "input",
            {
              type: l.data?.dataType === "number" ? "number" : l.data?.dataType === "date" ? "date" : "text",
              value: l.data?.testValue ?? "",
              onChange: (y) => T(l, y.target.value)
            }
          )
        ] })
      ] }),
      l.type === Z && /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Encapsulated Function" }),
        /* @__PURE__ */ e.jsx(
          "textarea",
          {
            "vjs-att": "expression",
            rows: 3,
            placeholder: "e.g. (amount * rate) / count"
          }
        )
      ] }),
      l.type === ee && /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Authority Type" }),
        /* @__PURE__ */ e.jsx("input", { type: "text", "vjs-att": "authorityType", placeholder: "Policy, Regulation, Expert..." })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-inspector-section", children: [
        /* @__PURE__ */ e.jsx("h4", { children: "Appearance" }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Fill" }),
          /* @__PURE__ */ e.jsx(Te, { propertyName: "fill", colors: De, maxColors: 6 })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Outline" }),
          /* @__PURE__ */ e.jsx(Te, { propertyName: "outline", colors: De, maxColors: 6 })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-color-row", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Text" }),
          /* @__PURE__ */ e.jsx(Te, { propertyName: "color", colors: De, maxColors: 6 })
        ] })
      ] })
    ] });
  } });
}
function un({
  decisionNode: t,
  upstreamVariables: r = [],
  onChange: n,
  onBackToDrd: C,
  simulationActive: g,
  evaluationResult: E
}) {
  const T = t?.data?.decisionTable || Se(t?.data?.label), d = T.inputs || [], l = T.outputs || [], c = T.rules || [], y = new Set(E?.matchedRuleIds || []), p = Ye.find((f) => f.name === T.hitPolicy) || Ye[0], D = new Map(r.map((f) => [f.id, f])), s = r.filter(
    (f) => !d.some((R) => R.sourceNodeId === f.id)
  ), i = (f) => {
    n({ ...T, ...f });
  }, h = (f, R) => {
    const j = d.map((w, S) => S === f ? { ...w, ...R, isPlaceholder: !1 } : w);
    i({ inputs: j });
  }, a = (f, R) => {
    if (!R) {
      const w = d[f], S = w.sourceNodeId ? D.get(w.sourceNodeId) : null;
      h(f, {
        sourceNodeId: null,
        label: S?.label || w.label || "Custom Input",
        expression: S?.varName || w.expression || "",
        typeRef: S?.dataType || w.typeRef || "string"
      });
      return;
    }
    const j = D.get(R);
    j && h(f, {
      sourceNodeId: j.id,
      label: j.label,
      expression: j.varName,
      typeRef: j.dataType || "string"
    });
  }, u = (f) => {
    const R = [
      ...d,
      {
        id: `in_${Date.now()}_${d.length + 1}`,
        sourceNodeId: f.id,
        label: f.label,
        expression: f.varName,
        typeRef: f.dataType || "string"
      }
    ], j = c.map((w) => ({
      ...w,
      inputEntries: [...w.inputEntries || [], "-"]
    }));
    i({ inputs: R, rules: j });
  }, b = () => {
    const f = d.length + 1, R = [
      ...d,
      {
        id: `in_${Date.now()}_${f}`,
        sourceNodeId: null,
        label: `Expression ${f}`,
        expression: "",
        typeRef: "string"
      }
    ], j = c.map((w) => ({
      ...w,
      inputEntries: [...w.inputEntries || [], "-"]
    }));
    i({ inputs: R, rules: j });
  }, v = (f) => {
    d.length <= 1 || i({
      inputs: d.filter((R, j) => j !== f),
      rules: c.map((R) => ({
        ...R,
        inputEntries: (R.inputEntries || []).filter((j, w) => w !== f)
      }))
    });
  }, m = (f, R) => {
    const j = l.map((w, S) => S === f ? { ...w, ...R } : w);
    i({ outputs: j });
  }, L = () => {
    const f = l.length + 1, R = [
      ...l,
      {
        id: `out_${Date.now()}_${f}`,
        label: `Output ${f}`,
        name: `output${f}`,
        typeRef: "string"
      }
    ], j = c.map((w) => ({
      ...w,
      outputEntries: [...w.outputEntries || [], '""']
    }));
    i({ outputs: R, rules: j });
  }, k = (f) => {
    l.length <= 1 || i({
      outputs: l.filter((R, j) => j !== f),
      rules: c.map((R) => ({
        ...R,
        outputEntries: (R.outputEntries || []).filter((j, w) => w !== f)
      }))
    });
  }, A = () => {
    i({
      rules: [
        ...c,
        {
          id: `rule_${Date.now()}_${c.length + 1}`,
          inputEntries: d.map(() => "-"),
          outputEntries: l.map(() => '""'),
          annotation: ""
        }
      ]
    });
  }, F = (f) => {
    i({ rules: c.filter((R, j) => j !== f) });
  }, P = (f, R) => {
    const j = f + R;
    if (j < 0 || j >= c.length) return;
    const w = [...c], [S] = w.splice(f, 1);
    w.splice(j, 0, S), i({ rules: w });
  }, U = (f, R, j, w) => {
    const S = c.map((X, ae) => {
      if (ae !== f) return X;
      if (R === "annotation") return { ...X, annotation: w };
      const ge = R === "input" ? "inputEntries" : "outputEntries", x = [...X[ge] || []];
      return x[j] = w, { ...X, [ge]: x };
    });
    i({ rules: S });
  }, W = (f) => f === void 0 ? "No rule matched" : typeof f == "object" && f !== null ? JSON.stringify(f) : String(f);
  return /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-view", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-header", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-title-group", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "vjs-dmn-back-btn", onClick: C, children: "← DRD" }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-logic-eyebrow", children: "Decision Table" }),
          /* @__PURE__ */ e.jsx("h2", { className: "vjs-dmn-logic-title", children: t?.data?.label || "Decision" })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-controls", children: [
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-hit-policy-picker", title: p.description, children: [
          /* @__PURE__ */ e.jsx("span", { children: "Hit Policy" }),
          /* @__PURE__ */ e.jsx(
            "select",
            {
              value: T.hitPolicy || "UNIQUE",
              onChange: (f) => i({ hitPolicy: f.target.value }),
              children: Ye.map((f) => /* @__PURE__ */ e.jsx("option", { value: f.name, children: f.label }, f.name))
            }
          )
        ] }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "vjs-dmn-btn", onClick: b, title: "Add a computed FEEL expression column derived from existing DRD inputs", children: "+ Expression Column" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "vjs-dmn-btn", onClick: L, children: "+ Output" }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "vjs-dmn-btn is-primary", onClick: A, children: "+ Rule" })
      ] })
    ] }),
    s.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-var-chips", children: [
      /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-var-chips-label", children: "Connected on DRD (not in table):" }),
      s.map((f) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: "vjs-dmn-var-chip",
          onClick: () => u(f),
          children: [
            "+ ",
            f.label
          ]
        },
        f.id
      ))
    ] }),
    g && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-banner", children: [
      /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-pill", children: "Live Evaluation" }),
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-summary", children: [
        /* @__PURE__ */ e.jsxs("span", { children: [
          "Result:",
          " ",
          /* @__PURE__ */ e.jsx("strong", { children: W(E?.value) })
        ] }),
        /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-sim-sep", children: "•" }),
        /* @__PURE__ */ e.jsxs("span", { children: [
          "Matched rules:",
          " ",
          /* @__PURE__ */ e.jsx("strong", { children: y.size })
        ] }),
        E?.warning && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-sim-sep", children: "•" }),
          /* @__PURE__ */ e.jsxs("span", { style: { color: "#b45309", fontWeight: 600 }, children: [
            "⚠ ",
            E.warning
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-table-scroll", children: /* @__PURE__ */ e.jsxs("table", { className: "vjs-dmn-table", children: [
      /* @__PURE__ */ e.jsxs("thead", { children: [
        /* @__PURE__ */ e.jsxs("tr", { className: "vjs-dmn-table-group-row", children: [
          /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-col-hit", rowSpan: 2, title: p.description, children: /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-hit-badge", children: p.code }) }),
          /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-group-input", colSpan: d.length, children: "When (Inputs)" }),
          /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-group-output", colSpan: l.length, children: "Then (Outputs)" }),
          /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-group-ann", rowSpan: 2, children: "Annotations" }),
          /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-col-actions", rowSpan: 2 })
        ] }),
        /* @__PURE__ */ e.jsxs("tr", { className: "vjs-dmn-table-col-row", children: [
          d.map((f, R) => {
            const j = f.sourceNodeId ? D.get(f.sourceNodeId) : null;
            return /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-col-input", children: /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-col-header-cell", children: [
              j ? /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-col-linked-title", title: "Synced with DRD node label", children: [
                /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-col-link-badge", children: "DRD" }),
                /* @__PURE__ */ e.jsx("span", { children: j.label })
              ] }) : /* @__PURE__ */ e.jsx(
                "input",
                {
                  className: "vjs-dmn-col-name",
                  value: f.label || "",
                  placeholder: "Expression column label",
                  onChange: (w) => h(R, { label: w.target.value })
                }
              ),
              r.length > 0 && /* @__PURE__ */ e.jsxs(
                "select",
                {
                  className: "vjs-dmn-col-source-select",
                  value: j ? j.id : "",
                  onChange: (w) => a(R, w.target.value),
                  title: "Bind column to a connected DRD node or use a custom FEEL expression",
                  children: [
                    /* @__PURE__ */ e.jsx("option", { value: "", children: "Computed FEEL expression" }),
                    r.map((w) => {
                      const S = d.some(
                        (X, ae) => ae !== R && X.sourceNodeId === w.id
                      );
                      return /* @__PURE__ */ e.jsxs("option", { value: w.id, disabled: S, children: [
                        "DRD: ",
                        w.label,
                        S ? " (in use)" : ""
                      ] }, w.id);
                    })
                  ]
                }
              ),
              /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-col-meta", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    className: "vjs-dmn-col-expr",
                    value: j ? j.varName : f.expression || "",
                    placeholder: "variable / FEEL",
                    readOnly: !!j,
                    title: j ? "Synced from connected DRD node (switch to Computed FEEL expression to edit)" : "FEEL input expression",
                    onChange: (w) => h(R, { expression: w.target.value })
                  }
                ),
                /* @__PURE__ */ e.jsx(
                  "select",
                  {
                    className: "vjs-dmn-col-type",
                    value: j ? j.dataType || "string" : f.typeRef || "string",
                    disabled: !!j,
                    title: j ? "Synced from connected DRD node" : "Input data type",
                    onChange: (w) => h(R, { typeRef: w.target.value }),
                    children: Fe.map((w) => /* @__PURE__ */ e.jsx("option", { value: w, children: w }, w))
                  }
                )
              ] }),
              d.length > 1 && /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: "vjs-dmn-col-remove",
                  title: "Remove input column",
                  onClick: () => v(R),
                  children: "×"
                }
              )
            ] }) }, f.id);
          }),
          l.map((f, R) => /* @__PURE__ */ e.jsx("th", { className: "vjs-dmn-col-output", children: /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-col-header-cell", children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                className: "vjs-dmn-col-name",
                value: f.label || "",
                placeholder: "Output label",
                onChange: (j) => m(R, {
                  label: j.target.value,
                  name: B(j.target.value) || f.name
                })
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-col-meta", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  className: "vjs-dmn-col-expr",
                  value: f.name || "",
                  placeholder: "varName",
                  onChange: (j) => m(R, { name: j.target.value })
                }
              ),
              /* @__PURE__ */ e.jsx(
                "select",
                {
                  className: "vjs-dmn-col-type",
                  value: f.typeRef || "string",
                  onChange: (j) => m(R, { typeRef: j.target.value }),
                  children: Fe.map((j) => /* @__PURE__ */ e.jsx("option", { value: j, children: j }, j))
                }
              )
            ] }),
            l.length > 1 && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "vjs-dmn-col-remove",
                title: "Remove output column",
                onClick: () => k(R),
                children: "×"
              }
            )
          ] }) }, f.id))
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("tbody", { children: c.map((f, R) => {
        const j = g && y.has(f.id);
        return /* @__PURE__ */ e.jsxs("tr", { className: j ? "is-matched-rule" : "", children: [
          /* @__PURE__ */ e.jsx("td", { className: "vjs-dmn-rule-index", children: R + 1 }),
          d.map((w, S) => /* @__PURE__ */ e.jsx("td", { className: "vjs-dmn-cell-input", children: /* @__PURE__ */ e.jsx(
            "input",
            {
              className: "vjs-dmn-cell-field",
              value: f.inputEntries?.[S] ?? "-",
              placeholder: "-",
              onChange: (X) => U(R, "input", S, X.target.value)
            }
          ) }, w.id)),
          l.map((w, S) => /* @__PURE__ */ e.jsx("td", { className: "vjs-dmn-cell-output", children: /* @__PURE__ */ e.jsx(
            "input",
            {
              className: "vjs-dmn-cell-field",
              value: f.outputEntries?.[S] ?? "",
              placeholder: "result",
              onChange: (X) => U(R, "output", S, X.target.value)
            }
          ) }, w.id)),
          /* @__PURE__ */ e.jsx("td", { className: "vjs-dmn-cell-ann", children: /* @__PURE__ */ e.jsx(
            "input",
            {
              className: "vjs-dmn-cell-field is-annotation",
              value: f.annotation || "",
              placeholder: "Note...",
              onChange: (w) => U(R, "annotation", 0, w.target.value)
            }
          ) }),
          /* @__PURE__ */ e.jsxs("td", { className: "vjs-dmn-row-actions", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                title: "Move rule up",
                disabled: R === 0,
                onClick: () => P(R, -1),
                children: "↑"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                title: "Move rule down",
                disabled: R === c.length - 1,
                onClick: () => P(R, 1),
                children: "↓"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "is-danger",
                title: "Delete rule",
                onClick: () => F(R),
                children: "×"
              }
            )
          ] })
        ] }, f.id);
      }) })
    ] }) }),
    /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-table-footer", children: /* @__PURE__ */ e.jsxs("span", { children: [
      "FEEL syntax supported: wildcards ",
      /* @__PURE__ */ e.jsx("code", { children: "-" }),
      ", ranges ",
      /* @__PURE__ */ e.jsx("code", { children: "[10..20]" }),
      ", comparisons",
      " ",
      /* @__PURE__ */ e.jsx("code", { children: ">= 100" }),
      ", lists ",
      /* @__PURE__ */ e.jsx("code", { children: '"A", "B"' }),
      ", negation",
      " ",
      /* @__PURE__ */ e.jsx("code", { children: 'not("C")' }),
      "."
    ] }) })
  ] });
}
function pn({
  decisionNode: t,
  upstreamVariables: r = [],
  onChange: n,
  onBackToDrd: C,
  simulationActive: g,
  evaluationResult: E
}) {
  const T = t?.data?.literalExpression || Ke(t?.data?.label), d = (c) => {
    n({ ...T, ...c });
  }, l = (c) => {
    const y = T.text || "", p = y && !y.endsWith(" ") ? " " : "";
    d({ text: `${y}${p}${c}` });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-view", children: [
    /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-logic-header", children: /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-logic-title-group", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "vjs-dmn-back-btn", onClick: C, children: "← DRD" }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-logic-eyebrow", children: "Literal Expression (FEEL)" }),
        /* @__PURE__ */ e.jsx("h2", { className: "vjs-dmn-logic-title", children: t?.data?.label || "Decision" })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-expr-card", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-expr-meta-row", children: [
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-field", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Output Variable" }),
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: T.variableName || "",
              placeholder: "variableName",
              onChange: (c) => d({ variableName: c.target.value })
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-field", children: [
          /* @__PURE__ */ e.jsx("span", { children: "Data Type" }),
          /* @__PURE__ */ e.jsx(
            "select",
            {
              value: T.typeRef || "string",
              onChange: (c) => d({ typeRef: c.target.value }),
              children: Fe.map((c) => /* @__PURE__ */ e.jsx("option", { value: c, children: c }, c))
            }
          )
        ] })
      ] }),
      r.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-var-chips", children: [
        /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-var-chips-label", children: "Available Inputs:" }),
        r.map((c) => /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: "vjs-dmn-var-chip",
            title: `Insert "${c.varName}" (${c.label})`,
            onClick: () => l(c.varName),
            children: [
              /* @__PURE__ */ e.jsx("code", { children: c.varName }),
              g && c.currentValue !== void 0 && /* @__PURE__ */ e.jsxs("span", { className: "vjs-dmn-var-chip-val", children: [
                "= ",
                String(c.currentValue)
              ] })
            ]
          },
          c.id
        ))
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-field vjs-dmn-expr-editor-wrap", children: [
        /* @__PURE__ */ e.jsx("span", { children: "Expression" }),
        /* @__PURE__ */ e.jsx(
          "textarea",
          {
            className: "vjs-dmn-expr-textarea",
            rows: 7,
            value: T.text || "",
            placeholder: 'e.g. if value >= 100 and active = true then "Approved" else "Declined"',
            onChange: (c) => d({ text: c.target.value })
          }
        )
      ] }),
      g && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-banner", children: [
        /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-pill", children: "Evaluated Output" }),
        /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-summary", children: /* @__PURE__ */ e.jsx("strong", { children: E?.value === void 0 ? "—" : String(E.value) }) })
      ] })
    ] })
  ] });
}
const hn = [
  { width: 3e3 },
  { width: 1200 },
  { width: 800 }
];
function mn(t) {
  return `${String(t).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "diagram"}.dmn`;
}
function fn({ url: t, data: r }) {
  const n = xt(), C = He(null), g = He(null), [E, T] = xe(r?.name || Me), [d, l] = xe("drd"), [c, y] = xe(null), [p, D] = xe(!1), [s, i] = xe(0), [h, a] = xe(null), u = oe(() => {
    i((x) => x + 1);
  }, []), b = oe((x) => {
    a(x), setTimeout(() => {
      a(($) => $ === x ? null : $);
    }, 2800);
  }, []);
  ut(() => {
    if (!n) return;
    const x = rn(n, {
      labelProperty: "label",
      multilineTypes: ["textAnnotation"],
      onCommit: () => u()
    });
    C.current = x;
    let $ = !1;
    const o = () => {
      $ = !0;
    }, _ = () => {
      $ = !1, u();
    }, M = () => u(), V = ({ node: z }) => {
      y((H) => H?.id === z?.id ? null : H), l((H) => H === z?.id ? "drd" : H), u();
    }, Q = ({ group: z }) => {
      y((H) => H?.id === z?.id ? null : H), u();
    }, ie = ({ edge: z }) => {
      if ($) return;
      const H = z?.data?.type, q = z?.source, ne = z?.target;
      if (H === pe && q && ne && ne.type === I && ne.data?.logicType === Y && ne.data?.decisionTable) {
        const Ee = ne.data.decisionTable, re = Ee.inputs || [], Ie = q.data?.variableName || q.data?.literalExpression?.variableName || q.data?.decisionTable?.outputs?.[0]?.name || B(q.data?.label || q.id);
        if (!re.some(
          (we) => we.sourceNodeId === q.id || we.expression === Ie
        )) {
          const we = q.data?.dataType || q.data?.literalExpression?.typeRef || q.data?.decisionTable?.outputs?.[0]?.typeRef || "string", Pe = {
            id: `in_${Date.now()}_${re.length + 1}`,
            sourceNodeId: q.id,
            label: q.data?.label || Ie,
            expression: Ie,
            typeRef: we
          }, Ue = re.length === 1 && !re[0].sourceNodeId && (re[0].isPlaceholder === !0 || re[0].label === "Input 1" && re[0].expression === "input1"), be = Ue ? [Pe] : [...re, Pe], mt = (Ee.rules || []).map((We) => ({
            ...We,
            inputEntries: Ue ? [We.inputEntries?.[0] ?? "-"] : [...We.inputEntries || [], "-"]
          }));
          n.model.updateNode(ne, {
            decisionTable: { ...Ee, inputs: be, rules: mt }
          });
        }
      }
      M();
    }, G = ({ edge: z }) => {
      if ($) return;
      const H = z?.data?.type, q = z?.source, ne = z?.target;
      if (H === pe && q && ne && ne.type === I && ne.data?.logicType === Y && ne.data?.decisionTable) {
        const Ee = ne.data.decisionTable, re = Ee.inputs || [];
        if (re.some((ke) => ke.sourceNodeId === q.id)) {
          const ke = q.data?.label || q.id, we = q.data?.variableName || q.data?.literalExpression?.variableName || q.data?.decisionTable?.outputs?.[0]?.name || B(ke), Pe = q.data?.dataType || q.data?.literalExpression?.typeRef || q.data?.decisionTable?.outputs?.[0]?.typeRef || "string", Ue = re.map(
            (be) => be.sourceNodeId === q.id ? {
              ...be,
              sourceNodeId: null,
              label: ke || be.label,
              expression: we || be.expression,
              typeRef: Pe
            } : be
          );
          n.model.updateNode(ne, {
            decisionTable: { ...Ee, inputs: Ue }
          });
        }
      }
      M();
    };
    return n.model.bind(Qe, o), n.model.bind(Ze, _), n.model.bind(et, M), n.model.bind(tt, M), n.model.bind(nt, V), n.model.bind(st, M), n.model.bind(it, M), n.model.bind(ot, Q), n.model.bind(rt, ie), n.model.bind(at, G), u(), () => {
      x.destroy(), C.current = null, n.model.unbind(Qe, o), n.model.unbind(Ze, _), n.model.unbind(et, M), n.model.unbind(tt, M), n.model.unbind(nt, V), n.model.unbind(st, M), n.model.unbind(it, M), n.model.unbind(ot, Q), n.model.unbind(rt, ie), n.model.unbind(at, G);
    };
  }, [n, u]);
  const v = me(() => {
    if (!n?.model) return { nodes: [], edges: [] };
    const x = n.model.exportData() || {};
    return {
      nodes: x.nodes || [],
      edges: x.edges || []
    };
  }, [n, s]), m = me(() => Zt(v.nodes, v.edges), [v]), L = me(() => v.nodes.filter((x) => x.type === I), [v.nodes]), k = me(() => v.nodes.filter((x) => x.type === K), [v.nodes]), A = me(() => d === "drd" || !n?.model ? null : n.model.getNode(d) || null, [n, d, s]), F = me(() => {
    if (!A) return [];
    const x = new Map(v.nodes.map((o) => [o.id, o]));
    return v.edges.filter((o) => o.target === A.id).map((o) => x.get(o.source)).filter((o) => o && (o.type === K || o.type === I)).map((o) => ({
      id: o.id,
      label: o.label,
      varName: o.variableName || o.literalExpression?.variableName || o.decisionTable?.outputs?.[0]?.name || B(o.label),
      dataType: o.dataType || o.literalExpression?.typeRef || o.decisionTable?.outputs?.[0]?.typeRef || "string",
      currentValue: m[o.id]?.value
    }));
  }, [A, v, m]), P = oe((x) => {
    if (!n?.model) return;
    const $ = n.model.getNode(x);
    !$ || $.type !== I || ($.data?.logicType === Y || $.data?.logicType === se) && (y(null), l(x));
  }, [n]), U = oe((x) => {
    C.current && x && C.current.editVertex(x);
  }, []), W = oe((x, $, o) => {
    if (!x || !$ || x.id === $.id) return !1;
    const _ = pt(x.type, $.type);
    return _ ? (o && typeof o == "object" && (o.type = _), !0) : !1;
  }, []), f = me(() => ({
    zoomToFit: !0,
    grid: { size: { width: 10, height: 10 } },
    edges: {
      allowUnattached: !1,
      connector: {
        type: At,
        options: {
          cornerRadius: 6,
          stub: 20
        }
      },
      propertyMappings: Xt()
    },
    profile: {
      type: "diagram",
      snapLines: !0,
      keyboardEvents: !0,
      lasso: !0,
      mediator: {
        canRotate: () => !1,
        canDrop: (x, $, o) => o ? !0 : $ && $.type === te ? x.type === I : !1
      },
      edges: {
        showLabels: !0,
        labelFont: {
          size: 11,
          style: "normal"
        }
      },
      cells: {
        events: {
          tap: ({ obj: x, e: $ }) => {
            if (x?.type === I && $?.target?.closest?.("[data-dmn-open-logic]")) {
              P(x.id);
              return;
            }
            y(x || null);
          },
          dblclick: ({ obj: x }) => {
            x && U(x);
          }
        }
      }
    },
    events: {
      canvasClick: () => y(null)
    },
    vertices: {
      dragOptions: { autoPan: !0 },
      shapes: {
        sets: zt,
        font: {
          size: 12
        }
      }
    }
  }), [P, U]), R = me(() => ({
    beforeConnect: W,
    modelLeftAttribute: "x",
    modelTopAttribute: "y"
  }), [W]), j = oe(() => {
    if (!n?.model) return;
    const x = n.model.exportData(), $ = E.trim() || Me, o = mn($), _ = nn(x, { name: $ }), M = new Blob([_], { type: "application/xml;charset=utf-8" }), V = URL.createObjectURL(M), Q = document.createElement("a");
    Q.href = V, Q.download = o, Q.click(), URL.revokeObjectURL(V), b(`Exported DMN 1.3 XML (${o})`);
  }, [n, E, b]), w = oe((x) => {
    const $ = x.target.files?.[0];
    if (!$ || !n?.model) return;
    const o = new FileReader();
    o.onload = () => {
      try {
        const _ = on(String(o.result || ""));
        n.model.clear(), n.model.load({ data: _ }), T(_.name || $.name.replace(/\.(dmn|xml)$/i, "") || Me), l("drd"), y(null), setTimeout(() => n.zoomToFit(), 50), b(`Imported ${$.name} (${_.nodes.length} elements)`);
      } catch (_) {
        b(`Import failed: ${_.message}`);
      }
    }, o.readAsText($), x.target.value = "";
  }, [n, b]), S = oe((x) => {
    !n?.model || !A || (n.model.updateNode(A, { decisionTable: x }), u());
  }, [n, A, u]), X = oe((x) => {
    !n?.model || !A || (n.model.updateNode(A, { literalExpression: x }), u());
  }, [n, A, u]), ae = oe((x, $) => {
    if (!n?.model) return;
    const o = n.model.getNode(x);
    o && (n.model.updateNode(o, { testValue: $ }), u());
  }, [n, u]), ge = oe((x) => x?.getAttribute("data-vjs-type") === I ? { decisionTable: Se("New Decision") } : {}, []);
  return /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-shell", children: [
    /* @__PURE__ */ e.jsxs("header", { className: "vjs-dmn-topbar", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-brand", children: [
        /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-brand-badge", children: "DMN 1.3" }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "text",
            className: "vjs-dmn-brand-title-input",
            value: E,
            onChange: (x) => T(x.target.value),
            "aria-label": "Diagram name",
            title: "Diagram name (used for DMN XML export)"
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("nav", { className: "vjs-dmn-tabs", "aria-label": "DMN views", children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: `vjs-dmn-tab ${d === "drd" ? "is-active" : ""}`,
            onClick: () => l("drd"),
            children: "DRD Canvas"
          }
        ),
        L.filter((x) => x.logicType === Y || x.logicType === se).map((x) => /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: `vjs-dmn-tab ${d === x.id ? "is-active" : ""}`,
            onClick: () => l(x.id),
            title: `Open ${x.logicType === Y ? "Decision Table" : "Literal Expression"} for ${x.label}`,
            children: [
              /* @__PURE__ */ e.jsx("span", { className: `vjs-dmn-tab-dot ${x.logicType === Y ? "is-table" : "is-expr"}` }),
              x.label
            ]
          },
          x.id
        ))
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-topbar-actions", children: [
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            className: `vjs-dmn-btn ${p ? "is-sim-active" : ""}`,
            onClick: () => D((x) => !x),
            title: "Toggle live decision evaluation",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-sim-indicator" }),
              p ? "Simulating" : "Simulate"
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "vjs-dmn-btn",
            onClick: () => g.current?.click(),
            title: "Import DMN 1.3 XML (.dmn)",
            children: "Import .dmn"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            ref: g,
            type: "file",
            accept: ".dmn,.xml",
            style: { display: "none" },
            onChange: w
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "vjs-dmn-btn is-primary",
            onClick: j,
            title: "Export DMN 1.3 XML + DMNDI (.dmn)",
            children: "Export .dmn"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-body", children: [
      /* @__PURE__ */ e.jsxs("div", { className: `vjs-dmn-drd-layout ${d !== "drd" ? "is-hidden" : ""}`, children: [
        /* @__PURE__ */ e.jsx("aside", { className: "vjs-dmn-palette", children: /* @__PURE__ */ e.jsx(yt, { showLabels: !0, layout: "list", dataGenerator: ge }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-canvas", children: [
          /* @__PURE__ */ e.jsxs(
            jt,
            {
              options: f,
              url: t,
              data: r,
              modelOptions: R,
              children: [
                /* @__PURE__ */ e.jsx(Nt, {}),
                /* @__PURE__ */ e.jsx(Et, { imageOptions: { dimensions: hn } }),
                /* @__PURE__ */ e.jsx(wt, {})
              ]
            }
          ),
          d === "drd" && /* @__PURE__ */ e.jsx(
            dn,
            {
              surface: n,
              selectedVertex: c,
              modelRevision: s,
              onOpenLogic: P,
              onEditLabel: U,
              onAfterMutate: u
            }
          ),
          p && /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-tray", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-tray-section", children: [
              /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-tray-heading", children: "Inputs" }),
              /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-inputs", children: k.map((x) => /* @__PURE__ */ e.jsxs("label", { className: "vjs-dmn-sim-input-chip", children: [
                /* @__PURE__ */ e.jsx("span", { children: x.label }),
                x.dataType === "boolean" ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    value: String(x.testValue ?? "false"),
                    onChange: ($) => ae(x.id, $.target.value === "true"),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "true", children: "true" }),
                      /* @__PURE__ */ e.jsx("option", { value: "false", children: "false" })
                    ]
                  }
                ) : /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: x.dataType === "number" ? "number" : x.dataType === "date" ? "date" : "text",
                    value: x.testValue ?? "",
                    onChange: ($) => ae(x.id, $.target.value)
                  }
                )
              ] }, x.id)) })
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-tray-divider" }),
            /* @__PURE__ */ e.jsxs("div", { className: "vjs-dmn-sim-tray-section", children: [
              /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-tray-heading", children: "Live Decision Outputs" }),
              /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-sim-outputs", children: L.map((x) => {
                const o = m[x.id]?.value, _ = o === void 0 ? "—" : typeof o == "object" ? JSON.stringify(o) : String(o);
                return /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "vjs-dmn-sim-output-chip",
                    onClick: () => P(x.id),
                    title: "Click to inspect decision logic",
                    children: [
                      /* @__PURE__ */ e.jsx("span", { className: "vjs-dmn-sim-output-name", children: x.label }),
                      /* @__PURE__ */ e.jsx("strong", { className: "vjs-dmn-sim-output-val", children: _ })
                    ]
                  },
                  x.id
                );
              }) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("aside", { className: "vjs-dmn-rhs", children: /* @__PURE__ */ e.jsx(
          cn,
          {
            surface: n,
            simulationActive: p,
            evaluationResults: m,
            onOpenLogic: P,
            onModelMutated: u
          }
        ) })
      ] }),
      d !== "drd" && A?.data?.logicType === Y && /* @__PURE__ */ e.jsx(
        un,
        {
          decisionNode: A,
          upstreamVariables: F,
          onChange: S,
          onBackToDrd: () => l("drd"),
          simulationActive: p,
          evaluationResult: m[A.id]
        }
      ),
      d !== "drd" && A?.data?.logicType === se && /* @__PURE__ */ e.jsx(
        pn,
        {
          decisionNode: A,
          upstreamVariables: F,
          onChange: X,
          onBackToDrd: () => l("drd"),
          simulationActive: p,
          evaluationResult: m[A.id]
        }
      )
    ] }),
    h && /* @__PURE__ */ e.jsx("div", { className: "vjs-dmn-toast", children: h })
  ] });
}
function xn({ url: t, data: r }) {
  return /* @__PURE__ */ e.jsx(vt, { children: /* @__PURE__ */ e.jsx(fn, { url: t, data: r }) });
}
export {
  xn as default
};
