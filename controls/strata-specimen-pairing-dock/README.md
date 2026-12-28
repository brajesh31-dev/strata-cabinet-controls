# Specimen Pairing Dock

One-to-one local specimen associations with occupied-destination rejection and unlink.

![Original instrument](../../assets/strata-e-specimen-pairing-dock.webp)

## Integration

Import [index.js](index.js) as a module and place `<strata-specimen-pairing-dock name="sample"></strata-specimen-pairing-dock>` inside a native form. See the [standalone demo](../../demos/strata-specimen-pairing-dock/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `{left:"A"|"B"|"C";right:"X"|"Y"|"Z"}[]`; invalid shapes are ignored.

## Verification

The [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.
