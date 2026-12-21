/* ─────────────────────────────────────────────────────────────
   Projects: the embedded 3D view (work/index.html?embed)
   - window.helixFocus(i) spins it to project i (used by the tech stack)
   - no WebGL: hide the 3D view and show the plain project cards
   ───────────────────────────────────────────────────────────── */
(function () {
    const frame = document.getElementById('spineFrame');
    const embed = document.getElementById('spineEmbed');
    const grid = document.getElementById('projectsGrid');
    if (!frame || !embed) return;

    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } })();
    if (!gl) {
        embed.remove();
        if (grid) grid.hidden = false;
        const sub = document.querySelector('.spine-sub');
        if (sub) sub.remove();
        return;
    }

    let ready = false, pending = null;
    frame.addEventListener('load', () => {
        ready = true;
        embed.classList.add('is-ready');
        if (pending !== null) { frame.contentWindow.postMessage({ type: 'spine-go', index: pending }, '*'); pending = null; }
    });
    window.helixFocus = function (i) {
        embed.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
        if (ready) frame.contentWindow.postMessage({ type: 'spine-go', index: i }, '*');
        else pending = i;
    };
})();
