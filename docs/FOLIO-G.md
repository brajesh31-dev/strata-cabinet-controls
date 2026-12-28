# Folio G — Six original instrument contracts

Thirty-six prior verified controls remain exact; six original Folio G modules bring the verified live source preview to 42 of the fixed target 76. Hosted verification passed.

## [Crop Aperture](../controls/strata-crop-aperture/README.md)

The canonical rectangle uses integer percentages; width and height 20–100, x and y clamped so the rectangle always fits. Visible area is width×height/100 percentage points. The bright relief image uses actual CSS inset clip-path above the dim full relief. Four separate original corner grips stay inside the actual selected rectangle.

Drag the stage button to reposition the rectangle by its center; primary pointer capture and cancellation are handled. Arrow keys move one unit and Home moves to origin. Labeled ranges independently edit x, y, width and height; x/y bounds adjust to the current size. Native form reset restores 20,20,60,60. No file export.

## [Median Bead Rack](../controls/strata-median-bead-rack/README.md)

Up to seven integer samples 0–99 in insertion order. A deep-independent sorted copy orders numerical values, and median is the middle element or average of two central elements. Empty array has null median and remains a real form value. Default [14,8,31,20] has median17.

Enter a bounded draft and Add sample (or Enter), remove last, clear. Native add is disabled for invalid draft/full rack. The seven physical rack recesses show sorted actual labels; one or two central brass token rasters rise to indicate the exact median indices. Native form reset restores the default and draft12.

## [Split Folio](../controls/strata-split-folio/README.md)

Local text is at most120 UTF-16 code units. Literal selected separator is pipe, comma or actual newline; JavaScript literal split preserves empty elements including leading/trailing empty values. The selected page index clamps to available segments. The selectedText getter returns literal empty string for empty segments, while visual paper reads Empty segment.

Native textarea and labeled separator select update real state and return to first page; Previous/Next buttons honor exact segment bounds. The original paper slip physically shifts as selected page changes. Text is inserted via textContent, never interpreted as markup. All data remains local and no documents are sent/exported.

## [Pattern Repeat Loom](../controls/strata-pattern-repeat-loom/README.md)

Rows and columns each clamp to integer1–5, and arrangement accepts straight, stagger or mirror. Actual DOM contains rows×columns original tile images (not decorative count), with alternating rows shifted by half their tile width or reflected. Finite stagger may clip the final edge tile.

Two native ranges and mode selector update real CSS grid and transforms. Existing rows are retained when geometry count has not changed so mode transitions move real existing raster elements, not a replacement screenshot. Reset 3×3 straight. No actual material process.

## [Tree Select Cabinet](../controls/strata-tree-select-cabinet/README.md)

A fixed six-boolean tuple, group A first three and group B last three. Derived group states independently report none, mixed or all. Native parent checkbox checked iff all leaves selected, and inherited indeterminate is true iff mixed. No real permissions or accounts.

Each original badge is an actual native button that toggles its leaf and physically moves when pressed. Associated leaf checkboxes provide native labeled alternatives. Group parent checkboxes select/clear their own three leaf flags only; native partial state remains meaningful, and reset restores original tuple.

## [Interpolation Strip](../controls/strata-interpolation-strip/README.md)

Three finite integer values a,b,c clamp to0–100 at fixed toy x=0,50,100; query also clamps0–100. Derived interpolated sample is exact piecewise linear arithmetic on the two adjacent endpoints. The actual SVG polyline represents all three points and query dot coordinates derive from that same value.

Labeled native ranges choose values and query x; direct query slider is above the plotting field and accessible by keyboard. The detached original brass pointer moves its arrow tip toward the actual query dot; output reports exact state rounded only for display. No real measurement, prediction or equipment.

## Native verification

[Browser fixture](../tests/browser-g.mjs) checks genuine native state, form contracts, pointer/keyboard/touch, paint geometry and independent instances. [Source model gate](../tests/model-g.mjs) supplements actual hosted browser with domain assertions only; [original generation provenance](../provenance/folio-g/GENERATION.md) identifies the exact asset lineage. No public licensing or package release.

## Supplemental local source-model evidence

The actual generated six standalone classes were exercised with inert DOM nodes in 1,563 local source-state combinations covering bounded crop geometry/area, median sorting and null cases, literal delimiter split/index clamping, tile count, all64 leaf-selection arrays, interpolation endpoints and interior values, and serialized state. This local model evidence is not itself actual browser paint, native form association, accessibility or hosted compiler verification. Separate actual hosted and live results follow.

## Verified hosted and public live evidence

At exact source commit `78306687bbca9657b8956288ad202c32a3abde42`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52282415161) passed static verification, all seven strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 42 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52282415051) passed. Direct public verification matched all 88 exact resources: 43 canonical pages, 42 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Crop Aperture keyboard Home on Width changed 60→20 and visible area 36%→12%; the original relief mask narrowed visibly, and native form state was `{x:20,y:20,width:20,height:60}`. Median Bead Rack added the local sample 12 to [14,8,31,20], visibly raised the actual center bead, computed the sorted order 8,12,14,20,31 and median 17→14, and retained native form insertion order [14,8,31,20,12]. All 42 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted.
