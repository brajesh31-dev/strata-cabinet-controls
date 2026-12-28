# State Wheel Automaton

Actual deterministic three-state machine for local A/B symbols, with replay step and moving original brass disc.

![Original State Wheel Automaton instrument](../../assets/strata-m-state-wheel-automaton.webp)

## Native state contract

Finite three-state transition table: A cycles 0→1→2→0; B swaps0/1, leaves2. Bounded ASCII A/B word max12, replay step0–length; complete trace includes origin0 and every symbol transition. currentState indexes selected trace step. No acceptance/security/equipment claim.

`value`: `{word:string;step:number}`. Derived/action API: `readonly trace:number[]; readonly currentState:number;`. Programmatic valid state synchronizes actual form and visual geometry without synthetic user events. Genuine native actions emit composed bubbling input/change events as appropriate. No sensitive or outside data.

## Interaction and physical layering

Native word input and append action set full length; range replays earlier states; actual independent rotary disc moves to 0,120,240 degrees and current trace cell is highlighted. Literal synthetic local symbols, no execution, authentication or device control. Labeled native alternatives, focus states, disabled fieldset behavior and reduced motion are supported.

## One-file integration

Import [index.js](index.js) as a native ES module and use `<strata-state-wheel-automaton name="sample"></strata-state-wheel-automaton>` inside a form. See exact [types](index.d.ts), [actual standalone demo](../../demos/strata-state-wheel-automaton/index.html), and [native browser fixture](../../tests/browser-m.mjs). No public reuse license, distribution or package claim.

## Verification and original provenance

[Source-model gate](../../tests/model-m.mjs) independently checks actual class domain state with inert DOM only. Hosted evidence remains distinct in [Folio M](../../docs/FOLIO-M.md); [exact original RGBA crop ledger](../../provenance/folio-m/lineage.json) verifies each integral image.
