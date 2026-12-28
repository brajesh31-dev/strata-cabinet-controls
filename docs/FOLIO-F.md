# Folio F — Six original instrument contracts

Thirty previously verified controls are preserved; six new modules bring the verified live source preview to 36 of fixed target76. [Hosted native/browser/Pages](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52272174381) and [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52272174416) passed at source commit `a2da47bba9d80bd416b2ce7e70decf2de9721c1b`. The source byte direct checks and visual registration/radix/contrast interactions succeeded. No public package or release is asserted.

## [Registration Plate](../controls/strata-registration-plate/README.md)

The canonical offset pair is integer x/y −40 through +40. The computed error uses hypot(x,y); default −12/8. Programmatic finite coordinates clamp and round. The detached original brass ring moves 0.8 CSS percentage point per unit, ensuring full raster bounds remain inside the plate. Fixed dashed target remains untouched at center.

Drag on the plate itself, or focus its native button and press arrows; Home centers. Two ranges are independent keyboard alternatives. Pointer capture follows one primary pointer, cancels on lost capture and stops on disable. Center is a user commit; native reset restores default −12/8.

## [Interval Merge Rack](../controls/strata-interval-merge-rack/README.md)

Each of up to three entered intervals is an ordered tuple of integer endpoints 0–100. Input order remains intact in value; merged is a sorted, deep-copied union, merging overlap and touching endpoints. Covered length uses endpoint differences, not inclusive integer count. Invalid objects or reversed endpoints are rejected.

The actual lanes show each entered interval with separate brass tab at its end. Edit two draft numbers then Add interval (or Enter), remove last, clear. Draft changes do not emit committed form state. Invalid/reversed draft or full rack disables Add. Native reset restores [10,35] and [30,60], draft [65,85].

## [Contrast Plaque](../controls/strata-contrast-plaque/README.md)

Two exact six-digit hexadecimal sRGB colors normalized to lowercase. Convert each channel to linear sRGB (threshold .04045), weighted luminance .2126/.7152/.0722, ratio (bright+.05)/(dark+.05). Black/white ratio 21, identical 1. Do not infer actual accessibility compliance or surface lighting.

Both color wells paint their actual current CSS color values. Use standard native color input or Swap, reset. The reported ratio is symmetric and exposed as a number, rounded only by the textual readout. Programmatic invalid hex ignored.

## [Radix Drum](../controls/strata-radix-drum/README.md)

A finite integer clamped to 0–255 and a radix constrained to 2,8,10,16. Representation is the native exact uppercase radix string without padding; 255 in base16 is FF. Invalid mode leaves both state fields unchanged.

The separate brass cylinder rotates when actual base changes. The exact digit readout remains legible above the cylinder. Use native number or range to select integer and select element for base. Native reset restores 42 in base16.

## [Decimal Rounding Wheel](../controls/strata-decimal-rounding-wheel/README.md)

Canonical milli is an integer thousandths value −99999 through 99999; precision integer 0–3. Rounding uses integer quotient/remainder at factor 10^(3−precision). Half-away handles exact ties of either sign; floor/ceiling are mathematical direction, and fixed trailing digits preserved. Negative zero formats as zero.

The original brass dial rotates to four precision detents. Use direct native slider, labeled alternative precision range, bounded integer thousandths input, and native rule select. Default 1255 at precision2 half-away yields 1.26. Fictional arithmetic only, not financial/safety advice.

## [Rule Comb](../controls/strata-rule-comb/README.md)

A three-boolean tuple and mode all/any/odd. Count true flags; all means exactly three, any means one or more, odd means odd parity (one or three). All 24 state combinations are meaningfully testable; invalid tuples and unsupported rules are ignored.

Three native image-backed lever buttons physically shift with each flag. Associated native checkboxes offer explicit accessible alternatives. The truth lamp changes actual rendered state/text with the predicate. Native reset restores [true,false,true], odd, false. No real machinery or security control.

## Native verification

The [browser suite](../tests/browser-f.mjs) checks actual local state, form serialization, invalid values, keyboard/pointer/touch, motion, independent instances and painted geometry. The actual original [crop ledger](../provenance/folio-f/lineage.json) and [generation record](../provenance/folio-f/GENERATION.md) preserve exact source images. No licensing, registry or outside functionality.

## Supplemental local state-model verification

The [source-state model gate](../tests/model-f.mjs) evaluates the actual six generated classes with inert DOM stubs; 1,986 source-state combinations passed. It checks independent coordinate error, exact continuous interval union coverage, contrast known values, all 1,024 radix states, 204 rounding combinations, all 24 predicate states and serialized form values. This is not a browser, screenshot, rendered geometry, actual native form or accessibility pass. Those gates remain hosted-only.
