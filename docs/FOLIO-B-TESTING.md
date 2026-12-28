# Folio B verification

## Actually run

`node tests/check-b.mjs` verifies six JS syntax checks, one folder/runtime per exact registered tag, matching private typed exports, original atlas hash, 10 derived crop hashes, exact embedded WebP bytes, six standalone routes, no runtime imports or relevant network/audio/storage/clipboard APIs. Browser script syntax is checked only. In addition, `python provenance/folio-b/check-crops.py` passed all ten exact decoded RGBA pixel comparisons against the documented source regions (not just compressed byte hashes).

## Prepared, not executed locally

- `npm run typecheck`: strict consumer test, positive DOM tag inference and six expected negative misuse cases.
- Existing Chrome only: `CHROMIUM_PATH=/path/to/existing/chrome STRATA_WIDTH=390 STRATA_MOTION=reduce npm test`.
- Matrix: 930, 390, 320 pixels × normal and reduced motion.

The [browser harness](../tests/browser-b.mjs) verifies actual filter/commit/validity, real rotated values, conservation, stable tie order, invalid assignments, prerequisite blocks, clearing, native form state and event occurrence. It checks rapid reversals, focus/keyboard, narrow touch, companion instance and reset, disabled controls/form exclusion, reduced transitions and horizontal overflow. No audio or external data actions. The current local environment has no usable Chrome executable or TypeScript compiler; no installer was run. At exact source commit `cd892ddd06a37e31d8b10e4ad6d69ac83a538700`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52227299833) passed both strict TypeScript suites, six actual width/motion Chrome jobs running all 12 controls, and deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52227299779) passed. The earlier real TypeScript failure exposed a collision with native Element.matches(); the Ledger computed API was renamed to matchingRecords, preserving the native method and adding a browser/type regression. Actual public checks matched all 13 canonical pages plus sitemap, robots, 404 and corrected ledger module bytes (17 total); live inspection showed the actual filing tray, a functional native selector method and filtering six synthetic records to the Slate match.

## Integration boundary

This integrated candidate keeps catalog-b.js and a local validity-aware demo host, while the root gallery merges separate namespace entries. The first six runtime/declarations/demos/artwork and original atlas/generator are byte-identical. Both browser suites run in each integrated hosted matrix job. The target remains 76; never report 12 live until six additional controls genuinely deploy and pass interaction/visual verification.
