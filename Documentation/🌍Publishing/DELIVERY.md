# Delivery — Spin

How `GAME.spin` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html`, `css/` and `js/` are served as they sit in the repo. There is no CI workflow; the unit tests are `node --test` in this folder (`test/wheel.test.js`). The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* load *Activities*: 100 slices, 100 distinct entries, in drum and in flat mode (flat slices 28.8 px tall); *Unfortunate* (20 entries): 48 slices;
* a mousedown at `clientY` 0 raises no page error (it threw `Cannot read properties of undefined (reading '0')` before);
* *Random 1-48* fills 48 lines. A quick parse check needs no browser: `for f in js/*.js; do node --check "$f"; done`.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.spin`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.spin`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.spin/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No CI: `node --test` and the headless-Chrome check above are run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.

## Delivered from the 2026-10-30 audit

GAME.spin is a softapp tile in the APK:OS Launch Pad (Games → Chance), served from the web-static image.

- **Unit tests for the wheel** — `sliceIndexAt()` pulled out of `updateTransform()` in `js/wheel-logic.js`; `test/wheel.test.js` (`node --test`, 6 cases) checks it at centres, halfway points, negative and multi-turn rotation and for every count 48–100, and checks `getNextColor()`. The test found a real bug: the last slice could match the first (49 slices on 8 colours), and they touch on a wheel; `getNextColor(index, prev, total, first)` now avoids both neighbours, and both callers pass them. 6/6 pass.
- **Manifest description fixed** — `display.json` now says 48–100 slices (one per entry, short lists repeated to 48, long ones cut at 100), matching `SLICE_MIN`/`SLICE_MAX`; asserted by the test.
- **Manifest `topic`** — Kept by design: it is the shell's window address (`APK.audio/Gui/Display/<id>`), defaulted by OsApi and shown on the desktop card, not a bus promise; written down in ARCHITECTURE.md.
- **AudioContext on the first gesture** — `js/state.js` no longer constructs it at load; `ensureAudio()` creates/resumes it inside the unmute click (`toggleMute()` in `js/controls.js`) and `playBoop()` uses it. Verified by the "not created at load" test and `node --check js/*.js`.
- **Functions on `window` for inline handlers** — Kept by design: the `js/` files are classic scripts sharing one global scope in `index.html` load order, with no build; only functions an inline `onclick=` reaches are exported and state never is (`js/state.js` header, README "One owner for state").

## Delivered 2026-11-11 – 2026-11-12

From this repository's own commits (the commit message is the record):

- vendor: apk-contracts web bundle refreshed from contracts/generated/web (report.ts: LogLine + ProblemRecord, System/Problems family) (`728b0b0`)
- vendor/apk-softapp: re-vendored — every problem card is reported through the SDK (ROAD-3695 step 2) (`9de8780`)
- vendor: apk-contracts web bundle refreshed from contracts/generated/web (five report codes, ROAD-3695; unit-gate, ROAD-3684) (`e13887b`)
- re-vendor apk-contracts web bundle: contracts 2.4.0 retires APK.audio/Tests/{suite} (ROAD-3729) (`b63b645`)
- wiki: lanes, README and smoke result refreshed (wiki.py + smoke.py) (`3348771`)
- docs(smoke): pass — results in the wiki (`830eb01`)
- vendor: apk-contracts re-vendored (contracts gained the youtube_audio problem codes, root f013ba68a) (`1da5ac9`)
- vendor/apk-contracts: refresh to contracts/generated/web after ROAD-3759 (contracts split; CHAT_TOPIC origin note) (`4d02c92`)
- vendor: apk-softapp / apk-table re-joined from their parts (one GENERATED banner line; ROAD-3762) (`f33d396`)

## Releases
- **Released `2.0.0`, tag `v2.0.0`** (2026-11-01, ROAD-3452, the owner's V2) — no SDK pin; every manifest says 2.0.0; GitHub release `v2.0.0`.
