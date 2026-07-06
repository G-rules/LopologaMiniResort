// ============================================
// Lapologa Mini Resort
// Main JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // MOBILE MENU
    // ==========================

    const menuBtn = document.getElementById("menuBtn");
    const navigation = document.getElementById("navigation");

    if (menuBtn && navigation) {

        menuBtn.addEventListener("click", () => {

            navigation.classList.toggle("active");

            menuBtn.classList.toggle("active");

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                menuBtn.classList.remove("active");

            });

        });

    }

    // ==========================
    // STICKY HEADER
    // ==========================

    const header = document.querySelector(".site-header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 60) {

            header.style.background = "rgba(255,255,255,.98)";
            header.style.boxShadow = "0 5px 20px rgba(0,0,0,.1)";

        } else {

            header.style.background = "rgba(255,255,255,.95)";
            header.style.boxShadow = "0 2px 20px rgba(0,0,0,.05)";

        }

    });

    // ==========================
    // SMOOTH SCROLL
    // ==========================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    // ==========================
    // SCROLL REVEAL
    // ==========================

    const revealElements = document.querySelectorAll(
        ".feature-card, .amenity, .gallery-grid img, .about-image, .about-text, .contact-info, .contact-map"
    );

    const reveal = () => {

        revealElements.forEach(el => {

            const top = el.getBoundingClientRect().top;

            if (top < window.innerHeight - 120) {

                el.style.opacity = "1";
                el.style.transform = "translateY(0)";

            }

        });

    };

    revealElements.forEach(el => {

        el.style.opacity = "0";
        el.style.transform = "translateY(50px)";
        el.style.transition = ".8s";

    });

    reveal();

    window.addEventListener("scroll", reveal);

    // ==========================
    // ACTIVE NAVIGATION
    // ==========================

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navigation a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;

            if (window.scrollY >= top) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });

    // ==========================
    // HERO PARALLAX
    // ==========================

    const heroImage = document.querySelector(".hero-image");

    window.addEventListener("scroll", () => {

        if (!heroImage) return;

        heroImage.style.transform =
            `translateY(${window.scrollY * .3}px) scale(1.08)`;

    });

    // ==========================
    // IMAGE HOVER EFFECT
    // ==========================

    document.querySelectorAll(".gallery-grid img").forEach(img => {

        img.addEventListener("mouseenter", () => {

            img.style.boxShadow =
                "0 20px 50px rgba(255,138,61,.35)";

        });

        img.addEventListener("mouseleave", () => {

            img.style.boxShadow = "";

        });

    });

    // ==========================
    // BACK TO TOP BUTTON
    // ==========================

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";

    topButton.className = "back-to-top";

    document.body.appendChild(topButton);

    topButton.style.cssText = `
        position:fixed;
        bottom:25px;
        right:25px;
        width:55px;
        height:55px;
        border:none;
        border-radius:50%;
        background:#ff8a3d;
        color:white;
        font-size:22px;
        cursor:pointer;
        display:none;
        box-shadow:0 10px 25px rgba(0,0,0,.2);
        z-index:999;
        transition:.3s;
    `;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topButton.style.display = "block";

        } else {

            topButton.style.display = "none";

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

});