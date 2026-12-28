# Priority Queue Tray

Actual bounded toy queue: insert independent labeled tokens and extract smallest priority, FIFO within ties.

![Original Priority Queue Tray instrument](../../assets/strata-l-priority-queue-tray.webp)

## Native state contract

Up to six fictional local entries with unique positive integer IDs, priority0–9; nextId strictly exceeds all entries and bounded1000. Lower priority value first, ties by insertion ID. insert uses bounded draft; extract returns exact earliest minimum token or null. Value defensive snapshots; nextId monotonic between resets.

`value`: `{entries:{id:number;priority:number}[];nextId:number;draft:number}`. Derived/action API: `readonly ordered:{id:number;priority:number}[]; insert():boolean; extract():{id:number;priority:number}|null;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Use native number input, Insert token and Extract first. Actual detached raster tokens display ordered local values, first token rises. Full/empty/exhausted state disables action; form retains insertion array and nextId, not merely visual sorted view. No external task queue. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-priority-queue-tray name="sample"></strata-priority-queue-tray>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-priority-queue-tray/index.html), and [native browser fixture](../../tests/browser-l.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-l.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio L](../../docs/FOLIO-L.md); [exact original RGBA crop ledger](../../provenance/folio-l/lineage.json) verifies each integral image.
