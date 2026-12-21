/* ─────────────────────────────────────────────────────────────
   Projects: scroll through them inside the 3D scene
   The section is a tall track with a pinned stage. While it is on
   screen the background scene (bg3d.js → work/index.html?bg) shows
   the glass project cards, and each scroll step brings the next card
   to the front while a HUD panel slides in with its details.
   Without WebGL, or with reduced motion, the plain cards are shown.
   ───────────────────────────────────────────────────────────── */
(function () {
    const track = document.getElementById('projTrack');
    const panel = document.getElementById('projPanel');
    const index = document.getElementById('projIndex');
    const grid = document.getElementById('projectsGrid');
    if (!track || !panel || !grid) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } })();
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const pad = (n) => String(n).padStart(2, '0');

    /* project data, read from the cards in the page (same order as the 3D cards) */
    const projects = [...grid.querySelectorAll('.project-card')].map((card) => {
        const h3 = card.querySelector('h3');
        const badgeEl = h3 && h3.querySelector('.project-badge');
        const title = h3 ? [...h3.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : 'Project';
        const headerLink = card.querySelector('.project-header a');
        const live = [...card.querySelectorAll('a')].find((a) => /live demo/i.test(a.textContent));
        const href = headerLink ? headerLink.getAttribute('href') : null;
        const isRepo = href && /github\.com/.test(href);
        return {
            title,
            badge: badgeEl ? badgeEl.textContent.trim() : '',
            icon: (card.querySelector('.project-header > i') || {}).className || 'fa-solid fa-code',
            desc: (card.querySelector('p') || {}).textContent || '',
            tags: [...card.querySelectorAll('.tag')].map((t) => t.textContent.trim()),
            repo: isRepo ? href : null,
            live: live ? live.getAttribute('href') : (!isRepo && href ? href : null),
        };
    });
    const N = projects.length;

    /* fallback: no 3D → plain cards */
    if (!gl || reduce || N < 2) {
        track.remove();
        grid.hidden = false;
        window.helixFocus = (i) => { const c = grid.children[i]; if (c) c.scrollIntoView({ behavior: 'auto', block: 'center' }); };
        return;
    }

    document.documentElement.classList.add('proj-3d');
    track.style.setProperty('--n', N);

    /* index ticks */
    index.innerHTML = projects.map((p, i) => `<button type="button" class="pi-tick" data-i="${i}" aria-label="Project ${i + 1}: ${esc(p.title)}"><span>${pad(i + 1)}</span></button>`).join('');
    const ticks = [...index.children];

    /* scroll position ↔ card */
    const total = () => Math.max(1, track.offsetHeight - window.innerHeight);
    function scrollToCard(i, smooth = true) {
        const top = track.getBoundingClientRect().top + window.scrollY + (i / (N - 1)) * total() + 2;
        window.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
    }
    index.addEventListener('click', (e) => { const t = e.target.closest('.pi-tick'); if (t) scrollToCard(+t.dataset.i); });
    window.helixFocus = (i) => scrollToCard(i);

    let state = { cards: false, card: 0 }, active = -1;
    // dwell: the card holds still for the middle of each scroll step, then moves on
    const dwell = (raw) => { const i = Math.floor(raw), f = raw - i, s = Math.min(1, Math.max(0, (f - 0.3) / 0.4)); return i + s * s * (3 - 2 * s); };

    function update() {
        const r = track.getBoundingClientRect();
        const f = Math.min(1, Math.max(0, -r.top / total()));
        const inView = r.top < window.innerHeight * 0.35 && r.bottom > window.innerHeight * 0.65;
        const raw = f * (N - 1);
        state = { cards: inView, card: dwell(raw) };
        document.documentElement.classList.toggle('in-projects', inView);
        const cur = Math.min(N - 1, Math.round(raw));
        if (cur !== active) show(cur);
    }
    window.projectState = () => state;

    function show(i) {
        active = i;
        ticks.forEach((t, j) => t.classList.toggle('is-on', j === i));
        const p = projects[i];
        panel.classList.remove('swap');
        void panel.offsetWidth;                       // restart the slide-in
        panel.classList.add('swap');
        let k = 0;
        const line = (html, cls = '') => `<div class="pp-line ${cls}" style="--i:${k++}">${html}</div>`;
        panel.innerHTML =
            line(`<span class="pp-n">N°${pad(i + 1)}</span><span class="pp-of">/ ${pad(N)}</span><span class="pp-status ${p.live ? 'is-live' : ''}"><i></i>${p.live ? 'DEPLOYED' : 'SOURCE'}</span>`, 'pp-head') +
            line(`<i class="${esc(p.icon)}"></i>`, 'pp-icon') +
            line(`<h3>${esc(p.title)}</h3>`) +
            (p.badge ? line(`<span class="pp-badge">${esc(p.badge)}</span>`) : '') +
            line(`<p>${esc(p.desc)}</p>`) +
            line(`<span class="pp-label">// STACK</span>`) +
            line(`<div class="project-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>`) +
            line(`${p.live ? `<a class="btn hp-primary" href="${esc(p.live)}" target="_blank" rel="noopener"><i class="fa-solid fa-satellite-dish"></i> Live demo</a>` : ''}${p.repo ? `<a class="btn btn-ghost" href="${esc(p.repo)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Source</a>` : ''}`, 'pp-actions');
    }

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
