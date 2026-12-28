# Folio H — Six original instrument contracts

Forty-two previously verified live native controls remain exact; six original Folio H modules bring the verified live source preview to 48 of fixed target 76. Hosted gate passed.

## [Aspect Fit Cabinet](../controls/strata-aspect-fit-cabinet/README.md)

The viewport uses a square logical work surface and integer width/height 25–84. The original relief natural width defines 100 normalized units; natural aspect ratio determines its normalized height. The numerical scale is min or max of actual logical frame-to-source ratios respectively, returning null until original image dimensions decode. CSS object-fit is the real contain or cover rule.

Two independent native ranges change the actual viewport dimensions, with an independently rendered original empty aperture positioned behind it. The relief fits inside its own clipping viewport, not a cropped placeholder. The native select chooses actual contain or cover and form reset restores 70×48 contain.

## [Gradient Bridge](../controls/strata-gradient-bridge/README.md)

Two six-digit sRGB hexadecimal endpoints and integer middle stop 0–100. Middle color is the round-to-nearest arithmetic mean of the encoded channel values, not perceptual mixing or actual material color. The cssGradient getter provides a real three-stop 90° CSS linear-gradient.

Two native color inputs change actual paint. A direct range above the original brass bridge and labeled alternative move the single detached grip at the current stop. Swap exchanges endpoints, retaining stop position; native reset restores initial colors and50.

## [Matrix Transpose Tray](../controls/strata-matrix-transpose-tray/README.md)

Actual matrix has dimensions2×3 or3×2, six row-major integer entries0–99. Valid programmatic dimensions must form one of those pairs. Transpose produces output[c*rows+r] from input[r*columns+c], swaps dimensions, and applied twice restores all numeric values.

Six native number inputs are integrated on separate original brass token rasters within actual CSS grid rows/columns. Accessible labels are recomputed with the true row and column after transposition. Native transpose button commits a real re-layout and value; reset restores default 1..6.

## [Tabbed Folio](../controls/strata-tabbed-folio/README.md)

Single active tab index0,1,2. Actual tablist contains three native buttons with tab role, aria-selected, matching aria-controls, and roving tabindex. Panels have matching tabpanel semantics and actual named slots first, second, third; hidden panels are not shown.

Click a tab, or focus and press ArrowLeft/Right with wrapping or Home/End. Keyboard navigation activates its page and moves focus to selected tab. Original separate brass pull tab rasters rise with real selected state. Alternate reset restores first tab. Actual host-provided slot content appears only for active panel.

## [Run-Length Spool](../controls/strata-run-length-spool/README.md)

Bounded local text at most120 UTF-16 code units. Iteration over Unicode codepoints groups consecutive identical symbols into ordered {symbol,count} records, retaining literal whitespace. The derived decodedText joins repeated codepoints and must equal the original. Empty text has no runs and index0; selected index clamps to valid run.

Native textarea changes source and returns to first run; Previous/Next honor actual bounds. The independent original spool rotates with selected run and the actual paper window renders the symbol/count, labeling whitespace clearly. No actual upload, file export, secret input or compression service.

## [Triangle Area Board](../controls/strata-triangle-area-board/README.md)

Three local abstract point pairs with integer coordinates0–100, active index0–2. Exact unsigned area is absolute shoelace sum divided by two; collinear/identical points yield zero. Real SVG polygon receives exactly the three coordinate pairs. No equipment, actual navigation or real-world dimensions.

Choose active vertex using native select, direct primary pointer dragging and keyboard arrows, or labeled X/Y range alternatives. Original brass point peg layers follow actual SVG point coordinates with the active peg distinguished; pointer capture release and cancellation are explicit. Reset restores default points and first active marker.

## Verification

[Actual browser fixture](../tests/browser-h.mjs) checks real native form, keyboard/pointer/touch, exact derived domain state, accessible tabs, and rendered geometry. [Source model test](../tests/model-h.mjs) checks genuine class state with inert DOM only. [Original generation provenance](../provenance/folio-h/GENERATION.md) records exact assets. No license or public registry/distribution.

## Supplemental local source-model evidence

951 actual standalone source-state combinations passed with inert DOM nodes: normalized contain/cover fit scale, average RGB middle stop and CSS formula, two-step rectangular transpose invariants, valid and invalid tab indices, literal codepoint run grouping and perfect reconstruction, and independent shoelace area oracle checks for all test point triples. These local checks are not actual browser paint, native form association, accessibility or hosted compiler verification. Separate real hosted checks now passed as documented below.

## Verified hosted and public live evidence

At exact source commit `555bf7744ccb0bc5afbba24ca92fc87660f3aadf`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52294912881) passed static verification, all eight strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 48 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52294912849) passed. Direct public verification matched all 100 exact resources: 49 canonical pages, 48 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Gradient Bridge keyboard End on the stop slider moved the actual brass grip from 50% to 100%, retaining middle color #8e8b64 and committing native form state `{a:'#d9b778',b:'#435f50',middle:100}`. Live Tabbed Folio Right selected Second, displayed Page 2 / 3 and exposed Cast study · page B; by the exact source contract native tab state is the zero-based index (0,1,2), not the displayed one-based page number. All 48 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted.
