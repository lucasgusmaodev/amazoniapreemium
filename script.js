// LOADER

window.addEventListener('load', () => {

    const loader = document.querySelector('.loader');

    setTimeout(() => {

        loader.classList.add('hide');

    }, 1800);

});

/* HEADER SCROLL */

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {

    if(window.scrollY > 80){

        header.classList.add('scrolled');

    } else {

        header.classList.remove('scrolled');

    }

});

/* MOBILE MENU */

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

menuToggle.addEventListener('click', () => {

    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');

});

/* CLOSE MENU ON CLICK */

const mobileLinks = document.querySelectorAll('.mobile-menu a');

mobileLinks.forEach(link => {

    link.addEventListener('click', () => {

        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');

    });

});

/* HERO SLIDER */

const slides = document.querySelectorAll('.slide');

const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let currentSlide = 0;

/* SHOW SLIDE */

function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove('active');

    });

    slides[index].classList.add('active');

}

/* NEXT */

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

/* PREV */

function prevSlide(){

    currentSlide--;

    if(currentSlide < 0){

        currentSlide = slides.length - 1;

    }

    showSlide(currentSlide);

}

/* BUTTON EVENTS */

nextBtn.addEventListener('click', nextSlide);

prevBtn.addEventListener('click', prevSlide);

/* AUTO SLIDE */

setInterval(() => {

    nextSlide();

}, 6000);

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
    '.about, .experience-card, .gallery-item, .chef, .reservation'
);

function revealOnScroll(){

    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(element => {

        const boxTop = element.getBoundingClientRect().top;

        if(boxTop < triggerBottom){

            element.classList.add('show');

        }

    });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();

/* PARALLAX HERO */

const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {

    let scroll = window.pageYOffset;

    hero.style.backgroundPositionY = scroll * 0.5 + 'px';

});

/* CURSOR EFFECT */

const cursor = document.createElement('div');

cursor.classList.add('custom-cursor');

document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {

    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

});

/* CURSOR HOVER */

const hoverTargets = document.querySelectorAll('a, button');

hoverTargets.forEach(target => {

    target.addEventListener('mouseenter', () => {

        cursor.classList.add('active');

    });

    target.addEventListener('mouseleave', () => {

        cursor.classList.remove('active');

    });

});