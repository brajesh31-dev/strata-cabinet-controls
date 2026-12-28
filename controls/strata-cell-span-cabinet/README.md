# Cell Span Cabinet

Actual 3×3 grid with one constrained rectangular merged region and independently remaining real cells.

![Original Cell Span Cabinet instrument](../../assets/strata-i-cell-span-cabinet.webp)

## Native state contract

One rectangular merged region in a fixed 3×3 abstract layout. Anchor row/column each clamp to0–2; spans clamp to1 through remaining rows/columns. Actual coveredCells=rows×columns; tileCount=10−coveredCells (one merged tile plus unaffected cells). Actual grid spans cover real occupancy, remaining single cells never overlap.

`value`: `{row:number;column:number;rows:number;columns:number}`. Derived/action API: `readonly coveredCells:number; readonly tileCount:number;`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Four native ranges adjust anchor and spans; span ranges dynamically enforce available space. Original brass label plate fills the actual merged grid area. Single cell keeps anchor and clears spans to1; native reset restores top-left2×2. This is local CSS layout, not construction. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-cell-span-cabinet name="sample"></strata-cell-span-cabinet>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-cell-span-cabinet/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
