# Rank Tie Rack

Four independent editable toy scores and actual dense or competition ranks with tied values.

![Original Rank Tie Rack instrument](../../assets/strata-k-rank-tie-rack.webp)

## Native state contract

Four independently editable integer toy scores0–9. Ranking uses higher values first; competition rank is 1+count strictly greater, dense rank is 1+number of distinct greater scores. Ties truly share rank. Defensive copy protects canonical state.

`value`: `{scores:number[];rule:"competition"|"dense"}`. Derived/action API: `readonly ranks:number[];`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native number inputs and rule select recalculate actual rank positions and visible brass pins. Four neutral local specimen tokens A–D only; no actual individuals, contests or decisions. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-rank-tie-rack name="sample"></strata-rank-tie-rack>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-rank-tie-rack/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
