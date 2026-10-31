// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
//
// The js/ files are classic scripts sharing one global scope, so they are run
// here the same way: in load order, into one vm context.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
function load(extra = {}) {
    const ctx = vm.createContext({ window: {}, ...extra });
    for (const f of ['js/state.js', 'js/colours.js', 'js/wheel-logic.js'])
        vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
    return ctx;
}
const G = load();
const sliceIndexAt = vm.runInContext('sliceIndexAt', G);
const getNextColor = vm.runInContext('getNextColor', G);
const colors = vm.runInContext('colors', G);
const SLICE_MIN = vm.runInContext('SLICE_MIN', G);
const SLICE_MAX = vm.runInContext('SLICE_MAX', G);

test('slice under the pointer: centres, halfway points, wrap', () => {
    const n = 48, step = 360 / n;
    assert.equal(sliceIndexAt(0, n), 0);
    assert.equal(sliceIndexAt(step, n), 1);
    assert.equal(sliceIndexAt(step * 0.49, n), 0);
    assert.equal(sliceIndexAt(step * 0.51, n), 1);
    assert.equal(sliceIndexAt(360 - step * 0.49, n), 0, 'just short of a full turn is slice 0');
    assert.equal(sliceIndexAt(-step, n), n - 1, 'negative rotation folds');
    assert.equal(sliceIndexAt(720 + 5 * step, n), 5, 'multi-turn folds');
});

test('slice under the pointer is always a valid index, 48..100 slices', () => {
    for (let n = SLICE_MIN; n <= SLICE_MAX; n++)
        for (let r = -1080; r <= 1080; r += 7.3) {
            const i = sliceIndexAt(r, n);
            assert.ok(Number.isInteger(i) && i >= 0 && i < n, `n=${n} r=${r} -> ${i}`);
        }
});

function paint(total) {
    const out = [];
    let prev = null;
    for (let i = 0; i < total; i++) { out.push(prev = getNextColor(i, prev, total, out[0])); }
    return out;
}

test('getNextColor: no two neighbours share a colour, round the whole wheel', () => {
    for (let n = SLICE_MIN; n <= SLICE_MAX; n++) {
        const c = paint(n);
        for (let i = 0; i < n; i++)
            assert.notEqual(c[i], c[(i + 1) % n], `n=${n}: slices ${i} and ${(i + 1) % n}`);
        assert.ok(c.every(x => colors.includes(x)));
    }
});

test('getNextColor: the palette in turn when nothing clashes', () => {
    assert.deepEqual(paint(colors.length * 6).slice(0, colors.length), [...colors]);
});

test('AudioContext is not created at load', () => {
    let made = 0;
    class FakeCtx { constructor() { made++; this.state = 'suspended'; } resume() { this.state = 'running'; } }
    const ctx = load({ window: { AudioContext: FakeCtx } });
    assert.equal(made, 0);
    const a = vm.runInContext('ensureAudio()', ctx);
    assert.equal(made, 1);
    assert.equal(a.state, 'running');
    vm.runInContext('ensureAudio()', ctx);
    assert.equal(made, 1, 'one context, reused');
});

test('display.json describes the 48-100 slice drum', () => {
    const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'display.json'), 'utf8'));
    assert.match(m.description, /48[–-]100/);
    assert.equal(m.app, 'APK:Softapps/GAMES/GAME.spin/index.html');
});
