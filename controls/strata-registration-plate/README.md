# Registration Plate

Place a fictional brass inspection ring in two dimensions on an actual fixed registration target; signed displacement and Euclidean error.

![Original Registration Plate instrument](../../assets/strata-f-registration-plate.webp)

## Native contract

The canonical offset pair is integer x/y −40 through +40. The computed error uses hypot(x,y); default −12/8. Programmatic finite coordinates clamp and round. The detached original brass ring moves 0.8 CSS percentage point per unit, ensuring full raster bounds remain inside the plate. Fixed dashed target remains untouched at center.

`value`: `{x:number;y:number}`. Read-only derived state: `readonly error:number;`. Getters return independent snapshots, and programmatic setters silently synchronize native form state and painted elements. The custom element emits composed bubbling input/change on user operations as appropriate; no external services, storage, audio, uploads or real actions.

## Interaction and visual architecture

Drag on the plate itself, or focus its native button and press arrows; Home centers. Two ranges are independent keyboard alternatives. Pointer capture follows one primary pointer, cancels on lost capture and stops on disable. Center is a user commit; native reset restores default −12/8. Native controls have clear focus and labels; disabling a containing fieldset disables inner native inputs and excludes the form value. Reduced-motion preference removes transitions.

## Use one module

Import [index.js](index.js) as a native ES module and use `<strata-registration-plate name="sample"></strata-registration-plate>` in an HTML form. Typed consumer contract: [index.d.ts](index.d.ts). The [standalone demo](../../demos/strata-registration-plate/index.html) shows the real local serialized form value. Source preview only; no public package or reuse license.

## Verification and provenance

[Hosted native fixture](../../tests/browser-f.mjs) covers real interaction, exact derived state, native form, independent instance, invalid values, motion and raster geometry. Local static/hosted evidence is distinguished in [Folio F](../../docs/FOLIO-F.md). Original [exact source atlas crop lineage](../../provenance/folio-f/lineage.json) identifies each artwork byte.
