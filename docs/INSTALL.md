# Installation (local preview)

Use a single reviewed control file and its actual tag. Its embedded original WebP artwork requires no external asset URL. Serve local files over a static HTTP origin and load the file with `type="module"`. Register each tag only once. A shared library module or copy of the standalone gallery is not required.

The private manifest exports twenty-four typed named subpaths (each folder contains `index.js`, `index.d.ts` and a guide) for local consumer tooling, not a published package. No public npm or GitHub package version exists as a verified result of this candidate. Use source imports for this preview. The source has no runtime dependencies, lifecycle install scripts, or credentials.

The local development gallery is [index.html](../index.html), with [twenty-four per-control links](../README.md). The browser test uses a local loopback server, no external service. Install testing dependencies only in an authorized environment. Current browser binary is absent locally; the system wrapper points to a missing executable. No installer or workaround has been attempted. The hosted gate starts only an existing authorized Chrome.

See [API](API.md), [testing](TESTING.md), and [release boundary](RELEASE.md).
