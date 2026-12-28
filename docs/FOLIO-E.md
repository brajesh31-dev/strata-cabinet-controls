# Folio E — verified reconstructed source preview

Six newly authored controls extend the exact verified 24-control baseline. This is a fresh reconstruction, not recovered previous bytes. Hosted verification passed on source commit `61eaf2da279b9e267afffdc275f5c25d4b73c4e1`.

- [Inlay Unit Rail](../controls/strata-inlay-unit-rail/README.md): Canonical local centimetre value with independently selectable display unit and physical sliding jaw.
- [Proof Text Budget](../controls/strata-proof-text-budget/README.md): Literal local text and adjustable Unicode codepoint budget; over-budget values remain visible and invalid.
- [Layered Fold](../controls/strata-layered-fold/README.md): Two independent slotted content compartments with physical hinged lids and native alternatives.
- [Literal Replace Press](../controls/strata-literal-replace-press/README.md): Literal case-sensitive non-overlapping local replace-all with bounded result and latest undo.
- [Type Sample Rail](../controls/strata-type-sample-rail/README.md): Actual local CSS font size and line-height change via two independent physical rail controls.
- [Specimen Pairing Dock](../controls/strata-specimen-pairing-dock/README.md): One-to-one local specimen associations with occupied-destination rejection and unlink.

Original fresh generated artwork is documented in [lineage](../provenance/folio-e/lineage.json). No audio, network, external action or public license.

## Independently rendered moving hardware

The rail, cabinet fold and literal press were visually reviewed and revised before public deployment. The empty brass rail slot presents exactly one detached original jaw; direction and displacement follow the real canonical value. In the fold, the native button carries a separate slate door raster and pivots about its matching side hinge. Underlying slotted content is hidden while closed and exposed when open. The press has an empty timber frame and two separately rendered brass heads; the replace head settles in its engaged state only after a successful replace, and undo restores the earlier proof and head position. No state changes the underlying photographic base. See [new original layer provenance](../provenance/folio-e/layer-lineage.json) and the [native state and paint order checks](../tests/browser-e.mjs). Hosted browser and compiler verification passed. Both independently opened lids were checked on the deployed page: both slot labels were fully visible and form data became `[true,true]`. [Pages run](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52256706012) · [CodeQL run](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52256706132).


## Fold paint-order correction

Actual live review identified that the initial 80° side-hinge projection still occluded the start/end of the two real slotted sample phrases. The revised 106° outward opening retains the separate original leaf raster and fixed hinge origin; the full projection lies outside its own content well. The browser fixture checks three hit-test positions per visible non-whitespace character of both host-supplied slots, nested host text, actual projected gap, and independent reversible state, rather than relying on a single panel midpoint.
