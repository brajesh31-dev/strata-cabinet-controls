# Proof Rewind

[Standalone local demo](../../demos/strata-proof-rewind/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio D API](../../docs/FOLIO-D.md)

## Local state contract

Committed value string ≤32 and independent draft. Host assignment resets history to that value. commit() appends changed draft, truncates redo branch, caps20 oldest entries; undo()/redo() restore committed value and draft. Readonly historyLength/historyIndex/canUndo/canRedo. Empty string is valid local snapshot. Form committed string only.

All values are per instance and fictional. Native Element.matches(selector) is untouched. Input/change are user-originated plain Events where emitted; host property assignments and native reset do not fabricate user events. Read current FormData, and after reset read on the next task. No external action or real credentials.

## Physical choreography

Separate original crank crops act as actual undo/redo buttons and original proof slip shows draft/dirty state. Commit is explicit; no visual stage pretending to save externally.

Original source imagery is embedded exactly. Actual motion and physical fit are subject to fresh visual/browser review. Reduced motion preserves the same state, form and validity without decorative transitions.

## Regression scenario

Draft A has empty form until commit. Commit B, undo A, redo B, undo A and commit C → redo disabled, 3 snapshots. 33-code-unit host assignment rejected; draft remains uncommitted. 24 sequential commits cap history at20, current index19.

The [native browser harness](../../tests/browser-d.mjs) also checks independent companion instances, native form present/absent and validity, reset, disabled state, keyboard/pointer/touch, horizontal overflow, and reduced motion. Local source/art verification passed; hosted strict compilation and actual browser/visual checks pending. No license or registry publication.
