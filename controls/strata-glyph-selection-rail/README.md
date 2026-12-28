# Glyph Selection Rail

Actual native bounded text field caret/selection, two logical endpoint carriages and literal visible selected substring.

![Original Glyph Selection Rail instrument](../../assets/strata-i-glyph-selection-rail.webp)

## Native state contract

Local single-line text at most80 UTF-16 code units; ordered start/end indices clamp to its code-unit length. selectedText is exact native string slice, selectionLength=end−start. Actual input selectionStart/End and form state synchronize. The physical carriage scale is numeric code-unit position, not measured rendered glyph width.

`value`: `{text:string;start:number;end:number}`. Derived/action API: `readonly selectedText:string; readonly selectionLength:number;`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Use native text input with ordinary selection/caret controls, or two labeled range alternatives with crossing prevented. Select all and Collapse to end are explicit local selection changes. Exact selected substring is mirrored in a real highlighted span, and two original brass carriage layers show endpoint positions. No clipboard, secret data or file export. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-glyph-selection-rail name="sample"></strata-glyph-selection-rail>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-glyph-selection-rail/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
