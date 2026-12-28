# Matrix Transpose Tray

Actual local 2×3 or 3×2 integer matrix, editable entries, reversible row-column transposition.

![Original Matrix Transpose Tray instrument](../../assets/strata-h-matrix-transpose-tray.webp)

## Native contract

Actual matrix has dimensions2×3 or3×2, six row-major integer entries0–99. Valid programmatic dimensions must form one of those pairs. Transpose produces output[c*rows+r] from input[r*columns+c], swaps dimensions, and applied twice restores all numeric values.

`value`: `({rows:2;columns:3}|{rows:3;columns:2}) & {cells:[number,number,number,number,number,number]}`. Derived/action API: `transpose():boolean;`. Programmatic valid state updates synchronize actual form state and rendered geometry without synthetic user events. Native actions emit composed bubbling input/change where appropriate. No network, storage, audio, uploads, external actions or sensitive user data.

## Physical interaction and accessibility

Six native number inputs are integrated on separate original brass token rasters within actual CSS grid rows/columns. Accessible labels are recomputed with the true row and column after transposition. Native transpose button commits a real re-layout and value; reset restores default 1..6. Labeled native alternatives, focus states and disabled fieldset behavior are built into the control. Reduced-motion preference removes transitions.

## One-file integration

Import [index.js](index.js) as a native ES module and place `<strata-matrix-transpose-tray name="sample"></strata-matrix-transpose-tray>` in an HTML form. See [strict type declaration](index.d.ts) and the actual [standalone demo](../../demos/strata-matrix-transpose-tray/index.html). Standalone dependency-free source preview; no public package or reuse license.

## Verification and provenance

[Browser fixture](../../tests/browser-h.mjs) covers actual native interactions, independent state and paint geometry. [Source model tests](../../tests/model-h.mjs) exercise genuine class domain state with inert DOM stubs only; see [Folio H evidence](../../docs/FOLIO-H.md) for hosted status. The [exact original RGBA crop ledger](../../provenance/folio-h/lineage.json) pins all artwork.
