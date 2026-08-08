// ===========================================
// KRISH WEDS HIMANSHI
// PREMIUM WEDDING INVITATION
// index.js
// ===========================================

// -------------------------------
// LOADER
// -------------------------------

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1500);

});


// -------------------------------
// COUNTDOWN TIMER
// -------------------------------

const weddingDate = new Date("January 25, 2027 11:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const timer = setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        clearInterval(timer);

        days.innerHTML = "00";
        hours.innerHTML = "00";
        minutes.innerHTML = "00";
        seconds.innerHTML = "00";

        return;

    }

    days.innerHTML = Math.floor(distance / (1000 * 60 * 60 * 24));

    hours.innerHTML = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    minutes.innerHTML = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    seconds.innerHTML = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );

}, 1000);


// -------------------------------
// SCROLL TO TOP BUTTON
// -------------------------------

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// -------------------------------
// SCROLL REVEAL
// -------------------------------

const revealElements = document.querySelectorAll(

    ".section, .time-box, .person-card, .event-card, .gallery-grid img, .venue-card, .rsvp"

);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },

    {

        threshold: 0.15

    }

);

revealElements.forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

});


// -------------------------------
// HERO PARALLAX
// -------------------------------

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.45 + "px";

});


// -------------------------------
// GALLERY LIGHTBOX
// -------------------------------

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach((img) => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = "0";
        overlay.style.top = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.9)";
        overlay.style.display = "flex";
        overlay.style.justifyContent = "center";
        overlay.style.alignItems = "center";
        overlay.style.zIndex = "99999";
        overlay.style.cursor = "pointer";

        const image = document.createElement("img");

        image.src = img.src;

        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "20px";
        image.style.boxShadow = "0 25px 60px rgba(0,0,0,.4)";
        image.style.animation = "zoomImage .4s";

        overlay.appendChild(image);

        document.body.appendChild(overlay);

        overlay.onclick = () => {

            overlay.remove();

        };

    });

});


// -------------------------------
// FLOATING EFFECT
// -------------------------------

const flowers = document.querySelectorAll(".flowers span");

flowers.forEach((flower, index) => {

    flower.style.animationDuration =
        12 + index * 2 + "s";

});


// -------------------------------
// HERO BUTTON RIPPLE
// -------------------------------

const buttons = document.querySelectorAll(

    ".hero-btn, .venue-buttons a, .rsvp button"

);

buttons.forEach((button) => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-6px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});


// -------------------------------
// RSVP FORM
// -------------------------------

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = form.querySelector("input").value.trim();

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    alert(

        "Thank you for your RSVP ❤️\n\nWe look forward to celebrating with you."

    );

    form.reset();

});


// -------------------------------
// HEART ANIMATION
// -------------------------------

const heart = document.querySelector(".heart");

setInterval(() => {

    heart.style.transform = "scale(1.2)";

    setTimeout(() => {

        heart.style.transform = "scale(1)";

    }, 300);

}, 2000);


// -------------------------------
// SMOOTH NAVIGATION
// -------------------------------

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// -------------------------------
// IMAGE HOVER EFFECT
// -------------------------------

galleryImages.forEach((img) => {

    img.addEventListener("mousemove", (e) => {

        const rect = img.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        img.style.transformOrigin = `${x}px ${y}px`;

    });

});


// -------------------------------
// TITLE ANIMATION
// -------------------------------

const title = document.querySelector(".couple-name");

setInterval(() => {

    title.style.opacity = ".8";

    setTimeout(() => {

        title.style.opacity = "1";

    }, 500);

}, 2500);


// -------------------------------
// CONSOLE MESSAGE
// -------------------------------

console.log(
    "%c❤️ Krish Weds Himanshi ❤️",
    "font-size:24px;color:#b8860b;font-weight:bold;"
);

console.log(
    "%cDesigned with Love",
    "font-size:16px;color:#666;"
);