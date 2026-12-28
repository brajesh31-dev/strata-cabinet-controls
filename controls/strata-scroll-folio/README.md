# Scroll Folio

Actual scrollable fictional paper content synchronized with a percentage slider and independent original brass carriage.

![Original Scroll Folio instrument](../../assets/strata-i-scroll-folio.webp)

## Native state contract

Canonical form value is an integer percentage0–100. The genuine scrollable paper contains neutral fictional paragraphs longer than its viewport. The native scroll top determines actual percentage, and a programmatic number aligns the genuine scroll position to the same percentage without fabricating input events. The initial value and native reset are0.

`value`: `number`. Programmatic valid state updates synchronize real geometry and native form state silently. Genuine user actions emit composed bubbling events where appropriate. All data is local synthetic/neutral content, never sent, uploaded or stored outside the component.

## Physical interaction and accessibility

Scroll the paper itself (wheel, keyboard, ordinary touch scrolling), use the direct vertical native range on the actual brass slot or the labeled horizontal alternative, or commit Top/Middle/Bottom. The single detached original thumb moves along the actual slot; viewport resize local observer preserves canonical scroll percentage and disconnect cleans it up. Labeled native alternatives, focus states, disabled fieldset behavior and reduced-motion preference are built in.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-scroll-folio name="sample"></strata-scroll-folio>` in a form. See [exact type declaration](index.d.ts), [actual standalone demo](../../demos/strata-scroll-folio/index.html) and [native browser test](../../tests/browser-i.mjs). No public reuse license or package claim.

## Verification and provenance

The local [source-model gate](../../tests/model-i.mjs) supplements actual hosted browser verification and [Folio I evidence](../../docs/FOLIO-I.md) records their distinct status. Original [exact decoded RGBA lineage](../../provenance/folio-i/lineage.json) pins each embedded source crop.
