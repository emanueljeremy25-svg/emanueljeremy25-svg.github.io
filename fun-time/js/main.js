// ============================
// SCROLL REVEAL ANIMATIONS
//=============================
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

// ====================
// THEME TOGGLE
// ====================
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("emmanuelPortfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "🔆";
    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

updateThemeIcon();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const theme = document.body.classList.contains("light-mode") ? "light" : "dark";

        localStorage.setItem("emmanuelPortfolioTheme", theme);

        updateThemeIcon();
    });
}

// =========================
// MOBILE NAVIGATION
// =========================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");
        menuToggle.textContent = isOpen ? "✖️" : "☰";
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );
    });

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// ===========================
// AUTOMATIC COPYRIGHT YEAR
// ===========================
const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}