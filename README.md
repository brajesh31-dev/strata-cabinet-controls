# Strata Cabinet Controls

**Historical Folio E source preview:** 30 implemented and live controls. Six independent reconstructed controls passed hosted verification; previous E candidate bytes were lost. See [Folio E](docs/FOLIO-E.md).

**Sixty-six instruments for an imagined cabinet.** Original worn slate, brass fittings and oak cabinetry form the interface: a flag brackets a specimen interval, a pair of samples measures difference, a drawer physically opens. The fictional collection is not scientific analysis or a real preservation system.

![Original layered cabinet illustration](assets/cabinet-index.webp)

**Current state:** 66 implemented native ES-module controls across eleven original folios; 60 previously verified live, six Folio K controls await hosted verification. Six original Folio J controls passed hosted verification. Six original Folio I controls passed hosted verification. Six original Folio H controls passed hosted verification. Six original Folio G controls passed hosted verification. Six original Folio F controls passed hosted verification. Folio E passed hosted browser, strict TypeScript, CodeQL and intact Pages verification; the moving jaw and both unobstructed open slate leaves were visually checked on the live site. 76 is the fixed target, not a completed count. The [existing live gallery](https://brajesh31-dev.github.io/strata-cabinet-controls/) is a source preview. No public npm package, release, or license grant is asserted. All eleven folios retain original ImageGen artwork and exact crop lineages: [folio A](provenance/art-lineage.json), [folio B](provenance/folio-b/lineage.json), [folio C](provenance/folio-c/lineage.json), [folio D](provenance/folio-d/lineage.json), [folio E](provenance/folio-e/lineage.json), [folio F](provenance/folio-f/lineage.json), [folio G](provenance/folio-g/lineage.json), [folio H](provenance/folio-h/lineage.json), [folio I](provenance/folio-i/lineage.json), [folio J](provenance/folio-j/lineage.json), [folio K](provenance/folio-k/lineage.json). No third-party art, music or sound.

**Folio F verified source preview:** [six new control contracts and evidence](docs/FOLIO-F.md). The corrected native/browser and Pages gates passed; prior E evidence remains historical.

**Folio G verified source preview:** [six new original native contracts and evidence](docs/FOLIO-G.md), all 42 implemented controls verified live.

**Folio H verified source preview:** [six new original native contracts and evidence](docs/FOLIO-H.md), all 48 implemented controls verified live.

**Folio I verified source preview:** [six new original native contracts and evidence](docs/FOLIO-I.md), all 54 implemented controls verified live.

**Folio J verified source preview:** [six new original native contracts and evidence](docs/FOLIO-J.md), all 60 implemented controls verified live.

**Folio K candidate:** [six new original native contracts](docs/FOLIO-K.md), 66 implemented/60 previously verified live, hosted checks pending.

## Contents

- [Collection](#collection)
- [Use a single component](#use-a-single-component)
- [Design and architecture](#design-and-architecture)
- [Interaction verification](#interaction-verification)
- [Rights and release boundary](#rights-and-release-boundary)

## Collection

| Control | Actual state | Local demo | Single source |
|---|---|---|---|
| [Strata Span](controls/strata-span/README.md) | Ordered interval of four fictional layers | [Demo](demos/strata-span/index.html) | [JS](controls/strata-span/index.js) |
| [Cast Comparator](controls/strata-cast-comparator/README.md) | Independent sample widths and signed difference | [Demo](demos/strata-cast-comparator/index.html) | [JS](controls/strata-cast-comparator/index.js) |
| [Specimen Drawers](controls/strata-specimen-drawers/README.md) | Three unique labels, ordered swaps and exact undo | [Demo](demos/strata-specimen-drawers/index.html) | [JS](controls/strata-specimen-drawers/index.js) |
| [Inspection Loupe](controls/strata-inspection-loupe/README.md) | Actual visual magnification and local x/y selection | [Demo](demos/strata-inspection-loupe/index.html) | [JS](controls/strata-inspection-loupe/index.js) |
| [Cabinet Index](controls/strata-cabinet-index/README.md) | Nullable active drawer with distinct focus navigation | [Demo](demos/strata-cabinet-index/index.html) | [JS](controls/strata-cabinet-index/index.js) |
| [Preservation Grade](controls/strata-preservation-grade/README.md) | Discrete grade 0–5 and explicit clear | [Demo](demos/strata-preservation-grade/index.html) | [JS](controls/strata-preservation-grade/index.js) |
| [Register Stamp](controls/strata-register-stamp/README.md) | Draft, deliberate committed stamp and invalidation | [Demo](demos/strata-register-stamp/index.html) | [JS](controls/strata-register-stamp/index.js) |
| [Cast Rotation](controls/strata-cast-rotation/README.md) | Actual local quarter-turn and continuous visual angle | [Demo](demos/strata-cast-rotation/index.html) | [JS](controls/strata-cast-rotation/index.js) |
| [Tray Allocation](controls/strata-tray-allocation/README.md) | Three-way conserved 12-unit transfer | [Demo](demos/strata-tray-allocation/index.html) | [JS](controls/strata-tray-allocation/index.js) |
| [Specimen Ledger](controls/strata-specimen-ledger/README.md) | Stable local filter/sort and three-row pagination | [Demo](demos/strata-specimen-ledger/index.html) | [JS](controls/strata-specimen-ledger/index.js) |
| [Folio Sequence](controls/strata-folio-sequence/README.md) | Four prerequisite steps with reopen truncation | [Demo](demos/strata-folio-sequence/index.html) | [JS](controls/strata-folio-sequence/index.js) |
| [Proof Compare](controls/strata-proof-compare/README.md) | Literal or case-insensitive local match and native validity | [Demo](demos/strata-proof-compare/index.html) | [JS](controls/strata-proof-compare/index.js) |
| [Relief Wipe](controls/strata-relief-wipe/README.md) | Actual comparison split across generated relief surfaces | [Demo](demos/strata-relief-wipe/index.html) | [JS](controls/strata-relief-wipe/index.js) |
| [Inspection Timer](controls/strata-inspection-timer/README.md) | Real local countdown, pause/resume/reset | [Demo](demos/strata-inspection-timer/index.html) | [JS](controls/strata-inspection-timer/index.js) |
| [Pocket Matrix](controls/strata-pocket-matrix/README.md) | Nine independent selected pockets, directional focus | [Demo](demos/strata-pocket-matrix/index.html) | [JS](controls/strata-pocket-matrix/index.js) |
| [Tag Rack](controls/strata-tag-rack/README.md) | Bounded unique tags, removal and undo | [Demo](demos/strata-tag-rack/index.html) | [JS](controls/strata-tag-rack/index.js) |
| [Set Tray](controls/strata-set-tray/README.md) | Stable token union/intersection/left difference | [Demo](demos/strata-set-tray/index.html) | [JS](controls/strata-set-tray/index.js) |
| [Clay Hue Dial](controls/strata-clay-hue-dial/README.md) | Real CSS hue/saturation and swatch | [Demo](demos/strata-clay-hue-dial/index.html) | [JS](controls/strata-clay-hue-dial/index.js) |
| [Fraction Lathe](controls/strata-fraction-lathe/README.md) | Exact positive integer ratio reduction | [Demo](demos/strata-fraction-lathe/index.html) | [JS](controls/strata-fraction-lathe/index.js) |
| [Balance Beam](controls/strata-balance-beam/README.md) | Weighted sample mean and actual separated beam motion | [Demo](demos/strata-balance-beam/index.html) | [JS](controls/strata-balance-beam/index.js) |
| [Calendar Wheel](controls/strata-calendar-wheel/README.md) | UTC civil-date and leap-safe stepping | [Demo](demos/strata-calendar-wheel/index.html) | [JS](controls/strata-calendar-wheel/index.js) |
| [Proof Rewind](controls/strata-proof-rewind/README.md) | Independent draft, snapshot undo/redo and branch truncation | [Demo](demos/strata-proof-rewind/index.html) | [JS](controls/strata-proof-rewind/index.js) |
| [Label Grid](controls/strata-label-grid/README.md) | Actual CSS column/gap layout | [Demo](demos/strata-label-grid/index.html) | [JS](controls/strata-label-grid/index.js) |
| [Sample Histogram](controls/strata-sample-histogram/README.md) | Real bounded sample and three-bin distribution | [Demo](demos/strata-sample-histogram/index.html) | [JS](controls/strata-sample-histogram/index.js) |
| [Inlay Unit Rail](controls/strata-inlay-unit-rail/README.md) | Canonical centimetres with real physical jaw and alternate display units | [Demo](demos/strata-inlay-unit-rail/index.html) | [JS](controls/strata-inlay-unit-rail/index.js) |
| [Proof Text Budget](controls/strata-proof-text-budget/README.md) | Literal Unicode-codepoint count and editable validity budget | [Demo](demos/strata-proof-text-budget/index.html) | [JS](controls/strata-proof-text-budget/index.js) |
| [Layered Fold](controls/strata-layered-fold/README.md) | Two independently hinged slotted content compartments | [Demo](demos/strata-layered-fold/index.html) | [JS](controls/strata-layered-fold/index.js) |
| [Literal Replace Press](controls/strata-literal-replace-press/README.md) | Bounded literal nonoverlapping replace-all with latest undo | [Demo](demos/strata-literal-replace-press/index.html) | [JS](controls/strata-literal-replace-press/index.js) |
| [Type Sample Rail](controls/strata-type-sample-rail/README.md) | Actual CSS size and line height from independent controls | [Demo](demos/strata-type-sample-rail/index.html) | [JS](controls/strata-type-sample-rail/index.js) |
| [Specimen Pairing Dock](controls/strata-specimen-pairing-dock/README.md) | One-to-one associations, occupied-destination rejection, unlink | [Demo](demos/strata-specimen-pairing-dock/index.html) | [JS](controls/strata-specimen-pairing-dock/index.js) |
| [Registration Plate](controls/strata-registration-plate/README.md) | Place a fictional brass inspection ring in two dimensions on an actual fixed registration target; signed displacement and Euclidean error. | [Demo](demos/strata-registration-plate/index.html) | [JS](controls/strata-registration-plate/index.js) |
| [Interval Merge Rack](controls/strata-interval-merge-rack/README.md) | Up to three bounded local numeric intervals, actual sorted union with covered length; remove last or clear. | [Demo](demos/strata-interval-merge-rack/index.html) | [JS](controls/strata-interval-merge-rack/index.js) |
| [Contrast Plaque](controls/strata-contrast-plaque/README.md) | Compare two real local colors and compute their sRGB relative luminance ratio. | [Demo](demos/strata-contrast-plaque/index.html) | [JS](controls/strata-contrast-plaque/index.js) |
| [Radix Drum](controls/strata-radix-drum/README.md) | Convert bounded integers into exact binary, octal, decimal or hexadecimal display on a separate brass readout drum. | [Demo](demos/strata-radix-drum/index.html) | [JS](controls/strata-radix-drum/index.js) |
| [Decimal Rounding Wheel](controls/strata-decimal-rounding-wheel/README.md) | Exact integer-thousandths rounding to chosen display precision with explicit direction or half-away tie policy. | [Demo](demos/strata-decimal-rounding-wheel/index.html) | [JS](controls/strata-decimal-rounding-wheel/index.js) |
| [Rule Comb](controls/strata-rule-comb/README.md) | Three real local boolean flags and selectable all/any/odd-parity predicate, with actual truth result. | [Demo](demos/strata-rule-comb/index.html) | [JS](controls/strata-rule-comb/index.js) |
| [Crop Aperture](controls/strata-crop-aperture/README.md) | Select a bounded rectangle on an actual originally illustrated relief, showing its exact visible area without exporting anything. | [Demo](demos/strata-crop-aperture/index.html) | [JS](controls/strata-crop-aperture/index.js) |
| [Median Bead Rack](controls/strata-median-bead-rack/README.md) | Up to seven local integer samples, real sorted specimens and exact median with two central beads highlighted for even counts. | [Demo](demos/strata-median-bead-rack/index.html) | [JS](controls/strata-median-bead-rack/index.js) |
| [Split Folio](controls/strata-split-folio/README.md) | Literal local delimiter splitting with preserved empty segments and a real selected folio page. | [Demo](demos/strata-split-folio/index.html) | [JS](controls/strata-split-folio/index.js) |
| [Pattern Repeat Loom](controls/strata-pattern-repeat-loom/README.md) | Actual rows and columns of an originally generated ornamental tile, with explicit straight, staggered or alternating mirrored arrangement. | [Demo](demos/strata-pattern-repeat-loom/index.html) | [JS](controls/strata-pattern-repeat-loom/index.js) |
| [Tree Select Cabinet](controls/strata-tree-select-cabinet/README.md) | Two actual independent groups with parent tri-state and six selected leaf flags, including native indeterminate checkboxes. | [Demo](demos/strata-tree-select-cabinet/index.html) | [JS](controls/strata-tree-select-cabinet/index.js) |
| [Interpolation Strip](controls/strata-interpolation-strip/README.md) | Three independent local sample values at fixed toy positions 0,50,100; exact piecewise-linear query and actual plotted cursor. | [Demo](demos/strata-interpolation-strip/index.html) | [JS](controls/strata-interpolation-strip/index.js) |
| [Aspect Fit Cabinet](controls/strata-aspect-fit-cabinet/README.md) | Resize a real local display frame and switch actual CSS contain/cover fit of an original relief; normalized fit scale. | [Demo](demos/strata-aspect-fit-cabinet/index.html) | [JS](controls/strata-aspect-fit-cabinet/index.js) |
| [Gradient Bridge](controls/strata-gradient-bridge/README.md) | Two actual local sRGB endpoint colors, arithmetic middle color and a movable stop on a genuine painted CSS gradient. | [Demo](demos/strata-gradient-bridge/index.html) | [JS](controls/strata-gradient-bridge/index.js) |
| [Matrix Transpose Tray](controls/strata-matrix-transpose-tray/README.md) | Actual local 2×3 or 3×2 integer matrix, editable entries, reversible row-column transposition. | [Demo](demos/strata-matrix-transpose-tray/index.html) | [JS](controls/strata-matrix-transpose-tray/index.js) |
| [Tabbed Folio](controls/strata-tabbed-folio/README.md) | True single-active native tab interface, keyboard focus and actual named slotted panels in a physical folio. | [Demo](demos/strata-tabbed-folio/index.html) | [JS](controls/strata-tabbed-folio/index.js) |
| [Run-Length Spool](controls/strata-run-length-spool/README.md) | Ordered Unicode codepoint run-length encoding of bounded local literal text, exact roundtrip and selected run. | [Demo](demos/strata-run-length-spool/index.html) | [JS](controls/strata-run-length-spool/index.js) |
| [Triangle Area Board](controls/strata-triangle-area-board/README.md) | Three local fictional points define a real plotted triangle and exact unsigned shoelace area; move active vertex. | [Demo](demos/strata-triangle-area-board/index.html) | [JS](controls/strata-triangle-area-board/index.js) |
| [Scroll Folio](controls/strata-scroll-folio/README.md) | Actual scrollable fictional paper content synchronized with a percentage slider and independent original brass carriage. | [Demo](demos/strata-scroll-folio/index.html) | [JS](controls/strata-scroll-folio/index.js) |
| [Brush Mosaic Slate](controls/strata-brush-mosaic-slate/README.md) | Paint a real 4×4 slate mosaic with one of four local tones, pointer strokes and exact last-stroke undo. | [Demo](demos/strata-brush-mosaic-slate/index.html) | [JS](controls/strata-brush-mosaic-slate/index.js) |
| [Direction Proof Board](controls/strata-direction-proof-board/README.md) | Actual CSS inline direction and logical alignment of a neutral local sample paragraph; original marker follows the alignment. | [Demo](demos/strata-direction-proof-board/index.html) | [JS](controls/strata-direction-proof-board/index.js) |
| [Edit Distance Reel](controls/strata-edit-distance-reel/README.md) | Actual Levenshtein distance between bounded local Unicode-codepoint sequences and original moving reading reel. | [Demo](demos/strata-edit-distance-reel/index.html) | [JS](controls/strata-edit-distance-reel/index.js) |
| [Cell Span Cabinet](controls/strata-cell-span-cabinet/README.md) | Actual 3×3 grid with one constrained rectangular merged region and independently remaining real cells. | [Demo](demos/strata-cell-span-cabinet/index.html) | [JS](controls/strata-cell-span-cabinet/index.js) |
| [Glyph Selection Rail](controls/strata-glyph-selection-rail/README.md) | Actual native bounded text field caret/selection, two logical endpoint carriages and literal visible selected substring. | [Demo](demos/strata-glyph-selection-rail/index.html) | [JS](controls/strata-glyph-selection-rail/index.js) |
| [Split Pane Folio](controls/strata-split-pane-folio/README.md) | Resize two actual named-slot content panes in a genuine CSS grid using a physical divider and native alternatives. | [Demo](demos/strata-split-pane-folio/index.html) | [JS](controls/strata-split-pane-folio/index.js) |
| [Layer Stack Tray](controls/strata-layer-stack-tray/README.md) | Four independent originally generated specimen plates with actual overlapping stack z-order and native selected-layer actions. | [Demo](demos/strata-layer-stack-tray/index.html) | [JS](controls/strata-layer-stack-tray/index.js) |
| [Pivot Ledger](controls/strata-pivot-ledger/README.md) | Actual row-column pivot of fixed harmless fictional token counts/weights, with mode and local scope, exact totals. | [Demo](demos/strata-pivot-ledger/index.html) | [JS](controls/strata-pivot-ledger/index.js) |
| [Find Mark Press](controls/strata-find-mark-press/README.md) | Actual case-sensitive nonoverlapping literal occurrence search, highlighted paper text and selected match navigation. | [Demo](demos/strata-find-mark-press/index.html) | [JS](controls/strata-find-mark-press/index.js) |
| [Detent Step Rail](controls/strata-detent-step-rail/README.md) | Requested local position and actual nearest integer detent at selectable step, reflected by a separate brass carriage. | [Demo](demos/strata-detent-step-rail/index.html) | [JS](controls/strata-detent-step-rail/index.js) |
| [Frame Register](controls/strata-frame-register/README.md) | Actual visual-only six-frame play/pause/seek and selectable frame rate, original rotating index disc. | [Demo](demos/strata-frame-register/index.html) | [JS](controls/strata-frame-register/index.js) |
| [Word Wrap Proof](controls/strata-word-wrap-proof/README.md) | Real CSS whitespace modes and flexible measured paper width; compare actual text wrapping on a physical proof. | [Demo](demos/strata-word-wrap-proof/index.html) | [JS](controls/strata-word-wrap-proof/index.js) |
| [Page Break Composer](controls/strata-page-break-composer/README.md) | Split bounded local words into actual consecutive pages, change capacity and navigate without dropping any tokens. | [Demo](demos/strata-page-break-composer/index.html) | [JS](controls/strata-page-break-composer/index.js) |
| [Case Proof Stamp](controls/strata-case-proof-stamp/README.md) | Actual Unicode upper/lower mapping or literal preservation in a paper proof, with a moving physical stamp. | [Demo](demos/strata-case-proof-stamp/index.html) | [JS](controls/strata-case-proof-stamp/index.js) |
| [Scale Curve Dial](controls/strata-scale-curve-dial/README.md) | Actual monotonic normalized curve mapping on a physical rail, with one moving brass carriage. | [Demo](demos/strata-scale-curve-dial/index.html) | [JS](controls/strata-scale-curve-dial/index.js) |
| [Stencil Kernel Tray](controls/strata-stencil-kernel-tray/README.md) | Apply an actual fixed 3×3 toy kernel to a selected cell on a local 3×3 grid with zero padding. | [Demo](demos/strata-stencil-kernel-tray/index.html) | [JS](controls/strata-stencil-kernel-tray/index.js) |
| [Rank Tie Rack](controls/strata-rank-tie-rack/README.md) | Four independent editable toy scores and actual dense or competition ranks with tied values. | [Demo](demos/strata-rank-tie-rack/index.html) | [JS](controls/strata-rank-tie-rack/index.js) |

The [interactive gallery](index.html) imports all 66 standalone modules from the validated combined catalogue and supports search/category filtering. All eleven folios retain separate metadata and art provenance; 60 previously verified live, six Folio K controls awaiting hosted checks. No placeholder cards count toward the fixed target of 76.

## Use a single component

For an authorized integration, the standalone control module can be used in a local static application. This example does not grant public reuse rights. Each module includes its original image data, registers one custom-element tag and does not depend on other modules, frameworks or network-loaded assets.

```html
<form id="workbench">
  <strata-span name="interval"></strata-span>
  <button type="reset">Reset</button>
</form>
<output id="reading"></output>
<script type="module">
import './strata-span.js';
const f = document.querySelector('#workbench');
const e = f.querySelector('strata-span');
function read(){
  document.querySelector('#reading').textContent =
    String(new FormData(f).get('interval'));
}
e.addEventListener('input',read);
e.addEventListener('change',read);
f.addEventListener('reset',()=>setTimeout(read,0));
read();
</script>
```

No package install command is provided as available. The private local manifest enumerates the intended module subpaths only. See [installation](docs/INSTALL.md), [API contracts](docs/API.md), and [consumer types](docs/TYPES.md).

## Design and architecture

![Original strata instrument](assets/strata-span.webp)
![Original comparison wells](assets/cast-comparator.webp)

The eleven folios use distinct original transparent atlases and lossless WebP crops, retained with exact regions and hashes. Folio A has original cast detail and a moving drawer-front layer. Folio B uses original moving platen, cast rotor, folio leaf, and proof knob crops together with native counted tokens and actual file slips. The selected folio B image alpha is genuine (549,630 pixels fully transparent); hidden backdrop RGB was visible in its inline preview. Folio C has the exact new relief-light/dark/divider and paper tag detail crops, real local elapsed dial, original matrix and set tray, and the actual color plaque. Its independently verified original alpha has 475,598 zero-alpha pixels. Folio D has exact independent ratio drums, separated original arm/stem/plinth/pans forming a responsive balance, rewind crank crops and original grid divider. Its decoded original alpha has 599,565 fully transparent pixels. Rejected alternatives were not used. No copied museum imagery or claimed real species/historical identity. [Folio B native APIs](docs/FOLIO-B.md) · [Folio C native APIs](docs/FOLIO-C.md) · [Folio D native APIs](docs/FOLIO-D.md).

```mermaid
flowchart LR
  A[Pointer or keyboard] --> B[Native input or button]
  B --> C[Validated instance state]
  C --> D[Physical object choreography]
  C --> E[ElementInternals native value]
  B --> F[User event]
  G[Host property] --> C
```

Motion follows committed state. A pending source specimen selection is not an ordered transfer until a destination is chosen. Keyboard focus does not open a drawer. Invalid width/position or duplicate specimen values cannot produce extra items. Reduced motion removes decorative transitions, not functional state. [Design](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md).

Folio F preserves two distinct newly generated original PNGs and eleven exact lossless RGBA crops. Moving brass ring, interval carriage, readout drum, dial and individual lever geometry follow actual local state. Color comparison paints actual local color swatches into separate recesses. See [Folio F native contracts](docs/FOLIO-F.md).

Folio G adds two original transparent PNG atlases and thirteen exact crops: aperture frame/relief/grips, seven-well rack and moving median beads, original paper slip, repeated slate motif, true group medallions and plotted cursor. See [Folio G native contracts](docs/FOLIO-G.md).

Folio H adds two original source PNG atlases and twelve exact original RGBA crops. Separate aperture, bridge grip, brass matrix tokens, tab pulls, paper roll and triangle markers visibly reflect real source state. See [Folio H contracts](docs/FOLIO-H.md).

Folio I adds two original PNG atlases and twelve exact original RGBA crops: the real reading scroll thumb, painted slate brush indicator, proof alignment indicator, edit distance reel, actual merged grid label plate and two native selection endpoint carriages. See [Folio I native contracts](docs/FOLIO-I.md).

Folio J adds two original transparent PNG atlases and fourteen exact original RGBA crops: separate physical pane divider, four unique overlapping plates, actual pivot table board, literal-find paper marker, quantized rail carriage and the visual-only independent index ring. See [Folio J native contracts](docs/FOLIO-J.md).

## Interaction verification

The combined static checks verify 66 control paths, all eleven original folio atlas/crop ledgers, exact embedded WebP bytes, module syntax, private typed exports, matching tags and 66 demos. All 419 protected prior folio A–I source, type, control guide, demo, art and provenance/catalogue paths remain byte-identical, including the corrected Ledger native Element.matches contract. All ten integrated browser suites and strict type fixtures passed each 930/390/320 CSS pixel × normal/reduced motion job; Folio F completed verified hosted browser, strict compilation, visual, CodeQL and deployment.

The browser executable was unavailable locally; no browser installer was attempted. At source commit `aeb2c429e15f2a4f0caca0c738df5bb100103559`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554007) passed strict TypeScript consumer compilation, six actual viewport/motion Chrome jobs and deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554088) passed JavaScript/TypeScript, Actions and Python. For that six-control deployment, all seven canonical routes plus sitemap, robots and custom 404 returned exact expected bytes; an unknown route returned genuine HTTP 404. An independent live visual inspection verified the material gallery and a real comparator swap changed the signed difference from −20 to +20. All four security alert lists were empty at that verification. At exact source commit `cd892ddd06a37e31d8b10e4ad6d69ac83a538700`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52227299833) passed both strict TypeScript suites, six actual width/motion Chrome jobs running all 12 controls, and deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52227299779) passed. The earlier real TypeScript failure exposed a collision with native Element.matches(); the Ledger computed API was renamed to matchingRecords, preserving the native method and adding a browser/type regression. Actual public checks matched all 13 canonical pages plus sitemap, robots, 404 and corrected ledger module bytes (17 total); live inspection showed the actual filing tray, a functional native selector method and filtering six synthetic records to the Slate match. This historical evidence covers the 12 previously verified live controls. At exact source commit `f23ecebd4009e5aa2d3439f77e9b62e3a32a3233`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52235289316) passed all three strict TypeScript consumer fixtures, six actual existing-Chrome width/motion jobs covering all 18 controls, and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52235289291) passed JavaScript/TypeScript, Python and Actions. Actual public responses matched 40 exact resources: all 19 canonical pages, all 18 standalone modules, robots, sitemap and custom 404; an unknown route returned genuine HTTP 404. Live visual review confirmed the brass Relief Wipe divider at 50%, keyboard End submitted 100 and Reverse submitted 0 with the dark surface exposed. The original brass Inspection Timer ran from 15 to 12 seconds, with the needle rotating and Pause preserving the native form value. All 18 controls are verified live; no reuse license or registry publication. The above historical hosted evidence covers 18 previously verified live controls. At exact source commit `89fb822671375bd10b6acd2b36cc91e4120d5d60`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52241803943) passed all four strict TypeScript consumer fixtures, six actual existing-Chrome width/motion jobs covering all 24 controls and deployment, while [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52241804009) passed JavaScript/TypeScript, Python and Actions. Actual public responses matched 52 exact resources (25 canonical pages, 24 standalone modules, sitemap, robots and custom 404); an unknown route returned actual HTTP 404. Live inspection verified the five-layer Balance Beam: mean 54→82→93.077, separate pans and beam visibly reversed tilt when weights changed, and exact native form mean 93.07692307692308. Sample Histogram added an 8, increasing bins 1/2/1→1/2/2 and visibly raising the third glass column. All four open security alert lists were empty. The 24-control source preview is verified live; no license or registry publication. Folio E: [native/browser/Pages run](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52258043924) and [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52258043938) passed the final category/metadata revision. The corrected source returned 64 exact public resources; both open fold labels are unobstructed, and the actual form value showed `[true,true]`. All four open security alert lists were empty. See [testing](docs/TESTING.md), [Folio C evidence](docs/FOLIO-C-TESTING.md), [Folio D verification](docs/FOLIO-D-TESTING.md), [discoverability](docs/SEO.md) and [release](docs/RELEASE.md).

### Integrated Folio G hosted and live evidence

At exact source commit `78306687bbca9657b8956288ad202c32a3abde42`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52282415161) passed static verification, all seven strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 42 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52282415051) passed. Direct public verification matched all 88 exact resources: 43 canonical pages, 42 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Crop Aperture keyboard Home on Width changed 60→20 and visible area 36%→12%; the original relief mask narrowed visibly, and native form state was `{x:20,y:20,width:20,height:60}`. Median Bead Rack added the local sample 12 to [14,8,31,20], visibly raised the actual center bead, computed the sorted order 8,12,14,20,31 and median 17→14, and retained native form insertion order [14,8,31,20,12]. All 42 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted. See [Folio G](docs/FOLIO-G.md), [testing](docs/TESTING.md), [discoverability](docs/SEO.md), and [release boundary](docs/RELEASE.md).

### Integrated Folio H hosted and live evidence

At exact source commit `555bf7744ccb0bc5afbba24ca92fc87660f3aadf`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52294912881) passed static verification, all eight strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 48 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52294912849) passed. Direct public verification matched all 100 exact resources: 49 canonical pages, 48 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Gradient Bridge keyboard End on the stop slider moved the actual brass grip from 50% to 100%, retaining middle color #8e8b64 and committing native form state `{a:'#d9b778',b:'#435f50',middle:100}`. Live Tabbed Folio Right selected Second, displayed Page 2 / 3 and exposed Cast study · page B; by the exact source contract native tab state is the zero-based index (0,1,2), not the displayed one-based page number. All 48 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted. See [Folio H](docs/FOLIO-H.md), [testing](docs/TESTING.md), [discoverability](docs/SEO.md) and [release boundary](docs/RELEASE.md).

### Integrated Folio I hosted and live evidence

At exact source commit `ba02ab51ac785e507e6ff9199e03b924e40fb346`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52315491670) passed static verification, all nine strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 54 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52315491806) passed. Direct public verification matched all 112 exact resources: 55 canonical pages, 54 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Scroll Folio Bottom moved both sliders to 100, displayed 100% scrolled, moved the actual reading paper to Final leaf and the brass carriage to the bottom, and submitted valid native form sample `100`; Top returned both sliders and native form sample to `0`. Live Brush Mosaic Slate keyboard Space on row1/column1 applied copper ochre (1/16 painted, first cell1, brush1); selecting Sea green and Space on row1/column2 painted the second cell (2/16, first two values [1,2], remaining fourteen0, brush2). Both colors were visible on real cells. Undo restored 1/16 with first cell1, all other cells0, while retaining brush2. All 54 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted. See [Folio I](docs/FOLIO-I.md), [testing](docs/TESTING.md), [discoverability](docs/SEO.md) and [release boundary](docs/RELEASE.md).

### Integrated Folio J hosted and live evidence

At exact source commit `d6ed28bc47fad851e8ea38043b6e71d0f3dbeccf`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52326599910) passed static verification, all ten strict TypeScript consumer fixtures, all six actual existing-Chrome viewport/motion jobs (930/390/320 CSS pixels × normal/reduced motion, all 60 controls), and Pages deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52326599983) passed. Direct public verification matched all 124 exact resources: 61 canonical pages, 60 standalone modules, sitemap, robots and custom 404. An unknown route returned genuine HTTP 404. Live Split Pane Folio initially displayed 45/55; Equal panes moved the divider to 50/50 with valid native form sample `50`, then keyboard End moved it to 80/20 with valid native form sample `80`. The real right slotted pane physically narrowed and the brass divider moved. Layer Stack Tray initially displayed front rings and selected fern; Bring to front changed the exact native JSON order to [spiral,shell,rings,fern], selected fern. The actual original fern raster visibly overlapped rings, and Bring to front became disabled at the real boundary. All four open security alert lists were empty at this checkpoint; one main branch, no open PRs or issues, sixteen topics and Discussions available. All 60 controls are verified live; target76 remains planned, not completed. No reuse license, release or registry submission is asserted. See [Folio J](docs/FOLIO-J.md), [testing](docs/TESTING.md), [discoverability](docs/SEO.md) and [release boundary](docs/RELEASE.md).

## Rights and release boundary

This repository is an original public source preview, not a registry release or reuse license. Original generated art provenance is documented; no automatic licensing or distribution grant is inferred. No audio, external data, genuine scientific specimen claims, medical/safety guidance or real machinery control is included. [Notice](NOTICE.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Governance](GOVERNANCE.md).

## Folio F verified evidence

[Hosted native browser, strict TypeScript and Pages](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52272174381) and [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52272174416) passed at exact source commit `a2da47bba9d80bd416b2ce7e70decf2de9721c1b`. The initial normal-motion test sampled a deliberately interpolating color; the corrected test requires actual transition start/end and exact settled paint, with reduced motion validated independently. All 76 checked public resources match exactly (37 canonical routes, 36 runtimes, robots, sitemap and custom 404); unknown route returned actual HTTP 404. Live registration ring centered from (−12,8) to (0,0), Euclidean error 14.42→0.00; brass Radix Drum presented 2A→101010 for canonical 42 using keyboard and native form. Contrast Plaque swapped its actual two local colors while 10.74:1 remained unchanged. No registry or release is asserted.


## Folio J final workflow verification and Folio K boundary

The exact final Folio J source revision `aacc211e199ed90823344f61c4e3a5752c26fdab` passed [native/Pages verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52332403567) and [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52332403627); 124 direct resource bytes matched, and the unknown route returned HTTP 404. The repaired Pages workflow separates upload from deployment, passes the actual run-attempt-specific artifact identity, and checks exact visibility before deployment. Folio K retains this workflow and every prior native gate, adding only its catalogue and demo module to the site build and six independent native tests. The local Folio K candidate count is 66, not a claim of 66 already live.
