# Crop Aperture

Select a bounded rectangle on an actual originally illustrated relief, showing its exact visible area without exporting anything.

![Original Crop Aperture instrument](../../assets/strata-g-crop-aperture.webp)

## Native contract

The canonical rectangle uses integer percentages; width and height 20–100, x and y clamped so the rectangle always fits. Visible area is width×height/100 percentage points. The bright relief image uses actual CSS inset clip-path above the dim full relief. Four separate original corner grips stay inside the actual selected rectangle.

`value`: `{x:number;y:number;width:number;height:number}`. Derived API: `readonly visibleArea:number;`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Drag the stage button to reposition the rectangle by its center; primary pointer capture and cancellation are handled. Arrow keys move one unit and Home moves to origin. Labeled ranges independently edit x, y, width and height; x/y bounds adjust to the current size. Native form reset restores 20,20,60,60. No file export. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-crop-aperture name="sample"></strata-crop-aperture>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-crop-aperture/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
