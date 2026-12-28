# Literal Replace Press

Literal case-sensitive non-overlapping local replace-all with bounded result and latest undo.

![Original instrument](../../assets/strata-e-literal-replace-press.webp)

## Integration

Import [index.js](index.js) as a module and place `<strata-literal-replace-press name="sample"></strata-literal-replace-press>` inside a native form. See the [standalone demo](../../demos/strata-literal-replace-press/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `{text:string;find:string;replacement:string}`; invalid shapes are ignored.

## Verification

The [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.

## Physical rendering

The empty frame contains two independent brass stamp head cutouts as native buttons, above the actual paper. Pressing applies literal replacement and the main head settles in its engaged position only on success; undo returns it to rest. Overflow/rejected operations cannot create a false engaged state. [Original layer lineage](../../provenance/folio-e/layer-lineage.json).
