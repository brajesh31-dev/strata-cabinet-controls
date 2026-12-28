# Bisection Root Folio

Refine an actual bounded mathematical square root through successive bisection steps with separate endpoint markers.

![Original Bisection Root Folio instrument](../../assets/strata-m-bisection-root-folio.webp)

## Native state contract

Target integer1–99 and step0–12. Initial interval[0,10] contains every square root in this domain. Each successive step evaluates midpoint square and retains the containing half; exact midpoint roots collapse both endpoints. interval returns full floating-point low/high/mid. Display rounds only for reading, not canonical state.

`value`: `{target:number;step:number}`. Derived/action API: `readonly interval:{low:number;high:number;mid:number};`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native number target input resets step; range and Back/Refine once support actual bounded reversible steps. Two separate original marker layers move and green span shrinks to exact interval. No real measurements or prediction. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-bisection-root-folio name="sample"></strata-bisection-root-folio>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-bisection-root-folio/index.html), and [native browser fixture](../../tests/browser-m.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-m.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio M](../../docs/FOLIO-M.md); [exact original RGBA crop ledger](../../provenance/folio-m/lineage.json) verifies each integral image.
