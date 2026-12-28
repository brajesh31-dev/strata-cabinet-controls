# Folio B: source-specific design and API

Six models are local and distinct from folio A. The original physical objects are the visual interface; artwork does not grant scientific meaning or imply real machinery.

| Tag | Value | Additional contract | Form |
|---|---|---|---|
| strata-register-stamp | string or null | draft string, explicit stamp commit, edit invalidates | committed string or absent; invalid until stamp |
| strata-cast-rotation | 0/90/180/270 | numeric setter snaps and normalizes; visual shortest-path motion | orientation string |
| strata-tray-allocation | three integers summing 12 | pending donor, one atomic transfer | JSON counts |
| strata-specimen-ledger | query, sort, page | bounded records setter, stable matchingRecords getter (native Element.matches preserved) | JSON filter/sort/page only |
| strata-folio-sequence | 0–4 complete count | next read-only name or null, reopen truncates | count string |
| strata-proof-compare | left, right, mode | matched read-only boolean, literal or English lower-case equality | JSON value if matched, otherwise absent/invalid |

Input and change are new composed bubbling plain Event notifications for user-originated input or committed action as appropriate; there is no fabricated custom payload. Internal input's native propagation is stopped when the component emits its own semantic event. Programmatic assignments and native form reset do not fabricate user events. Array/object getters return copies where appropriate.

```mermaid
flowchart LR
  H[Local host or interaction] --> C[Control state and validation]
  C --> A[Original moving artwork or visible state]
  C --> F[ElementInternals form value/validity]
  H --> E[User event]
```

## Physical choreography

- The stamp platen visibly presses onto a real literal text slip; edits retract the previous committed stamp.
- The central original cast raster rotates around its local center and uses shortest-turn continuity.
- Bronze tokens are drawn as count-bearing discs in their wells; exactly one transfers on an atomic valid action.
- The three visible original tray grooves reveal current page labels and quantities from stable local results, not an independent animation.
- Brass leaf buttons open in response to actual completed steps. Reopening an earlier leaf invalidates later steps.
- Both paper impressions display actual literal local text; the proof knob moves only on the matched condition.

## Accessibility and privacy

Original base imagery is decorative, while buttons, native inputs and selects provide names/roles/focus. Tabs are not simulated by noninteractive elements. The physical controls use visible focus, button activation and alternate keyboard controls. Narrow touch tests are prepared. Reduced motion removes decorative transitions, not state or validity.

Only synthetic local data. No real authentication, credential handling, scientific preservation advice, practical navigation, financial activities, devices, files, downloads, clipboard, outside communications or sound. Host form submission determines any external effects; the demos prevent it.
