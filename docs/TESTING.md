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

The browser test was parsed locally, not run locally. No usable browser executable was found in the selected environment; no installation was attempted. Strict typed consumer compilation was unavailable locally; the hosted gate subsequently passed.

## Completed hosted matrix

Six actual browser jobs (930 / 390 / 320 px × standard / reduced motion) use Playwright with an existing hosted system Chrome executable (no browser installer), with synthetic local data. Gallery search filters actual controls. Each standalone route checks actual form values, user events, invalid input normalization, rapid swaps/reversal as applicable, reset, independent second instance, disabled fieldset exclusion, responsive overflow and reduced-motion transitions. See [native interactions](../tests/browser.mjs).

Visual review must additionally inspect actual original art fit, alpha fringes, direct target locations, material polish, touch behavior and nonoverlapping labels. Browser interaction results alone are not evidence that the visual benchmark is met. At source commit `aeb2c429e15f2a4f0caca0c738df5bb100103559`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554007) passed strict TypeScript consumer compilation, six actual viewport/motion Chrome jobs and deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554088) passed JavaScript/TypeScript, Actions and Python. All seven canonical routes plus sitemap, robots and custom 404 returned exact expected bytes; an unknown route returned genuine HTTP 404. An independent live visual inspection verified the material gallery and a real comparator swap changed the signed difference from −20 to +20. All four security alert lists were empty. The source preview is live; release and public registry distribution remain deferred.
