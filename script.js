// =========================
// MOBILE MENU
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuToggle.innerHTML = "✕";

        menuToggle.setAttribute(
            "aria-label",
            "Close Menu"
        );

    } else {

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open Menu"
        );

    }

});


// Close menu when clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.innerHTML = "☰";

        menuToggle.setAttribute(
            "aria-label",
            "Open Menu"
        );

    });

});


// =========================
// SCROLL ANIMATION
// =========================

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.15
        }

    );


revealElements.forEach(function (element) {

    revealObserver.observe(element);

});


// =========================
// CONTACT FORM
// =========================

const contactForm =
    document.querySelector(".contact-form");

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        alert(
            "Thank you! Your message has been submitted."
        );

        contactForm.reset();

    }
);