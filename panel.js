/* ─────────────────────────────────────────────────────────────
   Detail panel for the card at the front of the spiral.
   Each card's `type` in content.js picks a layout: about, stack,
   project, education or contact. The panel slides in line by line
   whenever a new card arrives. Without WebGL the same layouts are
   shown one after another as a plain page.
   ───────────────────────────────────────────────────────────── */
(function () {
    const SITE = window.SITE || { cards: [] };
    const CARDS = SITE.cards || [];
    const P = SITE.profile || {};
    const e = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const pad = (n) => String(n).padStart(2, '0');
    const CAT = Object.fromEntries(((SITE.filter || {}).categories || []).map((c) => [c.key, c.label]));

    /* ── layouts ── */
    const btn = (label, icon, href, cls = '') => `<a class="pbtn ${cls}" href="${e(href)}" target="_blank" rel="noopener"><i class="${icon}"></i>${e(label)}</a>`;
    const goBtn = (label, icon, key, cls = '') => `<a class="pbtn ${cls}" href="#${e(key)}" data-go="${e(key)}"><i class="${icon}"></i>${e(label)}</a>`;
    const socials = () => `<div class="psocial">${(P.socials || []).map((s) => `<a href="${e(s.link)}" target="_blank" rel="noopener" aria-label="${e(s.label)}" title="${e(s.label)}"><i class="${e(s.icon)}"></i></a>`).join('')}</div>`;

    const layouts = {
        about: () => [
            `<h2>${e(P.name || 'Hello')}</h2>`,
            `<p class="prole">&gt; I'm a <b class="ptype" data-roles='${e(JSON.stringify(P.roles || []))}'>${e((P.roles || [''])[0])}</b></p>`,
            `<p>${e(P.bio)}</p>`,
            `<p class="pmeta"><i class="fa-solid fa-location-dot"></i>${e(P.location)} <span class="pdot"></span> <i class="fa-solid fa-signal"></i>Open to internships &amp; collaborations</p>`,
            socials(),
            `<div class="pactions">${goBtn('See my work', 'fa-solid fa-arrow-down', 'work', 'pri')}${goBtn('Contact me', 'fa-regular fa-envelope', 'contact')}</div>`,
        ],
        stack: () => {
            const S = SITE.stack || {};
            const top = Math.max(...(S.languages || [[0, 1]]).map((l) => l[1]));
            return [
                `<div class="preadouts">${(S.readouts || []).map(([n, l]) => `<div><b>${e(n)}</b><span>${e(l)}</span></div>`).join('')}</div>`,
                `<h4>Languages <em>by code size</em></h4>`,
                `<ul class="plangs">${(S.languages || []).map(([n, v, c, r]) => `<li><i style="--c:${e(c)}"></i><span>${e(n)}</span><span class="pbar"><span style="--c:${e(c)};--w:${(v / top * 100).toFixed(1)}%"></span></span><b>${v.toFixed(1)}%</b><em>${r} repo${r > 1 ? 's' : ''}</em></li>`).join('')}</ul>`,
                ...(S.modules || []).map(([ic, t, tools]) => `<h4><i class="${e(ic)}"></i>${e(t)} <em>${pad(tools.length)}</em></h4><div class="ptags">${tools.map((x) => `<span>${e(x)}</span>`).join('')}</div>`),
            ];
        },
        project: (c) => [
            `<h2>${e(c.name || c.title)}</h2>`,
            c.badge ? `<span class="pbadge">${e(c.badge)}</span>` : '',
            `<p>${e(c.desc)}</p>`,
            `<h4>Stack</h4><div class="ptags">${(c.tags || []).map((x) => `<span>${e(x)}</span>`).join('')}</div>`,
            `<div class="pactions">${c.live ? btn('Live demo', 'fa-solid fa-satellite-dish', c.live, 'pri') : ''}${c.repo ? btn('Source', 'fa-brands fa-github', c.repo) : ''}</div>`,
        ],
        education: () => [
            `<ol class="ptimeline">${(SITE.education || []).map((x) => `<li><span class="pdate">${e(x.date)}</span><h3>${e(x.title)}</h3><span class="pplace"><i class="fa-solid fa-location-dot"></i>${e(x.place)}</span><p>${e(x.desc)}</p></li>`).join('')}</ol>`,
        ],
        contact: () => [
            `<h2>Let's build something</h2>`,
            `<p>Open to internships, freelance work and collaborations. Send a message or reach me directly.</p>`,
            `<ul class="pcontact">
                <li><i class="fa-regular fa-envelope"></i><a href="mailto:${e(P.email)}">${e(P.email)}</a><button type="button" class="pcopy" data-copy="${e(P.email)}">Copy</button></li>
                <li><i class="fa-solid fa-phone"></i><a href="tel:${e(P.phone)}">${e(P.phone)}</a></li>
                <li><i class="fa-solid fa-location-dot"></i><span>${e(P.location)}</span></li>
            </ul>`,
            socials(),
            `<form class="pform" id="pform">
                <div class="prow"><label>Name<input name="name" required autocomplete="name"></label><label>Email<input name="email" type="email" required autocomplete="email"></label></div>
                <label>Subject<input name="subject"></label>
                <label>Message<textarea name="message" rows="4" required></textarea></label>
                <button type="submit" class="pbtn pri"><i class="fa-solid fa-paper-plane"></i>Send message</button>
                <p class="pstatus" role="status"></p>
            </form>`,
        ],
    };

    function render(i, forFallback) {
        const c = CARDS[i] || {};
        const lines = (layouts[c.type] || layouts.project)(c).filter(Boolean);
        const status = c.type === 'project' ? `<span class="pstat ${c.live ? 'live' : ''}"><i></i>${c.live ? 'DEPLOYED' : 'SOURCE'}</span>` : '';
        const head = `<div class="phead"><span class="pn">N°${pad(i + 1)}</span><span class="pof">/ ${pad(CARDS.length)}</span><span class="pcat">${e(CAT[c.category] || '')}</span>${status}</div>`;
        const kicker = forFallback ? `<p class="pkicker">${e(c.client)}</p><h1 class="ptitle">${e(c.title)}</h1>` : '';
        return [head, kicker, ...lines].map((h, k) => `<div class="pl" style="--i:${k}">${h}</div>`).join('');
    }

    /* ── live panel ── */
    let typer = null;
    window.showPanel = function (i) {
        const el = document.getElementById('panel');
        if (!el) return;
        el.classList.remove('in');
        el.innerHTML = render(i);
        el.scrollTop = 0;
        void el.offsetWidth;
        el.classList.add('in');
        el.dataset.type = (CARDS[i] || {}).type || '';
        document.querySelectorAll('#ticks button').forEach((b, j) => b.classList.toggle('on', j === i));
        startTyping(el);
        wire(el);
    };

    function startTyping(root) {
        clearInterval(typer);
        const t = root.querySelector('.ptype');
        if (!t) return;
        const roles = JSON.parse(t.dataset.roles || '[]');
        if (!roles.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let r = 0, ch = roles[0].length, del = true, wait = 18;
        typer = setInterval(() => {
            if (wait > 0) { wait--; return; }
            const word = roles[r];
            if (del) { ch--; if (ch <= 0) { del = false; r = (r + 1) % roles.length; } }
            else { ch++; if (ch >= roles[r].length) { del = true; wait = 22; } }
            t.textContent = roles[r].slice(0, Math.max(0, ch)) || '\u00a0';
        }, 70);
    }

    function wire(root) {
        root.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', () => {
            const done = () => { b.textContent = 'Copied'; setTimeout(() => (b.textContent = 'Copy'), 1600); };
            if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => (b.textContent = 'Press Ctrl+C'));
        }));
        root.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', (ev) => {
            if (window.goCat) { ev.preventDefault(); window.goCat(a.dataset.go); }
        }));
        const form = root.querySelector('#pform');
        if (form) form.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const out = form.querySelector('.pstatus'), b = form.querySelector('button');
            const cfg = P.emailjs || {}, data = Object.fromEntries(new FormData(form));
            if (!window.emailjs || !cfg.service) { out.textContent = 'Email service unavailable. Please write to ' + P.email; return; }
            b.disabled = true; out.textContent = 'Sending…';
            try { emailjs.init({ publicKey: cfg.publicKey }); } catch (_) {}
            emailjs.send(cfg.service, cfg.template, data).then(
                () => { out.textContent = 'Message sent. Thank you!'; form.reset(); b.disabled = false; },
                () => { out.textContent = 'Could not send. Please email ' + P.email + ' instead.'; b.disabled = false; });
        });
    }

    /* ── ticks + no-WebGL fallback, once the page is parsed ── */
    document.addEventListener('DOMContentLoaded', () => {
        const ticks = document.getElementById('ticks');
        if (ticks) ticks.innerHTML = CARDS.map((c, i) => `<button type="button" data-i="${i}" aria-label="${e(c.title)}" title="${e(c.title)}"></button>`).join('');
        if (window.__noWebGL) {
            const f = document.getElementById('fallback');
            f.hidden = false;
            f.innerHTML = `<header class="fhead"><b>MAX.</b><span>Portfolio</span></header>` + CARDS.map((c, i) => `<section class="panel in fcard" id="${CARDS.findIndex((x) => x.category === c.category) === i ? e(c.category) : e(c.category) + '-' + i}">${render(i, true)}</section>`).join('');
            f.querySelectorAll('.fcard').forEach((s) => { wire(s); });
            startTyping(f);
        }
    });
})();
