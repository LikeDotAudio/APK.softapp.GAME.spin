# Architecture — Spin

`index.html` holds the markup and the DOM handles, then loads classic scripts in order: `state.js`, `colours.js`, the three `List-*.js`, `wheel-logic.js`, `drum-logic.js`, `controls.js`, `event-handlers.js`, `game-mode.js`. `window.onload` runs `initEventListeners()`, `applyNames()`, `animate()`.

## Using it

* Paste a list (one entry per line) and press *Update Wheel*, or load *Activities* (100), *Food* (100), *Unfortunate* (20) or *Random 1-48*.
* Drag vertically on the wheel and let go; the release speed decays by 1.5 % a frame (`FRICTION = 0.985`). *Auto Spin* gives a random 40–70.
* The header shows the slice under the pointer in its colour, with a 500 Hz tick unless muted.
* *Switch to Flat/Drum Mode*, *Game Mode* (80-bulb chase lights), *Mute*, *Clear List*, *Hide Config*.

## Inside

| File | What |
| --- | --- |
| `js/state.js` | `SLICE_MIN`/`SLICE_MAX`, `sliceCount`, rotation, velocity, drag, toggles, `AudioContext`, palette. |
| `js/wheel-logic.js` | `applyNames()` — trims the list, sets `sliceCount = clamp(lines, 48, 100)`, fills `sliceItems` round-robin, builds flat slices (60 px × 48/n tall when n > 48) or calls `createDrumSlices()`; `updateTransform()` — rotates, finds `index = round(angle / (360/sliceCount))`, updates the header and ticks; `animate()` — the friction loop. |
| `js/drum-logic.js` | `createDrumSlices()` — each 60 px panel `rotateX(i·360/n) translateZ(r)` with `r = 30 / tan(π/n)`. |
| `js/event-handlers.js` | Mouse and touch drag; a flick sets `velocity`. |
| `js/controls.js` | Sidebar buttons and `shuffle()`. |
| `js/colours.js` | `getNextColor()` — never the same colour on neighbours. |
| `js/game-mode.js` | The light frame on a 40 ms timer. |
| `css/style.css` | All styling. |
