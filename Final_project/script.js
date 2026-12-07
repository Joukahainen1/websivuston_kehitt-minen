const images = [
    "metallica.stadium.jpg",
    "Metallica.gig.avif",
    "M.gig.webp",
    
];

let current = 0;

const slides = document.querySelectorAll(".slide");

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
        slide.classList.remove("prev");
    });

    slides[current].classList.add("prev");

    current = index;

    slides[current].classList.add("active");
}
document.getElementById("next").onclick = () => {

    let next = current + 1;

    if(next >= slides.length){
        next = 0;
    }

    showSlide(next);
};
document.getElementById("prev").onclick = () => {

    let prev = current - 1;

    if(prev < 0){
        prev = slides.length - 1;
    }

    showSlide(prev);
};