# Cast Rotation

[Standalone local demo](../../demos/strata-cast-rotation/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio B API](../../docs/FOLIO-B.md)

## State contract

The numeric value setter accepts finite numbers, rounds to nearest quarter-turn and normalizes mod 360. Getter is 0, 90, 180 or 270. Form value is the string angle. No actual geolocation, machinery, or scientific use.

All state is local per instance. Host property assignments do not pretend to be user changes. Native form reset restores source-defined defaults; observe after the default reset task. Disabled fieldsets omit associated values and disable interactive inputs. Use fictional synthetic data only.

## Physical interaction

The original central cast is an exact image region that genuinely rotates. A brass marker and direct rotor button move with it; nearest-turn difference avoids a 270° visual reverse from 270 to zero.

Original generated image layers are embedded losslessly. No audio or external art. Actual final visual fit, keyboard/pointer and reduced-motion gates remain pending hosted verification.

## Verification scenario

Click rotor → 90. Counterclockwise → 0. ArrowLeft → 270, ArrowRight → 0. Set −450 → 270; invalid string ignored. Narrow touch tap advances.

The [native browser harness](../../tests/browser-b.mjs) also covers responsive width, reduced motion, independent companion instance, reset, disabled form inclusion and absence of page errors. Static evidence does not imply completed browser testing or publication.
