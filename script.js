// MOBILE MENU TOGGLE
const menuBtn = document.querySelector('.mobile-toggle');
const mobileMenu = document.querySelector('.mobile-nav');

menuBtn.addEventListener('click', function () {
    mobileMenu.classList.toggle('active');

    // Change icon
    const icon = menuBtn.querySelector('i');

    if (mobileMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});


// MOBILE SUBMENU
const submenuBtns = document.querySelectorAll('.submenu-btn');

submenuBtns.forEach(btn => {
    btn.addEventListener('click', function(e){
        e.preventDefault();

        this.parentElement.classList.toggle('active');
    });
});










const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide(){
    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// Auto Slide
setInterval(nextSlide, 4000);

// Dots Click
dots.forEach((dot,index)=>{
    dot.addEventListener('click',()=>{
        currentSlide = index;
        showSlide(currentSlide);
    });
});












const testimonialSlides =
document.querySelectorAll('.testimonial-slide');

const testimonialDots =
document.querySelectorAll('.testimonial-dots .dot');

let testimonialIndex = 0;

function showTestimonial(index){

    testimonialSlides.forEach(slide=>{
        slide.classList.remove('active');
    });

    testimonialDots.forEach(dot=>{
        dot.classList.remove('active');
    });

    testimonialSlides[index]
    .classList.add('active');

    testimonialDots[index]
    .classList.add('active');
}

function nextTestimonial(){

    testimonialIndex++;

    if(testimonialIndex >= testimonialSlides.length){
        testimonialIndex = 0;
    }

    showTestimonial(testimonialIndex);
}

/* Auto Slide */
setInterval(nextTestimonial, 4000);

/* Dots Click */
testimonialDots.forEach((dot,index)=>{

    dot.addEventListener('click',()=>{

        testimonialIndex = index;
        showTestimonial(testimonialIndex);

    });

});

