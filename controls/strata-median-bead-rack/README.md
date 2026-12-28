# Median Bead Rack

Up to seven local integer samples, real sorted specimens and exact median with two central beads highlighted for even counts.

![Original Median Bead Rack instrument](../../assets/strata-g-median-bead-rack.webp)

## Native contract

Up to seven integer samples 0–99 in insertion order. A deep-independent sorted copy orders numerical values, and median is the middle element or average of two central elements. Empty array has null median and remains a real form value. Default [14,8,31,20] has median17.

`value`: `number[]`. Derived API: `readonly sorted:number[]; readonly median:number|null;`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Enter a bounded draft and Add sample (or Enter), remove last, clear. Native add is disabled for invalid draft/full rack. The seven physical rack recesses show sorted actual labels; one or two central brass token rasters rise to indicate the exact median indices. Native form reset restores the default and draft12. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-median-bead-rack name="sample"></strata-median-bead-rack>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-median-bead-rack/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
