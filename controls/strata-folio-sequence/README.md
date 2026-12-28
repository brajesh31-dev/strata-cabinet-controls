# Folio Sequence

[Standalone local demo](../../demos/strata-folio-sequence/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio B API](../../docs/FOLIO-B.md)

## State contract

value is normalized integer completion count 0–4. next is the next label or null when complete. User can complete only the next enabled leaf; activating an earlier completed leaf reopens it and truncates later count. Host setter controls actual completion. Form is count string.

All state is local per instance. Host property assignments do not pretend to be user changes. Native form reset restores source-defined defaults; observe after the default reset task. Disabled fieldsets omit associated values and disable interactive inputs. Use fictional synthetic data only.

## Physical interaction

Each brass plate is a real native button layered over original hinged folio artwork, revealing completion through a small physical opening and text mark. No fabricated process.

Original generated image layers are embedded losslessly. No audio or external art. Actual final visual fit, keyboard/pointer and reduced-motion gates remain pending hosted verification.

## Verification scenario

Complete Compare disabled at 0. Complete Index then Compare → 2. Reopen Index → 0, later leaves disabled. Host setter 9 clamps 4, next null; −1 becomes 0. Narrow touch activation.

The [native browser harness](../../tests/browser-b.mjs) also covers responsive width, reduced motion, independent companion instance, reset, disabled form inclusion and absence of page errors. Static evidence does not imply completed browser testing or publication.
