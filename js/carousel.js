const frame = document.querySelector('.latest-projects');
let offset = 0; // how far the cards have slid, in pixels
let paused = false;
const step = frame.children[1].offsetLeft - frame.children[0].offsetLeft;

function move() {
   
    if (!paused) {
        offset += 0.75;
        if(offset >= step){
            offset -= step;
            frame.appendChild(frame.firstElementChild);
        }
        for (const elem of frame.children) {
            elem.style.transform = `translateX(-${offset}px)`;
        }
        
    }

    requestAnimationFrame(move);

}

frame.addEventListener('mouseenter', () => {paused = true});
frame.addEventListener('mouseleave', () => {paused = false});
move();