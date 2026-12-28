# Layer Stack Tray

Four independent originally generated specimen plates with actual overlapping stack z-order and native selected-layer actions.

![Original Layer Stack Tray instrument](../../assets/strata-j-layer-stack-tray.webp)

## Native state contract

Four fixed unique local specimen identifiers fern,spiral,shell,rings. order is a back-to-front permutation; selected is one valid identifier. frontLayer is the last ordered identifier, and move(±1)/bringFront modify real array and actual layer z-index. Invalid/duplicate permutations ignored.

`value`: `{order:("fern"|"spiral"|"shell"|"rings")[];selected:"fern"|"spiral"|"shell"|"rings"}`. Derived/action API: `readonly frontLayer:"fern"|"spiral"|"shell"|"rings"; move(delta:-1|1):boolean; bringFront():boolean;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Four genuinely different original alpha plate images overlap on a vacant tray. Select directly where a plate is accessible or use the native selector for any layer, then move forward/backward or bring to front. Original selected plate visibly lifts and real z-index determines overlap. Reset original order and selection. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-layer-stack-tray name="sample"></strata-layer-stack-tray>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-layer-stack-tray/index.html), and [native browser fixture](../../tests/browser-j.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-j.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio J](../../docs/FOLIO-J.md); [exact original RGBA crop ledger](../../provenance/folio-j/lineage.json) verifies each integral image.
