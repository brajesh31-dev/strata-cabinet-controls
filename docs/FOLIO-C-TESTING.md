# Folio C verification

## Completed locally

`node tests/check-c.mjs` verifies six JS module syntax checks, exact tags, typed private exports, six demo routes, original atlas/crop hashes and exact embedded WebP bytes, no relevant network/audio/storage/clipboard or runtime import APIs, and no reserved HTMLElement property getter override. Browser and strict TypeScript fixture syntax are parsed only.

`python provenance/folio-c/check-crops.py` passed all ten exact decoded RGBA comparisons to the original atlas source regions. The original PNG, source prompt and lossless crop ledger remain preserved.

## Prepared hosted gates

Use `CHROMIUM_PATH=/path/to/existing/chrome STRATA_WIDTH=390 STRATA_MOTION=reduce npm test` only with an existing authorized Chrome executable. No browser installer. Actual tested widths 930, 390, 320 × normal and reduced motion are prepared in [the native harness](../tests/browser-c.mjs). Strict `npm run typecheck` uses [consumer fixture](../tests/types-c.ts), six expected negative type cases, and an explicit native matches(selector) test.

The timer waits for real elapsed state, pauses and tests no further decrement, then tests actual completion. Relief wipe checks direct pointer and native range boundaries. Matrix checks focused versus selected states and narrow touch. Tag Rack verifies duplicate prevention, bounded capacity and exact removal undo. Set Tray verifies stable operations, invalid draft form exclusion and getter-copy isolation. Hue Dial checks actual circular pointer, keyboard wrap, saturation and exact CSS form data. All checks cover real native form values, independent instance, reset, disabled fieldset, reduced motion and overflow. No generated audio, external data or side effects.

No usable local browser or strict compiler is available, so hosted typecheck/browser/visual gates remain pending. This integrated candidate is not yet deployed or licensed. The existing two verified folios’ protected original bytes are unchanged; combined source has eighteen controls with twelve previously verified live.
