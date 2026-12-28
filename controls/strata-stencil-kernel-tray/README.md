# Stencil Kernel Tray

Apply an actual fixed 3×3 toy kernel to a selected cell on a local 3×3 grid with zero padding.

![Original Stencil Kernel Tray instrument](../../assets/strata-k-stencil-kernel-tray.webp)

## Native state contract

Fixed 3×3 values 1–9, zero-based cell index0–8 and kernel box/cross/center. Symmetric box gives unit weight to all nine offsets; cross gives unit weight to center and four cardinal offsets; center gives weight2 only to center. Outside grid samples contribute zero.

`value`: `{cell:number;kernel:"box"|"cross"|"center"}`. Derived/action API: `readonly sum:number;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Nine native cell buttons expose selection through aria-pressed and independent patina stencil raster; select a mathematical kernel. Exact integer sum is computed and displayed. Fixed toy values, not real image processing. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-stencil-kernel-tray name="sample"></strata-stencil-kernel-tray>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-stencil-kernel-tray/index.html), and [native browser fixture](../../tests/browser-k.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-k.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio K](../../docs/FOLIO-K.md); [exact original RGBA crop ledger](../../provenance/folio-k/lineage.json) verifies each integral image.
