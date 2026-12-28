# Prefix Trie Cabinet

Explore an actual local trie over fixed fictional cabinet words, with matching terminal counts and independent next-letter branches.

![Original Prefix Trie Cabinet instrument](../../assets/strata-m-prefix-trie-cabinet.webp)

## Native state contract

Fixed twelve original generic cabinet words. A real trie is built from the fixed vocabulary; prefix lower-case ASCII max12; nextBranches reports true children and descendant terminal counts, matchingWords returns lexically sorted terminal words. Empty selects root; missing prefix gives zero results and no branches.

`value`: `{prefix:string}`. Derived/action API: `readonly matchingWords:string[]; readonly nextBranches:{letter:string;count:number}[];`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native input folds uppercase and strips nonletters. Native branch buttons append actual letter and return focus to input; Back removes one. A separate original raster index label is painted on each available branch. Text and buttons rendered through safe literal DOM. No external indexing or actual records. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-prefix-trie-cabinet name="sample"></strata-prefix-trie-cabinet>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-prefix-trie-cabinet/index.html), and [native browser fixture](../../tests/browser-m.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-m.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio M](../../docs/FOLIO-M.md); [exact original RGBA crop ledger](../../provenance/folio-m/lineage.json) verifies each integral image.
