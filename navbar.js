// ==================================================
// RESPONSIVE NAVBAR JAVASCRIPT
// ==================================================


// ==================================================
// SELECT ELEMENTS
// ==================================================

const menuButton =
    document.getElementById("menuButton");

const navLinks =
    document.getElementById("navLinks");

const navigationLinks =
    document.querySelectorAll(".nav-link");

const allNavigationLinks =
    document.querySelectorAll(
        ".nav-link, .nav-button"
    );


// ==================================================
// MOBILE MENU TOGGLE
// ==================================================

menuButton.addEventListener(
    "click",
    function () {

        const isOpen =
            navLinks.classList.toggle("show");

        menuButton.classList.toggle(
            "open",
            isOpen
        );

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    }
);


// ==================================================
// CLOSE MOBILE MENU AFTER CLICK
// ==================================================

allNavigationLinks.forEach(
    function (link) {

        link.addEventListener(
            "click",
            function () {

                navLinks.classList.remove(
                    "show"
                );

                menuButton.classList.remove(
                    "open"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }
        );

    }
);


// ==================================================
// ACTIVE NAVIGATION LINK
// ==================================================

const sections =
    document.querySelectorAll(
        "section[id]"
    );


function updateActiveLink() {

    let currentSection = "";

    sections.forEach(
        function (section) {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        }
    );


    navigationLinks.forEach(
        function (link) {

            link.classList.remove(
                "active"
            );

            const target =
                link.getAttribute("href");

            if (
                target ===
                "#" + currentSection
            ) {

                link.classList.add(
                    "active"
                );

            }

        }
    );

}


window.addEventListener(
    "scroll",
    updateActiveLink
);

updateActiveLink();


// ==================================================
// CONTACT FORM
// ==================================================

const contactForm =
    document.getElementById(
        "contactForm"
    );

const formMessage =
    document.getElementById(
        "formMessage"
    );


contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        formMessage.textContent =
            "Thank you! Your message has been received.";

        contactForm.reset();


        setTimeout(
            function () {

                formMessage.textContent = "";

            },
            4000
        );

    }
);


// ==================================================
// ESCAPE KEY CLOSES MOBILE MENU
// ==================================================

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("show")
        ) {

            navLinks.classList.remove(
                "show"
            );

            menuButton.classList.remove(
                "open"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuButton.focus();

        }

    }
);


// ==================================================
// CLOSE MENU WHEN CLICKING OUTSIDE
// ==================================================

document.addEventListener(
    "click",
    function (event) {

        const clickedInsideNavbar =
            event.target.closest(".navbar");

        if (
            !clickedInsideNavbar &&
            navLinks.classList.contains("show")
        ) {

            navLinks.classList.remove(
                "show"
            );

            menuButton.classList.remove(
                "open"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            menuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    }
);