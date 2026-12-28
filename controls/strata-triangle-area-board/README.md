# Triangle Area Board

Three local fictional points define a real plotted triangle and exact unsigned shoelace area; move active vertex.

![Original Triangle Area Board instrument](../../assets/strata-h-triangle-area-board.webp)

## Native contract

Three local abstract point pairs with integer coordinates0–100, active index0–2. Exact unsigned area is absolute shoelace sum divided by two; collinear/identical points yield zero. Real SVG polygon receives exactly the three coordinate pairs. No equipment, actual navigation or real-world dimensions.

`value`: `{points:[[number,number],[number,number],[number,number]];active:0|1|2}`. Derived/action API: `readonly area:number;`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Choose active vertex using native select, direct primary pointer dragging and keyboard arrows, or labeled X/Y range alternatives. Original brass point peg layers follow actual SVG point coordinates with the active peg distinguished; pointer capture release and cancellation are explicit. Reset restores default points and first active marker. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-triangle-area-board name="sample"></strata-triangle-area-board>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-triangle-area-board/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
