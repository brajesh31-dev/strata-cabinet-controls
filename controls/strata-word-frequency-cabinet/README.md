# Word Frequency Cabinet

Count literal whitespace-delimited local tokens, optionally fold case, display actual stable top four counts.

![Original Word Frequency Cabinet instrument](../../assets/strata-l-word-frequency-cabinet.webp)

## Native state contract

Bounded local text160, whitespace-delimited tokens, punctuation retained. Fold uses ECMAScript lowercase; literal retains case. Counts sorted descending with stable first-occurrence tie order, top four visualized; frequencies defensive result includes all unique tokens.

`value`: `{text:string;mode:"fold"|"literal"}`. Derived/action API: `readonly frequencies:{token:string;count:number}[];`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native textarea and select update actual counting bars relative to maximum count. Empty clears all bars; no real documents, records, external analysis or upload. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-word-frequency-cabinet name="sample"></strata-word-frequency-cabinet>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-word-frequency-cabinet/index.html), and [native browser fixture](../../tests/browser-l.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-l.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio L](../../docs/FOLIO-L.md); [exact original RGBA crop ledger](../../provenance/folio-l/lineage.json) verifies each integral image.
