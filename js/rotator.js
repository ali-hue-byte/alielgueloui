const box = document.querySelector('.rotator');
const words = [...box.querySelectorAll('.word')];
let i = 0;

const fit = w => box.style.width = (w.offsetWidth + 5) + 'px'; // adaptes the box width to the given word
fit(words[0]);

setInterval(() => {
    const cur = words[i];
    i = (i + 1) % words.length;
    const next = words[i];

    cur.classList.remove('in');
    cur.classList.add('out');   // Previous goes up
    next.classList.add('in');   // The new word shows up
    fit(next);

    // Moves the previous word back to the bottom, without animation
    setTimeout(() => {
        cur.style.transition = 'none';
        cur.classList.remove('out');
        void cur.offsetWidth;  // Forces the browser to apply the pending style changes now
        cur.style.transition = '';
    }, 650);
}, 2400);