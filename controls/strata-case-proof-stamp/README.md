# Case Proof Stamp

Actual Unicode upper/lower mapping or literal preservation in a paper proof, with a moving physical stamp.

![Original Case Proof Stamp instrument](../../assets/strata-k-case-proof-stamp.webp)

## Native state contract

Bounded local text at most100 UTF-16 units, mode literal/upper/lower. proofText uses the exact ECMAScript locale-independent string mapping, which can expand or shrink length. Literal preservation is genuine. No locale-specific or grapheme-count claim.

`value`: `{text:string;mode:"literal"|"upper"|"lower"}`. Derived/action API: `readonly proofText:string;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native select changes real letter case, visible plain-text paper and independent physical stamp rest position. Literal text is never interpreted as HTML; reset restores original. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-case-proof-stamp name="sample"></strata-case-proof-stamp>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-case-proof-stamp/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
