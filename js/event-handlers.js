// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Event listeners and drag handling
function onStart(e) { 
    isDragging = true; 
    velocity = 0; 
    // A touch carries its point in touches[]; a mouse in clientY, which may be
    // 0 at the top edge -- so ask which kind of event it is, not whether 0 is falsy.
    lastY = e.touches ? e.touches[0].clientY : e.clientY; 
    lastTime = performance.now(); 
}

function onMove(e) {
    if (!isDragging) return;
    const currentY = e.touches ? e.touches[0].clientY : e.clientY;
    const currentTime = performance.now();
    const deltaY = currentY - lastY;
    
    rotation += deltaY * 0.4;
    
    if (currentTime - lastTime > 0) {
        velocity = (deltaY / (currentTime - lastTime)) * 16;
    }
    
    lastY = currentY; 
    lastTime = currentTime; 
    updateTransform();
}

function onEnd() { isDragging = false; }

function initEventListeners() {
    container.addEventListener('mousedown', onStart);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onEnd);

    container.addEventListener('touchstart', onStart, { passive: false });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);

    window.addEventListener('resize', applyNames);
}
