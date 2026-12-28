# Architecture

```text
controls/        one folder per control: index.js, index.d.ts and README.md
assets/          exact original lossless embedded-art layers
provenance/      original PNG, crop ledger and source generator
catalog.js       six actual entries; TARGET=76
index.html       local interactive gallery
gallery.js/css   known-slug imports, search and filtering
demos/           six independent form hosts
demo.js          shared local demo host, not a control dependency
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
