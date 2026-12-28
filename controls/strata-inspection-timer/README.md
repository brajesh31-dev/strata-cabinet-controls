# Inspection Timer

[Standalone local demo](../../demos/strata-inspection-timer/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio C API](../../docs/FOLIO-C.md)

## State contract

value sets integer duration 1–120 and resets the clock; default 15. remaining read-only whole seconds, running boolean. start()/pause() use a monotonic deadline; programmatic calls do not emit immediate user changes, actual elapsed ticks report state. User button toggles start/pause; completion emits change. Form JSON {duration,remaining,running}. Reset restores 15. Disconnect/disable stops the active interval.

The native Element.matches(selector) remains untouched. All values are per instance and use fictional data. Host property setters do not pretend to be user interactions. Native disabled fieldset and reset callbacks govern inclusion/defaults; observe after reset. No external service.

## Physical choreography

Original brass crown acts as actual start/pause. The numeric face and needle depend on real elapsed seconds; no fake progress. Completion stops the clock. This is a local non-safety timer, never a real scientific or safety protocol.

Original source image bytes and crop provenance are exact. Native keyboard, pointer and reduced-motion behavior are part of the prepared browser gate, not an already-passed visual claim.

## Regression scenario

Set 3, start, await actual remaining<3, pause, wait and assert unchanged; set1 and start, await real completion; form remaining0/runningfalse. Bounds and reset verified.

The [browser harness](../../tests/browser-c.mjs) also verifies independent companion state, reset, disabled form value exclusion, responsive width, reduced motion and absence of page errors. Local static checks passed; hosted type/browser/visual verification pending. No license or publication.
