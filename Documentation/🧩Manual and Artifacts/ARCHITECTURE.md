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
| `js/state.js` | `SLICE_MIN`/`SLICE_MAX`, `sliceCount`, rotation, velocity, drag, toggles, palette, `ensureAudio()` (the `AudioContext`, made on the first unmute click so it is never born suspended). |
| `js/wheel-logic.js` | `applyNames()` — trims the list, sets `sliceCount = clamp(lines, 48, 100)`, fills `sliceItems` round-robin, builds flat slices (60 px × 48/n tall when n > 48) or calls `createDrumSlices()`; `updateTransform()` — rotates, finds `index = round(angle / (360/sliceCount))`, updates the header and ticks; `animate()` — the friction loop. |
| `js/drum-logic.js` | `createDrumSlices()` — each 60 px panel `rotateX(i·360/n) translateZ(r)` with `r = 30 / tan(π/n)`. |
| `js/event-handlers.js` | Mouse and touch drag; a flick sets `velocity`. |
| `js/controls.js` | Sidebar buttons and `shuffle()`. |
| `js/colours.js` | `getNextColor(index, prev, total, first)` — never the same colour on neighbours, the last/first pair included. |
| `js/game-mode.js` | The light frame on a 40 ms timer. |
| `css/style.css` | All styling. |

## The manifest's `topic`

`display.json` keeps `topic: APK.audio/Gui/Display/Games_Spin`. It is not a promise that the page
publishes: in the shell's grammar `APK.audio/Gui/Display/<id>` is the address of the WINDOW.
WEB.OsApi fills it in when a manifest leaves it out (`server.py`, `'topic': manifest.get('topic') or
f'APK.audio/Gui/Display/{slug(name)}'`) and the desktop card prints it as its topic chip
(`OS/Desktop/render-icons/render-desktop-icons.js`). Declaring it pins the window's address to the
manifest id instead of a slug of the folder name.

## Tests

`node --test` (from this folder) runs `test/wheel.test.js`: it loads `js/state.js`,
`js/colours.js` and `js/wheel-logic.js` into one `vm` context in page order and checks
`sliceIndexAt()`, `getNextColor()` round the full 48–100 range, that no `AudioContext` exists
until `ensureAudio()`, and the manifest's description.
