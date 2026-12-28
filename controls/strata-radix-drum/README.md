# Radix Drum

Convert bounded integers into exact binary, octal, decimal or hexadecimal display on a separate brass readout drum.

![Original Radix Drum instrument](../../assets/strata-f-radix-drum.webp)

## Native contract

A finite integer clamped to 0–255 and a radix constrained to 2,8,10,16. Representation is the native exact uppercase radix string without padding; 255 in base16 is FF. Invalid mode leaves both state fields unchanged.

`value`: `{integer:number;base:2|8|10|16}`. Read-only derived state: `readonly representation:string;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

The separate brass cylinder rotates when actual base changes. The exact digit readout remains legible above the cylinder. Use native number or range to select integer and select element for base. Native reset restores 42 in base16. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-radix-drum name="sample"></strata-radix-drum>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-radix-drum/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
