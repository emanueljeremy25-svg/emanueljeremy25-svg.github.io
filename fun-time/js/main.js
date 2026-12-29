const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// =====================
// THEME TOGGLE
// =====================
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("emmanuelPortfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeIcon() {

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "🌙" : "🔆";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

updateThemeIcon();

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    const theme = document.body.classList.contains("light-mode") ? "light" : "dark";

    localStorage.setItem(
        "emmanuelPortfolioTheme",
        theme
    );

    updateThemeIcon();

});

// =======================
// MOBILE NAVIGATION
// =======================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "X" : "☰";
    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {

        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});

// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================
document.getElementById("currentYear").textContent = new Date().getFullYear();

// ================================
// SCROLL REVEAL ANIMATIONS
// ================================
if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(function (element) {
    observer.observe(element);
});

} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
    
}