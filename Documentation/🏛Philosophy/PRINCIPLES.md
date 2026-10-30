# Principles — Spin

What the wheel holds itself to, each pointed at the code that keeps it. Ecosystem laws: the monorepo's `Documentation/🏛Philosophy/Soft Apps/readme.Soft Apps.md` and `goldenrule.md`, cited not copied.

## Kept

* **One owner for state.** Every shared variable is declared once in `js/state.js`; the other classic scripts read it by bare name. State is never mirrored onto `window` (the header says why: a copied value freezes). Only functions inline `onclick=` needs are exported (`js/controls.js`).
* **Every entry gets a slice.** `applyNames()` (`js/wheel-logic.js:35`) sets `sliceCount` from the list — at least `SLICE_MIN` 48 (a short list repeats round), at most `SLICE_MAX` 100 (`js/state.js:28`). The built-in 100-entry lists show all 100; the flat wheel thins its slices to fit.
* **A fair shuffle.** *Random 1-48* uses Fisher–Yates `shuffle()` (`js/controls.js:28`), not `sort(() => Math.random() - 0.5)`.
* **Ask the event what it is.** `onStart()`/`onMove()` (`js/event-handlers.js:4`) read `e.touches` for a touch and `e.clientY` for a mouse, so a press at `clientY` 0 is a press, not a crash.
* **A file per concern.** Rendering (`wheel-logic.js`, `drum-logic.js`), input (`event-handlers.js`), controls, decoration (`game-mode.js`, `colours.js`) and data (`List-*.js`) are separate scripts loaded in dependency order by `index.html`.
* **Content is data.** The built-in lists are plain arrays/strings in their own files.
* **Quiet by default.** `isMuted = true` (`js/state.js`).
* **It declares itself and stays off the bus** (Soft Apps law 1): `display.json` only; no fetch, no publish.

## Broken, said plainly

* No two-tier tokens, no light or high-contrast theme (golden rules 3, 9); sizes are fixed pixels (`panelHeight = 60`, `scale(1.2)`, `innerWidth/700`) rather than measured bounds (rule 6). `index.html` uses inline `onclick=`.
* A list longer than 100 entries shows only its first 100.
