# Native APIs — folio A

Each source defines one neutral custom element, with Shadow DOM and ElementInternals form association. Assign public values after module registration. Programmatic property assignments do not pretend to be user input; listen for user-originated events and rerender caller views after programmatic changes or native reset.

| Tag | Value property | Native form representation | Defaults |
|---|---|---|---|
| strata-span | [lower, upper], rounded/clamped 1–4, sorted programmatically | JSON array | [1,4] |
| strata-cast-comparator | [A,B] numeric fictional units, 10–90 step5 | JSON {widths,difference} | [35,55] |
| strata-specimen-drawers | permutation of Spiral, Slate, Medal, unique only | JSON array of names | ["Spiral","Slate","Medal"] |
| strata-inspection-loupe | {zoom,x,y}, zoom 1–3 step .5, x/y 0–100 integer | JSON object | {zoom:2,x:50,y:50} |
| strata-cabinet-index | null or zero-based integer 0–3 | absent for null, string index otherwise | null |
| strata-preservation-grade | integer 0–5, rounded/clamped | numeric string | 0 (not graded) |

Cast Comparator also exposes read-only `difference` = A minus B. Array/object getters return copies. Non-finite numbers, incorrect shapes and duplicate/unknown labels where applicable do not replace valid state. The span explicitly clamps one handle at the other when a native user action would cross. The cabinet rejects indexes outside 0–3.

## Event semantics

Native ranges dispatch composed bubbling input and change via their component. Comparator Swap, specimen swap/undo/reset, cabinet drawer activation and grade selection/clear emit change. Loupe pointer movement emits input; pointer end/change emits change. The component's native form reset callback restores defaults without fabricating user events. Native fieldset disable prevents internal interaction; host form inclusion follows the browser's form association.

## Host example

Set `el.value=[40,70]` on Cast Comparator, then read `el.difference` (−30). A host form serializes exact widths and delta, rather than deriving state from artwork. Replacing the two numbers never triggers a network operation. This is fictional sample geometry only.

See [fixtures](../tests/browser.mjs), [standalone demos](../README.md), and [accessibility](ACCESSIBILITY.md).

## Second folio

The additional six implemented contracts are documented separately in [Folio B API](FOLIO-B.md). Both folios have precise typed local exports and separate browser fixtures.
