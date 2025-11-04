
// testimonial slider 
$(document).ready(function () {
    $(".testimonials-slider").owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
        }
    });

    $(".packages-slider").owlCarousel({
        loop: true,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            768: { items: 2 },
            1024: { items: 3 },
            1280: { items: 4 },
            1500: { items: 5 }
        }
    });
    $(".gallery-slider").owlCarousel({
        loop: true,
        margin: 15,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 3 }
        }
    });

    // back to top button
    var btn = $('.back-to-top');

    $(window).scroll(function () {
        if ($(window).scrollTop() > 300) {
            btn.addClass('show');
        } else {
            btn.removeClass('show');
        }
    });

    btn.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, '300');
    });
});


document.addEventListener("DOMContentLoaded", () => {
    // Fancybox  
    if (document.querySelector("[data-fancybox]")) {
        Fancybox.bind("[data-fancybox]", {
        });
    }
    // hedaer sticky 
    window.addEventListener("scroll", function () {
        const header = document.querySelector(".header");
        if (window.scrollY > 50) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });

    // Toggle mobile menu
    document.getElementById("menu-icon").addEventListener("click", function () {
        this.classList.toggle("closed");
        document.querySelector(".mobile-menu").classList.toggle("open-menu");
    });

    // Toggle dropdown in mobile menu
    document.querySelectorAll(".mobile-menu > ul > li").forEach(function (menuItem) {
        menuItem.addEventListener("click", function (e) {
            if (this.querySelector(".dropdown")) {
                e.preventDefault();
                this.classList.toggle("open");
            }
        });
    });

    // counter 
    const counters = document.querySelectorAll(".counter");
    counters.forEach(counter => {
        const update = () => {
            const target = +counter.getAttribute("data-target");
            const count = +counter.innerText;
            const speed = 200;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(update, 20);
            } else {
                counter.innerText = target;
            }
        };
        update();
    });

    // accordion
    const accordions = document.querySelectorAll(".accordion-item");
    accordions.forEach(item => {
        const header = item.querySelector(".accordion-header");
        header.addEventListener("click", () => {
            item.classList.toggle("active");
            accordions.forEach(other => {
                if (other !== item) {
                    other.classList.remove("active");
                }
            });
        });
    });

    // timer counting
    const countdownDate = new Date("sept 19, 2025 23:59:59").getTime();
    const boxes = document.querySelectorAll(".time-box span");
    const bookBtn = document.getElementById("bookBtn");
    const bookingClosed = document.getElementById("bookingClosed");
    const cartoon1 = document.querySelector(".cartoon-1");
    const cartoon2 = document.querySelector(".cartoon-2");
    cartoon2.style.display = "none";

    const timer = setInterval(function () {
        let now = new Date().getTime();
        let distance = countdownDate - now;

        let days = Math.floor(distance / (1000 * 60 * 60 * 24));
        let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (distance > 0) {
            document.getElementById("days").innerText = days;
            document.getElementById("hours").innerText = hours;
            document.getElementById("minutes").innerText = minutes;
            document.getElementById("seconds").innerText = seconds;
        } else {
            clearInterval(timer);
            document.getElementById("countdown").style.display = "none";
            bookBtn.style.opacity = "0";
            bookBtn.style.transform = "scale(0.8)";

            setTimeout(() => {
                bookBtn.style.display = "none";
                bookingClosed.style.display = "inline-flex";
                cartoon1.style.transition = "all 0.5s ease";
                cartoon1.style.opacity = "0";
                setTimeout(() => {
                    cartoon1.style.display = "none";
                    cartoon2.style.display = "block";
                    cartoon2.style.opacity = "0";
                    setTimeout(() => {
                        cartoon2.style.transition = "all 0.6s ease";
                        cartoon2.style.opacity = "1";
                    }, 50);
                }, 500);
            }, 400);
        }
    }, 1000);

    // animation plan 
    gsap.registerPlugin(ScrollTrigger);

    let blogItems = document.querySelectorAll(".blog-item");
    let plane = document.querySelector(".gif-image");

    ScrollTrigger.create({
        trigger: ".blog-grid",
        start: "top center",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
            let totalHeight = document.querySelector(".blog-grid").offsetHeight - plane.offsetHeight;
            gsap.to(plane, { y: totalHeight * self.progress, duration: 2 });
        }
    });


    // mood selector section 
    const MOOD_CONTENT = {
        beach: { copy: "Sun, sand, and slow mornings. Think turquoise water, palm trails, and golden sunsets.", tags: ["#Sunsets", "#BlueWaters", "#IslandVibes"] },
        adventure: { copy: "Chase peaks, paddle rivers, and pick trails where maps end and stories begin.", tags: ["#TrekLife", "#WildTrails", "#Adrenaline"] },
        culture: { copy: "Old towns, new tastes—walk the alleys, meet the makers, and live the local stories.", tags: ["#Heritage", "#StreetFood", "#Museums"] },
        luxury: { copy: "Private villas, sunset cruises, and everything curated to feel effortless.", tags: ["#5StarStay", "#SpaDays", "#PrivateTours"] }
    };

    const copyEl = document.getElementById('moodCopy'),
        tagsEl = document.getElementById('moodTags'),
        cards = document.querySelectorAll('.dest-card');

    document.querySelector('.mood-pills').addEventListener('click', e => {
        if (!e.target.classList.contains('pill')) return;
        const mood = e.target.dataset.mood;
        document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === e.target));

        const { copy, tags } = MOOD_CONTENT[mood];
        copyEl.textContent = copy;
        tagsEl.innerHTML = tags.map(t => `<li>${t}</li>`).join('');


        if (window.gsap) {
            gsap.fromTo(copyEl, { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
            gsap.fromTo('#moodTags li', { y: 6, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.05 });
        }
    });

    setTimeout(() => document.querySelector('.pill[data-mood="beach"]').click());


});

// AOS animation
AOS.init({
    duration: 400,
    easing: 'ease-in-out',
});

// open modal  
const openBtn = document.getElementById("openModal");
const overlay = document.getElementById("modalOverlay");
openBtn.addEventListener("click", () => {
    overlay.style.display = "flex";
});
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.style.display = "none";
    }
});
 
// page smooth scroll
const lenis = new Lenis({
    duration: 2,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true
});

lenis.on('scroll', (e) => {
    console.log(e);
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);




