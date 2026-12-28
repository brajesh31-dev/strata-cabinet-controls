# Frame Register

Actual visual-only six-frame play/pause/seek and selectable frame rate, original rotating index disc.

![Original Frame Register instrument](../../assets/strata-j-frame-register.webp)

## Native state contract

Frame index integer0–5, rate1/2/4 frames per second, loop boolean. Transient playing state is not stored in form value. play() explicitly starts the local visual timer only when connected/enabled and not terminal nonloop; pause() stops it; actual frame ticks emit user-state events. Nonloop stops at frame5; looping returns to0.

`value`: `{frame:number;rate:1|2|4;loop:boolean}`. Derived/action API: `readonly playing:boolean; play():boolean; pause():boolean;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native seek range, rate selector, loop checkbox and Play/Pause/Reset provide actual controls. Original detached brass disc rotates according to the real frame index, with live frame readout; no sound or video output. Disabled form or disconnect clears actual timer. Reduced motion removes cosmetic transitions without hiding explicit frame state. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-frame-register name="sample"></strata-frame-register>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-frame-register/index.html), and [native browser fixture](../../tests/browser-j.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-j.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio J](../../docs/FOLIO-J.md); [exact original RGBA crop ledger](../../provenance/folio-j/lineage.json) verifies each integral image.
