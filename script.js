const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
        const isOpen = navLinks.classList.contains("show");
        menuBtn.setAttribute("aria-expanded", isOpen);
        menuBtn.innerHTML = isOpen
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';

    });

    const navItems = navLinks.querySelectorAll("a");

    navItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.innerHTML = '<i class="bi bi-list"></i>';

        });

    });

}

const themeBtn = document.getElementById("themeBtn");

const savedTheme = localStorage.getItem("webnovaTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeIcon() {

    if (!themeBtn) {
        return;
    }

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = '<i class="bi bi-sun"></i>';

        themeBtn.setAttribute("aria-label", "Switch to light theme");

    } else {

        themeBtn.innerHTML = '<i class="bi bi-moon-stars"></i>';

        themeBtn.setAttribute("aria-label", "Switch to dark theme");

    }

}

updateThemeIcon();

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const currentTheme = document.body.classList.contains("dark")
            ? "dark"
            : "light";

        localStorage.setItem("webnovaTheme", currentTheme);

        updateThemeIcon();

    });

}

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (contactForm.checkValidity()) {

            formMessage.textContent =
                "Thank you! Your message has been submitted successfully.";

            contactForm.reset();

        } else {

            contactForm.reportValidity();

        }

    });

}
