// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
function toggleConfig() {
    controls.classList.toggle('hidden');
    document.getElementById('config-toggle').innerText = controls.classList.contains('hidden') ? "Show Config" : "Hide Config";
}

function toggleWheelType() {
    isFlat = !isFlat;
    const modeBtn = document.getElementById('mode-btn');
    if (modeBtn) {
        modeBtn.innerText = isFlat ? "SWITCH TO DRUM MODE" : "SWITCH TO FLAT MODE";
    }
    drumAssembly.className = isFlat ? 'flat-mode' : 'drum-mode';
    applyNames();
}

function toggleMute() {
    isMuted = !isMuted;
    // Inside the click: the gesture a browser needs. No Web Audio here means
    // the button would say "Mute Sound" over silence, so say why instead.
    if (!isMuted && !ensureAudio()) {
        isMuted = true;
        if (window.APKSoftapp) window.APKSoftapp.showProblem('unsupported_browser', { subject: 'Spin sound',
            detail: 'This browser has no Web Audio (AudioContext), so the tick cannot play.',
            fix: ['The wheel works without sound; open the page in a current Chrome, Edge, Firefox or Safari for the tick.'] });
    }
    const muteBtn = document.getElementById('mute-btn');
    if (muteBtn) {
        muteBtn.innerText = isMuted ? "Unmute Sound" : "Mute Sound";
    }
}

/* Fisher-Yates. `sort(() => Math.random() - 0.5)` is not a uniform shuffle:
   the comparator is inconsistent, so some orders come up far more than others. */
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function generateRandomNumbers() { nameInput.value = shuffle(Array.from({length:SLICE_MIN},(_,i)=>i+1)).join('\n'); applyNames(); }
function loadActivities() { nameInput.value = activitiesList; applyNames(); }
function loadFood() { nameInput.value = foodList; applyNames(); }
function loadUnfortunate() { nameInput.value = unfortunateList.join('\n'); applyNames(); }
function clearList() { nameInput.value = ""; }
function autoSpin() { velocity = 40 + Math.random() * 30; if(controls.classList.contains('hidden') === false) toggleConfig(); }

window.toggleConfig = toggleConfig;
window.toggleWheelType = toggleWheelType;
window.toggleMute = toggleMute;
window.generateRandomNumbers = generateRandomNumbers;
window.loadActivities = loadActivities;
window.loadFood = loadFood;
window.loadUnfortunate = loadUnfortunate;
window.clearList = clearList;
window.autoSpin = autoSpin;
