# Edit Distance Reel

Actual Levenshtein distance between bounded local Unicode-codepoint sequences and original moving reading reel.

![Original Edit Distance Reel instrument](../../assets/strata-i-edit-distance-reel.webp)

## Native state contract

Two local single-line strings each at most32 UTF-16 code units; distance is exact Levenshtein edit count over Unicode codepoints. Each insertion, deletion or substitution costs1; identity0, symmetry preserved, empty comparison equals codepoint count. Programmatic invalid/overlength input ignored.

`value`: `{left:string;right:string}`. Derived/action API: `readonly distance:number;`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Native text inputs commit local changes; Swap reverses ordering, Reset restores SLATE/STATE. Original detached reel rotation and real numeric display reflect derived distance; the literal neutral sample text is rendered with textContent. No authentication or sensitive records. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-edit-distance-reel name="sample"></strata-edit-distance-reel>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-edit-distance-reel/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
