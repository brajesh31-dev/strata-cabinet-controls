# Consumer types

Each standalone runtime now resides in its own directory with `index.js`, a type-only `index.d.ts` and a control-specific README. [The private manifest](../package.json) maps each named subpath to exact runtime and declaration files; no package is published or licensed by this change.

The interfaces model actual properties, including copies of bounded tuple/object values, the comparator's read-only `difference`, the nullable cabinet index, and the distinction between a numeric grade setter and normalized 0–5 getter. Element tag names augment `HTMLElementTagNameMap` for `document.createElement`. The modules do not export constructor values; declarations export interfaces and data types only, and the JS side-effect import registers a tag.

User event maps are plain bubbling/composed `Event` where the runtime dispatches a fresh Event, not synthetic claims of InputEvent or CustomEvent payloads. Other inherited DOM event overloads remain available. See [folio A type-contract fixture](../tests/types.ts), [folio B fixture](../tests/types-b.ts), [strict configuration A](../tests/tsconfig.json), [strict configuration B](../tests/tsconfig-b.json), [API A](API.md) and [API B](FOLIO-B.md), [folio C fixture](../tests/types-c.ts), [strict configuration C](../tests/tsconfig-c.json) and [API C](FOLIO-C.md), [folio D fixture](../tests/types-d.ts), [strict configuration D](../tests/tsconfig-d.json) and [API D](FOLIO-D.md).

Four strict consumer fixtures test tag inference and six or more rejected misuse cases per folio. Folios A/B passed their verified hosted strict compilation after the Ledger matchingRecords correction; native Element.matches remains intact. Folio C and the combined 18-control candidate await fresh hosted strict compilation. Node 24 syntax parse passed locally for both fixtures, not a substitute for type checking.

At the previous verified hosted source, A/B/C strict compilation passed. Folio D uses a fourth strict fixture with six expected negative cases and explicit native selector method access; only syntax has passed locally for the integrated D candidate. Fresh strict TypeScript compilation is pending.
