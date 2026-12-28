# Calendar Wheel

[Standalone local demo](../../demos/strata-calendar-wheel/index.html) · [Exact one-file source](index.js) · [Type declaration](index.d.ts) · [Folio D API](../../docs/FOLIO-D.md)

## Local state contract

value string valid Gregorian YYYY-MM-DD in 1900–2100. Invalid dates rejected by UTC validation roundtrip. Prior/next step civil day and clamp boundaries; native date alternative. Default 2028-02-28; form date string.

All values are per instance and fictional. Native Element.matches(selector) is untouched. Input/change are user-originated plain Events where emitted; host property assignments and native reset do not fabricate user events. Read current FormData, and after reset read on the next task. No external action or real credentials.

## Physical choreography

Actual date fields appear in original brass wheel windows; previous/next buttons press directly on the original wheel areas. No real appointments, scheduling or field navigation.

Original source imagery is embedded exactly. Actual motion and physical fit are subject to fresh visual/browser review. Reduced motion preserves the same state, form and validity without decorative transitions.

## Regression scenario

Next from 2028-02-28 → leap day→ March1; prev returns Feb29. Reject 2027-02-29; 2100-02-28 next→ March1. Min/max disable corresponding button; native date edit 2000-02-29.

The [native browser harness](../../tests/browser-d.mjs) also checks independent companion instances, native form present/absent and validity, reset, disabled state, keyboard/pointer/touch, horizontal overflow, and reduced motion. Local source/art verification passed; hosted strict compilation and actual browser/visual checks pending. No license or registry publication.
