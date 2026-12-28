# Folio C native API and physical design

| Tag | Public value | Other actual contract | Native form value |
|---|---|---|---|
| strata-relief-wipe | number, rounded/clamped 0–100 | direct and alternate native range; reverse 100−value | numeric string |
| strata-inspection-timer | integer duration 1–120 | remaining/running read-only; start(), pause(); monotonic countdown | JSON duration,remaining,running |
| strata-pocket-matrix | unique 0–8 index array, sorted | independent toggles, bounded grid focus, all/clear | JSON array |
| strata-tag-rack | up to five unique trimmed strings | draft; case-insensitive duplicate prevention, latest-removal undo | JSON tag list |
| strata-set-tray | {left,right,mode} distinct token arrays, mode union/intersection/difference | result read-only copy, invalid raw draft retains prior valid set | JSON value+result or absent/custom-invalid |
| strata-clay-hue-dial | {hue,saturation} multiples of five, 0–355 and 0–100 | cssColor read-only; fixed lightness 50; direct circular pointer and native ranges | CSS hsl string |

Each module's native `matches(selector)` is untouched. Type declarations extend HTMLElement with actual properties and plain composed bubbling Event user notifications; no fictitious CustomEvent data. Getter copies avoid caller mutation. Native reset restores defaults, while host setter operations do not simulate user input. Timer elapsed ticks emit input when whole-second value changes and change when complete; explicit user start/pause/reset emits change. Programmatic start/pause does not fabricate an immediate user event, but natural elapsed ticks still report actual timer state.

## Physical choreography

- Relief Wipe: a moving original brass separator controls a real CSS image clip; compare distinct generated sample surfaces, not factual before/after scientific data.
- Inspection Timer: physical original crown button starts/pauses; numeric face and CSS brass needle derive from real monotonic deadline, never simulated progress.
- Pocket Matrix: exactly nine independently selectable native buttons sit on the original empty wells. Brass markers settle on selection; keyboard focus and selection are distinct.
- Tag Rack: populated original-paper detail buttons reveal literal labels; remove returns original blank slot; a single undo restores exact previous position.
- Set Tray: actual stable token sets rendered in three original wells and accessible result text, including full result when a tray visually fills.
- Clay Hue Dial: direct pointer moves brass indicator, keyboard/native range alternate supports equivalent value, true CSS swatch changes through saturation/hue. No real chemistry or pigment formula.

## Accessibility and privacy

Visible focus, native buttons and range/input/select alternatives, text readouts, reduced-motion transition removal and native form reset/disabled states. Use local fictional data only. No credential processing, real scientific specimen evaluation, chemical procedures, safety-critical timers, navigation, actual machinery, audio, files, storage or external communications. The demo prevents form submission.
