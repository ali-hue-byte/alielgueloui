const frame = document.querySelector('.latest-projects');
const speed = 60;     // automatic speed, pixels per second
let pos = 0;          // scroll position we want
let written = 0;      // last position set by the script
let hovering = false; // mouse over the cards
let holding = false;  // finger or mouse button pressed
let dragged = 0;      // distance dragged with the mouse
let resumeAt = 0;     // time when the automatic scroll can restart
let lastTime = 0;

function move(time) {
    const elapsed = lastTime ? Math.min(time - lastTime, 100) / 1000 : 0;
    lastTime = time;

    const cards = frame.children;
    const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : 0;
    const total = cards[cards.length - 1].offsetLeft + cards[cards.length - 1].offsetWidth - cards[0].offsetLeft;
    const enough = step > 0 && total - 1.5 * step >= frame.clientWidth;

    if (enough) {
        // the user scrolled by himself (finger, wheel, trackpad)
        if (Math.abs(frame.scrollLeft - written) > 2) {
            pos = frame.scrollLeft;
            resumeAt = time + 1500;
        }
        if (!hovering && !holding && time > resumeAt) pos += speed * elapsed;

        let wrapped = false;
        if (pos >= 1.5 * step) {          // first card far gone: move it to the end
            frame.appendChild(cards[0]);
            pos -= step;
            wrapped = true;
        } else if (pos < 0.5 * step) {    // going backwards: bring the last card in front
            frame.prepend(cards[cards.length - 1]);
            pos += step;
            wrapped = true;
        }

        // only write when needed, so a finger swipe keeps its momentum
        if (wrapped || Math.abs(pos - frame.scrollLeft) >= 1) frame.scrollLeft = pos;
        written = frame.scrollLeft;
    }
    requestAnimationFrame(move);
}

// Pause while the mouse is over the cards
frame.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hovering = true; });
frame.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hovering = false; });

// Finger
frame.addEventListener('touchstart', () => { holding = true; }, { passive: true });
frame.addEventListener('touchend', () => { holding = false; resumeAt = performance.now() + 1500; });
frame.addEventListener('touchcancel', () => { holding = false; resumeAt = performance.now() + 1500; });

// Drag with the mouse
frame.addEventListener('mousedown', (e) => { if (e.button === 0) { holding = true; dragged = 0; } });
window.addEventListener('mouseup', () => { holding = false; });
window.addEventListener('mousemove', (e) => {
    if (!holding || e.buttons !== 1) return;
    pos -= e.movementX;
    dragged += Math.abs(e.movementX);
});
frame.addEventListener('dragstart', (e) => e.preventDefault());
frame.addEventListener('click', (e) => { if (dragged > 5) e.preventDefault(); });

requestAnimationFrame(move);