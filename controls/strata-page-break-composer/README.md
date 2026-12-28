# Page Break Composer

Split bounded local words into actual consecutive pages, change capacity and navigate without dropping any tokens.

![Original Page Break Composer instrument](../../assets/strata-k-page-break-composer.webp)

## Native state contract

Bounded text at most180 UTF-16 units is tokenized by whitespace after trimming. Capacity integer2–8 bounds words per page, page zero-based clamped to existing pages; empty data has zero pages. The derived pages and currentPage are exact local text. The raw original string is preserved in form value.

`value`: `{text:string;capacity:number;page:number}`. Derived/action API: `readonly pages:string[]; readonly currentPage:string;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Text/capacity native edits reset page to zero. Previous and Next obey actual boundary disable state and a separate page tab changes position. No actual publishing, external records or downloads. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-page-break-composer name="sample"></strata-page-break-composer>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-page-break-composer/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
