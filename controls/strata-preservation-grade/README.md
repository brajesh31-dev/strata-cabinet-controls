# Preservation Grade

[Standalone demo](../../demos/strata-preservation-grade/index.html) · [Exact source](index.js) · [Type declaration](index.d.ts) · [API index](../../docs/API.md)

## Local contract

Value integer 0–5, clamped/rounded; 0 is explicitly not graded. Each pan selects a number, Clear resets zero, arrows choose adjacent grades cyclically. Grade is only local sample rating; no real preservation instruction.

A consumer can load the module once and set `element.value = 3`. This is an illustrative source-specific input, not a scientific reading or remote request. The default after native form reset is `0`. Read the actual `FormData` after reset in the next task.

## Physical choreography

The actual five-pan artwork remains original. A separate tactile brass weight marker travels to the chosen pan. Removing it represents explicit zero state, not failure. Text output and aria-pressed mirror selected state.

Keep focus visible and reduced-motion behavior equivalent to the same state. The form contract must not depend on time taken for artwork to visually settle. No audio or external asset fetch.

## Verification scenario

Choose 3, ArrowRight chooses 4, Clear yields 0. Assign 99 clamps to 5; assign −2 clamps zero. Narrow touch tap selects grade 2.

Also test independent second instance, disabled fieldset value exclusion, no page overflow at narrow width and no decorative motion when reduced motion is requested. These browser scenarios are prepared in [the native verification harness](../../tests/browser.mjs), not yet executed locally. No license or publication is claimed.
