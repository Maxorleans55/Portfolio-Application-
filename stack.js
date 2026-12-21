/* ─────────────────────────────────────────────────────────────
   Tech stack console
   - radial language gauge (SVG) driven by the language rows
   - category filters for the stack modules
   - each tool counts how many featured projects use it, and
     clicking it spins the project spiral to one of them
   ───────────────────────────────────────────────────────────── */
(function () {
    const section = document.getElementById('stack');
    if (!section) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const norm = (t) => String(t).toLowerCase().replace(/&amp;/g, '&').replace(/[^a-z0-9#+]/g, '');

    /* ── Language gauge ── */
    const svg = document.getElementById('langRing');
    const rows = [...section.querySelectorAll('.lang-row')];
    const pctEl = document.getElementById('gaugePct');
    const langEl = document.getElementById('gaugeLang');
    const repoEl = document.getElementById('gaugeRepos');
    const NS = 'http://www.w3.org/2000/svg';
    const C = 110, RAD = 86, CIRC = 2 * Math.PI * RAD, GAP = 2.2;
    const segs = [];

    if (svg && rows.length) {
        // tick ring
        for (let i = 0; i < 72; i++) {
            const a = (i / 72) * Math.PI * 2;
            const long = i % 6 === 0;
            const r1 = 101, r2 = long ? 108 : 104;
            const l = document.createElementNS(NS, 'line');
            l.setAttribute('x1', C + Math.cos(a) * r1); l.setAttribute('y1', C + Math.sin(a) * r1);
            l.setAttribute('x2', C + Math.cos(a) * r2); l.setAttribute('y2', C + Math.sin(a) * r2);
            l.setAttribute('class', long ? 'ring-tick long' : 'ring-tick');
            svg.appendChild(l);
        }
        const track = document.createElementNS(NS, 'circle');
        track.setAttribute('cx', C); track.setAttribute('cy', C); track.setAttribute('r', RAD);
        track.setAttribute('class', 'ring-track');
        svg.appendChild(track);
        const inner = document.createElementNS(NS, 'circle');
        inner.setAttribute('cx', C); inner.setAttribute('cy', C); inner.setAttribute('r', 70);
        inner.setAttribute('class', 'ring-inner');
        svg.appendChild(inner);

        const total = rows.reduce((t, r) => t + parseFloat(r.dataset.pct), 0);
        let offset = 0;
        rows.forEach((row, i) => {
            const pct = parseFloat(row.dataset.pct) / total;
            const len = Math.max(0.5, pct * CIRC - GAP);
            const c = document.createElementNS(NS, 'circle');
            c.setAttribute('cx', C); c.setAttribute('cy', C); c.setAttribute('r', RAD);
            c.setAttribute('class', 'ring-seg');
            c.style.stroke = row.dataset.color;
            c.style.setProperty('--len', len.toFixed(2));
            c.style.setProperty('--circ', CIRC.toFixed(2));
            c.style.strokeDasharray = `${reduceMotion ? len : 0} ${CIRC}`;
            c.style.strokeDashoffset = (-offset).toFixed(2);
            c.style.transitionDelay = `${i * 90}ms`;
            svg.appendChild(c);
            segs.push(c);
            offset += pct * CIRC;
        });

        let locked = 0;
        function show(i) {
            const row = rows[i];
            rows.forEach((r, j) => r.classList.toggle('is-hot', j === i));
            segs.forEach((s, j) => s.classList.toggle('is-dim', j !== i));
            pctEl.textContent = parseFloat(row.dataset.pct).toFixed(1) + '%';
            pctEl.style.color = row.dataset.color;
            langEl.textContent = row.dataset.lang;
            repoEl.textContent = row.querySelector('.lang-repos').textContent;
        }
        function clear() {
            rows.forEach((r) => r.classList.remove('is-hot'));
            segs.forEach((s) => s.classList.remove('is-dim'));
            show(locked);
            rows[locked].classList.remove('is-hot');
            segs.forEach((s) => s.classList.remove('is-dim'));
        }
        rows.forEach((row, i) => {
            row.addEventListener('mouseenter', () => show(i));
            row.addEventListener('focus', () => show(i));
            row.addEventListener('mouseleave', clear);
            row.addEventListener('blur', clear);
            row.addEventListener('click', () => { locked = i; show(i); });
        });
        segs.forEach((s, i) => {
            s.addEventListener('mouseenter', () => show(i));
            s.addEventListener('mouseleave', clear);
        });
        show(0); clear();

        // draw the ring when it scrolls into view
        const io = new IntersectionObserver((entries) => {
            if (!entries[0].isIntersecting) return;
            section.classList.add('is-live');
            segs.forEach((s) => { s.style.strokeDasharray = `${s.style.getPropertyValue('--len')} ${CIRC}`; });
            io.disconnect();
        }, { threshold: 0.25 });
        io.observe(svg);
    }

    /* ── Tool usage, from the project cards ── */
    const cards = [...document.querySelectorAll('#projectsGrid .project-card')];
    const projectTags = cards.map((c) => [...c.querySelectorAll('.tag')].map((t) => norm(t.textContent)));
    const projectTitles = cards.map((c) => {
        const h = c.querySelector('h3');
        return h ? [...h.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : '';
    });
    const ro = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    if (cards.length) {
        ro('roProjects', cards.length);
        ro('roLive', cards.filter((c) => [...c.querySelectorAll('a')].some((a) => /live demo/i.test(a.textContent))).length);
    }

    const tools = [...section.querySelectorAll('.tool')];
    tools.forEach((tool) => {
        const keys = [norm(tool.querySelector('.tool-name').textContent)];
        if (tool.dataset.alias) keys.push(...tool.dataset.alias.split('|').map(norm));
        const hits = [];
        projectTags.forEach((tags, i) => { if (tags.some((t) => keys.includes(t))) hits.push(i); });
        tool._hits = hits;
        tool._next = 0;
        if (hits.length) {
            const b = document.createElement('b');
            b.className = 'tool-count';
            b.textContent = '×' + hits.length;
            tool.appendChild(b);
            tool.classList.add('has-hits');
            tool.title = 'Used in: ' + hits.map((i) => projectTitles[i]).join(', ');
            tool.setAttribute('aria-label', `${tool.querySelector('.tool-name').textContent}, used in ${hits.length} project${hits.length > 1 ? 's' : ''}. Show in projects.`);
        } else {
            tool.disabled = true;
            tool.title = 'Used in repos outside the featured projects';
        }
    });

    section.addEventListener('click', (e) => {
        const tool = e.target.closest('.tool.has-hits');
        if (!tool) return;
        const idx = tool._hits[tool._next % tool._hits.length];   // repeated clicks cycle through matches
        tool._next++;
        const stage = document.getElementById('helixStage');
        if (stage) stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        if (window.helixFocus) window.helixFocus(idx);
    });

    /* ── Category filters ── */
    const btns = [...section.querySelectorAll('.sf-btn')];
    const mods = [...section.querySelectorAll('.stack-mod')];
    btns.forEach((btn) => btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        btns.forEach((b) => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
        mods.forEach((m) => {
            const show = f === 'all' || m.dataset.cat === f;
            m.classList.toggle('is-off', !show);
            m.classList.toggle('is-solo', f !== 'all' && show);
        });
    }));
})();
