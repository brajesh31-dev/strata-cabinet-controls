# Gradient Bridge

Two actual local sRGB endpoint colors, arithmetic middle color and a movable stop on a genuine painted CSS gradient.

![Original Gradient Bridge instrument](../../assets/strata-h-gradient-bridge.webp)

## Native contract

Two six-digit sRGB hexadecimal endpoints and integer middle stop 0–100. Middle color is the round-to-nearest arithmetic mean of the encoded channel values, not perceptual mixing or actual material color. The cssGradient getter provides a real three-stop 90° CSS linear-gradient.

`value`: `{a:string;b:string;middle:number}`. Derived/action API: `readonly middleColor:string; readonly cssGradient:string;`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Two native color inputs change actual paint. A direct range above the original brass bridge and labeled alternative move the single detached grip at the current stop. Swap exchanges endpoints, retaining stop position; native reset restores initial colors and50. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-gradient-bridge name="sample"></strata-gradient-bridge>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-gradient-bridge/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
