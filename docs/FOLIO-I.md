# Folio I — Six original instrument contracts

Forty-eight previously verified live controls remain exact; six new independent modules bring the local candidate to54 of fixed target76. Hosted checks pending.

## [Scroll Folio](../controls/strata-scroll-folio/README.md)

Canonical form value is an integer percentage0–100. The genuine scrollable paper contains neutral fictional paragraphs longer than its viewport. The native scroll top determines actual percentage, and a programmatic number aligns the genuine scroll position to the same percentage without fabricating input events. The initial value and native reset are0.

Scroll the paper itself (wheel, keyboard, ordinary touch scrolling), use the direct vertical native range on the actual brass slot or the labeled horizontal alternative, or commit Top/Middle/Bottom. The single detached original thumb moves along the actual slot; viewport resize local observer preserves canonical scroll percentage and disconnect cleans it up.

## [Brush Mosaic Slate](../controls/strata-brush-mosaic-slate/README.md)

A fixed array of16 integer tones0–3, with selected brush tone0–3. 0 is empty slate; 1 copper ochre, 2 sea green, 3 chalk. Actual 4×4 CSS grid cells show the selected tone. toneCounts counts exact cells for each of four tones. Undo restores the prior array of most recent completed stroke/clear, not the current chosen brush.

Pointer down/capture paints actual cell under pointer; dragging crosses and paints each encountered cell, releasing commits one reversible stroke. Pointer cancellation restores pre-stroke state and preserves earlier undo. Native cell buttons also paint by keyboard activation. The original detached stamp moves to represent chosen brush. Neutral local artwork only, no export.

## [Direction Proof Board](../controls/strata-direction-proof-board/README.md)

direction is actual CSS ltr or rtl, align is start, center, end or justify. Logical start/end map to opposite physical marker locations when inline direction reverses; center/justify marker remains centered. Actual proof paragraph uses CSS direction and text-align, with no translated text or external input.

Two independent labeled native selects set direction/align. The separate original brass marker shifts on the actual guide; native reset is ltr/start. No real language claims beyond actual CSS logical rendering.

## [Edit Distance Reel](../controls/strata-edit-distance-reel/README.md)

Two local single-line strings each at most32 UTF-16 code units; distance is exact Levenshtein edit count over Unicode codepoints. Each insertion, deletion or substitution costs1; identity0, symmetry preserved, empty comparison equals codepoint count. Programmatic invalid/overlength input ignored.

Native text inputs commit local changes; Swap reverses ordering, Reset restores SLATE/STATE. Original detached reel rotation and real numeric display reflect derived distance; the literal neutral sample text is rendered with textContent. No authentication or sensitive records.

## [Cell Span Cabinet](../controls/strata-cell-span-cabinet/README.md)

One rectangular merged region in a fixed 3×3 abstract layout. Anchor row/column each clamp to0–2; spans clamp to1 through remaining rows/columns. Actual coveredCells=rows×columns; tileCount=10−coveredCells (one merged tile plus unaffected cells). Actual grid spans cover real occupancy, remaining single cells never overlap.

Four native ranges adjust anchor and spans; span ranges dynamically enforce available space. Original brass label plate fills the actual merged grid area. Single cell keeps anchor and clears spans to1; native reset restores top-left2×2. This is local CSS layout, not construction.

## [Glyph Selection Rail](../controls/strata-glyph-selection-rail/README.md)

Local single-line text at most80 UTF-16 code units; ordered start/end indices clamp to its code-unit length. selectedText is exact native string slice, selectionLength=end−start. Actual input selectionStart/End and form state synchronize. The physical carriage scale is numeric code-unit position, not measured rendered glyph width.

Use native text input with ordinary selection/caret controls, or two labeled range alternatives with crossing prevented. Select all and Collapse to end are explicit local selection changes. Exact selected substring is mirrored in a real highlighted span, and two original brass carriage layers show endpoint positions. No clipboard, secret data or file export.

## Verification

[Actual native browser fixture](../tests/browser-i.mjs) checks scroll/stroke/keyboard/selection, native form state, real rendered geometry and independent instances. [Source-model gate](../tests/model-i.mjs) tests actual class state with inert DOM only. Original [generation record](../provenance/folio-i/GENERATION.md) retains exact crop lineage. No public licensing, package, or release claim.

## Supplemental local source-model evidence

1,187 actual independent class source-state combinations passed with inert DOM nodes, covering bounded scroll percentage/form state, multi-tone mosaic counts and direct model keyboard stroke/undo, logical direction marker locations, independent two-dimensional edit distance oracle, all bounded merged-region geometry and native-selection code-unit state. This is not a browser paint, native form association or accessibility verification. Fresh hosted compiler and actual browser gates remain pending.
