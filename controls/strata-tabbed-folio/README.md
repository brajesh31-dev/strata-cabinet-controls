# Tabbed Folio

True single-active native tab interface, keyboard focus and actual named slotted panels in a physical folio.

![Original Tabbed Folio instrument](../../assets/strata-h-tabbed-folio.webp)

## Native contract

Single active tab index0,1,2. Actual tablist contains three native buttons with tab role, aria-selected, matching aria-controls, and roving tabindex. Panels have matching tabpanel semantics and actual named slots first, second, third; hidden panels are not shown.

`value`: `0|1|2`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Click a tab, or focus and press ArrowLeft/Right with wrapping or Home/End. Keyboard navigation activates its page and moves focus to selected tab. Original separate brass pull tab rasters rise with real selected state. Alternate reset restores first tab. Actual host-provided slot content appears only for active panel. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-tabbed-folio name="sample"></strata-tabbed-folio>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-tabbed-folio/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
