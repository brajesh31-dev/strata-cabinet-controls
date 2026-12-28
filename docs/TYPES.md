# Consumer types

Each standalone runtime now resides in its own directory with `index.js`, a type-only `index.d.ts` and a control-specific README. [The private manifest](../package.json) maps each named subpath to exact runtime and declaration files; no package is published or licensed by this change.

The interfaces model actual properties, including copies of bounded tuple/object values, the comparator's read-only `difference`, the nullable cabinet index, and the distinction between a numeric grade setter and normalized 0–5 getter. Element tag names augment `HTMLElementTagNameMap` for `document.createElement`. The modules do not export constructor values; declarations export interfaces and data types only, and the JS side-effect import registers a tag.

User event maps are plain bubbling/composed `Event` where the runtime dispatches a fresh Event, not synthetic claims of InputEvent or CustomEvent payloads. Other inherited DOM event overloads remain available. See [folio A type-contract fixture](../tests/types.ts), [folio B fixture](../tests/types-b.ts), [strict configuration A](../tests/tsconfig.json), [strict configuration B](../tests/tsconfig-b.json), [API A](API.md) and [API B](FOLIO-B.md).

Both strict consumer fixtures test tag inference and six rejected misuse cases per folio (12 total). Folio A strict compilation passed in its verified hosted source revision; folio B and the integrated candidate await fresh hosted compilation. Node 24 syntax parse passed locally for both fixtures, not a substitute for type checking.
