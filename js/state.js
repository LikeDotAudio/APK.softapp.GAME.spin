// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The shared mutable state of the drum, and the only place it lives.
 *
 * Every file under js/ is a classic script, so a top-level `let` here lands in
 * the global lexical environment and every other module reads it by bare name.
 * That is the whole mechanism; there is no module system and none is needed.
 *
 * OWNS: the drum's rotation and velocity, the drag gesture, the rendered slice
 * text and colours, and the three display toggles. sliceCount is the drum's
 * geometry: applyNames() sets it from the list, everything else reads it.
 *
 * MUST NOT mirror any of it onto `window`. Fourteen `window.x = x` lines used
 * to sit at the bottom of this file; because they copy a value rather than
 * alias a binding, every one of them froze at its initial value the moment the
 * page loaded and never tracked the variable again. Nothing read them, which is
 * the only reason it never showed. A function that inline `onclick=` has to
 * reach IS exported on `window` -- see controls.js -- but state never is.
 */

// How many panels the drum has: one per entry, never fewer than SLICE_MIN and
// never more than SLICE_MAX. It was a fixed 48 -- first as two literals, then
// as one constant -- while the built-in Activities and Food lists hold 100
// entries, so entries 49-100 were never on the wheel at all. A short list is
// repeated round to SLICE_MIN so the wheel still looks like a wheel; a list
// longer than SLICE_MAX shows its first SLICE_MAX entries. Set by applyNames(),
// read by everything else.
const SLICE_MIN = 48;
const SLICE_MAX = 100;
let sliceCount = SLICE_MIN;

let rotation = 0, velocity = 0, isDragging = false;
let lastY = 0, lastTime = 0;
let sliceItems = [], sliceColors = [], lastIndex = -1;
let isMuted = true, isFlat = false, gameMode = false, lightSequence = 0;

/* Made on the first user gesture, not at load: a context created before any
   gesture starts `suspended`, and its first ticks were silent. toggleMute()
   (a click) calls ensureAudio(); playBoop() only runs once sound is on. */
let audioCtx = null;
function ensureAudio() {
    const Ctx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!Ctx) return null;
    if (!audioCtx) { try { audioCtx = new Ctx(); } catch (e) { return null; } }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}
const colors = ['#C71C22', '#E25822', '#E9B100', '#008C45', '#009ECA', '#004B98', '#663399', '#D1225B'];
