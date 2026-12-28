# Detent Step Rail

Requested local position and actual nearest integer detent at selectable step, reflected by a separate brass carriage.

![Original Detent Step Rail instrument](../../assets/strata-j-detent-step-rail.webp)

## Native state contract

Requested integer0–100 and step one of5,10,20,25, all divide100. snapped is Math.round(requested/step)×step, exact nearest discrete value with ties upward. Invalid step leaves state unchanged. The canonical form retains requested position and step, with derived snapped readout.

`value`: `{requested:number;step:5|10|20|25}`. Derived/action API: `readonly snapped:number;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Direct native range above the original open rail and native number field edit requested position; labeled select changes step. One independent original brass jaw moves only to actual snapped positions (no fixed installed ghost jaw). Native reset requested43 and step10. Local toy units only, not equipment calibration. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-detent-step-rail name="sample"></strata-detent-step-rail>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-detent-step-rail/index.html), and [native browser fixture](../../tests/browser-j.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-j.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio J](../../docs/FOLIO-J.md); [exact original RGBA crop ledger](../../provenance/folio-j/lineage.json) verifies each integral image.
