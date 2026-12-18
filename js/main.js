/* =====================================================
   main.js - small interactive bits
   1. Mobile menu open/close        6. Light / dark mode switch
   2. Pop-ups (resume)              7. Numbers that count up (case studies)
   3. 3D tilt on hover              8. Project search (Projects page)
   4. Project filters + card tilt   9. Click-to-zoom diagrams (case studies)
   5. Footer year                   10. Interactive topology (VPN case study)
   ===================================================== */

/* ---------- 1. Mobile menu ---------- */
const menuBtn = document.querySelector('.menu-btn');
const menu    = document.getElementById('menu');

if (menuBtn && menu) {
  menuBtn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
}

/* ---------- 2. Pop-ups ----------
   A button with data-dialog-open="some-id" opens <dialog id="some-id">.
   A button with data-dialog-close, or a click on the dark area, closes it. */
document.querySelectorAll('[data-dialog-open]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const box = document.getElementById(btn.dataset.dialogOpen);
    const parent = btn.closest('dialog');            // a button inside a pop-up closes that pop-up first
    if (parent && parent !== box) parent.close();
    if (box) box.showModal();
  });
});

document.querySelectorAll('dialog').forEach((box) => {
  box.querySelectorAll('[data-dialog-close]').forEach((b) => b.addEventListener('click', () => box.close()));
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
});

/* ---------- 3. 3D tilt on hover (mouse only, off for reduced motion) ---------- */
const canTilt = window.matchMedia('(hover: hover)').matches &&
                !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canTilt) {
  document.querySelectorAll('.card, .job-card:not(.p-card), .cert-fig img').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width  - 0.5;
      const y = (e.clientY - box.top)  / box.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ---------- 4. Projects page: filter buttons + 3D tilt with shine on the cards ---------- */
/* A card shows when it matches the pressed filter button AND every word typed in the search box (section 8). */
let projectFilter = 'all';
function showProjects() {
  const box = document.getElementById('project-search');
  const words = box ? box.value.toLowerCase().split(/\s+/).filter(Boolean) : [];
  let shown = 0;
  document.querySelectorAll('.p-card').forEach((c) => {
    const text = (c.textContent + ' ' + (c.dataset.search || '')).toLowerCase();
    const ok = (projectFilter === 'all' || c.dataset.cat === projectFilter) && words.every((w) => text.includes(w));
    c.classList.toggle('hide', !ok);
    if (ok) shown++;
  });
  const none = document.getElementById('no-results');
  if (none) none.hidden = shown > 0;
}
document.querySelectorAll('.chip-btn').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('.chip-btn').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    projectFilter = b.dataset.filter;
    showProjects();
  });
});

if (canTilt) {
  document.querySelectorAll('.p-card').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      el.style.transform = `perspective(1000px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-8px)`;
      const g = el.querySelector('.glare');
      if (g) { g.style.setProperty('--gx', ((x + 0.5) * 100) + '%'); g.style.setProperty('--gy', ((y + 0.5) * 100) + '%'); }
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ---------- 5. Footer year ---------- */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* ---------- 6. Light / dark mode switch ----------
   The choice is saved in the browser. With no saved choice, the site follows the device setting.
   A small script in each page's <head> applies it before the page draws. */
const themeBtn = document.querySelector('.theme-btn');
function syncThemeBtn() {
  const dark = document.documentElement.classList.contains('dark');
  if (themeBtn) {
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  }
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* storage blocked: still switches for this visit */ }
    syncThemeBtn();
  });
  syncThemeBtn();
}

/* ---------- 7. Numbers that count up when scrolled into view ----------
   <b data-count="2380" data-dec="0" data-suffix=" rows" data-comma="1">2,380 rows</b> */
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const counters = document.querySelectorAll('[data-count]');
if (counters.length && 'IntersectionObserver' in window && !calm) {
  const show = (el, v) => {
    const dec = +el.dataset.dec || 0;
    const txt = el.dataset.comma ? v.toLocaleString('en-CA', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
    el.textContent = txt + (el.dataset.suffix || '');
  };
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now(), ms = 1100;
    seen.unobserve(el);
    (function step(t) {
      const p = Math.min(1, (t - t0) / ms);
      show(el, end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }), { threshold: 0.6 });
  counters.forEach((el) => { show(el, 0); seen.observe(el); });
}

/* ---------- 8. Project search (Projects page) ---------- */
const search = document.getElementById('project-search');
if (search) {
  search.addEventListener('input', showProjects);
  const clear = document.getElementById('clear-search');
  if (clear) clear.addEventListener('click', () => { search.value = ''; showProjects(); search.focus(); });
}

/* ---------- 9. Click-to-zoom diagrams (case-study pages) ----------
   Every picture inside a case-study figure opens full screen, with zoom buttons and drag to move around. */
const zoomImgs = document.querySelectorAll('.cs-body figure img');
if (zoomImgs.length) {
  const dlg = document.createElement('dialog');
  dlg.className = 'zoom-dialog';
  dlg.setAttribute('aria-label', 'Enlarged diagram');
  dlg.innerHTML = '<div class="zoom-bar"><strong class="zoom-title"></strong><span class="zoom-tools">' +
    '<button type="button" data-z="-1" aria-label="Zoom out">−</button><span class="zoom-level">100%</span>' +
    '<button type="button" data-z="1" aria-label="Zoom in">+</button><button type="button" data-z="0">Fit</button>' +
    '<button type="button" class="zoom-close">Close</button></span></div><div class="zoom-stage"><img alt=""></div>';
  document.body.appendChild(dlg);
  const stage = dlg.querySelector('.zoom-stage'), big = stage.querySelector('img'), level = dlg.querySelector('.zoom-level');
  const steps = [1, 1.5, 2, 3, 4];
  let z = 0;
  const setZoom = (i) => {
    z = Math.max(0, Math.min(steps.length - 1, i));
    big.style.width = (steps[z] * 100) + '%';
    level.textContent = Math.round(steps[z] * 100) + '%';
    stage.classList.toggle('zoomed', z > 0);
  };
  dlg.querySelectorAll('[data-z]').forEach((b) => b.addEventListener('click', () => {
    const d = +b.dataset.z;
    setZoom(d === 0 ? 0 : z + d);
  }));
  dlg.querySelector('.zoom-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  big.addEventListener('dblclick', () => setZoom(z === 0 ? 2 : 0));
  // drag to move around a zoomed picture (mouse); phones scroll with a finger as normal
  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    if (z === 0 || e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop };
    stage.classList.add('dragging');
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    stage.scrollLeft = drag.l - (e.clientX - drag.x);
    stage.scrollTop = drag.t - (e.clientY - drag.y);
  });
  window.addEventListener('pointerup', () => { drag = null; stage.classList.remove('dragging'); });

  zoomImgs.forEach((img) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zoom-btn';
    btn.setAttribute('aria-label', 'Enlarge: ' + img.alt);
    img.replaceWith(btn);
    btn.appendChild(img);
    btn.insertAdjacentHTML('beforeend', '<span class="zoom-hint" aria-hidden="true">⤢ Enlarge</span>');
    btn.addEventListener('click', () => {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      const cap = btn.closest('figure').querySelector('figcaption');
      dlg.querySelector('.zoom-title').textContent = cap ? cap.textContent : 'Diagram';
      setZoom(0);
      dlg.showModal();
      stage.scrollTo(0, 0);
    });
  });
}

/* ---------- 10. Interactive topology (VPN case study) ----------
   The devices and the packet routes live in the <script type="application/json" class="sim-data"> block on the page. */
document.querySelectorAll('[data-sim]').forEach((sim) => {
  const data = JSON.parse(sim.querySelector('.sim-data').textContent);
  const title = sim.querySelector('.sim-side h3'), body = sim.querySelector('.sim-body'), log = sim.querySelector('.sim-log');
  const pkt = sim.querySelector('.sim-packet'), label = pkt.querySelector('text'), block = sim.querySelector('.sim-block');
  const nodes = sim.querySelectorAll('.node');

  nodes.forEach((n) => {
    const pick = () => {
      nodes.forEach((x) => x.classList.remove('sel'));
      n.classList.add('sel');
      const [name, rows] = data.devices[n.dataset.id];
      title.textContent = name;
      body.innerHTML = '<dl>' + rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + '</dl>';
    };
    n.addEventListener('click', pick);
    n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });

  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  const move = (pts, ms) => new Promise((done) => {
    const at = (x, y) => pkt.setAttribute('transform', `translate(${x},${y})`);
    if (calm) { const p = pts[pts.length - 1]; at(p[0], p[1]); return done(); }
    const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const total = lens.reduce((a, b) => a + b, 0), t0 = performance.now();
    (function step(t) {
      let d = Math.min(1, (t - t0) / ms) * total, i = 0;
      while (i < lens.length - 1 && d > lens[i]) { d -= lens[i]; i++; }
      const f = lens[i] ? d / lens[i] : 1, a = pts[i], b = pts[i + 1];
      at(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      (t - t0 < ms) ? requestAnimationFrame(step) : done();
    })(t0);
  });

  let busy = false;
  sim.querySelectorAll('[data-run]').forEach((btn) => btn.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    log.innerHTML = '';
    block.style.display = 'none';
    for (const s of data.scenarios[btn.dataset.run]) {
      if (s.say) { const d = document.createElement('div'); d.className = s.say[0]; d.textContent = s.say[1]; log.appendChild(d); }
      if (s.packet === 'hide') pkt.style.display = 'none';
      if (s.packet === 'plain') { pkt.style.display = ''; pkt.classList.remove('locked'); label.textContent = 'IP'; }
      if (s.packet === 'lock') { pkt.classList.add('locked'); label.textContent = '🔒'; }
      if (s.block) block.style.display = '';
      if (s.move) await move(s.move, s.ms || 800);
      if (s.wait) await wait(s.wait);
    }
    busy = false;
  }));
});
