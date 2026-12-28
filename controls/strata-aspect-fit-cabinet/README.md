# Aspect Fit Cabinet

Resize a real local display frame and switch actual CSS contain/cover fit of an original relief; normalized fit scale.

![Original Aspect Fit Cabinet instrument](../../assets/strata-h-aspect-fit-cabinet.webp)

## Native contract

The viewport uses a square logical work surface and integer width/height 25–84. The original relief natural width defines 100 normalized units; natural aspect ratio determines its normalized height. The numerical scale is min or max of actual logical frame-to-source ratios respectively, returning null until original image dimensions decode. CSS object-fit is the real contain or cover rule.

`value`: `{width:number;height:number;mode:"contain"|"cover"}`. Derived/action API: `readonly fitScale:number|null;`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Two independent native ranges change the actual viewport dimensions, with an independently rendered original empty aperture positioned behind it. The relief fits inside its own clipping viewport, not a cropped placeholder. The native select chooses actual contain or cover and form reset restores 70×48 contain. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-aspect-fit-cabinet name="sample"></strata-aspect-fit-cabinet>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-aspect-fit-cabinet/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
