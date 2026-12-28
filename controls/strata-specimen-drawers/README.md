# Specimen Drawers

[Standalone demo](../../demos/strata-specimen-drawers/index.html) · [Exact source](index.js) · [Type declaration](index.d.ts) · [API index](../../docs/API.md)

## Local contract

Exactly three fixed sample IDs Spiral, Slate and Medal are a unique permutation. Activating a bay picks a pending source; a destination swaps two occupants and commits. Same source or Escape clears pending selection without modifying order. Undo stores up to 32 previous exact arrays. Duplicate/unknown label assignment is rejected.

A consumer can load the module once and set `element.value = ["Medal","Slate","Spiral"]`. This is an illustrative source-specific input, not a scientific reading or remote request. The default after native form reset is `["Spiral","Slate","Medal"]`. Read the actual `FormData` after reset in the next task.

## Physical choreography

Original detail crops physically rise from the tray and exchange positions, not cloned or removed. Native buttons support keyboard and tap. Selection and committed order represent different state.

Keep focus visible and reduced-motion behavior equivalent to the same state. The form contract must not depend on time taken for artwork to visually settle. No audio or external asset fetch.

## Verification scenario

Pick first bay then third, assert Medal/Slate/Spiral, Undo restores exact initial. Duplicate array must not change state. Escape after pick cancels.

Also test independent second instance, disabled fieldset value exclusion, no page overflow at narrow width and no decorative motion when reduced motion is requested. These browser scenarios are prepared in [the native verification harness](../../tests/browser.mjs), not yet executed locally. No license or publication is claimed.
