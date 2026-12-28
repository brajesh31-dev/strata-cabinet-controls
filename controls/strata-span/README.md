# Strata Span

[Standalone demo](../../demos/strata-span/index.html) · [Exact source](index.js) · [Type declaration](index.d.ts) · [API index](../../docs/API.md)

## Local contract

A pair of range controls brackets four numbered fictional layers. The first flag refers to the lower ordinal, last flag to the upper. Programmatic input [4,1] normalizes to [1,4]; a native upper/lower interaction clamps at the other endpoint rather than swapping handles. Equal endpoints are valid. Both direct edge ranges and ordinary alternate ranges synchronize to the same state.

A consumer can load the module once and set `element.value = [2,3]`. This is an illustrative source-specific input, not a scientific reading or remote request. The default after native form reset is `[1,4]`. Read the actual `FormData` after reset in the next task.

## Physical choreography

Place actual native value on each flag’s vertical position and bracket height. A user change shows the same output while changing the original plate only as artwork. Rapid reversal retargets CSS without a delayed commit.

Keep focus visible and reduced-motion behavior equivalent to the same state. The form contract must not depend on time taken for artwork to visually settle. No audio or external asset fetch.

## Verification scenario

Set [4,1], assert [1,4]; set [2,3], then focus the lower alternate and press End, assert [3,3]. Home returns [1,3]. Reset restores [1,4].

Also test independent second instance, disabled fieldset value exclusion, no page overflow at narrow width and no decorative motion when reduced motion is requested. These browser scenarios are prepared in [the native verification harness](../../tests/browser.mjs), not yet executed locally. No license or publication is claimed.
