# Clay Hue Dial

[Standalone local demo](../../demos/strata-clay-hue-dial/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio C API](../../docs/FOLIO-C.md)

## State contract

value {hue,saturation}, finite rounded/clamped to hue 0–355 and saturation 0–100, multiples of five. cssColor read-only HSL string at lightness 50%. Direct pointer selects circular hue, keyboard wraps; saturation native range independent. Form exact CSS string.

The native Element.matches(selector) remains untouched. All values are per instance and use fictional data. Host property setters do not pretend to be user interactions. Native disabled fieldset and reset callbacks govern inclusion/defaults; observe after reset. No external service.

## Physical choreography

A moving brass pointer follows actual hue around the original color dial. The plaque displays genuine CSS background color; it is not a pigment mixing or chemical formula.

Original source image bytes and crop provenance are exact. Native keyboard, pointer and reduced-motion behavior are part of the prepared browser gate, not an already-passed visual claim.

## Regression scenario

Set out-of-range clamps, ArrowRight wraps 355→0, saturation End→100 and exact HSL form. Direct pointer right side near 90 degrees; narrow touch top near zero. Reset default 35/65.

The [browser harness](../../tests/browser-c.mjs) also verifies independent companion state, reset, disabled form value exclusion, responsive width, reduced motion and absence of page errors. Local static checks passed; hosted type/browser/visual verification pending. No license or publication.
