# Rule Comb

Three real local boolean flags and selectable all/any/odd-parity predicate, with actual truth result.

![Original Rule Comb instrument](../../assets/strata-f-rule-comb.webp)

## Native contract

A three-boolean tuple and mode all/any/odd. Count true flags; all means exactly three, any means one or more, odd means odd parity (one or three). All 24 state combinations are meaningfully testable; invalid tuples and unsupported rules are ignored.

`value`: `{flags:[boolean,boolean,boolean];mode:"all"|"any"|"odd"}`. Read-only derived state: `readonly truth:boolean;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

Three native image-backed lever buttons physically shift with each flag. Associated native checkboxes offer explicit accessible alternatives. The truth lamp changes actual rendered state/text with the predicate. Native reset restores [true,false,true], odd, false. No real machinery or security control. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-rule-comb name="sample"></strata-rule-comb>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-rule-comb/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
