// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The colour for slice `index`: the palette in turn, never the same as the
   slice before it. The wheel is a CIRCLE, so the last slice also touches the
   first: pass `total` and `firstColor` and the last slice avoids that one too
   (49 slices on an 8-colour palette put colour 0 on slices 48 and 0, side by
   side). Two neighbours, eight colours: there is always one left. */
function getNextColor(index, prevColor, total, firstColor) {
    const isLast = total > 1 && index === total - 1;
    let colorIndex = index % colors.length;
    for (let tries = 0; tries < colors.length; tries++) {
        const c = colors[colorIndex];
        if (!(index > 0 && c === prevColor) && !(isLast && c === firstColor)) return c;
        colorIndex = (colorIndex + 1) % colors.length;
    }
    return colors[index % colors.length];
}

window.getNextColor = getNextColor;
