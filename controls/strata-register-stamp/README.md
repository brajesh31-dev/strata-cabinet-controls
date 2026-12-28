# Register Stamp

[Standalone local demo](../../demos/strata-register-stamp/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio B API](../../docs/FOLIO-B.md)

## State contract

value is string or null; draft is a string, truncated to 24 UTF-16 code units. A valid stamp requires two nonblank characters by trim length. An edit to a changed draft invalidates the committed value. A direct host assignment of valid value sets both committed and draft, while null clears. Uncommitted form value is absent and custom-invalid.

All state is local per instance. Host property assignments do not pretend to be user changes. Native form reset restores source-defined defaults; observe after the default reset task. Disabled fieldsets omit associated values and disable interactive inputs. Use fictional synthetic data only.

## Physical interaction

The original cropped platen is a real button. Its press state and the paper slip reveal the literal committed text, not an HTML template. Editing retracts the stamp.

Original generated image layers are embedded losslessly. No audio or external art. Actual final visual fit, keyboard/pointer and reduced-motion gates remain pending hosted verification.

## Verification scenario

Enter X → press disabled. Enter Cast 17 → press stamps and form valid. Edit to Cast 18 → form value absent and invalid. Stamp again, then Clear. A direct invalid assignment is ignored.

The [native browser harness](../../tests/browser-b.mjs) also covers responsive width, reduced motion, independent companion instance, reset, disabled form inclusion and absence of page errors. Static evidence does not imply completed browser testing or publication.
