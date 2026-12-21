/* ─────────────────────────────────────────────────────────────
   Slide-in reveals
   Tags the page's blocks with a direction and a stagger, then slides
   them in (with a de-blur) as they scroll into view. The hero plays
   its intro on load. Nothing is hidden for reduced-motion users or
   browsers without IntersectionObserver.
   ───────────────────────────────────────────────────────────── */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    // [selector, direction, stagger within the group?]
    const groups = [
        ['.home-img', 'left'],
        ['.home-content > *', 'right', true],
        ['.section-header .section-label', 'up'],
        ['.section-header h2', 'type'],
        ['.stack-readouts .readout', 'up', true],
        ['.lang-console', 'left'],
        ['.stack-console .console-head, .stack-filters', 'right', true],
        ['.stack-mod', 'up', true],
        ['.timeline-item', 'left', true],
        ['.contact-info > *', 'left', true],
        ['.contact-form > *', 'right', true],
        ['footer', 'up'],
    ];
    const els = [];
    groups.forEach(([sel, dir, stagger]) => {
        document.querySelectorAll(sel).forEach((el, i) => {
            if (el.closest('#projectsGrid')) return;
            el.setAttribute('data-reveal', dir);
            el.style.setProperty('--d', stagger ? i % 8 : 0);
            els.push(el);
        });
    });
    document.documentElement.classList.add('reveal-ready');

    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
        });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));

    // hero plays straight away
    requestAnimationFrame(() => document.querySelectorAll('.home [data-reveal]').forEach((el) => el.classList.add('is-in')));
})();
