/* =====================================================
   main.js - small interactive bits
   1. Mobile menu open/close        6. Light / dark mode switch
   2. Pop-ups (resume)              7. Numbers that count up (case studies)
   4. Project filters               8. Project search (Projects page)
   11. Terminal (home page)         9. Click-to-zoom pictures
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

/* ---------- 4. Projects page: filter buttons ---------- */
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

/* ---------- 5. Footer year ---------- */
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

/* ---------- 6. Light / dark mode switch ----------
   The choice is saved in the browser. With no saved choice, the site is dark.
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
const zoomImgs = document.querySelectorAll('.cs-body figure img, .cert-fig img, .cert-thumb');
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
      const fig = btn.closest('figure'), cap = fig && fig.querySelector('figcaption');
      dlg.querySelector('.zoom-title').textContent = cap ? cap.textContent : img.alt;
      setZoom(0);
      dlg.showModal();
      stage.scrollTo(0, 0);
    });
  });
}

/* ---------- 10. Interactive topology (VPN case study) ----------
   Pick any two devices and send a ping or open a web page. plan() decides what happens using the real build:
   access rules (first match wins, then block + log), NAT (exemption, PAT, static) and the ISP's routing
   (it only knows its two connected networks). Each result says whether it was tested in the lab. */
const VPN_NET = {
  HO: { name: 'Head Office', fw: 'hoftd', fwName: 'HO-FTD', pc: 'hopc', dmz: 'hodmz', inside: '192.168.95.10', insideNet: '192.168.95.0/24',
        gwIn: '192.168.95.1', dmzIp: '172.16.95.10', gwDmz: '172.16.95.1', pub: '201.4.11.5', out: '201.4.11.2', isp: '201.4.11.1', t: 'T02' },
  BO: { name: 'Branch Office', fw: 'boftd', fwName: 'BO-FTD', pc: 'bopc', dmz: 'bodmz', inside: '192.168.96.10', insideNet: '192.168.96.0/24',
        gwIn: '192.168.96.1', dmzIp: '172.16.96.10', gwDmz: '172.16.96.1', pub: '202.4.4.5', out: '202.4.4.2', isp: '202.4.4.1', t: 'T03' }
};
const VPN_ROLE = { hopc: ['HO', 'pc'], hodmz: ['HO', 'dmz'], hoftd: ['HO', 'fw'], bopc: ['BO', 'pc'], bodmz: ['BO', 'dmz'], boftd: ['BO', 'fw'], isp: [null, 'isp'] };
const VPN_POS = { hopc: [90, 210], hoftd: [235, 210], hodmz: [235, 325], isp: [450, 80], boftd: [665, 210], bopc: [810, 210], bodmz: [665, 325] };
const LAB = (t) => 'Tested in the lab' + (t ? ` (${t})` : '');
const RULESET = 'Follows from the rule set (not tested in the lab)';

function vpnPlan(src, dst, proto) {
  const [ss, sr] = VPN_ROLE[src], [ds, dr] = VPN_ROLE[dst];
  const S = ss && VPN_NET[ss], D = ds && VPN_NET[ds], web = proto === 'web';
  const hops = [];                                   // [node, log class, message, packet look]
  const hop = (node, cls, msg, look) => hops.push([node, cls, msg, look]);
  const res = (ok, verdict, evidence, blockAt) => ({ hops, ok, verdict, evidence, blockAt, from, target });
  const remote = ds && ss && ds !== ss;
  // source address and target address as the sender would type them
  const from = sr === 'pc' ? S.inside : sr === 'dmz' ? S.dmzIp : (D ? D.isp : '');
  let target =
    dr === 'pc' ? D.inside :
    dr === 'dmz' ? (ss === ds ? D.dmzIp : D.pub) :          // other sites reach a web server by its public address
    dr === 'isp' ? S.isp :
    dr === 'fw' ? (ss === ds ? (sr === 'dmz' ? D.gwDmz : D.gwIn) : D.out) : '';
  const svc = web ? 'HTTP' : 'ICMP';

  /* ----- From the ISP router (the internet) ----- */
  if (sr === 'isp') {
    if (dr === 'pc') return res(false, `ISP router: no route to ${D.insideNet}. Inside networks are private and hidden behind PAT, so nobody on the internet can start a connection to them (U.U.U.U).`, RULESET, 'isp');
    if (dr === 'fw') { hop(D.fw, 'ok', `${D.fwName}: answers on its outside interface ${D.out}`); return res(true, `Reply from ${target}`, RULESET); }
    hop(D.fw, 'ok', `${D.fwName}: static NAT ${D.pub} → ${D.dmzIp}`);
    if (!web) return res(false, `${D.fwName}: Public-to-DMZ-Web allows only HTTP/HTTPS, so ICMP falls to the default action: blocked and logged`, RULESET, D.fw);
    hop(D.fw, 'ok', `${D.fwName}: rule Public-to-DMZ-Web allows HTTP, inspected by Snort (Maximum Detection)`);
    hop(D.dmz, 'ok', `DMZ web server: page sent; its log shows the visitor as ${from}`);
    return res(true, `Page loaded from ${target}`, RULESET);
  }

  /* ----- From an Inside PC ----- */
  if (sr === 'pc') {
    if (dr === 'fw' && ds === ss) { hop(S.fw, 'ok', `${S.fwName}: answers on its inside interface ${S.gwIn} (the PC's default gateway)`); return res(true, `Reply from ${target}`, RULESET); }
    if (dr === 'dmz' && ds === ss) return res(false, `${S.fwName}: rule Block-Inside-to-DMZ matches, so the ${svc} traffic is blocked and logged`, LAB('T07'), S.fw);
    if (dr === 'pc') {                                    // the other site's Inside PC: through the VPN
      hop(S.fw, 'ok', `${S.fwName}: NAT-Exempt-VPN matches (address not translated); rule Permit-VPN-Out allows it`, 'plain');
      hop(S.fw, 'ok', `${S.fwName}: encrypted with ESP AES-256 and sent to peer ${D.out}. The ISP sees only encrypted traffic.`, 'lock');
      hop(D.fw, 'ok', `${D.fwName}: decrypted; rule Permit-VPN-In allows it, inspected by Snort`, 'tunnel');
      hop(D.pc, 'ok', `${D.name} Inside PC: echo reply sent back through the tunnel`, 'plain');
      return res(true, `Reply from ${target} · one hop across the tunnel (tracert shows a single hop)`, LAB(S.t));
    }
    // everything else leaves through the internet
    hop(S.fw, 'ok', `${S.fwName}: rule Inside-to-Internet allows it; PAT changes the source to ${S.out}`);
    if (dr === 'isp') {
      hop('isp', 'ok', web ? `ISP router: its web server answers and asks for a sign-in (401)` : `ISP router: echo reply to ${S.out}; ${S.fwName} translates it back to ${from}`);
      return res(true, web ? `Connected to ${target}; the router asks for a sign-in` : `Reply from ${target}`, web ? RULESET : LAB('T08'));
    }
    hop('isp', 'ok', `ISP router: ${target} is on its directly connected network, so it forwards it to ${D.fwName}`);
    if (dr === 'fw') { hop(D.fw, 'ok', `${D.fwName}: answers on its outside interface ${D.out}`); return res(true, `Reply from ${target}`, RULESET); }
    // the other site's DMZ web server, by its public address
    hop(D.fw, 'ok', `${D.fwName}: static NAT ${D.pub} → ${D.dmzIp}`);
    if (!web) return res(false, `${D.fwName}: Public-to-DMZ-Web allows only HTTP/HTTPS, so the ping falls to the default action: blocked and logged`, RULESET, D.fw);
    hop(D.fw, 'ok', `${D.fwName}: rule Public-to-DMZ-Web allows HTTP, inspected by Snort (Maximum Detection)`);
    hop(D.dmz, 'ok', `${D.name} DMZ web server: page sent; its log shows the visitor as ${S.out}, the ${S.name} PAT address`);
    return res(true, `Page loaded from http://${target}`, LAB('T04'));
  }

  /* ----- From a DMZ web server ----- */
  if (dr === 'fw' && ds === ss) { hop(S.fw, 'ok', `${S.fwName}: answers on its DMZ interface ${S.gwDmz} (the server's default gateway)`); return res(true, `Reply from ${target}`, LAB()); }
  if (dr === 'pc' && ds === ss) return res(false, `${S.fwName}: rule Block-DMZ-to-Inside matches, so the traffic is blocked and logged`, LAB('T09'), S.fw);
  if (!web) {
    const why = dr === 'pc'
      ? `${S.fwName}: ${target} isn't in the VPN for DMZ traffic and no rule allows ICMP out of the DMZ, so the default action blocks and logs it`
      : `${S.fwName}: DMZ-to-Internet-Web allows only HTTP/HTTPS out, so the ping falls to the default action: blocked and logged`;
    return res(false, why, dr === 'isp' || dr === 'pc' ? LAB('T09') : RULESET, S.fw);
  }
  // web from a DMZ server: to the ISP or to the other site's web server
  hop(S.fw, 'ok', `${S.fwName}: rule DMZ-to-Internet-Web allows HTTP; static NAT changes the source to ${S.pub}`);
  if (dr === 'isp') { hop('isp', 'ok', 'ISP router: its web server answers and asks for a sign-in (401)'); return res(true, `Connected to ${target}; the router asks for a sign-in`, LAB('T09')); }
  hop('isp', 'ok', `ISP router: forwards it to ${D.fwName}`);
  hop(D.fw, 'ok', `${D.fwName}: static NAT ${D.pub} → ${D.dmzIp}; rule Public-to-DMZ-Web allows HTTP`);
  hop(D.dmz, 'ok', `${D.name} DMZ web server: page sent; its log shows the visitor as ${S.pub}`);
  return res(true, `Page loaded from http://${target}`, RULESET);
}

document.querySelectorAll('[data-sim="vpn"]').forEach((sim) => {
  const data = JSON.parse(sim.querySelector('.sim-data').textContent);
  const $ = (q) => sim.querySelector(q);
  const title = $('.sim-side h3'), body = $('.sim-body'), log = $('.sim-log');
  const pkt = $('.sim-packet'), label = pkt.querySelector('text'), block = $('.sim-block');
  const tagFrom = $('.sim-tag-from'), tagTo = $('.sim-tag-to');
  const nodes = sim.querySelectorAll('.node');
  const SENDERS = ['hopc', 'hodmz', 'isp', 'bodmz', 'bopc'];   // firewalls only receive in this demo
  const HAS_WEB = ['hodmz', 'bodmz', 'isp'];
  let from = null, busy = false;

  const at = (g, x, y) => g.setAttribute('transform', `translate(${x},${y})`);
  const say = (cls, msg) => { const d = document.createElement('div'); d.className = cls; d.textContent = msg; log.appendChild(d); log.scrollTop = log.scrollHeight; };
  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  const look = (l) => { pkt.classList.toggle('locked', l === 'lock'); label.textContent = l === 'lock' ? '🔒' : l === 'reply' ? '↩' : 'IP'; };
  const move = (a, b, ms) => new Promise((done) => {
    if (calm) { at(pkt, b[0], b[1]); return done(); }
    const t0 = performance.now();
    (function step(t) {
      const f = Math.min(1, (t - t0) / ms);
      at(pkt, a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      f < 1 ? requestAnimationFrame(step) : done();
    })(t0);
  });
  function details(id) {
    const [name, rows] = data.devices[id];
    title.textContent = name;
    body.innerHTML = '<dl>' + rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + '</dl>';
  }
  function mark(fromId, toId) {
    nodes.forEach((n) => { n.classList.toggle('from', n.dataset.id === fromId); n.classList.toggle('to', n.dataset.id === toId); });
    const put = (tag, id) => { if (!id) { tag.style.display = 'none'; return; } const p = VPN_POS[id]; at(tag, p[0], p[1] - 36); tag.style.display = ''; };
    put(tagFrom, fromId); put(tagTo, toId);
  }

  // one test (ping or web) with its animation and log lines
  async function test(src, dst, proto) {
    const p = vpnPlan(src, dst, proto);
    block.style.display = 'none';
    say('info', `> ${proto === 'web' ? 'open http://' + p.target : 'ping ' + p.target}   (from ${p.from})`);
    let here = VPN_POS[src];
    const visited = [here];
    pkt.style.display = ''; look('plain'); at(pkt, here[0], here[1]);
    for (const [node, cls, msg, lk] of p.hops) {
      const to = VPN_POS[node];
      if (lk === 'tunnel') look('lock');
      if (to[0] !== here[0] || to[1] !== here[1]) {
        await move(here, to, Math.max(450, Math.hypot(to[0] - here[0], to[1] - here[1]) * 2.6));
        here = to; visited.push(to);
      }
      if (lk === 'lock') look('lock');
      if (lk === 'tunnel' || lk === 'plain') look('plain');
      say(cls, msg);
      await wait(350);
    }
    if (!p.ok) {
      const stop = VPN_POS[p.blockAt || src];
      if (stop[0] !== here[0] || stop[1] !== here[1]) await move(here, stop, 600);
      pkt.style.display = 'none';
      at(block, stop[0], stop[1] - 36); block.style.display = '';
      say('bad', p.verdict);
      say('bad', '✖ ' + (p.blockAt === 'isp' ? 'Unreachable' : 'Blocked at ' + VPN_NET[VPN_ROLE[p.blockAt][0]].fwName));
    } else {
      look('reply');
      for (let i = visited.length - 2; i >= 0; i--) await move(visited[i + 1], visited[i], 380);
      pkt.style.display = 'none';
      say('ok', '✔ ' + p.verdict);
    }
    say('evidence', p.evidence);
  }

  async function run(src, dst) {
    busy = true; sim.classList.add('busy');
    log.innerHTML = '';
    await test(src, dst, 'ping');
    if (HAS_WEB.includes(dst)) {
      await wait(900);
      say('info', ' ');
      say('info', 'Now opening its web page:');
      await test(src, dst, 'web');
    }
    say('info', ' ');
    say('info', 'Click two more devices to try another path.');
    busy = false; sim.classList.remove('busy');
    from = null;
  }

  nodes.forEach((n) => {
    const pick = () => {
      const id = n.dataset.id;
      details(id);
      if (busy) return;
      if (!from) {
        if (!SENDERS.includes(id)) { log.innerHTML = '<div class="info">A firewall can be the second click, but start from a PC, a web server or the ISP router.</div>'; return; }
        from = id; mark(id, null); block.style.display = 'none';
        log.innerHTML = '<div class="info">Sending from this device. Now click where to send it.</div>';
      } else if (id === from) {
        from = null; mark(null, null);
        log.innerHTML = '<div class="info">Cleared. Click a device to start.</div>';
      } else {
        mark(from, id);
        run(from, id);
      }
    };
    n.addEventListener('click', pick);
    n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
});

/* ---------- 11. Terminal on the home page ----------
   To add a command, add a line to TERM. */
const TERM = {
  help: 'about  skills  projects  experience  certs  contact  clear',
  about: 'IT Support student and former Bell field technician.\nCompleting Computer Systems Technology at Durham College, graduating April 2027.',
  skills: 'windows-server/  active-directory/  group-policy-ntfs/  dns-dhcp/  linux/\ncisco-networking/  exchange-server/  voip/  troubleshooting/',
  projects: 'ipsec-vpn/\n  Two offices, one encrypted tunnel. 10/10 tests passed.\nmulti-branch-voip/\n  FreePBX and Cisco CME on one dial plan. 9/10 tests passed.\nad-exchange-2019/\n  Two-site Windows domain with Exchange mail.\nvetclinicdb/\n  11-table SQL Server database.\nad-security-lab/\n  Windows Server 2022 domain with GPOs and auditing.',
  experience: '2023-2025  Bell, Field Service Technician\n2023       Five Guys, Manager in Training\n2021-2023  Popeyes, Shift Manager\n2021       Best Buy, Geek Squad agent',
  certs: '[ EARNED ]       Welcome to ServiceNow, Micro-Certification\n[ IN PROGRESS ]  CompTIA A+',
  contact: 'kartikay_dhir@icloud.com\nlinkedin.com/in/kartikaydhir'
};
const term = document.getElementById('term');
if (term) {
  const out = term.querySelector('.term-out'), keys = term.querySelector('.term-keys'), box = term.querySelector('input');
  const run = (raw) => {
    const cmd = raw.trim(), key = cmd.toLowerCase();
    if (!key) return;
    if (key === 'clear') { out.textContent = ''; return; }
    const p = document.createElement('p'), ps = document.createElement('span');
    ps.className = 'ps'; ps.textContent = '$ ';
    p.append(ps, cmd + '\n' + (Object.hasOwn(TERM, key) ? TERM[key] : cmd + ': command not found. Type help.'));
    out.append(p);
    out.scrollTop = out.scrollHeight;
  };
  Object.keys(TERM).slice(1).concat('clear').forEach((name) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = name; b.addEventListener('click', () => run(name));
    keys.append(b);
  });
  term.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); run(box.value); box.value = ''; });
  run('about');
}
