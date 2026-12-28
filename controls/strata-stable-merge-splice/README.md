# Stable Merge Splice

Merge two fixed sorted toy runs one token at a time, choosing left first at equal values; true reversible trace.

![Original Stable Merge Splice instrument](../../assets/strata-m-stable-merge-splice.webp)

## Native state contract

Two fixed sorted arrays [1,3,3,8] and [2,3,6,8]. Step0–8 recomputes deterministic stable merge trace, choosing left at equal values, preserving each run order. Each output record identifies origin, original index and actual value. Canonical form stores step only.

`value`: `{step:number}`. Derived/action API: `readonly trace:{leftUsed:number;rightUsed:number;output:{from:"left"|"right";index:number;value:number}[]};`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native range and Step back/Merge next buttons control real reversible sequence; consumed input tokens fade and actual output tiles are painted with distinct original round or square specimen layer according to origin. No external data or file access. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-stable-merge-splice name="sample"></strata-stable-merge-splice>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-stable-merge-splice/index.html), and [native browser fixture](../../tests/browser-m.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-m.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio M](../../docs/FOLIO-M.md); [exact original RGBA crop ledger](../../provenance/folio-m/lineage.json) verifies each integral image.
