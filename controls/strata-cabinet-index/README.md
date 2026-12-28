# Cabinet Index

[Standalone demo](../../demos/strata-cabinet-index/index.html) · [Exact source](index.js) · [Type declaration](index.d.ts) · [API index](../../docs/API.md)

## Local contract

Value null or integer 0–3. Null means closed and no native form value. Selecting an open drawer closes it; selecting another moves the real active region. Roving focus Up/Down/Home/End is independent of selection. Invalid index is ignored.

A consumer can load the module once and set `element.value = 1`. This is an illustrative source-specific input, not a scientific reading or remote request. The default after native form reset is `null`. Read the actual `FormData` after reset in the next task.

## Physical choreography

Exact original cropped drawer-front layer visibly translates with its selection. Cabinet backdrop remains original. The labelled local region shows the selected category; focus movement alone must not open a drawer.

Keep focus visible and reduced-motion behavior equivalent to the same state. The form contract must not depend on time taken for artwork to visually settle. No audio or external asset fetch.

## Verification scenario

Focus Drawer 1; ArrowDown changes focus only, value null. Enter opens index 1, form "1"; Enter again closes. Rapid double activation returns null. Touch taps tested in narrow hosted jobs.

Also test independent second instance, disabled fieldset value exclusion, no page overflow at narrow width and no decorative motion when reduced motion is requested. These browser scenarios are prepared in [the native verification harness](../../tests/browser.mjs), not yet executed locally. No license or publication is claimed.
