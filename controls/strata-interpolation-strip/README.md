# Interpolation Strip

Three independent local sample values at fixed toy positions 0,50,100; exact piecewise-linear query and actual plotted cursor.

![Original Interpolation Strip instrument](../../assets/strata-g-interpolation-strip.webp)

## Native contract

Three finite integer values a,b,c clamp to0–100 at fixed toy x=0,50,100; query also clamps0–100. Derived interpolated sample is exact piecewise linear arithmetic on the two adjacent endpoints. The actual SVG polyline represents all three points and query dot coordinates derive from that same value.

`value`: `{a:number;b:number;c:number;query:number}`. Derived API: `readonly interpolated:number;`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Labeled native ranges choose values and query x; direct query slider is above the plotting field and accessible by keyboard. The detached original brass pointer moves its arrow tip toward the actual query dot; output reports exact state rounded only for display. No real measurement, prediction or equipment. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-interpolation-strip name="sample"></strata-interpolation-strip>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-interpolation-strip/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
