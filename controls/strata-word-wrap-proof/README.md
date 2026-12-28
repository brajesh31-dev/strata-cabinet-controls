# Word Wrap Proof

Real CSS whitespace modes and flexible measured paper width; compare actual text wrapping on a physical proof.

![Original Word Wrap Proof instrument](../../assets/strata-k-word-wrap-proof.webp)

## Native state contract

Width is clamped integer 35–76 percent of the stage; mode is the actual CSS white-space property normal, pre-wrap or pre. Bounded text at most160 UTF-16 units remains literal; normal collapses spaces, pre-wrap preserves while wrapping, pre preserves without soft wrapping. Derived browser layout is not a fabricated line-count model.

`value`: `{width:number;mode:"normal"|"pre-wrap"|"pre";text:string}`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Use the native range and select; edit the textarea. The proof paper width really changes and the separately generated clamp follows the boundary. Actual native browser geometry and computed white-space are tested; the text never becomes HTML. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-word-wrap-proof name="sample"></strata-word-wrap-proof>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-word-wrap-proof/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
