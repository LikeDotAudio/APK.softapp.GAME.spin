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
