# Type Sample Rail

Actual local CSS font size and line-height change via two independent physical rail controls.

![Original instrument](../../assets/strata-e-type-sample-rail.webp)

## Integration

Import [index.js](index.js) as a module and place `<strata-type-sample-rail name="sample"></strata-type-sample-rail>` inside a native form. See the [standalone demo](../../demos/strata-type-sample-rail/index.html) and the exact [type declaration](index.d.ts). No dependencies or network requests. Programmatic `value` updates synchronize the physical view and form data without dispatching user events. Native keyboard and pointer input dispatches input/change events as appropriate; host form reset restores the initial sample. Disabled fieldsets disable the native inner controls. Set values with the documented shape `{size:number;leading:number}`; invalid shapes are ignored.

## Verification

The [Folio E browser test](../../tests/browser-e.mjs) verifies the actual state and form submission, not just screenshot appearance. Fresh generated source preview; original prior E bytes were lost. No license or public package release is granted.
