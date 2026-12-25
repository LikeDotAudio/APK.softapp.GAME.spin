# GAME.spin

Documentation: [Manual](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/MANUAL.md) · [Contracts](Documentation/%F0%9F%A4%9DStandards%20and%20Protocols/CONTRACTS.md) · [Character](Documentation/%F0%9F%8F%9BPhilosophy/CHARACTER.md) · [Development ideas](Documentation/%F0%9F%92%A1Notes%20and%20Ideas/DEVELOPMENT-IDEAS.md)

> 🎡 **Spin**: a prize drum of 48 to 100 slices you flick with the mouse or a finger. It takes a pasted list or one of the built-in lists and shows the slices as 3D panels on a cylinder, or as a flat wheel. Its only output is the line it stops on. It needs no build and puts nothing on the bus.

---

## 🧩 Where it sits

| | |
| :-- | :-- |
| **Group** | Softapps → `GAMES` (submodule of `APK.softapp.GAMES`) |
| **Launcher** | `Games` → `Chance` → *Spin* (`display.json`) |
| **Manifest id** | `Games_Spin`, `kind: "web"`, `class: "artifact"`, `autostart: false` |
| **Manifest topic** | `APK.audio/Gui/Display/Games_Spin` — the shell's address for this WINDOW (OsApi defaults it when absent; the desktop card shows it). The page itself never connects to a broker |
| **Remote** | https://github.com/LikeDotAudio/APK.softapp.GAME.spin |

## 📂 Files

| File | What it holds |
| :-- | :-- |
| `index.html` | Markup, the DOM handles every script shares, and the classic `<script>` tags in load order. `window.onload` calls `initEventListeners()`, `applyNames()`, `animate()` |
| `css/style.css` | All styling: the config sidebar, the drum and flat modes, the light frame |
| `js/state.js` | The shared mutable state and the only place it lives. `SLICE_MIN = 48`, `SLICE_MAX = 100`, `sliceCount`, rotation and velocity, the drag gesture, the toggles, the 8-colour palette, and `ensureAudio()` — the `AudioContext`, made on the first unmute click |
| `js/colours.js` | `getNextColor()`: cycles the palette and never puts the same colour on two neighbouring slices — including the last and the first, which touch on a wheel |
| `js/wheel-logic.js` | `applyNames()` builds the slices, `updateTransform()` turns the wheel, reads the slice under the pointer (`sliceIndexAt()`) and plays the tick, `animate()` runs the friction loop (`FRICTION = 0.985`) |
| `js/drum-logic.js` | `createDrumSlices()`: rotates each panel round the X axis and pushes it out by the radius, so the panels form a cylinder |
| `js/event-handlers.js` | Mouse and touch drag (a flick sets the velocity) and re-layout on resize |
| `js/controls.js` | The sidebar buttons, exported on `window` for the inline `onclick=` handlers |
| `js/game-mode.js` | *Game Mode*: an 80-bulb chase-light frame (four strings of four lit bulbs, on a 40 ms timer) |
| `js/List-Activities.js`, `js/List-Food.js`, `js/List-Unfortunate.js` | The built-in lists (100, 100 and 20 entries) |
| `display.json` | Launcher manifest. `app` = `APK:Softapps/GAMES/GAME.spin/index.html` |
| `test/wheel.test.js` | `node --test`: slice under the pointer, the neighbour-colour rule round the whole wheel, the lazy `AudioContext`, the manifest description |

## ⚙️ What it does

- **One slice per entry, 48 to 100** (`sliceCount`, set by `applyNames()`). The lines in the textarea are trimmed and blank lines dropped; a list shorter than 48 is repeated round to 48 slices, a longer one gets a slice each (the built-in Activities and Food lists show all 100), and a list over 100 shows its first 100. An empty list shows `EMPTY`. The flat wheel thins its slices when there are more than 48.
- **Sidebar** (*Hide/Show Config*): *Random 1-48* fills the list with the numbers 1–48 in a Fisher–Yates shuffled order. *Activities*, *Food* and *Unfortunate* load the built-in lists. *Switch to Flat/Drum Mode* changes the layout. *Game Mode* toggles the lights. *Mute/Unmute* controls the tick (muted by default). *Clear List* empties the textarea but leaves the wheel as it is. *Update Wheel* applies the textarea. *Auto Spin* gives a random velocity of 40–70 and hides the sidebar.
- **Spinning**: drag vertically on the wheel and let go. The release velocity decays by 1.5% a frame. Whenever the slice under the pointer changes, the header shows its text in its colour and a 500 Hz, 100 ms tick plays (Web Audio) unless muted.

## 🚀 Run / build / test

- **Run on its own**: open `index.html` in a browser. It loads relative `css/` and `js/` files, which works from `file://`.
- **In the OS**: Launch Pad → *Games* → *Chance* → *Spin*. The OS frames the `app` path in an iframe (`OS/Apps/Web/mount-web-app/mount-web-app.js`).
- **Build**: none.
- **Tests**: `node --test` in this folder (Node 18+, no dependencies) runs `test/wheel.test.js` against the real `js/` files in load order.
- **Deploying an edit**: softapps are baked into the web-static image only. After a change, run `up-stack.sh WEB.Frontend-Assets` — see [Delivery](Documentation/🌍Publishing/DELIVERY.md).
- **Wiki**: [Documentation/README.md](Documentation/README.md) — [principles](Documentation/🏛Philosophy/PRINCIPLES.md), [architecture](Documentation/🧩Manual%20and%20Artifacts/ARCHITECTURE.md), [delivery](Documentation/🌍Publishing/DELIVERY.md).

---

## 🧭 Philosophy

The principles this app actually follows, and where it shows them:

- **One owner for state.** Every shared variable is declared once in `js/state.js`. The other scripts read it by bare name through the global lexical scope, with no module system. The file states its rule: state is never mirrored onto `window`, because a copied value freezes. Only functions that inline `onclick=` needs are exported (`js/controls.js`, `js/game-mode.js`, `js/colours.js`).
- **Every entry gets a slice.** `sliceCount` is set once, in `applyNames()`, from the list (48–100), and the pointer maths in `updateTransform()` reads the same value (`js/wheel-logic.js`). Full list with code references: [PRINCIPLES.md](Documentation/🏛Philosophy/PRINCIPLES.md).
- **A file per concern.** Rendering (`wheel-logic.js`, `drum-logic.js`), input (`event-handlers.js`), controls (`controls.js`), decoration (`game-mode.js`, `colours.js`) and data (`List-*.js`) are separate classic scripts, loaded in dependency order by `index.html`.
- **Content is data.** The built-in lists are plain arrays in their own files. Adding a list means adding a file and a button, not touching the wheel.
- **One page, nothing to install, off the bus.** There are no fetches, no build and no publishing (Soft Apps law 1: it declares itself through `display.json`). It cannot touch the bench (*A frame may not write to hardware*).
- **Quiet by default.** `isMuted = true` in `js/state.js`, so the tick only plays after the user asks for sound.

**Where it departs from soft-app doctrine** (`Documentation/🏛Philosophy/Soft Apps/goldenrule.md`): there is a local `:root` palette in `css/style.css` but no two-tier tokens and no light or high-contrast theme (rules 3, 9). Sizes are hard-coded pixels and magic numbers (`panelHeight = 60`, `scale(1.2) translateY(30px)`, `window.innerWidth/700`) rather than measured bounds (rule 6). `index.html` still uses inline `onclick=` and inline styles.

---

## 🗺 Plans

None in this repo. Plans live in `Documentation/🛣Roadmap/roadmap.htm` of the APK.audio repo.

<!-- wiki:smoke -->
**Smoke test** — ✅ PASS 2/2 since 2026-11-12 00:40 EST — [results](Documentation/%F0%9F%A7%A9Manual%20and%20Artifacts/SMOKE.md)
<!-- /wiki:smoke -->
