# Split Folio

Literal local delimiter splitting with preserved empty segments and a real selected folio page.

![Original Split Folio instrument](../../assets/strata-g-split-folio.webp)

## Native contract

Local text is at most120 UTF-16 code units. Literal selected separator is pipe, comma or actual newline; JavaScript literal split preserves empty elements including leading/trailing empty values. The selected page index clamps to available segments. The selectedText getter returns literal empty string for empty segments, while visual paper reads Empty segment.

`value`: `{text:string;delimiter:"pipe"|"comma"|"newline";index:number}`. Derived API: `readonly segments:string[]; readonly selectedText:string;`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Native textarea and labeled separator select update real state and return to first page; Previous/Next buttons honor exact segment bounds. The original paper slip physically shifts as selected page changes. Text is inserted via textContent, never interpreted as markup. All data remains local and no documents are sent/exported. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-split-folio name="sample"></strata-split-folio>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-split-folio/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
