/* Church site - minimal JS */
(function () {
    'use strict';

    //Mobile nav toggle
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('#primary-nav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Auto-update footer year
    var yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
}) ();