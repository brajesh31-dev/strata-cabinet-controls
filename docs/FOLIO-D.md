# Folio D — local mathematics, dates and proof instruments

Six distinct native models beyond the first 18 Strata controls. Each original stage is a physical metaphor for genuine local state.

| Tag | Public value | Additional actual API | Native form value |
|---|---|---|---|
| strata-fraction-lathe | [numerator,denominator], finite rounded/clamped 1–99 | reduced readonly exact integer pair | JSON ratio and reduced |
| strata-balance-beam | {samples:[A,B],weights:[A,B]}, samples 0–100 weights0–10 | mean readonly number or null; actual contribution tilt | JSON samples,weights,mean or absent when no weight |
| strata-calendar-wheel | valid YYYY-MM-DD from 1900-01-01 to 2100-12-31 | previous/next use UTC Gregorian civil-date arithmetic | date string |
| strata-proof-rewind | committed string ≤32 code units | draft; historyLength/historyIndex/canUndo/canRedo; commit/undo/redo return success boolean; max20 snapshots | committed string |
| strata-label-grid | {columns,gap}, columns1–3, gap2–12 step2 | layoutCss readonly exact CSS description | JSON columns,gap |
| strata-sample-histogram | up to12 integers0–9 | counts readonly three-bin array | JSON samples,bins |

Each module registers one native tag with ElementInternals; no constructor values exported. The precise type-only declarations preserve inherited native Element.matches(selector), DOM event overloads and actual property contracts. Plain composed bubbling Event notifications follow user-originated input/change. Programmatic assignments and history methods do not fabricate user events. Read array and object getters as snapshots; native reset restores source defaults.

## Physical choreography

- **Fraction Lathe:** two original engraved brass drum crops rotate as actual positive integer inputs change. Ratio reduction is greatest common divisor, not approximate arithmetic or a mere visual label.
- **Balance Beam:** original separate plinth, stem, crossbar and two pan crops form the actual instrument. The bar tilts by normalized difference of local weighted contributions; pans and text move proportionally while staying vertical. Numeric weighted mean uses sum of sample×weight divided by total weight; zero total weight is invalid. This is fictional arithmetic, not a physical measuring instrument or scientific simulation.
- **Calendar Wheel:** actual validated date string drives three cream windows. Previous/next step a UTC civil day and handle leap/century boundaries; invalid assignments are ignored. No real scheduling, travel or appointments.
- **Proof Rewind:** two original crank image buttons actuate true snapshot history. Draft and committed form value are separate; committing after undo truncates redo, and the oldest snapshot is evicted past 20 entries. Undo/redo discards the uncommitted draft.
- **Label Grid:** native direct/alternate column controls change actual CSS grid columns and pixel gap for six fictional labels; the original divider moves to the first column boundary. Actual layout is inspected rather than inferred from artwork.
- **Sample Histogram:** real local sample list produces three exact bin counts (0–3, 4–6, 7–9). Each glass channel fills relative to maximum sample capacity; textual counts and list remain observable. No real field records or scientific conclusions.

Native keyboard, pointer/touch, visible focus, form validity, reset and reduced-motion routes are distinct from decorative animation. All samples are synthetic. No external network, real machinery, medical/safety advice, financial decisions, real bookings, audio, files, clipboard, storage or protected media.
