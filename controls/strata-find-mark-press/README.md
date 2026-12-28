# Find Mark Press

Actual case-sensitive nonoverlapping literal occurrence search, highlighted paper text and selected match navigation.

![Original Find Mark Press instrument](../../assets/strata-j-find-mark-press.webp)

## Native state contract

Bounded local text at most120 UTF-16 code units and single-line literal query at most20. Case-sensitive nonoverlapping indexOf matches advance by query length; empty query has zero matches. matchOffsets is a noncolliding read-only array of string offsets; selectedOffset is null if no matches. The current index clamps to valid matches.

`value`: `{text:string;query:string;index:number}`. Derived/action API: `readonly matchOffsets:number[]; readonly selectedOffset:number|null;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native text/query inputs reset navigation index to0. Previous/Next wrap through actual matches; actual paper DOM creates literal text nodes and mark elements with selected state, never interpreting input as markup. Original separate brass marker moves according to selected code-unit offset. Selected match scrolls into reading area. No regex or replacement. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-find-mark-press name="sample"></strata-find-mark-press>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-find-mark-press/index.html), and [native browser fixture](../../tests/browser-j.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-j.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio J](../../docs/FOLIO-J.md); [exact original RGBA crop ledger](../../provenance/folio-j/lineage.json) verifies each integral image.
