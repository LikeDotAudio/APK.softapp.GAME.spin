# Delivery — Spin

How `GAME.spin` is built, checked and shipped, and where it lands.

## Build and check

There is no build: `index.html`, `css/` and `js/` are served as they sit in the repo. There is no CI workflow and no test suite in this repo. The check used on 2026-10-30 was a scripted headless-Chrome run (Chrome DevTools Protocol) of the page, asserting on the DOM and on page errors:

* load *Activities*: 100 slices, 100 distinct entries, in drum and in flat mode (flat slices 28.8 px tall); *Unfortunate* (20 entries): 48 slices;
* a mousedown at `clientY` 0 raises no page error (it threw `Cannot read properties of undefined (reading '0')` before);
* *Random 1-48* fills 48 lines. A quick parse check needs no browser: `for f in js/*.js; do node --check "$f"; done`.

## Where it lands

1. **GitHub** — `https://github.com/LikeDotAudio/APK.softapp.GAME.spin`, pushed by hand or by the monorepo's `.apk.scripts/deploy_all.py` (push every submodule, then bump the pointers in `APK.softapp.GAMES` and APK.audio).
2. **The bench** — the repo is the submodule `PODS/POD.THIN/Softapps/GAMES/GAME.spin`. The web-static image (stack `WEB.Frontend-Assets`) bakes the whole Softapps tree (`COPY PODS/POD.THIN/Softapps /srv/www/Softapps`), and the launcher opens `APK:Softapps/GAMES/GAME.spin/index.html` in an iframe (`display.json` → `app`). An edit reaches the running bench only after `PODS/POD.manager/MANAGER.Docktor/K8/up-stack.sh WEB.Frontend-Assets`. Storage-Portal (`DATABASE.server.SQL`) no longer carries Softapps (PLAN-3421.01), so it needs no rebuild.
3. **Anywhere else** — open `index.html` from disk or any static server.

There is no public live URL: no workflow publishes this repo to a site.

## Not automated

* No tests and no CI: the headless-Chrome check above is run by hand.
* Pushing, bumping the parent pointers and rebuilding the web-static image are manual steps.
