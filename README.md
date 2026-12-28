# Strata Cabinet Controls

**Six real instruments for an imagined cabinet.** Original worn slate, brass fittings and oak cabinetry form the interface: a flag brackets a specimen interval, a pair of samples measures difference, a drawer physically opens. The fictional collection is not scientific analysis or a real preservation system.

![Original layered cabinet illustration](assets/cabinet-index.webp)

**Current state:** six verified live native ES-module controls; 76 is the fixed collection target, not an implemented count. The [live gallery](https://brajesh31-dev.github.io/strata-cabinet-controls/) is a source preview. No public npm package, release, or license grant is asserted. The original ImageGen atlas and crop lineage are preserved under [provenance](provenance/art-lineage.json). No third-party art, music or sound.

## Contents

- [Collection](#collection)
- [Use a single component](#use-a-single-component)
- [Design and architecture](#design-and-architecture)
- [Interaction verification](#interaction-verification)
- [Rights and release boundary](#rights-and-release-boundary)

## Collection

| Control | Actual state | Local demo | Single source |
|---|---|---|---|
| [Strata Span](controls/strata-span/README.md) | Ordered interval of four fictional layers | [Demo](demos/strata-span/index.html) | [JS](controls/strata-span/index.js) |
| [Cast Comparator](controls/strata-cast-comparator/README.md) | Independent sample widths and signed difference | [Demo](demos/strata-cast-comparator/index.html) | [JS](controls/strata-cast-comparator/index.js) |
| [Specimen Drawers](controls/strata-specimen-drawers/README.md) | Three unique labels, ordered swaps and exact undo | [Demo](demos/strata-specimen-drawers/index.html) | [JS](controls/strata-specimen-drawers/index.js) |
| [Inspection Loupe](controls/strata-inspection-loupe/README.md) | Actual visual magnification and local x/y selection | [Demo](demos/strata-inspection-loupe/index.html) | [JS](controls/strata-inspection-loupe/index.js) |
| [Cabinet Index](controls/strata-cabinet-index/README.md) | Nullable active drawer with distinct focus navigation | [Demo](demos/strata-cabinet-index/index.html) | [JS](controls/strata-cabinet-index/index.js) |
| [Preservation Grade](controls/strata-preservation-grade/README.md) | Discrete grade 0–5 and explicit clear | [Demo](demos/strata-preservation-grade/index.html) | [JS](controls/strata-preservation-grade/index.js) |

The [interactive gallery](index.html) imports the exact six modules and supports search/category filtering. No placeholder cards count toward the target.

## Use a single component

For an authorized integration, the standalone control module can be used in a local static application. This example does not grant public reuse rights. Each module includes its original image data, registers one custom-element tag and does not depend on other modules, frameworks or network-loaded assets.

```html
<form id="workbench">
  <strata-span name="interval"></strata-span>
  <button type="reset">Reset</button>
</form>
<output id="reading"></output>
<script type="module">
import './strata-span.js';
const f = document.querySelector('#workbench');
const e = f.querySelector('strata-span');
function read(){
  document.querySelector('#reading').textContent =
    String(new FormData(f).get('interval'));
}
e.addEventListener('input',read);
e.addEventListener('change',read);
f.addEventListener('reset',()=>setTimeout(read,0));
read();
</script>
```

No package install command is provided as available. The private local manifest enumerates the intended module subpaths only. See [installation](docs/INSTALL.md), [API contracts](docs/API.md), and [consumer types](docs/TYPES.md).

## Design and architecture

![Original strata instrument](assets/strata-span.webp)
![Original comparison wells](assets/cast-comparator.webp)

The objects have distinct physical silhouettes generated from a new transparent atlas. The atlas is retained exactly; crops are lossless WebP with source region and hashes recorded, including selected original sample detail and a translating drawer-front layer. The rejected opaque second atlas is not used. Brass indicators and interaction geometry use code-native surfaces atop the original imagery. No copied museum imagery is used and no object has a claimed real species or historical identity.

```mermaid
flowchart LR
  A[Pointer or keyboard] --> B[Native input or button]
  B --> C[Validated instance state]
  C --> D[Physical object choreography]
  C --> E[ElementInternals native value]
  B --> F[User event]
  G[Host property] --> C
```

Motion follows committed state. A pending source specimen selection is not an ordered transfer until a destination is chosen. Keyboard focus does not open a drawer. Invalid width/position or duplicate specimen values cannot produce extra items. Reduced motion removes decorative transitions, not functional state. [Design](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md).

## Interaction verification

The static checker verifies six control paths, exact decoded embedded WebP bytes against source assets, module syntax, private manifest, matching custom-element tags, and six standalone demos. The browser harness is prepared for 930, 390 and 320 CSS pixels, each with normal and reduced motion, including actual form data, negative inputs, rapid reversal, independent second instances and native keyboard/pointer behavior.

The browser executable was unavailable locally; no browser installer was attempted. At source commit `aeb2c429e15f2a4f0caca0c738df5bb100103559`, [Pages and native verification](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554007) passed strict TypeScript consumer compilation, six actual viewport/motion Chrome jobs and deployment. [CodeQL](https://github.com/brajesh31-dev/strata-cabinet-controls/actions/runs/52220554088) passed JavaScript/TypeScript, Actions and Python. All seven canonical routes plus sitemap, robots and custom 404 returned exact expected bytes; an unknown route returned genuine HTTP 404. An independent live visual inspection verified the material gallery and a real comparator swap changed the signed difference from −20 to +20. All four security alert lists were empty. See [testing](docs/TESTING.md), [discoverability](docs/SEO.md) and [release](docs/RELEASE.md).

## Rights and release boundary

This repository is an original public source preview, not a registry release or reuse license. Original generated art provenance is documented; no automatic licensing or distribution grant is inferred. No audio, external data, genuine scientific specimen claims, medical/safety guidance or real machinery control is included. [Notice](NOTICE.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Governance](GOVERNANCE.md).
