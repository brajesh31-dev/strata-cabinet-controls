# Brush Mosaic Slate

Paint a real 4×4 slate mosaic with one of four local tones, pointer strokes and exact last-stroke undo.

![Original Brush Mosaic Slate instrument](../../assets/strata-i-brush-mosaic-slate.webp)

## Native state contract

A fixed array of16 integer tones0–3, with selected brush tone0–3. 0 is empty slate; 1 copper ochre, 2 sea green, 3 chalk. Actual 4×4 CSS grid cells show the selected tone. toneCounts counts exact cells for each of four tones. Undo restores the prior array of most recent completed stroke/clear, not the current chosen brush.

`value`: `{cells:(0|1|2|3)[];brush:0|1|2|3}`. Derived/action API: `readonly canUndo:boolean; readonly toneCounts:number[]; undo():boolean;`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Pointer down/capture paints actual cell under pointer; dragging crosses and paints each encountered cell, releasing commits one reversible stroke. Pointer cancellation restores pre-stroke state and preserves earlier undo. Native cell buttons also paint by keyboard activation. The original detached stamp moves to represent chosen brush. Neutral local artwork only, no export. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-brush-mosaic-slate name="sample"></strata-brush-mosaic-slate>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-brush-mosaic-slate/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
