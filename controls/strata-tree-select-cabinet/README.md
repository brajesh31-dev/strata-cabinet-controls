# Tree Select Cabinet

Two actual independent groups with parent tri-state and six selected leaf flags, including native indeterminate checkboxes.

![Original Tree Select Cabinet instrument](../../assets/strata-g-tree-select-cabinet.webp)

## Native contract

A fixed six-boolean tuple, group A first three and group B last three. Derived group states independently report none, mixed or all. Native parent checkbox checked iff all leaves selected, and inherited indeterminate is true iff mixed. No real permissions or accounts.

`value`: `[boolean,boolean,boolean,boolean,boolean,boolean]`. Derived API: `readonly groupStates:("none"|"mixed"|"all")[];`. Programmatic valid state changes synchronize real form serialization and physical state without user events. User operations emit native composed bubbling input/change as appropriate. No network, storage, audio, uploads or real external actions.

## Interaction and physical layering

Each original badge is an actual native button that toggles its leaf and physically moves when pressed. Associated leaf checkboxes provide native labeled alternatives. Group parent checkboxes select/clear their own three leaf flags only; native partial state remains meaningful, and reset restores original tuple. Focus indicators and labeled native alternatives are part of the control itself. Disabled containing fieldsets disable inner native controls and native form association excludes their form values. Reduced motion removes CSS transitions.

## One-file integration

Import [index.js](index.js) as native ES module and use `<strata-tree-select-cabinet name="sample"></strata-tree-select-cabinet>` in a form. See exact [types](index.d.ts) and [standalone demo](../../demos/strata-tree-select-cabinet/index.html). No runtime dependency, public package or reuse license.

## Verification and provenance

The [native browser fixture](../../tests/browser-g.mjs) checks true state, form submission, keyboard/pointer alternatives, independent instances and actual rendered geometry, while [source model tests](../../tests/model-g.mjs) exercise actual class arithmetic with inert DOM only. The [Folio G documentation](../../docs/FOLIO-G.md) distinguishes local and hosted checks. [Exact original alpha crop ledger](../../provenance/folio-g/lineage.json) records each asset.
