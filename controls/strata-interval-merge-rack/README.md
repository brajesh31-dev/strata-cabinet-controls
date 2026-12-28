# Interval Merge Rack

Up to three bounded local numeric intervals, actual sorted union with covered length; remove last or clear.

![Original Interval Merge Rack instrument](../../assets/strata-f-interval-merge-rack.webp)

## Native contract

Each of up to three entered intervals is an ordered tuple of integer endpoints 0–100. Input order remains intact in value; merged is a sorted, deep-copied union, merging overlap and touching endpoints. Covered length uses endpoint differences, not inclusive integer count. Invalid objects or reversed endpoints are rejected.

`value`: `[number,number][]`. Read-only derived state: `readonly merged:[number,number][]; readonly coveredLength:number;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

The actual lanes show each entered interval with separate brass tab at its end. Edit two draft numbers then Add interval (or Enter), remove last, clear. Draft changes do not emit committed form state. Invalid/reversed draft or full rack disables Add. Native reset restores [10,35] and [30,60], draft [65,85]. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-interval-merge-rack name="sample"></strata-interval-merge-rack>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-interval-merge-rack/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
