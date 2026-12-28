# Inlay Unit Rail

Canonical local centimetre value with independently selectable display unit and physical sliding jaw.

![Original instrument](../../assets/strata-e-inlay-unit-rail.webp)

## Integration

Import [index.js](index.js) as a module and place `<strata-inlay-unit-rail name="sample"></strata-inlay-unit-rail>` inside a native form. See the [standalone demo](../../demos/strata-inlay-unit-rail/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `{amount:number;unit:"cm"|"in"}`; invalid shapes are ignored.

## Verification

The [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.

## Physical rendering

The rail stage has an empty continuous slot. Its only rendered jaw is the independent original RGBA image; the native direct range and numeric alternative share the same canonical value. The jaw has a higher paint layer than the static stage, pointer events disabled, with the native range above it. [Original layer lineage](../../provenance/folio-e/layer-lineage.json).
