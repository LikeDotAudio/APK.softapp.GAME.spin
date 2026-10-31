# 🔍 Architecture audit — GAME.spin (2026-10-30)

Audited against the APK.audio multi-repo architecture standard: coupling, boundaries, duplication, contracts.
← [Audits](INDEX.md) · Improvements: [🛣Roadmap/IMPROVEMENTS.md](../%F0%9F%9B%A3Roadmap/IMPROVEMENTS.md)

## Bounded context
A prize-drum game: 48–100 slices from a pasted or built-in list, 3D cylinder or flat wheel, output is the line it stops on. Vanilla JS, 10 classic scripts (~400 lines) + one CSS file, no build, no bus. Sampled: all files.

## Context map
| Talks to | How (topic / endpoint / file / import) | Relationship |
|---|---|---|
| OS shell launcher | `display.json` (`id: Games_Spin`, `topic: APK.audio/Gui/Display/Games_Spin`) | Conformist |
| Browser Web Audio | `ensureAudio()` in `js/state.js`, tick sound | Direct |
| Bus | none (README: "the page itself never connects to a broker") | — |

## Scorecard
| Category | Score (0–3) | Finding |
|---|---|---|
| Coupling & Cohesion | 3 | Nothing outside the repo; all state in `js/state.js`. |
| Boundary Integrity | 3 | No third-party code; only browser APIs. |
| Duplication Control | 3 | No copies of shared helpers found. |
| Testing & Contracts | 3 | `node --test` covers the pointer maths, the colour rule, the lazy audio and the manifest. |
| Change management | 2 | No version beyond git (house norm); manifest matches the code; `topic` is the window address by design. |

Score key: 3 meets the standard · 2 minor gaps · 1 significant gaps · 0 absent / violated.

## Findings
1. **Good — single home for state.** `js/state.js:13` documents that state must not be mirrored onto `window`, after fourteen such lines were removed.
2. **Globals for inline handlers remain.** `js/controls.js:43-51`, `js/wheel-logic.js:35,86`, `js/drum-logic.js:39`, `js/colours.js:12`, `js/game-mode.js:48` assign functions to `window` for `onclick=` attributes in `index.html`; load order in `index.html:60-69` is the module system. Kept by design: classic scripts in one global scope are this app's module system, and only what an inline `onclick=` needs is exported (README Philosophy, "One owner for state"; recorded in DELIVERY.md).
