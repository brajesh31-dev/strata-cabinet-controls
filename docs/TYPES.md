# Consumer types

Each standalone runtime now resides in its own directory with `index.js`, a type-only `index.d.ts` and a control-specific README. [The private manifest](../package.json) maps each named subpath to exact runtime and declaration files; no package is published or licensed by this change.

The interfaces model actual properties, including copies of bounded tuple/object values, the comparator's read-only `difference`, the nullable cabinet index, and the distinction between a numeric grade setter and normalized 0–5 getter. Element tag names augment `HTMLElementTagNameMap` for `document.createElement`. The modules do not export constructor values; declarations export interfaces and data types only, and the JS side-effect import registers a tag.

User event maps are plain bubbling/composed `Event` where the runtime dispatches a fresh Event, not synthetic claims of InputEvent or CustomEvent payloads. Other inherited DOM event overloads remain available. See [type-contract fixture](../tests/types.ts), [strict configuration](../tests/tsconfig.json), and [API](API.md).

The compiler fixture tests positive element/type inference and six rejected misuse cases including wrong tuple size, readonly assignment, unknown sample, missing coordinate, invalid index and a nonnumeric grade. The local environment lacks TypeScript; strict compilation is prepared for the authorized hosted gate, not reported as passed.
