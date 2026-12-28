# Direction Proof Board

Actual CSS inline direction and logical alignment of a neutral local sample paragraph; original marker follows the alignment.

![Original Direction Proof Board instrument](../../assets/strata-i-direction-proof-board.webp)

## Native state contract

direction is actual CSS ltr or rtl, align is start, center, end or justify. Logical start/end map to opposite physical marker locations when inline direction reverses; center/justify marker remains centered. Actual proof paragraph uses CSS direction and text-align, with no translated text or external input.

`value`: `{direction:"ltr"|"rtl";align:"start"|"center"|"end"|"justify"}`. Derived/action API: `readonly markerPosition:number;`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Two independent labeled native selects set direction/align. The separate original brass marker shifts on the actual guide; native reset is ltr/start. No real language claims beyond actual CSS logical rendering. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-direction-proof-board name="sample"></strata-direction-proof-board>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-direction-proof-board/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
