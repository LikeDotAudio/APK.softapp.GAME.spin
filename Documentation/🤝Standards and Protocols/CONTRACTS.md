# Contracts — Spin

← [Repo README](../../README.md)

| Item | Content | Kept at |
|---|---|---|
| `SLICE_MIN`, `SLICE_MAX` | 48, 100 | `js/state.js:28` |
| `sliceIndexAt(rotationDeg, count)` | slice under the pointer | `js/wheel-logic.js:21` |
| `getNextColor(index, prev, total, first)` | no two neighbours have one colour | `js/colours.js:8` |
| `describe()` | problems `unsupported_browser`, `out_of_range` | `index.html:80` |

## Network and storage

No bus topic, no request and no storage.

## Launcher manifest

`display.json`: id `Games_Spin`, group `Games`, sub-group `Chance`, `kind: web`, `class: artifact`, topic `APK.audio/Gui/Display/Games_Spin` (the window address; the page publishes nothing on it).

## Page scripts

| Item | Content | Kept at |
|---|---|---|
| Entries | one a line, trimmed, empty lines dropped; no line gives `EMPTY` | `js/wheel-logic.js:44` |
| Globals for `onclick` | `toggleConfig, toggleWheelType, toggleMute, generateRandomNumbers, loadActivities, loadFood, loadUnfortunate, clearList, autoSpin` | `js/controls.js:51` |
| Other globals | `applyNames`, `animate` (`js/wheel-logic.js:43`, `:101`), `toggleGameMode`, `getNextColor`, `createDrumSlices` | `js/game-mode.js:48`, `js/colours.js:19`, `js/drum-logic.js:39` |
| Lists | `activitiesList`, `foodList` (newline text), `unfortunateList` (array) | `js/List-*.js:3` |
| Keys | F1 opens the help, Escape closes it | `index.html:105` |
| Sound | Web Audio, 500 Hz sine for 0.1 s a slice; muted at load | `js/wheel-logic.js:5`, `js/state.js:35` |
| Friction | velocity times 0.985 a frame | `js/wheel-logic.js:3` |

`js/event-handlers.js` listens for mouse, touch and resize events.

## Audit coverage

Read in full: `index.html`, `css/style.css`, all files in `js/`, `display.json`, `test/wheel.test.js`.

Not read: the pictures, the vendored code in `vendor/`, `README.md` and the other pages in `Documentation/`.
