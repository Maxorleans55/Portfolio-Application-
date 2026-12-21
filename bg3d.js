/* ─────────────────────────────────────────────────────────────
   Full-page 3D background
   Loads the 3D scene (work/index.html in ?bg mode: quantum core +
   particle clouds, no cards) in a fixed layer behind the page and
   streams it the page's scroll position and the mouse, so the
   camera travels down the helix as you scroll.
   Skipped for reduced-motion users and browsers without WebGL.
   ───────────────────────────────────────────────────────────── */
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } })();
    if (reduce || !gl) return;

    const frame = document.createElement('iframe');
    frame.className = 'bg3d';
    frame.src = 'work/index.html?bg&nowater';
    frame.title = 'Decorative 3D background';
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('tabindex', '-1');
    frame.setAttribute('loading', 'eager');
    const shade = document.createElement('div');
    shade.className = 'bg3d-shade';
    document.body.prepend(shade);
    document.body.prepend(frame);
    document.documentElement.classList.add('has-bg3d');

    let mx = 0, my = 0, queued = false;
    function send() {
        queued = false;
        if (!frame.contentWindow) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        frame.contentWindow.postMessage({ type: 'bg3d', progress: max > 0 ? window.scrollY / max : 0, mx, my }, '*');
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(send); } };
    window.addEventListener('scroll', queue, { passive: true });
    // full strength behind the hero, dimmed under the frameless content sections so text stays readable
    const deep = () => document.documentElement.classList.toggle('bg-deep', window.scrollY > window.innerHeight * 0.55);
    window.addEventListener('scroll', deep, { passive: true }); deep();
    window.addEventListener('resize', queue);
    window.addEventListener('pointermove', (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; queue(); }, { passive: true });
    frame.addEventListener('load', () => { frame.classList.add('is-ready'); send(); });

    // pause the background while the projects' own 3D view fills the screen, so only one scene renders
    const embed = document.getElementById('spineEmbed');
    if (embed) {
        new IntersectionObserver((entries) => {
            const covered = entries[0].intersectionRatio > 0.55;
            frame.classList.toggle('is-paused', covered);
            if (frame.contentWindow) frame.contentWindow.postMessage({ type: 'bg3d', pause: covered }, '*');
        }, { threshold: [0, 0.55, 1] }).observe(embed);
    }
})();
