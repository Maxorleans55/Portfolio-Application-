/* ─────────────────────────────────────────────────────────────
   Spiral project display (HUD)
   Reads the project cards in #projectsGrid and lays them out on a
   3D helix with pure CSS transforms. Drag / swipe with momentum,
   arrow keys, auto-spin, click-to-focus, and a HUD detail panel.
   The original grid stays in the page as the list view.
   ───────────────────────────────────────────────────────────── */
(function () {
    const grid = document.getElementById('projectsGrid');
    const hud = document.getElementById('helixHud');
    const stage = document.getElementById('helixStage');
    const world = document.getElementById('helixWorld');
    const panel = document.getElementById('helixPanel');
    const section = document.getElementById('projects');
    if (!grid || !hud || !stage || !world || !panel) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (id) => document.getElementById(id);
    const pad = (n) => String(n).padStart(2, '0');
    const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    /* ── 1. Read project data from the existing cards ── */
    const projects = [...grid.querySelectorAll('.project-card')].map((card) => {
        const h3 = card.querySelector('h3');
        const badgeEl = h3 && h3.querySelector('.project-badge');
        const title = h3 ? [...h3.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : 'Project';
        const headerLink = card.querySelector('.project-header a');
        const live = [...card.querySelectorAll('a')].find((a) => /live demo/i.test(a.textContent));
        const href = headerLink ? headerLink.getAttribute('href') : null;
        const isRepo = href && /github\.com/.test(href);
        const thumb = card.querySelector('.project-thumb img');
        return {
            title,
            badge: badgeEl ? badgeEl.textContent.trim() : '',
            icon: (card.querySelector('.project-header > i') || {}).className || 'fa-solid fa-code',
            desc: (card.querySelector('p') || {}).textContent || '',
            tags: [...card.querySelectorAll('.tag')].map((t) => t.textContent.trim()),
            repo: isRepo ? href : null,
            live: live ? live.getAttribute('href') : (!isRepo && href ? href : null),
            thumb: thumb ? thumb.getAttribute('src') : null,
        };
    });
    const N = projects.length;
    if (N < 3) return;

    /* ── 2. Build the nodes ── */
    const nodes = projects.map((p, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'hx-node' + (p.thumb ? ' has-thumb' : '');
        el.setAttribute('aria-label', `${p.title}, project ${i + 1} of ${N}`);
        el.tabIndex = -1;
        el.innerHTML = `
            ${p.thumb ? `<span class="hx-thumb" style="background-image:url('${esc(p.thumb)}')"></span>` : ''}
            <span class="hx-top"><span class="hx-idx">${pad(i + 1)}</span><i class="${esc(p.icon)}"></i></span>
            <span class="hx-title">${esc(p.title)}</span>
            <span class="hx-tags">${p.tags.slice(0, 3).map((t) => `<em>${esc(t)}</em>`).join('')}</span>
            <span class="hx-flags">${p.live ? '<b class="on">LIVE</b>' : ''}${p.repo ? '<b>SRC</b>' : ''}</span>`;
        world.appendChild(el);
        return el;
    });
    $('hxTotal').textContent = pad(N);

    /* glowing track that traces the helix path */
    const DOT_STEP = 0.2;
    const dots = [];
    for (let k = -40; k <= 40; k++) {
        const d = document.createElement('i');
        d.className = 'hx-dot';
        world.appendChild(d);
        dots.push({ el: d, k: k * DOT_STEP });
    }

    /* ── 3. Geometry (responsive) ── */
    let R, RISE, STEP_DEG, VISIBLE;
    function measure() {
        const w = stage.clientWidth;
        const small = w < 560;
        R = small ? Math.max(140, w * 0.44) : Math.min(430, w * 0.38);
        RISE = small ? 52 : 46;           // vertical climb per node (px)
        STEP_DEG = 360 / (small ? 6 : 8); // nodes per full turn
        VISIBLE = small ? 4.6 : 6.8;        // nodes shown either side of the front (more than half a turn)
        stage.style.setProperty('--node-w', small ? '150px' : '232px');
    }
    measure();
    window.addEventListener('resize', measure);

    /* ── 4. Motion state ── */
    let r = 0, target = 0, v = 0;        // r: position along the spiral, in nodes
    let dragging = false, free = false, moved = 0, lastX = 0, lastT = 0;
    let autoplay = !reduceMotion, hovered = false, lastInteract = 0;
    let tiltX = 0, tiltY = 0, tiltTX = 0, tiltTY = 0, scrollTilt = 0;
    let active = -1, visible = false;

    const wrap = (d) => ((d % N) + N + N / 2) % N - N / 2;   // into [-N/2, N/2)
    const mod = (i) => ((i % N) + N) % N;

    function goTo(i) {                    // shortest path to node i
        target = r + wrap(i - r);
        free = false;
        lastInteract = performance.now();
    }
    const step = (dir) => { target = Math.round(free ? r : target) + dir; free = false; lastInteract = performance.now(); };

    /* ── 5. Render loop ── */
    function frame(now) {
        if (visible) {
            if (dragging) {
                /* position set by pointer */
            } else if (free) {
                r += v; v *= 0.935;
                if (Math.abs(v) < 0.012) { free = false; target = Math.round(r); }
            } else {
                const k = reduceMotion ? 1 : 0.085;
                r += (target - r) * k;
                if (Math.abs(target - r) < 0.0005) r = target;
            }

            if (autoplay && !dragging && !free && !hovered && now - lastInteract > 3600) {
                target = Math.round(target) + 1;
                lastInteract = now;
            }

            tiltX += (tiltTX - tiltX) * 0.06;
            tiltY += (tiltTY - tiltY) * 0.06;
            world.style.transform = `rotateX(${(-6 + tiltX + scrollTilt).toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

            for (let i = 0; i < N; i++) {
                const d = wrap(i - r);
                const el = nodes[i];
                const ad = Math.abs(d);
                if (ad > VISIBLE + 0.6) { if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden'; continue; }
                el.style.visibility = '';
                const a = d * STEP_DEG * Math.PI / 180;
                const x = Math.sin(a) * R;
                const z = Math.cos(a) * R - R;
                const y = d * RISE;
                const facing = (Math.cos(a) + 1) / 2;                        // 1 front … 0 back
                const edge = Math.min(1, Math.max(0, (VISIBLE + 0.6 - ad) / 1.2)); // fade at ends
                const s = 0.78 + 0.22 * facing;
                el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${(d * STEP_DEG).toFixed(2)}deg) scale(${s.toFixed(3)})`;
                el.style.opacity = ((0.1 + 0.9 * facing * facing) * edge).toFixed(3);
                el.style.zIndex = String(Math.round(facing * 100));
                el.classList.toggle('is-back', facing < 0.35);
            }

            const frac = r - Math.floor(r);
            for (const dot of dots) {
                const d = dot.k - frac;
                const ad = Math.abs(d);
                if (ad > VISIBLE + 0.4) { dot.el.style.opacity = '0'; continue; }
                const a = d * STEP_DEG * Math.PI / 180;
                const facing = (Math.cos(a) + 1) / 2;
                const edge = Math.min(1, Math.max(0, (VISIBLE + 0.4 - ad) / 1.5));
                dot.el.style.transform = `translate3d(${(Math.sin(a) * R * 1.06).toFixed(1)}px, ${(d * RISE + 82).toFixed(1)}px, ${(Math.cos(a) * R * 1.06 - R).toFixed(1)}px)`;
                dot.el.style.opacity = ((0.15 + 0.85 * facing) * edge).toFixed(3);
            }

            const cur = mod(Math.round(r));
            if (cur !== active) setActive(cur);
            $('hxRot').textContent = ((((r * STEP_DEG) % 360) + 360) % 360).toFixed(1).padStart(5, '0') + '°';
            $('hxVel').textContent = (free ? v : (target - r) * 0.085).toFixed(2);
        }
        requestAnimationFrame(frame);
    }

    /* ── 6. HUD detail panel ── */
    function setActive(i) {
        if (active > -1) nodes[active].classList.remove('is-active');
        active = i;
        nodes[i].classList.add('is-active');
        $('hxNode').textContent = pad(i + 1);
        const p = projects[i];
        panel.classList.remove('swap');
        void panel.offsetWidth;            // restart the glitch-in animation
        panel.classList.add('swap');
        panel.innerHTML = `
            <div class="hp-head">
                <span>NODE ${pad(i + 1)} / ${pad(N)}</span>
                <span class="hp-status ${p.live ? 'is-live' : ''}"><i></i>${p.live ? 'DEPLOYED' : 'SOURCE'}</span>
            </div>
            ${p.thumb ? `<div class="hp-thumb"><img src="${esc(p.thumb)}" alt="${esc(p.title)} preview" loading="lazy"></div>` : `<div class="hp-icon"><i class="${esc(p.icon)}"></i></div>`}
            <h3>${esc(p.title)}</h3>
            ${p.badge ? `<span class="hp-badge">${esc(p.badge)}</span>` : ''}
            <p>${esc(p.desc)}</p>
            <div class="hp-label">// STACK</div>
            <div class="project-tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            <div class="hp-actions">
                ${p.live ? `<a class="btn hp-primary" href="${esc(p.live)}" target="_blank" rel="noopener"><i class="fa-solid fa-satellite-dish"></i> Live demo</a>` : ''}
                ${p.repo ? `<a class="btn btn-ghost" href="${esc(p.repo)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Source</a>` : ''}
            </div>`;
    }

    /* ── 7. Input ── */
    const PX_PER_NODE = () => Math.max(120, R * 0.62);

    stage.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.helix-controls')) return;
        dragging = true; free = false; moved = 0;
        lastX = e.clientX; lastT = performance.now(); v = 0;
        stage.classList.add('is-dragging');
        lastInteract = lastT;
    });
    window.addEventListener('pointermove', (e) => {
        if (stage.matches(':hover') && !dragging) {
            const b = stage.getBoundingClientRect();
            tiltTY = ((e.clientX - b.left) / b.width - 0.5) * 10;
            tiltTX = -((e.clientY - b.top) / b.height - 0.5) * 6;
        }
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const now = performance.now();
        moved += Math.abs(dx);
        if (moved > 4 && !stage.hasPointerCapture?.(e.pointerId)) { try { stage.setPointerCapture(e.pointerId); } catch (_) {} }
        const dr = -dx / PX_PER_NODE();
        r += dr;
        const dt = Math.max(1, now - lastT);
        v = v * 0.6 + (dr / dt) * 16 * 0.4;        // per-frame velocity, smoothed
        lastX = e.clientX; lastT = now;
    });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        stage.classList.remove('is-dragging');
        if (Math.abs(v) > 0.02) free = true; else target = Math.round(r);
        lastInteract = performance.now();
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    world.addEventListener('click', (e) => {
        const node = e.target.closest('.hx-node');
        if (!node || moved > 6) return;
        const i = nodes.indexOf(node);
        if (i === active && !free) {
            const p = projects[i];
            const url = p.live || p.repo;
            if (url) window.open(url, '_blank', 'noopener');
        } else goTo(i);
    });

    stage.addEventListener('mouseenter', () => { hovered = true; });
    stage.addEventListener('mouseleave', () => { hovered = false; tiltTX = tiltTY = 0; lastInteract = performance.now(); });
    stage.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { step(1); e.preventDefault(); }
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { step(-1); e.preventDefault(); }
        else if (e.key === 'Enter' && e.target === stage) {
            const p = projects[active]; const url = p.live || p.repo;
            if (url) window.open(url, '_blank', 'noopener');
        }
    });
    // horizontal wheel / trackpad swipe turns the spiral (vertical wheel keeps scrolling the page)
    stage.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
            e.preventDefault();
            free = true; v += e.deltaX / PX_PER_NODE() * 0.12;
            lastInteract = performance.now();
        }
    }, { passive: false });

    $('hxPrev').addEventListener('click', () => step(-1));
    $('hxNext').addEventListener('click', () => step(1));
    const playBtn = $('hxPlay');
    function syncPlay() {
        playBtn.setAttribute('aria-pressed', String(autoplay));
        playBtn.setAttribute('aria-label', autoplay ? 'Pause auto-spin' : 'Start auto-spin');
        playBtn.innerHTML = `<i class="fa-solid fa-${autoplay ? 'pause' : 'play'}"></i>`;
    }
    playBtn.addEventListener('click', () => { autoplay = !autoplay; lastInteract = 0; syncPlay(); });
    syncPlay();

    /* ── 8. List / spiral view toggle ── */
    const back = $('backToSpiral');
    function setView(spiral) {
        section.classList.toggle('helix-on', spiral);
        hud.hidden = !spiral;
        if (back) back.hidden = spiral;
        if (spiral) measure();
    }
    $('hxList').addEventListener('click', () => { setView(false); grid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); });
    if (back) back.addEventListener('click', () => { setView(true); hud.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); });

    /* ── 9. Only animate while on screen; tilt with page scroll ── */
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { rootMargin: '120px' }).observe(stage);
    window.addEventListener('scroll', () => {
        const b = stage.getBoundingClientRect();
        const c = (b.top + b.height / 2) / window.innerHeight - 0.5;   // -0.5 … 0.5
        scrollTilt = Math.max(-1, Math.min(1, c)) * 10;
    }, { passive: true });

    /* lets other widgets (the tech stack) spin the spiral to a project */
    window.helixFocus = function (i) {
        setView(true);
        goTo(i);
        lastInteract = performance.now() + 4000;   // hold on it a little longer before auto-spin resumes
    };

    setView(true);
    visible = true;
    requestAnimationFrame(frame);
})();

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
