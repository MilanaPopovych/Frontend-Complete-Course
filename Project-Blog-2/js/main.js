// ===== Theme (light / dark) =====
// This file is loaded in <head>, so the theme is set before the page
// is drawn and there is no white flash when dark mode is on.
const THEME_KEY = 'blog-theme';

function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
        return saved;
    }
    // First visit: follow the operating system setting
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);

    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
        const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
    }
}

applyTheme(getPreferredTheme());

document.addEventListener('DOMContentLoaded', () => {
    // Update the toggle's label now that the button exists
    applyTheme(getPreferredTheme());

    // Theme toggle button
    document.getElementById('theme-toggle').addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
    });

    // Current year in the footer
    document.querySelectorAll('.current-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // "Back to top" button: visible after scrolling down a bit
    const backToTop = document.getElementById('back-to-top');
    const updateBackToTop = () => {
        backToTop.hidden = window.scrollY < 400;
    };
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    updateBackToTop();
    backToTop.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
});
