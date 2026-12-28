# Run-Length Spool

Ordered Unicode codepoint run-length encoding of bounded local literal text, exact roundtrip and selected run.

![Original Run-Length Spool instrument](../../assets/strata-h-run-length-spool.webp)

## Native contract

Bounded local text at most120 UTF-16 code units. Iteration over Unicode codepoints groups consecutive identical symbols into ordered {symbol,count} records, retaining literal whitespace. The derived decodedText joins repeated codepoints and must equal the original. Empty text has no runs and index0; selected index clamps to valid run.

`value`: `{text:string;index:number}`. Derived/action API: `readonly runs:{symbol:string;count:number}[]; readonly decodedText:string;`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Native textarea changes source and returns to first run; Previous/Next honor actual bounds. The independent original spool rotates with selected run and the actual paper window renders the symbol/count, labeling whitespace clearly. No actual upload, file export, secret input or compression service. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-run-length-spool name="sample"></strata-run-length-spool>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-run-length-spool/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
