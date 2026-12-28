# Pattern Repeat Loom

Actual rows and columns of an originally generated ornamental tile, with explicit straight, staggered or alternating mirrored arrangement.

![Original Pattern Repeat Loom instrument](../../assets/strata-g-pattern-repeat-loom.webp)

## Native contract

Rows and columns each clamp to integer1–5, and arrangement accepts straight, stagger or mirror. Actual DOM contains rows×columns original tile images (not decorative count), with alternating rows shifted by half their tile width or reflected. Finite stagger may clip the final edge tile.

`value`: `{columns:number;rows:number;mode:"straight"|"stagger"|"mirror"}`. Derived API: `readonly tileCount:number;`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Two native ranges and mode selector update real CSS grid and transforms. Existing rows are retained when geometry count has not changed so mode transitions move real existing raster elements, not a replacement screenshot. Reset 3×3 straight. No actual material process. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-pattern-repeat-loom name="sample"></strata-pattern-repeat-loom>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-pattern-repeat-loom/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
