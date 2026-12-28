# Bracket Balance Folio

Actual local bracket parsing, first mismatch and unmatched opening position with literal paper trace.

![Original Bracket Balance Folio instrument](../../assets/strata-l-bracket-balance-folio.webp)

## Native state contract

Bounded UTF-16 text100; parse only ASCII bracket pairs (),[],{} using a real stack. proof returns validity, first mismatched closing position or most recent unmatched opener, reason and current stack depth. Other characters ignored. Empty is balanced.

`value`: `{text:string}`. Derived/action API: `readonly proof:{valid:boolean;index:number|null;reason:"balanced"|"mismatch"|"unclosed";depth:number};`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native textarea and two worked examples update the exact paper. The marked code-unit and separate inspection pointer track actual offset; text is literal DOM, never markup. No parser for code execution. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-bracket-balance-folio name="sample"></strata-bracket-balance-folio>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-bracket-balance-folio/index.html), and [native browser fixture](../../tests/browser-l.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-l.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio L](../../docs/FOLIO-L.md); [exact original RGBA crop ledger](../../provenance/folio-l/lineage.json) verifies each integral image.
