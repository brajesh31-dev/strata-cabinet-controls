# Decimal Rounding Wheel

Exact integer-thousandths rounding to chosen display precision with explicit direction or half-away tie policy.

![Original Decimal Rounding Wheel instrument](../../assets/strata-f-decimal-rounding-wheel.webp)

## Native contract

Canonical milli is an integer thousandths value −99999 through 99999; precision integer 0–3. Rounding uses integer quotient/remainder at factor 10^(3−precision). Half-away handles exact ties of either sign; floor/ceiling are mathematical direction, and fixed trailing digits preserved. Negative zero formats as zero.

`value`: `{milli:number;precision:number;mode:"half-away"|"floor"|"ceil"}`. Read-only derived state: `readonly roundedText:string;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

The original brass dial rotates to four precision detents. Use direct native slider, labeled alternative precision range, bounded integer thousandths input, and native rule select. Default 1255 at precision2 half-away yields 1.26. Fictional arithmetic only, not financial/safety advice. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-decimal-rounding-wheel name="sample"></strata-decimal-rounding-wheel>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-decimal-rounding-wheel/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
