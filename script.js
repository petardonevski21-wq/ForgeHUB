gsap.registerPlugin(ScrollTrigger);

/* =========================
   FIX (no flicker on refresh)
========================= */
gsap.set([
    ".navbar",
    ".hero-title",
    ".hero-subtitle",
    ".btn-primary"
], {
    opacity: 1,
    visibility: "visible",
    y: 0
});

/* =========================
   NAVBAR ANIMATION (SMOOTH DROP)
========================= */
gsap.set(".navbar", { y: -100, opacity: 0 });

window.addEventListener("load", () => {
    gsap.to(".navbar", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out"
    });

    /* HERO ANIMATION */
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from(".hero-title", { y: 50, opacity: 0, duration: 1 });
    tl.from(".hero-subtitle", { y: 30, opacity: 0, duration: 1 }, "-=0.6");
    tl.from(".btn-primary", { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.5");
});

/* =========================
   INFO SECTION ANIMATION
========================= */
gsap.from(
    ".main-title, .video-block, .text-block, .side-block, .social-proof",
    {
        scrollTrigger: {
            trigger: ".info-section",
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        duration: 1.3,
        stagger: 0.2,
        ease: "power3.out"
    }
);

/* =========================
   РАБОТНИ ПРОСТОРИ ANIMATION
========================= */
gsap.from(".workspace-main-title, .workspace-tabs", {
    scrollTrigger: {
        trigger: ".workspace-section",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

gsap.from(".ws-card", {
    scrollTrigger: {
        trigger: ".workspace-board",
        start: "top 80%",
        toggleActions: "play none none reverse"
    },
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

/* Скрипта за табовите */
const tabButtons = document.querySelectorAll('.tab-btn');
tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

/* =========================
   NAVBAR SCROLL STYLE
========================= */
ScrollTrigger.create({
    trigger: ".info-section",
    start: "top 10%",
    onEnter: () => {
        document.querySelector(".navbar").classList.add("scrolled");
    },
    onLeaveBack: () => {
        document.querySelector(".navbar").classList.remove("scrolled");
    }
});

/* =========================
   PRICING SECTION ANIMATION
========================= */
const pricingTL = gsap.timeline({
    scrollTrigger: {
        trigger: ".pricing-section",
        start: "top 70%",
        toggleActions: "play none none reverse"
    }
});

pricingTL.to(".green-block-full", {
    width: "78%",
    duration: 1.6,
    ease: "expo.inOut"
});

pricingTL.to(".pricing-text", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out"
}, "-=0.7");

pricingTL.to(".img-back", {
    opacity: 1,
    x: 40,
    duration: 1,
    ease: "power3.out"
}, "-=0.8");

pricingTL.to(".img-front", {
    opacity: 1,
    x: -40,
    duration: 1,
    ease: "power3.out"
}, "-=0.8");

/* =========================
   REFRESH FIX
========================= */
window.addEventListener("pageshow", () => {
    gsap.set([
        ".navbar",
        ".hero-title",
        ".hero-subtitle",
        ".btn-primary"
    ], {
        opacity: 1,
        visibility: "visible",
        y: 0
    });
});

/* ==========================================================
   НОВА СЕКЦИЈА: ЗОШТО ДА НЕ ОДБЕРЕТЕ НАС (ЛОГИКА)
========================================================== */

// 1. Слајдер за позадинските слики
const bgSlides = document.querySelectorAll('.wu-bg');
let currentBgIndex = 0;

if (bgSlides.length > 0) {
    setInterval(() => {
        bgSlides[currentBgIndex].classList.remove('active');
        currentBgIndex = (currentBgIndex + 1) % bgSlides.length;
        bgSlides[currentBgIndex].classList.add('active');
    }, 4000); // Се менува слика на 4 секунди
}

// 2. Хоризонтално скролање на картичките (со GSAP ScrollTrigger)
const wuTrack = document.querySelector(".wu-cards-track");
const wuProgressBar = document.querySelector(".wu-progress-bar");

if (wuTrack && wuProgressBar) {
    // Пресметуваме колку треба да патува (Вкупната ширина минус екранот)
    let scrollWidth = wuTrack.scrollWidth - window.innerWidth + 200; 

    gsap.to(wuTrack, {
        x: -scrollWidth, // Движи ги налево
        ease: "none",
        scrollTrigger: {
            trigger: ".why-us-container",
            pin: true, // Ја "заклучува" секцијата додека не заврши хоризонталниот скрол
            scrub: 1, // Прави скролот да биде многу мазен (1 секунда лаг)
            start: "top top",
            end: "+=" + scrollWidth, // Должината на виртуелниот скрол надолу
            onUpdate: (self) => {
                // Ја полни лентата пропорционално со скролот
                wuProgressBar.style.width = (self.progress * 100) + "%";
            }
        }
    });
}
/* ГАЛЕРИЈА МАРКИ АНИМАЦИЈА */

// Прв ред - оди налево (од 0 кон -50%)
gsap.to(".marquee-left .marquee-content", {
    xPercent: -50,
    repeat: -1,
    duration: 25,
    ease: "none"
});

// Втор ред - оди надесно
// Прво го поставуваме на -50% за да има простор да се движи на десно
gsap.set(".marquee-right .marquee-content", { xPercent: -50 });

gsap.to(".marquee-right .marquee-content", {
    xPercent: 0, // Се движи кон почетната позиција
    repeat: -1,
    duration: 25,
    ease: "none"
});
document.addEventListener("DOMContentLoaded", () => {
    const accordionItems = document.querySelectorAll(".accordion-item");

    accordionItems.forEach(item => {
        const header = item.querySelector(".accordion-header");

        header.addEventListener("click", () => {
            // Проверуваме дали кликнатиот елемент е веќе отворен
            const isActive = item.classList.contains("active");

            // Опционално: Затворање на сите други отворени прашања
            accordionItems.forEach(otherItem => {
                otherItem.classList.remove("active");
            });

            // Ако не бил отворен, го отвораме (додаваме active класа)
            if (!isActive) {
                item.classList.add("active");
            }
        });
    });
});
/* =========================
   EVENT SECTION ANIMATION
========================= */

gsap.timeline({
    scrollTrigger: {
        trigger: ".event-space-section",
        start: "top 75%",
        toggleActions: "play none none reverse"
    }
})

.to(".event-header", {
    y: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
})

.to(".event-left", {
    x: 0,
    opacity: 1,
    duration: 1,
    ease: "power3.out"
}, "-=0.5")

.to(".event-right", {
    x: 0,
    opacity: 1,
    duration: 1.2,
    ease: "power3.out"
}, "-=0.7")

.from(".event-card", {
    y: 80,
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: "back.out(1.7)"
}, "-=0.6");
// Функција која ги активира анимациите
const revealElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            // Ако елементот е видлив барем 15% во екранот
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Откако еднаш ќе се појави, престани да го набљудуваш (опционално)
                // observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.15 // Колку проценти од елементот треба да е видлив за да почне анимацијата
    });

    // Земи ги сите елементи со класа .reveal
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));
};

// Стартувај кога ќе се вчита страната
document.addEventListener('DOMContentLoaded', revealElements);
document.addEventListener('DOMContentLoaded', () => {
            // Селектирање на сите елементи кои треба да се анимираат
            const animatedElements = document.querySelectorAll('.fh-animate-up, .fh-animate-left, .fh-animate-right');

            // Опции за Intersection Observer (анимацијата почнува кога 15% од елементот е видлив)
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15 
            };

            // Креирање на Observer-от
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    // Ако елементот е видлив на екранот
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fh-visible');
                        // Престани да го следиш откако ќе се анимира еднаш (за перформанси)
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            // Активирање на Observer-от за секој елемент
            animatedElements.forEach(el => {
                observer.observe(el);
            });
        });

        /* =========================
   БУРГЕР МЕНИ ЛОГИКА
========================= */
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.getElementById('burger');
    const nav = document.querySelector('.nav-links');
    const body = document.body;
    const navLinks = document.querySelectorAll('.nav-links li a');

    if(burger) {
        burger.addEventListener('click', () => {
            // Тогл на менито
            nav.classList.toggle('nav-active');
            // Анимација на бургер иконата
            burger.classList.toggle('toggle');
            // Блокирање на скролање кога е отворено
            body.classList.toggle('menu-open');
        });

        // Затворање на менито кога ќе се кликне на некој линк
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                body.classList.remove('menu-open');
            });
        });
    }
});