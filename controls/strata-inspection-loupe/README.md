# Inspection Loupe

[Standalone demo](../../demos/strata-inspection-loupe/index.html) · [Exact source](index.js) · [Type declaration](index.d.ts) · [API index](../../docs/API.md)

## Local contract

Value is {zoom,x,y}; zoom normalized 1–3 in .5 steps; coordinates are integer 0–100, local illustration only. Native range alternatives give independent exact inputs. Pointer capture is per instance; move updates local x/y and end commits change. Keyboard arrow keys on the lens surface move by five coordinate units.

A consumer can load the module once and set `element.value = {"zoom":2.5,"x":40,"y":30}`. This is an illustrative source-specific input, not a scientific reading or remote request. The default after native form reset is `{"zoom":2,"x":50,"y":50}`. Read the actual `FormData` after reset in the next task.

## Physical choreography

A code-native brass lens sits atop the original cast tile and uses a real magnified background from that image, following current zoom and coordinates. No camera, sensor, scientific measurement or external image.

Keep focus visible and reduced-motion behavior equivalent to the same state. The form contract must not depend on time taken for artwork to visually settle. No audio or external asset fetch.

## Verification scenario

Set zoom 9, x −1, y 999; assert {zoom:3,x:0,y:100}. ArrowRight changes x to 5. Pointer drag to 80%/20% changes coordinates. Reset exact default.

Also test independent second instance, disabled fieldset value exclusion, no page overflow at narrow width and no decorative motion when reduced motion is requested. These browser scenarios are prepared in [the native verification harness](../../tests/browser.mjs), not yet executed locally. No license or publication is claimed.
