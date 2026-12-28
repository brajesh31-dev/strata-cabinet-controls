# Specimen Ledger

[Standalone local demo](../../demos/strata-specimen-ledger/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio B API](../../docs/FOLIO-B.md)

## State contract

records accepts ≤12 sample {label,quantity} rows, label 1–28 code units with nonblank content, integer quantity 0–99. Getter returns copies. value is {query,sort,page}, query bounded 28, sort original/name/count and 1-based page clamped to available results. matchingRecords is a stable filtered/sorted copy; ties use source ordinal. Native FormData stores query/sort/page only. The native Element.matches(selector) method remains intact; use matchingRecords for computed rows.

All state is local per instance. Host property assignments do not pretend to be user changes. Native form reset restores source-defined defaults; observe after the default reset task. Disabled fieldsets omit associated values and disable interactive inputs. Use fictional synthetic data only.

## Physical interaction

Three original paper grooves show the exact current result page. Empty grooves visibly recede. Search and sort are real native inputs; previous/next are bounded.

Original generated image layers are embedded losslessly. No audio or external art. Actual final visual fit, keyboard/pointer and reduced-motion gates remain pending hosted verification.

## Verification scenario

Inject synthetic rows with tied quantities, stable order must preserve the tie. Page next, filter resets page, no results clamps to page1. Mutating getter copy must not change actual records; invalid quantity ignored.

The [native browser harness](../../tests/browser-b.mjs) also covers responsive width, reduced motion, independent companion instance, reset, disabled form inclusion and absence of page errors. Static evidence does not imply completed browser testing or publication.
