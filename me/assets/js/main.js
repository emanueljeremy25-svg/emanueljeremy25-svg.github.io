// -------------- Theme toggle -------------
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

const stored = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    toggle.setAttribute('aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
}

applyTheme(stored || (prefersDark ? 'dark' : 'light'));

toggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
});

// ---------------------- Auto year ---------------
document.getElementById('year').textContent = new Date().getFullYear();