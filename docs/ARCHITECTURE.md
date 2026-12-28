# Architecture

```text
controls/        one folder per control: index.js, index.d.ts and README.md
assets/          exact original lossless embedded-art layers
provenance/      original PNG, crop ledger and source generator
catalog-a.js     exact historical six entries
catalog-b.js     six additional independent entries
catalog-c.js     six additional independent entries
catalog-d.js     six additional independent entries
catalog.js       combined 24 actual entries; TARGET=76
index.html       local interactive gallery
gallery.js/css   known-slug imports, search and filtering
demos/           twenty-four standalone form hosts
demo.js          unchanged folio A local demo host
demo-b.js        folio B local validity-aware demo host
demo-c.js        folio C local validity-aware demo host
demo-d.js        folio D local validity-aware demo host
tests/           byte/syntax gate and browser interactions
```

Every standalone source module embeds exact image bytes and registers one native element. The generator is a reproducibility tool, not a runtime dependency. Its output deliberately repeats private common form/visual boilerplate to keep consumers free of cross-control imports. Gallery metadata and demo host are separate.

```mermaid
sequenceDiagram
  participant H as Consumer
  participant C as Control
  participant F as Form
  H->>C: Set valid value or user gesture
  C->>C: Normalize; sync physical layers
  C->>F: ElementInternals.setFormValue
  Note over C,F: No external endpoint
  F-->>H: FormData snapshot
```

Inputs are bounded local models except the finite fixed enum choices. Specimen undo stack is capped at 32 snapshots. The Loupe pointer capture is per instance and reset on cancellation/end/disconnect; no device access. Each control stores its own state and does not query other instances. Form data belongs to the host: the demo prevents normal submission.

## Original folio boundaries

Folio A generator and original atlas remain exact, with its original catalogue preserved as catalog-a.js. Run the original A generator only in a separate scratch copy because it emits the original six-entry catalog.js. Folio B retains its own generator under provenance/folio-b and catalog-b.js. The integrated root combines both catalogues without rewriting the A generator. The original 40 protected source/asset/demo paths are recorded in [preservation manifest](../provenance/folio-a-preservation.json).

Folio C retains its own original generator, atlas and crop ledger under provenance/folio-c, with exact catalog-c.js. Integrated metadata combines all three. The two earlier generators/atlases are unchanged; run prior generator in a separate scratch copy if it writes the original catalogue. All 83 protected earlier paths are recorded in [A/B preservation](../provenance/folio-ab-preservation.json).

Folio D has its independent original atlas/crop ledger and generator under provenance/folio-d, exact catalog-d.js and actual new demos. The earlier generators and art remain unchanged. All 126 protected earlier folio paths are recorded in [A/B/C preservation](../provenance/folio-abc-preservation.json).
