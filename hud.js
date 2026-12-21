/* ── HUD chrome: clock, scroll %, current sector ── */
(function () {
    const clock = document.getElementById('hudClock');
    const sc = document.getElementById('hudScroll');
    const sector = document.getElementById('hudSector');
    if (clock) {
        const tick = () => { clock.textContent = new Date().toISOString().slice(11, 19); };
        tick(); setInterval(tick, 1000);
    }
    const sections = [...document.querySelectorAll('section[id]')];
    function onScroll() {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (sc) sc.textContent = String(Math.round(max > 0 ? (window.scrollY / max) * 100 : 0)).padStart(3, '0');
        if (sector) {
            let cur = sections[0];
            sections.forEach((s) => { if (window.scrollY >= s.offsetTop - window.innerHeight * 0.4) cur = s; });
            sector.textContent = cur ? cur.id.toUpperCase() : '';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();
