# Layered Fold

Two independent slotted content compartments with physical hinged lids and native alternatives.

![Original instrument](../../assets/strata-e-layered-fold.webp)

## Integration

Import [index.js](index.js) as a module and place `<strata-layered-fold name="sample"></strata-layered-fold>` inside a native form. See the [standalone demo](../../demos/strata-layered-fold/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `[boolean,boolean]`; invalid shapes are ignored.

## Verification

The [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.

## Physical rendering

Two separate original slate raster leaves pivot about opposing side hinges. Stage has empty parchment recesses, slot panels paint above the base but under each moving native lid; closed panels are hidden from layout. The alternative buttons remain available even when a leaf is rotated. [Original layer lineage](../../provenance/folio-e/layer-lineage.json).
