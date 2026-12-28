# Verification

## Completed locally

`node tests/check.mjs` checks:
- The fixed target of 76 versus actual count six.
- Exact atlas and generated lossless asset hashes.
- Every standalone JS syntax and matching registered tag; one source per control.
- Actual decoded embedded WebP bytes equal each declared local asset.
- Every relative export and standalone demo entry.
- No runtime imports, external URL, or relevant network/audio/clipboard/storage APIs.
- Private manifest and unlicensed status.

The browser test was parsed, not run. No usable browser executable was found in the selected environment; no installation was attempted. Strict typed consumer compilation is prepared, not run (compiler absent).

## Prepared hosted matrix

Six actual browser jobs (930 / 390 / 320 px × standard / reduced motion) use Playwright with an existing hosted system Chrome executable (no browser installer), with synthetic local data. Gallery search filters actual controls. Each standalone route checks actual form values, user events, invalid input normalization, rapid swaps/reversal as applicable, reset, independent second instance, disabled fieldset exclusion, responsive overflow and reduced-motion transitions. See [native interactions](../tests/browser.mjs).

Visual review must additionally inspect actual original art fit, alpha fringes, direct target locations, material polish, touch behavior and nonoverlapping labels. Browser interaction results alone are not evidence that the visual benchmark is met. No release or Pages deployment until authorized; prepared Pages action requires static and all browser gates.
