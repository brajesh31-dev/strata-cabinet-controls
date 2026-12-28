# Scale Curve Dial

Actual monotonic normalized curve mapping on a physical rail, with one moving brass carriage.

![Original Scale Curve Dial instrument](../../assets/strata-k-scale-curve-dial.webp)

## Native state contract

Input integer0–100 and curve linear/square/root. mapped=100*f(input/100), exact floating-point arithmetic; the shown output is rounded to two decimals, while the API retains full precision. Invalid curve is ignored.

`value`: `{input:number;curve:"linear"|"square"|"root"}`. Derived/action API: `readonly mapped:number;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native direct range and number edit actual input; select changes the curve. An independently rendered brass carriage moves according to mapped rather than raw input; no machinery/calibration. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-scale-curve-dial name="sample"></strata-scale-curve-dial>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-scale-curve-dial/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
