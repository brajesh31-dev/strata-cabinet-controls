# Contrast Plaque

Compare two real local colors and compute their sRGB relative luminance ratio.

![Original Contrast Plaque instrument](../../assets/strata-f-contrast-plaque.webp)

## Native contract

Two exact six-digit hexadecimal sRGB colors normalized to lowercase. Convert each channel to linear sRGB (threshold .04045), weighted luminance .2126/.7152/.0722, ratio (bright+.05)/(dark+.05). Black/white ratio 21, identical 1. Do not infer actual accessibility compliance or surface lighting.

`value`: `{a:string;b:string}`. Read-only derived state: `readonly ratio:number;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

Both color wells paint their actual current CSS color values. Use standard native color input or Swap, reset. The reported ratio is symmetric and exposed as a number, rounded only by the textual readout. Programmatic invalid hex ignored. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-contrast-plaque name="sample"></strata-contrast-plaque>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-contrast-plaque/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
