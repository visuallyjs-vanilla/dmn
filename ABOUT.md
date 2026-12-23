---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# DMN in vanilla TypeScript

Build Decision Model and Notation (DMN) diagrams with editable decision tables, literal expressions, configurable hit policies, support for a subset of FEEL expressions, interactive decision simulation and DMN XML import/export.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

One model stores the diagram and the logic attached to each decision. `activeView` selects the canvas or a decision id.

`DmnWorkspace` uses `panel` for the editor and `whenReady` for the surface. Its `connected` callback binds the model listeners and returns cleanup that unbinds them. A change to `modelRevision` schedules a redraw, which exports the latest nodes and edges.

## Project structure

- [main.ts](src/main.ts) starts the app in the page root.
- [App.ts](src/App.ts) composes the controls and views.
- [diagram.ts](src/diagram.ts) creates the surface in `canvas` and queues dependent tools with `whenReady`.
- [dom.ts](src/dom.ts) builds elements with `domElement` and attaches native event handlers.
- [components/DecisionTableEditor.ts](src/components/DecisionTableEditor.ts) — `DecisionTableEditor` sends rule changes back to `DmnWorkspace` through `onChange`.

## Initialisation

[Vite](vite.config.ts) loads [main.ts](src/main.ts) through [index.html](index.html). The entry point imports the styles and uses `append` from [dom.ts](src/dom.ts) to mount `App` on the `root` element. The `canvas` helper queues a microtask and checks that its host is connected before mounting the surface. `createSurface` binds the model and rendering options to that element. The [sample data](public/dataset.json) is served at `/dataset.json`. [App.ts](src/App.ts) registers the DMN icon element when the module loads.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "decision_approval",
  "type": "decision",
  "label": "Loan Approval",
  "variableName": "loanApproval",
  "logicType": "decisionTable"
}
```

`decision_approval` identifies the node and `loanApproval` names its result. Its table tests Eligibility Check first and Risk Rating second. The first rule declines an ineligible applicant regardless of risk. The FIRST policy makes rule order significant.

## Rendering

The drawing function computes evaluation results from `graphSnapshot`. `activeView` selects the diagram or an editor for one decision. `handleImportDmnXml` calls [parseDmnXml](src/dmn/xml/index.js) before clearing the model. A successful import loads the replacement graph and returns to the canvas.

## User interactions

Enable Simulate on the canvas. Change Applicant Age from 34 to 20. The input update changes Eligibility Check to false, and the new snapshot yields Declined. Open Loan Approval to see the matching rule. Adding a rule in [DecisionTableEditor](src/components/DecisionTableEditor.ts) sends a replacement table to `handleDecisionTableChange`, which updates the active decision.

## Custom functionality

The [interpreter](src/dmn/evaluator.js) evaluates a subset of FEEL using fixed operators. Unsupported calls remain text. The [evaluator tests](tests/evaluation.test.js) check this behaviour. XML import replaces the diagram. Re-enter simulation inputs after import.

## Extending the application

In [dataset.json](public/dataset.json), raise the age threshold in the Eligibility Check literal expression from 21 to 25. Keep the other test values. Check that age 24 returns Declined and 25 returns Auto-Approved.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=vanilla) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=vanilla) for event handling.
