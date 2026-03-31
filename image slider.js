const imageslides = document.querySelectorAll('.imageslider img');
let slideindex = 0;
let intervalid = null;

document.addEventListener('DOMContentLoaded', slideInitialization);

function slideInitialization() {
    if (imageslides.length > 0) {
        imageslides[slideindex].classList.add('showslide');
    }

    intervalid=setInterval(nextslide,3000);
}

function slidedisplay(index) {
    if (index >= imageslides.length) {
        slideindex = 0;
    } else if (index < 0) {
        slideindex = imageslides.length - 1;
    }
    
    imageslides.forEach(slide => {
        slide.classList.remove('showslide');
    });
    imageslides[slideindex].classList.add('showslide');
}

function prevslide() {
    slideindex--;
    slidedisplay(slideindex);
}

function nextslide() {
    slideindex++;
    slidedisplay(slideindex);
}