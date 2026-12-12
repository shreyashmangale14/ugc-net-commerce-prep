/* NET Commerce Prep — single-page app (no build step, works offline) */
(function () {
  'use strict';
  const UNITS = (window.UNITS || []).slice().sort((a, b) => a.paper - b.paper || a.no - b.no);
  const PY = window.PYQ || { q: [], passages: {} };
  const QS = PY.q || [];
  PY.passages = PY.passages || {};
  const QBY = {}; QS.forEach(q => { q.uid = 'p' + q.p + 'u' + q.u; QBY[q.id] = q; });
  const UBY = {}; UNITS.forEach(u => { UBY[u.id] = u; u.sections = u.sections || []; u.flash = u.flash || []; u.tricks = u.tricks || []; u.strategy = u.strategy || []; u.favourites = u.favourites || []; });
  const CYCLES = { 1: ['Dec 2023', 'Jun 2024', 'Jun 2025', 'Dec 2025', 'Jun 2026', 'Sep 2026'], 2: ['Jun 2019', 'Dec 2019', 'Jun 2023', 'Dec 2023', 'Jun 2024', 'Dec 2024', 'Jun 2025', 'Dec 2025', 'Jun 2026'] };
  const MEMO = [[2, 'Sep 2026 RE', '9 Sep 2026 re-exam · memory-based (unofficial)']];
  const NPAPERS = CYCLES[1].length + CYCLES[2].length;
  const NOFFICIAL = QS.filter(q => !q.mb).length;
  const SECMAP = window.SECMAP || {};
  function secFreq(u, i) {
    if (u.sections[i] && u.sections[i].pat) return { ids: [], k: 0, N: CYCLES[u.paper].length, lvl: 3, label: '⚡ Exam-pattern section · built from every PYQ of this unit', cyc: [], pat: 1 };
    const ids = (SECMAP[u.id + ':' + i] || []).filter(id => QBY[id] && !QBY[id].mb);
    const all = [...new Set(ids.map(id => QBY[id].c))];
    const cyc = all.filter(c => CYCLES[u.paper].includes(c)); const N = CYCLES[u.paper].length, k = cyc.length;
    const old = [...new Set(all.filter(c => !CYCLES[u.paper].includes(c)).map(c => c.replace(/ · .*/, '')))].length;
    let lvl = k === 0 ? 0 : k === 1 ? 1 : k >= Math.ceil(N / 2) ? 3 : 2;
    if (lvl === 0 && old >= 2) lvl = 1;
    let label = ['Not asked yet · low weightage', 'Asked once', 'Asked repeatedly', '🔥 Very frequently asked'][lvl];
    if (k === 0 && old) label = old >= 2 ? 'Asked in older papers' : 'Asked once (older paper)';
    if (old) label += ` · +${old} older/other paper${old > 1 ? 's' : ''}`;
    return { ids: (SECMAP[u.id + ':' + i] || []).filter(id => QBY[id]).sort((x, y) => byRecent(QBY[x], QBY[y])), k, N, lvl, label, cyc: all.slice().sort((x, y) => cycRank(y) - cycRank(x)) };
  }
  const UNIT_NAMES = {
    1: ['Teaching Aptitude', 'Research Aptitude', 'Comprehension', 'Communication', 'Mathematical Reasoning', 'Logical Reasoning', 'Data Interpretation', 'ICT', 'People, Development & Environment', 'Higher Education System'],
    2: ['Business Environment & International Business', 'Accounting & Auditing', 'Business Economics', 'Business Finance', 'Business Statistics & Research Methods', 'Business Management & HRM', 'Banking & Financial Institutions', 'Marketing Management', 'Legal Aspects of Business', 'Income Tax & Corporate Tax Planning']
  };
  const COLORS = ['#3b5bdb', '#0d7c74', '#c2417f', '#c97a06', '#7048e8', '#1971c2', '#2b8a3e', '#d9480f', '#5f3dc4', '#0b7285'];
  const uname = (p, u) => (UBY['p' + p + 'u' + u] || {}).title || UNIT_NAMES[p][u - 1];
  const ucolor = (p, u) => (UBY['p' + p + 'u' + u] || {}).color || COLORS[(u - 1) % 10];

  /* ---------- icons (inline SVG, stroke style) ---------- */
  const IC = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M10 2h4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    right: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    left: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    focus: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>'
  };
  const ic = (n, c) => `<svg class="i${c ? ' ' + c : ''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
  function hydrateIcons(root) { (root || document).querySelectorAll('i[data-ic]').forEach(el => { el.outerHTML = ic(el.dataset.ic); }); }

  /* ---------- storage ---------- */
  const KEY = 'netc_v1';
  const DEF = () => ({ done: {}, results: {}, bm: {}, wrong: {}, known: {}, plan: {}, streak: { last: '', n: 0 }, exam: '2026-12-26', answered: {},
    /* added fields */ log: {}, goal: { s: 3, q: 25 }, last: null, notes: {}, srs: {}, fs: 16, onboarded: 0, sessions: {}, sessDone: {}, lastSess: null });
  let S = DEF();
  function loadState() {
    const d = DEF();
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') {
        Object.assign(d, s);
        // guard against corrupt sub-objects
        ['done', 'results', 'bm', 'wrong', 'known', 'plan', 'answered', 'log', 'notes', 'srs', 'sessions', 'sessDone'].forEach(k => { if (!d[k] || typeof d[k] !== 'object' || Array.isArray(d[k])) d[k] = {}; });
        if (!d.streak || typeof d.streak !== 'object') d.streak = { last: '', n: 0 };
        if (!d.goal || typeof d.goal !== 'object') d.goal = { s: 3, q: 25 };
        if (!/^\d{4}-\d{2}-\d{2}$/.test(d.exam || '')) d.exam = '2026-12-26';
        if (!(d.fs >= 13 && d.fs <= 22)) d.fs = 16;
      }
    } catch (e) { }
    S = d;
  }
  loadState();
  function save(o) { S.updatedAt = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } if (!(o && o.local)) syncQueue(o && o.force); }

  /* ---------- cloud sync (Netlify Function + Blobs), keyed by a private sync code ---------- */
  const CLOUD = /^https?:$/.test(location.protocol) && !/claude|anthropic|usercontent|localhost|127\.0\.0\.1|github\.io/.test(location.hostname);
  const SYNC_K = 'netc_sync';
  let syncT = null, syncBusy = false, syncForce = false, syncMsg = '';
  function syncCode() { try { return localStorage.getItem(SYNC_K) || ''; } catch (e) { return ''; } }
  function setSyncCode(c) { try { c ? localStorage.setItem(SYNC_K, c) : localStorage.removeItem(SYNC_K); } catch (e) { } }
  function newSyncCode() { const a = new Uint8Array(15); crypto.getRandomValues(a); return Array.from(a, b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('').replace(/(.{5})(?=.)/g, '$1-'); }
  const syncId = c => c.toLowerCase().replace(/[^a-z0-9]/g, '');
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  function mergeState(a, b) {
    // union of everything studied on either device; on true conflicts the newer device wins
    if (!isObj(b)) return a; if (!isObj(a)) return b;
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a, older = newer === a ? b : a;
    const out = Object.assign({}, older, newer);
    ['done', 'results', 'bm', 'wrong', 'known', 'plan', 'answered', 'notes', 'srs', 'sessDone'].forEach(k => { out[k] = Object.assign({}, isObj(older[k]) ? older[k] : {}, isObj(newer[k]) ? newer[k] : {}); });
    const la = isObj(a.log) ? a.log : {}, lb = isObj(b.log) ? b.log : {}; out.log = {};
    new Set([...Object.keys(la), ...Object.keys(lb)]).forEach(d => {
      const x = la[d], y = lb[d];
      if (isObj(x) && isObj(y)) { const m = {}; new Set([...Object.keys(x), ...Object.keys(y)]).forEach(f => { m[f] = (typeof x[f] === 'number' || typeof y[f] === 'number') ? Math.max(+x[f] || 0, +y[f] || 0) : (y[f] ?? x[f]); }); out.log[d] = m; }
      else if (typeof x === 'number' || typeof y === 'number') out.log[d] = Math.max(+x || 0, +y || 0); else out.log[d] = y ?? x;
    });
    const sa = a.streak || {}, sb = b.streak || {}; out.streak = (sb.last || '') > (sa.last || '') ? sb : (sa.last || '') > (sb.last || '') ? sa : ((sb.n || 0) > (sa.n || 0) ? sb : sa);
    out.sessions = {}; const sa2 = isObj(a.sessions) ? a.sessions : {}, sb2 = isObj(b.sessions) ? b.sessions : {};
    new Set([...Object.keys(sa2), ...Object.keys(sb2)]).forEach(k => { const x = sa2[k], y = sb2[k]; const v = !x ? y : !y ? x : ((y.saved || 0) >= (x.saved || 0) ? y : x); if (v && !((out.sessDone[k] || 0) >= (v.saved || 0))) out.sessions[k] = v; });
    out.onboarded = (a.onboarded || b.onboarded) ? 1 : 0;
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  function syncQueue(force) { if (!CLOUD || !syncCode()) return; if (force) syncForce = true; clearTimeout(syncT); syncT = setTimeout(syncNow, 2500); }
  async function syncNow(opts) {
    const c = syncCode(); if (!CLOUD || !c || syncBusy) return false;
    syncBusy = true; const force = syncForce; syncForce = false;
    try {
      const url = '/api/sync?k=' + syncId(c);
      let merged = S;
      if (!force) {
        const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('get ' + r.status);
        const remote = await r.json();
        if (isObj(remote)) {
          merged = mergeState(S, remote);
          const changedLocal = JSON.stringify(merged) !== JSON.stringify(S);
          S = merged; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { }
          if (changedLocal && !(opts && opts.quiet)) { loadState(); try { applyTheme(); paintChrome(); } catch (e) { } window.dispatchEvent(new HashChangeEvent('hashchange')); }
          if (JSON.stringify(merged) === JSON.stringify(remote)) { syncMsg = 'Synced ' + new Date().toLocaleTimeString(); return true; }
        }
      }
      const w = await fetch(url, { method: 'PUT', body: JSON.stringify(S), keepalive: true }); if (!w.ok) throw new Error('put ' + w.status);
      syncMsg = 'Synced ' + new Date().toLocaleTimeString(); return true;
    } catch (e) { syncMsg = navigator.onLine ? 'Sync failed — will retry' : 'Offline — will sync when back online'; return false; }
    finally { syncBusy = false; const el = document.getElementById('syncState'); if (el) el.textContent = syncMsg; }
  }
  if (CLOUD) {
    window.addEventListener('load', () => setTimeout(() => syncNow(), 800));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncNow(); else if (syncCode()) { clearTimeout(syncT); syncNow({ quiet: true }); } });
    window.addEventListener('online', () => syncNow());
    setInterval(() => { if (document.visibilityState === 'visible') syncNow(); }, 90000);
  }

  /* ---------- install as an app (PWA) ---------- */
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e;
    if (!document.getElementById('installChip')) { const c = document.createElement('button'); c.id = 'installChip'; c.className = 'btn sm'; c.textContent = '⬇ Install app'; c.style.cssText = 'position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:70;box-shadow:0 8px 24px rgba(0,0,0,.25)'; c.onclick = async () => { await doInstall(); c.remove(); }; document.body.appendChild(c); setTimeout(() => c.remove(), 45000); } });
  window.addEventListener('appinstalled', () => { installEvt = null; try { toast('App installed ✓'); } catch (e) { } });
  async function doInstall() {
    if (installEvt) { installEvt.prompt(); await installEvt.userChoice; installEvt = null; return; }
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    alert(ios ? 'On iPad/iPhone: tap the Share button (square with an arrow) in Safari or Chrome, then choose "Add to Home Screen".'
      : 'In Chrome: open the ⋮ menu (top-right) → "Cast, save and share" / "Install app" → Install. On Android tablets you can also choose "Add to Home screen".');
  }
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const dstr = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => dstr(new Date());
  const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return dstr(d); };
  function touchStreak() {
    const t = today();
    if (S.streak.last === t) return;
    S.streak.n = S.streak.last === addDays(t, -1) ? (S.streak.n || 0) + 1 : 1; S.streak.last = t; save(); paintChrome();
    if ([3, 7, 14, 30].includes(S.streak.n)) setTimeout(() => { toast('🔥 ' + S.streak.n + '-day streak! Keep it going'); confetti(); }, 400);
  }
  function streakNow() { const t = today(); return (S.streak.last === t || S.streak.last === addDays(t, -1)) ? (S.streak.n || 0) : 0; }
  function logAct(kind, n) {
    const t = today(); const L = S.log[t] = S.log[t] || { s: 0, q: 0, c: 0 };
    L[kind] = (L[kind] || 0) + (n || 1); save();
    const g = S.goal;
    if (!L.cel && L.s >= g.s && L.q >= g.q) { L.cel = 1; save(); setTimeout(() => { toast('🎯 Daily goal complete! Brilliant work'); confetti(90); }, 300); }
  }

  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const view = $('#view');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = h => String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
  function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 2200); }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffle(a, r) { a = a.slice(); r = r || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  function unitProgress(u) { const n = u.sections.length; let d = 0; u.sections.forEach((s, i) => { if (S.done[u.id + ':' + i]) d++; }); return { d, n, p: pct(d, n) }; }
  function paperProgress(p) { let d = 0, n = 0; UNITS.filter(u => u.paper === p).forEach(u => { const x = unitProgress(u); d += x.d; n += x.n; }); return pct(d, n); }
  function daysLeft() { const d = new Date(S.exam + 'T09:00:00'); return Math.max(0, Math.ceil((d - new Date()) / 864e5)); }
  const UQ = {}; QS.forEach(q => (UQ[q.uid] = UQ[q.uid] || []).push(q));
  // newest exam first: "Sep 2026 RE" > "Jun 2026" > "2026" > ... > "Dec 2014 · Paper III"
  const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  function cycRank(c) {
    c = String(c || ''); const ys = c.match(/20\d\d/g); if (!ys) return 0;
    const y = Math.max(...ys.map(Number)); const m = MON[(c.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i) || [])[1]?.toLowerCase()] || 6.5;
    return y * 100 + m;
  }
  const byRecent = (a, b) => cycRank(b.c) - cycRank(a.c) || String(a.c).localeCompare(String(b.c)) || a.n - b.n;
  const UQS = {};
  const unitQs = uid => UQS[uid] || (UQS[uid] = (UQ[uid] || []).slice().sort(byRecent));
  const readMins = html => Math.max(1, Math.round(strip(html).split(' ').length / 200));
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ring(p, size, stroke, color, label, sub) {
    const r = (size - stroke) / 2, C = 2 * Math.PI * r, off = C * (1 - Math.min(100, Math.max(0, p)) / 100);
    return `<div class="ring" style="width:${size}px;height:${size}px" role="img" aria-label="${esc(sub || '')} ${p}%"><svg width="${size}" height="${size}"><circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}"/><circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke="${color}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><div class="lbl"><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div></div>`;
  }
  function confetti(n) {
    if (reduceMotion()) return;
    n = n || 60; const box = document.createElement('div'); box.className = 'confetti';
    const cols = ['#4f46e5', '#7c3aed', '#f59e0b', '#12895a', '#ec4899', '#06b6d4'];
    for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.style.left = (Math.random() * 100) + 'vw'; e.style.background = cols[i % cols.length]; e.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); e.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); e.style.animationDelay = (Math.random() * .35) + 's'; box.appendChild(e); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 2300);
  }

  /* ---------- XP, levels, badges ---------- */
  function stats() {
    const done = Object.keys(S.done).filter(k => S.done[k]).length;
    const answered = Object.keys(S.answered).length;
    const wrong = Object.keys(S.wrong).length;
    const known = Object.keys(S.known).length;
    const tests = Object.keys(S.results).length;
    const mocks = Object.keys(S.results).filter(k => k.startsWith('mock')).length;
    const xp = done * 20 + answered * 5 + Math.max(0, answered - wrong) * 5 + known * 3 + tests * 40;
    const lvl = Math.floor(Math.sqrt(xp / 100)) + 1; const lo = (lvl - 1) * (lvl - 1) * 100, hi = lvl * lvl * 100;
    const best = Math.max(0, ...Object.values(S.results).map(r => r.pct || 0));
    return { done, answered, wrong, known, tests, mocks, xp, lvl, lo, hi, best };
  }
  const LVL_NAMES = ['Fresher', 'Learner', 'Reader', 'Solver', 'Achiever', 'Scholar', 'Expert', 'Topper', 'JRF Ready', 'Legend'];
  function badges(st) {
    return [
      ['📘', 'First step', st.done >= 1], ['📚', 'Bookworm · 25 sections', st.done >= 25], ['🎓', 'Scholar · 100 sections', st.done >= 100],
      ['✍️', '50 PYQs', st.answered >= 50], ['💯', '250 PYQs', st.answered >= 250], ['🏆', '750 PYQs', st.answered >= 750],
      ['⏱️', 'First mock', st.mocks >= 1], ['🏃', 'All 6 mocks', st.mocks >= 6], ['🎯', '80%+ in a test', st.best >= 80],
      ['🔥', '3-day streak', S.streak.n >= 3], ['⚡', '7-day streak', S.streak.n >= 7], ['🃏', '50 cards known', st.known >= 50]
    ];
  }
  function paintChrome() {
    const st = stats();
    $('#streak').innerHTML = ic('flame') + '<b>' + streakNow() + '</b><span>day streak</span>';
    $('#xpChip').innerHTML = ic('star') + '<b>' + st.xp.toLocaleString() + '</b> XP';
    $('#lvlCard').innerHTML = `<div class="row" style="gap:6px"><b>Level ${st.lvl}</b><span class="muted">· ${LVL_NAMES[Math.min(st.lvl - 1, 9)]}</span></div><div class="xp-bar" style="margin:6px 0 4px"><span style="width:${pct(st.xp - st.lo, st.hi - st.lo)}%"></span></div><span class="muted">${st.hi - st.xp} XP to level ${st.lvl + 1}</span>`;
    const due = dueCount(); const b = $('#dueBadge'); b.hidden = !due; b.textContent = due;
  }

  /* ---------- flashcard SRS (Leitner boxes) ---------- */
  const INTERVALS = [0, 1, 3, 7, 16, 35];
  const allCards = () => UNITS.flatMap(u => u.flash.map(f => ({ q: f[0], a: f[1], id: u.id + ':' + f[0] })));
  function dueCount() { const t = today(); let n = 0; for (const k in S.srs) if (S.srs[k] && S.srs[k].due <= t) n++; return n; }

  /* ---------- modal ---------- */
  let MODAL = null;
  function openModal(html, opts) {
    closeModal(); opts = opts || {};
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal ${opts.pad === false ? '' : 'pad'}" role="dialog" aria-modal="true" aria-label="${esc(opts.label || 'Dialog')}">${html}</div>`;
    bg.addEventListener('mousedown', e => { if (e.target === bg) closeModal(); });
    document.body.appendChild(bg);
    MODAL = { el: bg, onClose: opts.onClose, prev: document.activeElement };
    const f = bg.querySelector('input,button,select,textarea'); f && f.focus();
    return bg;
  }
  function closeModal() {
    if (!MODAL) return; const m = MODAL; MODAL = null; m.el.remove(); m.onClose && m.onClose();
    if (m.prev && m.prev.focus && document.contains(m.prev)) m.prev.focus();
  }

  /* ---------- router ---------- */
  let timer = null, CLEAN = [], PENDING_SEC = null;
  const routes = {};
  function go(h) { if (location.hash.slice(1) === h) render(); else location.hash = h; }
  function render() {
    clearInterval(timer); timer = null;
    CLEAN.forEach(f => { try { f(); } catch (e) { } }); CLEAN = [];
    closeModal();
    document.body.classList.remove('focus', 'in-test');
    $('#readProg').style.transform = 'scaleX(0)';
    const h = location.hash.slice(1) || 'home';
    const [name, ...rest] = h.split('-');
    const fn = routes[name] || routes.home;
    const navKey = name === 'paper' ? 'paper' + rest[0] : name === 'unit' ? 'paper' + (rest[0] || '').charAt(1) : name === 'learn' ? 'paper1' : name;
    $$('#nav a').forEach(a => { const on = a.dataset.r === navKey; a.classList.toggle('active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const tabKey = ({ home: 'home', learn: 'learn', paper: 'learn', unit: 'learn', flash: 'learn', revise: 'learn', practice: 'practice', saved: 'practice', mocks: 'mocks', result: 'mocks', test: (T && T.mode === 'exam') ? 'mocks' : 'practice' })[name] || 'more';
    $$('#tabbar [data-t]').forEach(a => a.classList.toggle('on', a.dataset.t === tabKey));
    view.innerHTML = '';
    view.classList.add('enter'); clearTimeout(view._en); view._en = setTimeout(() => view.classList.remove('enter'), 400);
    window.scrollTo(0, 0);
    try { fn(rest); } catch (err) {
      console.error(err);
      view.innerHTML = `<div class="empty"><div class="em">⚠️</div><b>Something went wrong on this page</b><p>Your progress is safe. Try going back to the dashboard.</p><a class="btn" href="#home">Go to dashboard</a></div>`;
    }
    hydrateIcons(view);
    $('#sidebar').classList.remove('open'); $('#overlay') && $('#overlay').classList.remove('show');
    paintChrome();
  }
  window.addEventListener('hashchange', render);

  /* ---------- HOME / DASHBOARD ---------- */
  function planToday() {
    for (let d = 0; d < PLAN.length; d++) { const key = 'd' + (d + 1); if (PLAN[d][2].some((t, i) => !S.plan[key + ':' + i])) return { key, d, title: PLAN[d][0] + ' · ' + PLAN[d][1], tasks: PLAN[d][2] }; }
    return { key: 'd10', d: 9, title: 'All done, revise mistakes', tasks: PLAN[9][2] };
  }
  function unitAcc() {
    const m = {};
    Object.keys(S.answered).forEach(id => { const q = QBY[id]; if (!q) return; const x = m[q.uid] = m[q.uid] || { a: 0, w: 0 }; x.a++; if (S.wrong[id]) x.w++; });
    return m;
  }
  function weakUnits(n) {
    const m = unitAcc();
    const arr = Object.keys(m).filter(k => m[k].a >= 4 && UBY[k]).map(k => ({ u: UBY[k], acc: pct(m[k].a - m[k].w, m[k].a), a: m[k].a, why: 'acc' }));
    arr.sort((a, b) => a.acc - b.acc);
    const out = arr.filter(x => x.acc < 75).slice(0, n);
    if (out.length < n) {
      UNITS.filter(u => !out.some(x => x.u === u) && unitProgress(u).p < 50).sort((a, b) => unitProgress(a).p - unitProgress(b).p || b.paper - a.paper)
        .slice(0, n - out.length).forEach(u => out.push({ u, why: 'new', p: unitProgress(u).p }));
    }
    return out;
  }
  function greet() { const h = new Date().getHours(); return h < 5 ? 'Burning the midnight oil' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; }
  function heatCal() {
    const t = today(); const dow = new Date(t + 'T12:00:00').getDay(); const weeks = 18;
    const start = addDays(t, -(7 * (weeks - 1) + dow)); let out = '';
    for (let i = 0; i < weeks * 7; i++) {
      const d = addDays(start, i); if (d > t) { out += '<i style="visibility:hidden"></i>'; continue; }
      const L = S.log[d]; const sc = L ? L.s * 4 + L.q + (L.c || 0) / 2 : (S.streak.last === d ? 1 : 0);
      const l = sc <= 0 ? 0 : sc < 10 ? 1 : sc < 25 ? 2 : sc < 50 ? 3 : 4;
      out += `<i class="l${l}${d === t ? ' today' : ''}" title="${d}: ${L ? L.s + ' sections, ' + L.q + ' questions, ' + (L.c || 0) + ' cards' : 'no activity'}"></i>`;
    }
    return `<div class="heat-cal" aria-label="Study activity over the last ${weeks} weeks">${out}</div>`;
  }
  routes.home = function () {
    const dl = daysLeft(); const st = stats();
    const td = planToday(); const L = S.log[today()] || { s: 0, q: 0, c: 0 };
    const quotes = ['Small daily steps beat one big jump. Finish today\'s list.', 'Qualifying NET is about smart revision, not reading everything twice.', 'Every PYQ you solve is a question UGC already told you it likes.', 'Consistency beats intensity. Focused days change results.'];
    const last = S.last && UBY[S.last.u] && UBY[S.last.u].sections[S.last.i] ? S.last : null;
    const lu = last && UBY[last.u];
    const weak = weakUnits(3);
    const due = dueCount();
    const p1 = paperProgress(1), p2 = paperProgress(2);
    view.innerHTML = `
    <section class="hero">
      <div class="hero-grid">
        <div>
          <div class="eyebrow">${greet()} · UGC NET Commerce (Code 08)</div>
          <h1 class="mt" style="margin-top:8px">Let's crack NET, one focused day at a time</h1>
          <p>Simple notes, memory tricks, ${QS.length.toLocaleString()} real PYQs from ${NPAPERS} papers with worked solutions, and exam-pattern mocks.</p>
          <div class="row mt">
            ${lu ? `<a class="btn" href="#unit-${lu.id}-learn-s${last.i}">${ic('play', 'sm')} Continue reading</a>` : `<a class="btn" href="#plan">${ic('play', 'sm')} Start today's plan</a>`}
            <button class="btn ghost" id="smartGo">${ic('sparkles', 'sm')} Smart practice</button>
          </div>
        </div>
        <div class="countdown-big"><b>${dl}</b><span>days to exam<br>${new Date(S.exam + 'T09:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span></div>
      </div>
      <div class="countdown">
        <div><b>${p1}%</b><span>Paper 1 notes</span></div>
        <div><b>${p2}%</b><span>Paper 2 notes</span></div>
        <div><b>${st.answered}</b><span>PYQs solved</span></div>
        <div><b>${st.mocks}/6</b><span>mocks taken</span></div>
      </div>
    </section>
    ${(OS => OS ? `<div class="card mt row" style="border-color:var(--primary)"><div>${ic('timer')}</div><div><b>${esc(OS.title)}</b> — continue where you left off<div class="small muted">${Object.keys(OS.ans || {}).length}/${OS.qs.length} answered${OS.mode === 'exam' ? ' · the timer keeps running' : ' · your answers are saved'}</div></div><span class="spacer"></span><a class="btn" href="#test">Continue</a></div>` : '')(openSession())}

    <div class="dash mt">
      <div class="card c7">
        <div class="card-h">${ic('book')}<h3>Continue where you left off</h3></div>
        ${lu ? `<a class="continue" href="#unit-${lu.id}-learn-s${last.i}"><div class="unit-ico" style="background:${lu.color}">${lu.no}</div><div style="min-width:0;flex:1"><div class="small muted">Paper ${lu.paper} · Unit ${lu.no} · ${esc(lu.title)}</div><b style="font-size:16px">${last.i + 1}. ${lu.sections[last.i].h}</b><div class="progress mt" style="margin-top:8px"><span style="width:${unitProgress(lu).p}%"></span></div><div class="small muted" style="margin-top:4px">${unitProgress(lu).d}/${unitProgress(lu).n} sections done in this unit</div></div>${ic('right')}</a>`
        : `<div class="continue"><div class="unit-ico" style="background:var(--primary)">1</div><div><b>Start with Paper 1 · Teaching Aptitude</b><div class="small muted">The most predictable unit. About 5 questions every paper.</div></div><span class="spacer"></span><a class="btn sm" href="#unit-p1u1-learn">Start</a></div>`}
      </div>
      <div class="card c5">
        <div class="card-h">${ic('target')}<h3>Today's goal</h3><span class="spacer"></span><a class="small" href="#settings">Edit</a></div>
        <div class="goal-row"><div class="ico">${ic('book', 'sm')}</div><div><div class="small"><b>${Math.min(L.s, S.goal.s)}</b> / ${S.goal.s} sections read</div><div class="progress"><span style="width:${pct(Math.min(L.s, S.goal.s), S.goal.s)}%"></span></div></div>${L.s >= S.goal.s ? ic('check') : ''}</div>
        <div class="goal-row"><div class="ico">${ic('target', 'sm')}</div><div><div class="small"><b>${Math.min(L.q, S.goal.q)}</b> / ${S.goal.q} questions answered</div><div class="progress"><span style="width:${pct(Math.min(L.q, S.goal.q), S.goal.q)}%"></span></div></div>${L.q >= S.goal.q ? ic('check') : ''}</div>
        <p class="small muted" style="margin:6px 0 0">${L.s >= S.goal.s && L.q >= S.goal.q ? '🎉 Goal complete. Anything more is bonus XP.' : 'Read sections and solve questions to fill the bars.'}</p>
      </div>

      <div class="card c7">
        <div class="card-h">${ic('calendar')}<h3>Today · ${td.title}</h3><span class="spacer"></span><a class="small" href="#plan">Full plan</a></div>
        <div>${td.tasks.map((t, i) => `<label class="check-row"><input type="checkbox" data-plan="${td.key}:${i}" ${S.plan[td.key + ':' + i] ? 'checked' : ''}><span>${t[0]} ${t[1] ? `<a href="#${t[1]}">open →</a>` : ''}</span></label>`).join('')}</div>
      </div>
      <div class="card c5">
        <div class="card-h">${ic('flame')}<h3>Streak & level</h3></div>
        <div class="row" style="gap:18px;margin-bottom:12px">
          <div><div style="font-family:var(--f-display);font-size:30px;font-weight:800;line-height:1">${streakNow()}</div><div class="small muted">day streak</div></div>
          <div style="flex:1;min-width:150px"><div class="row small" style="gap:6px"><b>Level ${st.lvl} · ${LVL_NAMES[Math.min(st.lvl - 1, 9)]}</b><span class="spacer"></span><span class="muted">${st.xp} XP</span></div><div class="xp-bar" style="margin-top:6px"><span style="width:${pct(st.xp - st.lo, st.hi - st.lo)}%"></span></div></div>
        </div>
        ${heatCal()}
        <div class="small muted" style="margin-top:6px">Last 18 weeks of study. Darker = more done.</div>
      </div>

      <div class="card c7">
        <div class="card-h">${ic('chart')}<h3>Your progress</h3></div>
        <div class="rings">
          <div class="ring-item">${ring(p1, 84, 9, '#4f46e5', p1 + '%')}<div><h4>Paper 1</h4><div class="small muted">notes read</div></div></div>
          <div class="ring-item">${ring(p2, 84, 9, '#7c3aed', p2 + '%')}<div><h4>Paper 2</h4><div class="small muted">notes read</div></div></div>
          <div class="ring-item">${ring(pct(st.answered, QS.length), 84, 9, '#f59e0b', pct(st.answered, QS.length) + '%')}<div><h4>PYQs</h4><div class="small muted">${st.answered}/${QS.length} seen</div></div></div>
        </div>
        <div class="grid g2 mt" style="gap:6px 18px">${UNITS.map(u => { const pr = unitProgress(u); return `<a href="#unit-${u.id}" class="small" style="display:grid;grid-template-columns:52px minmax(0,1fr) 34px;gap:8px;align-items:center;color:var(--text)"><span class="muted">P${u.paper}·U${u.no}</span><div class="progress" title="${esc(u.title)}"><span style="width:${pr.p}%;background:${u.color}"></span></div><span class="muted" style="text-align:right">${pr.p}%</span></a>`; }).join('')}</div>
      </div>
      <div class="card c5">
        <div class="card-h">${ic('bulb')}<h3>Focus next</h3></div>
        ${weak.length ? weak.map(w => `<a class="weak-item" href="#unit-${w.u.id}"><div class="unit-ico" style="background:${w.u.color}">${w.u.no}</div><div style="min-width:0;flex:1"><b class="small" style="display:block">P${w.u.paper} · ${esc(w.u.title)}</b><span class="small muted">${w.why === 'acc' ? `${w.acc}% accuracy on ${w.a} PYQs · revise & retry` : `${w.p}% read · not started yet`}</span></div>${w.why === 'acc' ? '<span class="pill r">weak</span>' : '<span class="pill">new</span>'}</a>`).join('') : '<div class="empty" style="padding:20px"><div class="em">🌟</div>No weak spots yet. Keep going!</div>'}
        <p class="small muted" style="margin:8px 0 0">Based on your answers. Smart practice mixes these with your past mistakes.</p>
      </div>
    </div>

    <div class="sect-h"><h2>Quick actions</h2></div>
    <div class="qa-grid">
      ${[['smart', 'sparkles', '#7c3aed', 'Smart practice', '20 Qs from weak units, mistakes & unseen'], ['#flash', 'layers', '#0d8277', 'Flashcards', due ? due + ' cards due for review' : 'Spaced-repetition recall'], ['#mocks', 'timer', '#4f46e5', 'Mock tests', st.mocks + '/6 mocks taken'], ['#saved', 'bookmark', '#d43d52', 'My mistakes', Object.keys(S.wrong).length + ' questions to retry'],
        ['#trends', 'chart', '#2563eb', 'Trends', 'What UGC asks most'], ['#revise', 'zap', '#c97a06', 'Quick revision', 'All tricks & one-liners'], ['#guide', 'compass', '#0b7285', 'How to qualify', 'Strategy for first-timers'], ['palette', 'search', '#5f3dc4', 'Search', 'Ctrl/⌘ K anywhere']]
        .map(([h, i, c, t, s]) => h.startsWith('#') ? `<a class="qa" href="${h}"><span class="qi" style="background:${c}">${ic(i)}</span><b>${t}</b><small>${s}</small></a>` : `<button class="qa" data-qa="${h}"><span class="qi" style="background:${c}">${ic(i)}</span><b>${t}</b><small>${s}</small></button>`).join('')}
    </div>

    <div class="dash mt2">
      <div class="card c7">
        <div class="card-h">${ic('trophy')}<h3>Badges</h3><span class="spacer"></span><span class="small muted">${badges(st).filter(b => b[2]).length}/${badges(st).length} earned</span></div>
        <div class="badges">${badges(st).map(b => `<div class="badge ${b[2] ? 'on' : ''}" title="${b[2] ? 'Earned' : 'Locked'}"><span class="em">${b[0]}</span>${b[1]}</div>`).join('')}</div>
      </div>
      <div class="card c5">
        <div class="card-h">${ic('list')}<h3>Exam pattern</h3></div>
        <table class="content" style="width:100%;border-collapse:collapse;font-size:14px;display:table">
          <tr><th style="padding:6px 8px">Paper</th><th style="padding:6px 8px">Qs</th><th style="padding:6px 8px">Marks</th></tr>
          <tr><td>Paper 1 (General)</td><td>50</td><td>100</td></tr>
          <tr><td>Paper 2 (Commerce)</td><td>100</td><td>200</td></tr>
          <tr><td><b>Total</b></td><td><b>150 · 3 h</b></td><td><b>300</b></td></tr>
        </table>
        <p class="small muted">2 marks per correct answer, no negative marking. Attempt every question.</p>
        <div class="row"><label class="small muted" for="examDate">My exam date</label><input class="input" type="date" id="examDate" value="${S.exam}"></div>
        <p class="quote mt small muted">“${quotes[new Date().getDate() % quotes.length]}”</p>
      </div>
    </div>`;
    $$('[data-plan]', view).forEach(cb => cb.onchange = () => { S.plan[cb.dataset.plan] = cb.checked; save(); touchStreak(); if (cb.checked) toast('Task done ✓'); });
    $('#examDate').onchange = e => { if (e.target.value) { S.exam = e.target.value; save(); render(); } };
    $('#smartGo').onclick = smartPractice;
    $$('[data-qa]', view).forEach(b => b.onclick = () => b.dataset.qa === 'smart' ? smartPractice() : openPalette());
    if (!S.onboarded) setTimeout(tour, 350);
  };

  /* ---------- ONBOARDING TOUR ---------- */
  function tour() {
    if (MODAL || location.hash.slice(1).split('-')[0] !== 'home' && location.hash) return;
    let step = 0;
    const steps = [
      () => `<div class="tour-art">${ic('sparkles')}</div><h2>Welcome to your NET study room</h2><p class="muted">Everything for UGC NET Commerce in one place: simple notes with audio, memory tricks, ${QS.length.toLocaleString()} real PYQs with solutions, timed mocks and a 10-day plan.</p><p class="muted">Your progress is saved on this device only.</p>`,
      () => `<div class="tour-art">${ic('book')}</div><h2>How to study each unit</h2><div class="flow"><div>Learn<small>notes + audio</small></div><div>Tricks<small>lock it in</small></div><div>PYQs<small>practise</small></div><div>Mocks<small>timed</small></div></div><p class="muted small">Tip: press <kbd>Ctrl</kbd> <kbd>K</kbd> (or <kbd>/</kbd>) anywhere to search, and <kbd>?</kbd> for all shortcuts.</p>`,
      () => `<div class="tour-art">${ic('target')}</div><h2>Set your target</h2><div class="field"><label for="tExam">Exam date</label><input class="input" type="date" id="tExam" value="${S.exam}"></div><div class="grid g2" style="gap:12px"><div class="field"><label for="tGs">Sections per day</label><input class="input" type="number" min="1" max="30" id="tGs" value="${S.goal.s}"></div><div class="field"><label for="tGq">Questions per day</label><input class="input" type="number" min="5" max="300" step="5" id="tGq" value="${S.goal.q}"></div></div>`
    ];
    function paint() {
      const m = openModal(`${steps[step]()}<div class="tour-dots">${steps.map((s, i) => `<i class="${i === step ? 'on' : ''}"></i>`).join('')}</div><div class="row"><button class="btn ghost" id="tSkip">${step ? 'Back' : 'Skip'}</button><span class="spacer"></span><button class="btn grad" id="tNext">${step === steps.length - 1 ? "Let's start" : 'Next'} ${ic('right', 'sm')}</button></div>`, { label: 'Welcome tour', onClose: () => { S.onboarded = 1; save(); } });
      $('#tSkip', m).onclick = () => { if (step) { step--; MODAL.onClose = null; paint(); } else closeModal(); };
      $('#tNext').onclick = () => {
        if (step === steps.length - 1) { const e = $('#tExam').value; if (e) S.exam = e; S.goal = { s: Math.max(1, Math.min(30, +$('#tGs').value || 3)), q: Math.max(5, Math.min(300, +$('#tGq').value || 25)) }; save(); closeModal(); render(); toast('All set. Happy studying!'); return; }
        step++; MODAL.onClose = null; paint();
      };
    }
    paint();
  }

  /* ---------- GUIDE ---------- */
  routes.guide = function () {
    view.innerHTML = `
    <section class="hero slim"><div class="eyebrow">Strategy</div><h1 class="mt" style="margin-top:6px">How to qualify in 10 days</h1><p>A clear, honest strategy for a first-time candidate. Read this once, then follow the daily plan.</p></section>
    <div class="content mt">
      <div class="sec">
        <h2>1. Know the target</h2>
        <p>NET has <b>no negative marking</b>. Every question you leave blank is a sure zero, so attempt all 150. To qualify you must first clear the minimum marks (General: 40% in both papers combined; OBC/SC/ST/PwD: 35%), then fall within the top cut-off. For Commerce, Assistant Professor cut-offs for General candidates usually fall around <span class="hl">55–60% (165–180 out of 300)</span>, and are lower for reserved categories.</p>
        <div class="mini-grid">
          <div><b>Paper 1 target</b>35+ of 50 correct (70+ marks). Paper 1 is the easier place to score high.</div>
          <div><b>Paper 2 target</b>58+ of 100 correct (116+ marks). Most marks come from finance, accounts, tax, law and marketing.</div>
          <div><b>Total target</b>≈ 190/300 is a safe JRF/AP zone; 170+ is a good qualifying aim.</div>
        </div>
      </div>
      <div class="sec">
        <h2>2. Where the marks come from</h2>
        <p>Paper 1 gives roughly 5 questions per unit. Teaching Aptitude, Research Aptitude, Logical Reasoning, DI and Comprehension (25 questions) are the easy, predictable half. Paper 2 is spread across all 10 units, and each unit gets about 8–12 questions per paper (see <a href="#trends">Trends & weightage</a>, counted from the ${CYCLES[2].length} real Commerce papers in this app).</p>
        <div class="box tip"><b>Rule of thumb</b><p>In 10 days you cannot master everything. Aim for the <b>high-yield facts</b> each unit repeats: formulas, sections, years, authors, "match the list" pairs and sequences. The notes mark these with a <span class="hy">High-yield</span> tag, and each section shows how often UGC has asked it.</p></div>
      </div>
      <div class="sec">
        <h2>3. How to use this website</h2>
        <div class="flow"><div>Read the unit notes<small>simple language, one pass</small></div><div>Memory tricks tab<small>lock in lists & sequences</small></div><div>Flashcards<small>2-minute recall</small></div><div>Unit PYQs<small>practice with solutions</small></div><div>Mistakes list<small>re-try until correct</small></div></div>
        <ul>
          <li><b>Mark each section done</b> after reading; your progress shows on the dashboard.</li>
          <li><b>Practice mode</b> shows the answer and solution immediately. Use it while learning.</li>
          <li><b>Exam mode</b> (mocks and full papers) is timed and shows solutions only after you submit.</li>
          <li>Wrong answers are saved automatically to <a href="#saved">Bookmarks & Mistakes</a>. <b>Smart practice</b> mixes them with your weak units.</li>
          <li>Flashcards use <b>spaced repetition</b>: cards you know come back after 1, 3, 7, 16 and 35 days.</li>
        </ul>
      </div>
      <div class="sec">
        <h2>4. Exam-day technique</h2>
        <ul>
          <li>Start with Paper 1 (about 50 minutes), then Paper 2 (about 2 hours). Keep 10 minutes to review.</li>
          <li>Do <b>Comprehension and DI first</b> within Paper 1. They are 10 almost-sure questions.</li>
          <li>For "Match the list" and "Arrange the sequence" questions, find the <b>one pair you are sure of</b> and eliminate options. Usually only one option survives.</li>
          <li>For Assertion–Reason, first judge A and R separately as true or false, then ask "does R explain A?".</li>
          <li>Never leave a question blank. With no negative marking, a guess can only help.</li>
        </ul>
      </div>
      <div class="sec">
        <h2>5. About the questions in this app</h2>
        <p>${NOFFICIAL.toLocaleString()} questions are <b>genuine previous-year questions</b> from official UGC NET papers (Paper 1: ${CYCLES[1].join(', ')}; Commerce: ${CYCLES[2].join(', ')}). Answers follow the published answer keys. Where a textbook disagrees with a key, the solution says so clearly. ${QS.length - NOFFICIAL ? `A further ${QS.length - NOFFICIAL} questions are <b>memory-based</b> (recalled by candidates) and are clearly labelled as unofficial.` : ''}</p>
        <p class="small muted">Source of papers and keys: Human Peritus' published compilations of NTA papers (humanperitus.in). Cross-check with the official NTA portal: ugcnet.nta.nic.in.</p>
      </div>
    </div>`;
  };

  /* ---------- TRENDS ---------- */
  routes.trends = function () {
    function table(p) {
      const cyc = CYCLES[p];
      const rows = []; let max = 1;
      for (let u = 1; u <= 10; u++) {
        const r = cyc.map(c => QS.filter(q => q.p === p && q.u === u && q.c === c).length);
        r.forEach(x => max = Math.max(max, x)); rows.push(r);
      }
      const totals = rows.map(r => r.reduce((a, b) => a + b, 0));
      const all = totals.reduce((a, b) => a + b, 0);
      const order = totals.map((t, i) => [t, i]).sort((a, b) => b[0] - a[0]);
      return `
      <div class="card">
        <h3>Paper ${p}: questions per unit in each real paper</h3>
        <p class="small muted">Counted from the ${cyc.length} papers in this app, after tagging every question to its syllabus unit. Darker cells mean more questions.</p>
        <div class="scroll-x"><table class="heat"><tr><th>Unit</th>${cyc.map(c => `<th>${c}</th>`).join('')}<th>Avg / paper</th></tr>
        ${rows.map((r, i) => `<tr><td><a href="#unit-p${p}u${i + 1}">${i + 1}. ${uname(p, i + 1)}</a></td>${r.map(x => `<td style="background:color-mix(in srgb, var(--primary) ${Math.round(x / max * 70)}%, transparent);${x / max > .55 ? 'color:#fff;' : ''}">${x}</td>`).join('')}<td><b>${(totals[i] / cyc.length).toFixed(1)}</b></td></tr>`).join('')}
        </table></div>
        <h4 class="mt">Share of all Paper ${p} PYQs</h4>
        <div class="bars">${order.map(([t, i]) => `<div class="b"><span>${uname(p, i + 1)}</span><div class="t"><span style="width:${pct(t, order[0][0])}%"></span></div><b>${pct(t, all)}%</b></div>`).join('')}</div>
      </div>`;
    }
    const topics = [
      ['Match the List (pairs)', /Match\s+(the\s+)?List/i], ['Arrange in sequence / order', /Arrange|sequence|chronolog|ascending|descending/i], ['Assertion–Reason', /Assertion/i], ['Statement I / II', /Statement\s*I\b/i],
      ['Ind AS / Accounting Standards', /Ind AS|AS-\d|Accounting Standard/i], ['TDS / Section 194', /194|TDS|Tax Deducted/i], ['Capital budgeting (NPV, IRR, payback, PI)', /NPV|IRR|Pay\s*back|Profitability Index|capital budgeting/i], ['Leverage & cost of capital', /leverage|cost of capital|cost of (debt|equity)|WACC/i],
      ['WTO / GATT / trade blocs', /WTO|GATT|NAFTA|ASEAN|SAARC|SAFTA|Bretton/i], ['FDI / BoP / exchange rate', /FDI|Balance of Payment|BoP|exchange rate|Nostro|Vostro/i], ['Contract Act / Sale of Goods / NI Act', /Contract|Sale[s]? of Goods|Negotiable|cheque|promissory|bill of exchange/i], ['Companies Act / LLP', /Companies Act|LLP|Limited Liability Partnership|incorporation/i],
      ['RBI / SEBI / banks & committees', /RBI|Reserve Bank|SEBI|NABARD|SIDBI|Committee|EXIM|RRB/i], ['Motivation, leadership, OB', /Maslow|Herzberg|Alderfer|motivat|leader|conflict|Tuckman|personality/i], ['Marketing: PLC, pricing, buying', /Product Life Cycle|PLC|pric|consumer|adoption|segment/i], ['Statistics: tests, correlation, distribution', /test|correlation|regression|normal|Poisson|skew|deviation|probabil/i],
      ['Teaching: Bloom, assessment, learning', /Bloom|assessment|evaluation|learner|teaching|metacognit|domain/i], ['Research: sampling, design, ethics', /sampling|research design|hypothes|validity|qualitative|quantitative/i], ['Logic: syllogism, square of opposition, Nyaya', /syllogism|fallac|square of opposition|equivalent|Ny[aā]ya|contrapos|propositions?/i], ['NEP 2020 & higher-education history', /NEP|National Education Policy|Commission|university|SWAYAM|UGC/i]
    ];
    const txt = QS.map(q => strip(q.q + ' ' + q.o.join(' ')));
    const tcount = re => txt.filter(t => re.test(t)).length;
    view.innerHTML = `
    <section class="hero slim"><div class="eyebrow">Analysis</div><h1 class="mt" style="margin-top:6px">Trends & weightage</h1><p>Counted from the genuine PYQs in this app: ${CYCLES[2].length} Commerce papers (${CYCLES[2][0].slice(-4)}–${CYCLES[2][CYCLES[2].length - 1].slice(-4)}) and ${CYCLES[1].length} Paper 1 papers (${CYCLES[1][0].slice(-4)}–${CYCLES[1][CYCLES[1].length - 1].slice(-4)}). Use it to decide what to read first.</p></section>
    <div class="grid mt">${table(2)}${table(1)}
      <div class="card">
        <h3>What UGC keeps asking: question formats and favourite topics</h3>
        <p class="small muted">Number of PYQs (across all ${NPAPERS} papers) that match each pattern or topic.</p>
        <div class="bars">${topics.map(([t, re]) => [t, tcount(re)]).sort((a, b) => b[1] - a[1]).map(([t, n], i, arr) => `<div class="b"><span>${t}</span><div class="t"><span style="width:${pct(n, arr[0][1])}%"></span></div><b>${n}</b></div>`).join('')}</div>
        <div class="box pyq mt"><b>What this tells you</b><ul>
          <li>Since 2023 about half of every paper is <b>Match / Arrange / Assertion–Reason / Statement</b> questions. Learn <b>lists, pairs, years and sequences</b>, not only definitions.</li>
          <li>Commerce questions are spread over all 10 units (about 8–12 per unit per paper). Banking & FIs, IB, Marketing and Tax come out on top once case-study passages are counted.</li>
          <li>Each Paper 2 since 2023 ends with <b>two passages (10 questions)</b> on banking, finance, HR, law or marketing. They are easy marks if you read carefully.</li>
          <li>Paper 1 always has <b>5 DI + 5 comprehension</b> questions, plus about 5 from each other unit.</li>
        </ul></div>
      </div>
    </div>`;
  };

  /* ---------- PAPER / LEARN HUB (unit list) ---------- */
  function unitCards(p) {
    return `<div class="grid g3">${UNITS.filter(u => u.paper === p).map(u => {
      const pr = unitProgress(u); const n = unitQs(u.id).length; const best = S.results['unit-' + u.id];
      return `<a class="card unit-card" href="#unit-${u.id}">
        <div class="row" style="flex-wrap:nowrap"><div class="unit-ico" style="background:${u.color}">${u.no}</div><div style="min-width:0"><div class="num">Unit ${u.no} · <span class="weight-tag">${u.weight || ''}</span></div><h3>${u.title}</h3></div></div>
        <div class="small muted">${u.tagline || ''}</div>
        <div class="progress"><span style="width:${pr.p}%;background:${u.color}"></span></div>
        <div class="row small muted"><span>${pr.d}/${pr.n} sections${pr.p === 100 ? ' ✓' : ''}</span><span class="spacer"></span><span>${n} PYQs${best ? ' · best ' + best.pct + '%' : ''}</span></div>
      </a>`;
    }).join('')}</div>`;
  }
  routes.paper = function (r) {
    const p = +r[0] === 2 ? 2 : 1;
    view.innerHTML = `
    <section class="hero slim"><div class="pill">Paper ${p}</div><h1 class="mt" style="margin-top:10px">${p === 1 ? 'Paper 1 · Teaching & Research Aptitude' : 'Paper 2 · Commerce'}</h1>
    <p>${p === 1 ? 'Ten units, about 5 questions each. Scoring here is the fastest way to qualify.' : 'Ten units covering the full Commerce syllabus. Each unit has simple notes, diagrams, tricks, flashcards and its own PYQs.'}</p>
    <div class="row mt"><div class="progress" style="flex:1;max-width:360px;background:rgba(255,255,255,.22)"><span style="width:${paperProgress(p)}%;background:#fff"></span></div><b>${paperProgress(p)}% read</b></div></section>
    <div class="mt">${unitCards(p)}</div>`;
  };
  routes.learn = function () {
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Learn</div><h1 class="mt" style="margin-top:6px">Pick a unit</h1><p>Notes with audio, memory tricks, flashcards and PYQs for all 20 units.</p></section>
      <div class="sect-h"><h2>Paper 1 · General</h2><span class="muted small">${paperProgress(1)}% read</span></div>${unitCards(1)}
      <div class="sect-h"><h2>Paper 2 · Commerce</h2><span class="muted small">${paperProgress(2)}% read</span></div>${unitCards(2)}`;
  };

  /* ---------- UNIT ---------- */
  routes.unit = function (r) {
    const u = UBY[r[0]]; if (!u) return go('home');
    const tab = ['learn', 'tricks', 'cards', 'pyq'].includes(r[1]) ? r[1] : 'learn';
    if (r[2] && /^s\d+$/.test(r[2])) PENDING_SEC = +r[2].slice(1);
    const qs = unitQs(u.id); const pr = unitProgress(u);
    view.innerHTML = `
    <section class="unit-head" style="background-color:${u.color}">
      <div class="row"><a href="#paper-${u.paper}" class="small" style="display:inline-flex;align-items:center;gap:4px">${ic('left', 'sm')} Paper ${u.paper}</a><span class="spacer"></span><span class="pill">${u.weight || ''}</span><span class="pill">${qs.length} PYQs</span></div>
      <h1>Unit ${u.no}: ${u.title}</h1><p>${u.tagline || ''}</p>
      <div class="row" style="gap:12px"><div class="progress" style="flex:1"><span style="width:${pr.p}%"></span></div><span class="small"><b>${pr.d}/${pr.n}</b> sections done</span></div>
    </section>
    <div class="tabs" role="tablist" aria-label="Unit sections">
      ${[['learn', 'Learn', 'book'], ['tricks', 'Tricks & strategy', 'bulb'], ['cards', 'Flashcards', 'layers'], ['pyq', 'PYQs + solutions', 'target']].map(([k, l, i]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-tab="${k}">${ic(i, 'sm')}${l}</button>`).join('')}
    </div>
    <div id="tabBody"></div>`;
    $$('[data-tab]', view).forEach(b => b.onclick = () => go('unit-' + u.id + '-' + b.dataset.tab));
    const body = $('#tabBody');
    if (tab === 'learn') unitLearn(u, body);
    else if (tab === 'tricks') unitTricks(u, body);
    else if (tab === 'cards') flashDeck(body, u.flash.map(f => ({ q: f[0], a: f[1], id: u.id + ':' + f[0] })), u.title);
    else unitPyq(u, body);
  };
  function videoButtons(k) {
    const list = (window.VIDEOS || {})[k]; if (!list || !list.length) return '';
    const fmt = t => { const h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
    return `<div class="vid-btns">${list.map(v => `<a class="vid-btn" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.v}&t=${v.t}s" title="${(v.n || '').replace(/"/g, '&quot;')}"><span class="vid-ic">▶</span><span><b>Watch this concept</b><small>${v.by ? v.by.replace(/</g, '&lt;') + ' · ' : ''}starts at ${fmt(v.t)}</small></span></a>`).join('')}</div>`;
  }
  function extraBlock(k) {
    const x = (window.EXTRA || {})[k]; if (!x) return '';
    const ex = x.ex || [], w = x.w || [];
    return (ex.length ? `<div class="box daily"><b>🏠 Everyday example${ex.length > 1 ? 's' : ''}</b>${ex.map(e => `<div class="daily-item"><h5>${e[0]}</h5><p>${e[1]}</p></div>`).join('')}</div>` : '')
      + (w.length ? `<div class="box words"><b>📖 Difficult words, made simple</b><dl>${w.map(w => `<div><dt>${w[0]}</dt><dd>${w[1]}</dd></div>`).join('')}</dl></div>` : '');
  }
  function setFs(v) { S.fs = Math.max(13, Math.min(22, v)); document.documentElement.style.setProperty('--read-fs', S.fs + 'px'); save(); }
  function unitLearn(u, body) {
    const secs = u.sections; const n = secs.length;
    const rts = secs.map(s => readMins(s.html || '')); const totalRt = rts.reduce((a, b) => a + b, 0);
    const F = secs.map((s, i) => secFreq(u, i));
    body.innerHTML = `<div class="learn-wrap"><nav class="toc" aria-label="Sections in this unit"><div class="toc-h"><span>Sections</span><span id="tocCount">${unitProgress(u).d}/${n}</span></div>${secs.map((s, i) => `<a href="#unit-${u.id}-learn-s${i}" data-go="${i}" class="${S.done[u.id + ':' + i] ? 'done' : ''}">${s.h}${F[i].lvl === 3 ? ' 🔥' : ''}</a>`).join('')}</nav>
    <div>
    <div class="learn-bar">
      <div class="jump"><select id="jumpSel" aria-label="Jump to section">${secs.map((s, i) => `<option value="${i}">${S.done[u.id + ':' + i] ? '✓ ' : ''}${i + 1}. ${esc(strip(s.h))}${F[i].lvl === 3 ? ' 🔥' : ''}</option>`).join('')}</select></div>
      <span class="pill">${ic('clock', 'sm')} ~${totalRt} min read</span>
      <span class="spacer"></span>
      <div class="seg" role="group" aria-label="Text size"><button id="fsDown" aria-label="Smaller text">A−</button><button id="fsUp" aria-label="Larger text">A+</button></div>
      <button class="btn ghost sm" id="focusBtn" title="Focus mode (F)">${ic('focus', 'sm')} Focus</button>
    </div>
    ${(() => { const pat = secs.map((s, i) => s.pat ? i : -1).filter(i => i >= 0); if (!pat.length) return '';
      const order = secs.map((s, i) => i).filter(i => !secs[i].pat && F[i].ids.length).sort((a, b) => F[b].ids.length - F[a].ids.length).slice(0, 6);
      return `<div class="sec content" style="border-color:var(--primary)"><h2>⚡ Start here: how this unit is examined</h2>
        <p>These sections are built from <b>every past question</b> of this unit — orders/chronologies solved as ladders, match-the-list as ready pairs, numbers and true/false verdicts. Read them first, then the notes make sense in exam terms.</p>
        <div class="row" style="flex-wrap:wrap;gap:8px">${pat.map(i => `<a class="btn sm" href="#unit-${u.id}-learn-s${i}" data-go="${i}">${esc(strip(secs[i].h).replace(/\s*\(.*$/, '').replace(/:.*$/, ''))}</a>`).join('')}</div>
        ${order.length ? `<h3 style="margin-top:14px">Study order by PYQ frequency</h3><ol>${order.map(i => `<li><a href="#unit-${u.id}-learn-s${i}" data-go="${i}">${esc(strip(secs[i].h))}</a> <span class="small muted">· ${F[i].ids.length} PYQs</span></li>`).join('')}</ol>` : ''}
      </div>`; })()}
    ${u.intro ? `<div class="sec content"><h2>Why this unit matters</h2>${u.intro}</div>` : ''}
    ${secs.map((s, i) => { const k = u.id + ':' + i; const f = F[i]; const nx = secs[i + 1]; return `<article class="sec content ${S.done[k] ? 'is-done' : ''}" id="s${i}" data-i="${i}"><h2><span class="n">${i + 1}</span>${s.h}${s.hy ? '<span class="hy">High-yield</span>' : ''}${s.isNew ? '<span class="hy new">New: syllabus gap filled</span>' : ''}</h2>
      <div class="sec-meta"><div class="freq f${f.lvl}" title="Based on ${f.N} real papers in this app">${f.label}${f.k ? ` · in ${f.k} of ${f.N} papers (${f.ids.length} Q)` : (f.pat ? '' : ` · 0 of ${f.N} papers`)}</div><span class="rt">${ic('clock', 'sm')} ${rts[i]} min</span></div>
      ${window.audioButtons ? audioButtons(k, s.h) : ''}${videoButtons(k)}${s.html || ''}${extraBlock(k)}
      ${f.ids.length ? `<details class="sec-pyq" data-sp="${i}"><summary>📝 Real PYQs on this topic (${f.ids.length}) · ${f.cyc.join(', ')}</summary><div class="sp-body"></div></details>` : ''}
      <details class="note" data-note="${i}" ${S.notes[k] ? 'open' : ''}><summary>${ic('edit', 'sm')} My note ${S.notes[k] ? '<span class="pill p">saved</span>' : '<span class="small muted" style="font-weight:500">(private, saved on this device)</span>'}</summary><textarea aria-label="My note for ${esc(strip(s.h))}" placeholder="Write a mnemonic, a doubt, or a one-line summary…">${esc(S.notes[k] || '')}</textarea><span class="saved" hidden>Saved ✓</span></details>
      <div class="sec-foot"><button class="btn ${S.done[k] ? 'green' : 'outline'} sm" data-done="${i}" aria-pressed="${!!S.done[k]}">${S.done[k] ? '✓ Done' : 'Mark as done'}</button><span class="spacer"></span>
        ${nx ? `<button class="btn ghost sm" data-next="${i}">Next: ${esc(strip(nx.h)).slice(0, 38)}${strip(nx.h).length > 38 ? '…' : ''} ${ic('down', 'sm')}</button>` : `<a class="btn sm" href="#unit-${u.id}-tricks">Memory tricks ${ic('right', 'sm')}</a>`}</div></article>`; }).join('')}
    <div class="card row"><b>Finished reading?</b><span class="spacer"></span><a class="btn" href="#unit-${u.id}-tricks">Memory tricks →</a><a class="btn ghost" href="#unit-${u.id}-pyq">Solve PYQs →</a></div></div></div>`;
    document.body.dataset.page = 'learn';
    const goSec = (i, smooth) => { const el = document.getElementById('s' + i); if (el) el.scrollIntoView({ behavior: smooth && !reduceMotion() ? 'smooth' : 'auto' }); };
    $$('details.sec-pyq', body).forEach(d => d.addEventListener('toggle', () => {
      const b = d.querySelector('.sp-body'); if (!d.open || b.childElementCount) return;
      b.innerHTML = secFreq(u, +d.dataset.sp).ids.map(id => pyqCard(QBY[id])).join(''); bindPyqCards(b);
    }));
    $$('[data-go]', body).forEach(a => a.onclick = e => { e.preventDefault(); goSec(+a.dataset.go, true); });
    $('#jumpSel').onchange = e => goSec(+e.target.value, true);
    $$('[data-next]', body).forEach(b => b.onclick = () => goSec(+b.dataset.next + 1, true));
    $$('[data-done]', body).forEach(b => b.onclick = () => {
      const i = b.dataset.done; const k = u.id + ':' + i; S.done[k] = !S.done[k]; if (!S.done[k]) delete S.done[k]; save(); touchStreak();
      b.className = 'btn sm ' + (S.done[k] ? 'green' : 'outline'); b.textContent = S.done[k] ? '✓ Done' : 'Mark as done'; b.setAttribute('aria-pressed', !!S.done[k]);
      body.querySelector(`.toc [data-go="${i}"]`).classList.toggle('done', !!S.done[k]);
      document.getElementById('s' + i).classList.toggle('is-done', !!S.done[k]);
      const pr = unitProgress(u); $('#tocCount').textContent = pr.d + '/' + pr.n;
      const hp = view.querySelector('.unit-head .progress span'); if (hp) hp.style.width = pr.p + '%';
      const hs = view.querySelector('.unit-head .small b'); if (hs) hs.textContent = pr.d + '/' + pr.n;
      if (S.done[k]) { logAct('s'); toast(pr.p === 100 ? '🎉 Unit complete!' : 'Nice! +20 XP'); if (pr.p === 100) confetti(); }
      paintChrome();
    });
    $$('details.note', body).forEach(d => {
      const ta = d.querySelector('textarea'), ok = d.querySelector('.saved'); let h;
      ta.addEventListener('input', () => { clearTimeout(h); h = setTimeout(() => { const k = u.id + ':' + d.dataset.note; const v = ta.value.trim(); if (v) S.notes[k] = ta.value; else delete S.notes[k]; save(); ok.hidden = false; setTimeout(() => ok.hidden = true, 1200); }, 400); });
    });
    document.documentElement.style.setProperty('--read-fs', S.fs + 'px');
    $('#fsDown').onclick = () => setFs(S.fs - 1); $('#fsUp').onclick = () => setFs(S.fs + 1);
    $('#focusBtn').onclick = toggleFocus;
    // scroll-spy + reading progress + "continue where you left off"
    const arts = $$('article.sec', body); let cur = -1, saveH;
    function setCur(i) {
      if (i === cur || i < 0) return; cur = i;
      $$('.toc a', body).forEach(a => a.classList.toggle('cur', +a.dataset.go === i));
      const ta = body.querySelector(`.toc a[data-go="${i}"]`); const toc = body.querySelector('.toc');
      if (ta && toc && getComputedStyle(toc).display !== 'none') { const tr = ta.getBoundingClientRect(), cr = toc.getBoundingClientRect(); if (tr.top < cr.top || tr.bottom > cr.bottom) toc.scrollTop += tr.top - cr.top - 60; }
      $('#jumpSel').value = String(i);
      clearTimeout(saveH); saveH = setTimeout(() => { S.last = { u: u.id, i, t: Date.now() }; save(); }, 800);
    }
    function onScroll() {
      const y = window.scrollY, H = document.documentElement.scrollHeight - innerHeight;
      $('#readProg').style.transform = 'scaleX(' + (H > 0 ? Math.min(1, y / H) : 0) + ')';
      const line = Math.min(innerHeight * 0.4, 260); let best = 0;
      for (let j = 0; j < arts.length; j++) { if (arts[j].getBoundingClientRect().top <= line) best = j; else break; }
      setCur(best);
    }
    let raf = 0; const sc = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); };
    window.addEventListener('scroll', sc, { passive: true });
    CLEAN.push(() => { window.removeEventListener('scroll', sc); delete document.body.dataset.page; clearTimeout(saveH); });
    LEARN = { next: () => goSec(Math.min(n - 1, Math.max(cur, 0) + 1), true), prev: () => goSec(Math.max(0, cur - 1), true) };
    CLEAN.push(() => { LEARN = null; });
    if (PENDING_SEC != null) { const s = PENDING_SEC; PENDING_SEC = null; setTimeout(() => { goSec(s, false); onScroll(); }, 30); }
    else onScroll();
  }
  let LEARN = null;
  function toggleFocus() { const on = document.body.classList.toggle('focus'); if (on) toast('Focus mode · press Esc or F to exit'); }
  function unitTricks(u, body) {
    const cyc = CYCLES[u.paper];
    const counts = cyc.map(c => QS.filter(q => q.uid === u.id && q.c === c).length);
    const mx = Math.max(1, ...counts);
    body.innerHTML = `<div class="grid g2">
      <div class="card content"><h3 style="margin-top:0">How to prepare this unit</h3><ul>${u.strategy.map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div class="card content"><h3 style="margin-top:0">UGC's favourite areas (repeated in PYQs)</h3><ul>${u.favourites.map(s => `<li>${s}</li>`).join('')}</ul></div>
    </div>
    <div class="card mt"><h3>Questions from this unit in each real paper</h3>
      <div class="bars">${cyc.map((c, i) => `<div class="b"><span>${c}</span><div class="t"><span style="width:${pct(counts[i], mx)}%"></span></div><b>${counts[i]}</b></div>`).join('')}</div></div>
    <div class="sect-h"><h2>Memory tricks</h2><span class="muted small">${u.tricks.length} tricks</span></div>
    <div class="grid g2">${u.tricks.map(t => `<div class="box trick" style="margin:0"><b>${t[0]}</b><p>${t[1]}</p></div>`).join('') || '<div class="empty">No tricks for this unit yet.</div>'}</div>
    <div class="card row mt"><b>Ready to test yourself?</b><span class="spacer"></span><a class="btn ghost" href="#unit-${u.id}-cards">Flashcards</a><a class="btn" href="#unit-${u.id}-pyq">Solve PYQs →</a></div>`;
  }
  function pyqCard(q, i, opts) {
    opts = opts || {};
    const pass = q.pid && PY.passages[q.pid];
    return `<div class="q-card mb" data-qid="${q.id}">
      <div class="q-meta"><span class="pill a">PYQ · ${q.c}</span>${q.mb ? '<span class="pill r">Memory-based, unofficial</span>' : ''}<span class="pill">Paper ${q.p} · Q${q.n}</span><span class="pill p">${uname(q.p, q.u)}</span><span class="spacer"></span><button class="btn ghost sm" data-bm="${q.id}" aria-pressed="${!!S.bm[q.id]}">${S.bm[q.id] ? '★ Saved' : '☆ Save'}</button></div>
      ${pass ? `<details class="mb"><summary class="small" style="cursor:pointer;font-weight:700">Show passage / data</summary><div class="content small mt" style="max-height:360px;overflow:auto">${pass}</div></details>` : ''}
      <div class="q-text" style="white-space:pre-line">${i != null ? (i + 1) + '. ' : ''}${q.q}</div>
      ${q.o.map((o, k) => `<div class="opt ${opts.reveal && k === q.a ? 'right' : ''}" style="cursor:default"><span class="k">${k + 1}</span><span>${o}</span></div>`).join('')}
      ${opts.reveal ? `<div class="explain"><h4>Answer: (${q.a + 1}) ${q.o[q.a]}</h4><p style="margin:0">${q.e}</p></div>` : `<button class="btn outline sm mt" data-reveal="${q.id}">Show answer & solution</button>`}
    </div>`;
  }
  function bindPyqCards(root) {
    if (!root) return;
    $$('[data-reveal]', root).forEach(b => b.onclick = () => {
      const q = QBY[b.dataset.reveal]; const card = b.closest('.q-card');
      card.querySelectorAll('.opt')[q.a].classList.add('right');
      b.outerHTML = `<div class="explain"><h4>Answer: (${q.a + 1}) ${q.o[q.a]}</h4><p style="margin:0">${q.e}</p></div>`;
    });
    $$('[data-bm]', root).forEach(b => b.onclick = () => { const id = b.dataset.bm; if (S.bm[id]) delete S.bm[id]; else S.bm[id] = 1; save(); b.textContent = S.bm[id] ? '★ Saved' : '☆ Save'; b.setAttribute('aria-pressed', !!S.bm[id]); toast(S.bm[id] ? 'Saved to bookmarks' : 'Removed'); });
  }
  function unitPyq(u, body) {
    const qs = unitQs(u.id);
    const cyc = CYCLES[u.paper];
    const extra = [...new Set(qs.map(q => q.c))].filter(c => !cyc.includes(c));
    body.innerHTML = `<div class="card row mb"><div style="flex:1 1 260px"><b>${qs.length} PYQs</b> from this unit with detailed solutions.<div class="small muted">Read them like worked examples, or practise them with instant feedback.</div></div>
      <select id="cycSel" aria-label="Filter by exam cycle"><option value="">All cycles</option>${cyc.concat(extra).sort((x, y) => cycRank(y) - cycRank(x)).map(c => `<option>${c}</option>`).join('')}</select>
      <button class="btn" id="practiseBtn">Practise these →</button></div><div id="pyqList"></div><div id="pyqMore"></div>`;
    const list = $('#pyqList'); let arr = [], shown = 0;
    function more() { const nxt = arr.slice(shown, shown + 25); list.insertAdjacentHTML('beforeend', nxt.map((q, i) => pyqCard(q, shown + i)).join('')); bindPyqCards(list); shown += nxt.length; $('#pyqMore').innerHTML = shown < arr.length ? `<div style="text-align:center"><button class="btn outline" id="loadMore">Show more (${arr.length - shown} left)</button></div>` : ''; const lm = $('#loadMore'); if (lm) lm.onclick = more; }
    function paint() { const c = $('#cycSel').value; arr = qs.filter(q => !c || q.c === c); shown = 0; list.innerHTML = arr.length ? '' : '<div class="empty"><div class="em">🗂️</div>No questions in this cycle.</div>'; if (arr.length) more(); else $('#pyqMore').innerHTML = ''; }
    $('#cycSel').onchange = paint; paint();
    $('#practiseBtn').onclick = () => startTest({ key: 'unit-' + u.id, title: u.title + ' · PYQ practice', mode: 'practice', qs: qs.filter(q => !$('#cycSel').value || q.c === $('#cycSel').value).map(q => q.id) });
  }

  /* ---------- FLASHCARDS (Leitner spaced repetition + swipe) ---------- */
  let FC = null;
  function flashDeck(root, cards, title) {
    if (!cards.length) { root.innerHTML = '<div class="card empty"><div class="em">🃏</div><b>No flashcards here yet</b></div>'; return; }
    const t = today();
    const due = cards.filter(c => S.srs[c.id] && S.srs[c.id].due <= t);
    const fresh = cards.filter(c => !S.srs[c.id] && !S.known[c.id]);
    let deck = shuffle(due).concat(shuffle(fresh));
    const caughtUp = !deck.length;
    let i = 0, flips = 0;
    const knownN = () => cards.filter(c => S.known[c.id]).length;
    const boxOf = c => (S.srs[c.id] && S.srs[c.id].b) || 0;
    root.innerHTML = `<div class="card"><div class="row"><b>${esc(strip(title))}</b><span class="spacer"></span><span class="pill p">${due.length} due</span><span class="pill">${fresh.length} new</span><span class="small muted" id="fcCount"></span><button class="btn ghost sm" id="fcReset" title="Forget progress for this deck">${ic('refresh', 'sm')} Reset</button></div>
      <div id="fcBody"></div></div>`;
    const fb = $('#fcBody');
    function startAll() { deck = shuffle(cards); i = 0; build(); }
    function build() {
      if (caughtUp && deck.length === 0) {
        const next = cards.map(c => S.srs[c.id] && S.srs[c.id].due).filter(Boolean).sort()[0];
        fb.innerHTML = `<div class="empty"><div class="em">✅</div><b>All caught up!</b><p>${knownN()}/${cards.length} cards known. ${next ? 'Next review due on ' + next + '.' : ''}</p><button class="btn" id="fcAll">Review all ${cards.length} cards anyway</button></div>`;
        $('#fcAll').onclick = startAll; $('#fcCount').textContent = ''; return;
      }
      fb.innerHTML = `<div class="flash-stage mt" id="fcStage"><div class="flash" id="fc" tabindex="0" role="button" aria-label="Flashcard, press Space to flip"><div class="front"><small>Question · tap to flip</small><span id="fcQ"></span></div><div class="back"><small>Answer</small><span id="fcA"></span></div></div></div>
        <div class="row" style="justify-content:center;margin:12px 0"><div class="box-dots" id="fcBox" title="Memory box (1–5)"></div><span class="small muted" id="fcHint">Swipe right if you knew it, left for again</span></div>
        <div class="fc-actions"><button class="btn red" id="fcAgain">↺ Again</button><button class="btn ghost" id="fcFlip">Flip</button><button class="btn green" id="fcKnow">✓ I know it</button></div>`;
      const fc = $('#fc');
      const flip = () => { fc.classList.toggle('flip'); flips++; };
      fc.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
      $('#fcFlip').onclick = flip;
      function answer(know) {
        const c = deck[i]; if (!c) return;
        const s = S.srs[c.id] || { b: 0 };
        if (know) { s.b = Math.min(5, (s.b || 0) + 1); s.due = addDays(today(), INTERVALS[s.b]); S.known[c.id] = 1; logAct('c'); }
        else { s.b = 1; s.due = today(); delete S.known[c.id]; deck.push(c); }
        S.srs[c.id] = s; save(); touchStreak(); paintChrome();
        if (reduceMotion()) { i++; show(); return; }
        fc.classList.add(know ? 'out-r' : 'out-l');
        setTimeout(() => { fc.classList.remove('out-r', 'out-l', 'flip'); i++; show(); }, 220);
      }
      $('#fcKnow').onclick = () => answer(true); $('#fcAgain').onclick = () => answer(false);
      // swipe / tap
      let sx = null, sy = 0, dx = 0;
      fc.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; dx = 0; });
      fc.addEventListener('pointermove', e => { if (sx == null) return; dx = e.clientX - sx; if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - sy)) fc.style.transform = `translateX(${dx}px) rotate(${dx / 30}deg)${fc.classList.contains('flip') ? ' rotateY(180deg)' : ''}`; });
      const end = () => { if (sx == null) return; sx = null; fc.style.transform = ''; if (Math.abs(dx) > 80) answer(dx > 0); else if (Math.abs(dx) < 8) flip(); };
      fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', () => { sx = null; fc.style.transform = ''; });
      FC = { flip, answer };
      function show() {
        if (i >= deck.length) { FC = null; fb.innerHTML = `<div class="empty"><div class="em">🎉</div><b>Session complete!</b><p>${knownN()}/${cards.length} cards known. Known cards come back for review after 1, 3, 7, 16 and 35 days.</p><button class="btn ghost" id="fcAll">Review all cards</button></div>`; $('#fcAll').onclick = startAll; $('#fcCount').textContent = ''; confetti(40); paintChrome(); return; }
        $('#fcQ').innerHTML = deck[i].q; $('#fcA').innerHTML = deck[i].a;
        $('#fcBox').innerHTML = [1, 2, 3, 4, 5].map(b => `<i class="${b <= boxOf(deck[i]) ? 'on' : ''}"></i>`).join('');
        $('#fcCount').textContent = (i + 1) + ' / ' + deck.length + ' · known ' + knownN() + '/' + cards.length;
      }
      show();
    }
    $('#fcReset').onclick = () => { if (!confirm('Reset progress for these ' + cards.length + ' cards?')) return; cards.forEach(c => { delete S.known[c.id]; delete S.srs[c.id]; }); save(); paintChrome(); flashDeck(root, cards, title); };
    CLEAN.push(() => { FC = null; });
    build();
  }
  routes.flash = function () {
    const due = dueCount();
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Recall</div><h1 class="mt" style="margin-top:6px">Flashcards</h1><p>Flip, then be honest: "I know it" or "Again". Cards you know come back later (spaced repetition), so you review only what is due. Swipe on phones; on a keyboard use Space, ← and →.</p></section>
    <div class="card mt row"><label for="fsel"><b>Deck</b></label><select id="fsel" style="flex:1;min-width:0"><option value="due">⏰ Due for review today (${due})</option><option value="all1">All Paper 1</option><option value="all2">All Paper 2</option>${UNITS.map(u => `<option value="${u.id}">P${u.paper} · U${u.no} ${esc(u.title)}</option>`).join('')}</select></div><div id="fdeck" class="mt"></div>`;
    const sel = $('#fsel'); if (!due) sel.value = 'all1';
    function load() {
      const v = sel.value; let cards;
      if (v === 'due') { const t = today(); cards = allCards().filter(c => S.srs[c.id] && S.srs[c.id].due <= t); }
      else cards = (v.startsWith('all') ? UNITS.filter(u => u.paper === +v[3]) : [UBY[v]]).flatMap(u => u.flash.map(f => ({ q: f[0], a: f[1], id: u.id + ':' + f[0] })));
      if (v === 'due' && !cards.length) { $('#fdeck').innerHTML = '<div class="card empty"><div class="em">✅</div><b>Nothing due today</b><p>Pick a deck above to learn new cards.</p></div>'; return; }
      flashDeck($('#fdeck'), cards, sel.selectedOptions[0].text);
    }
    sel.onchange = load; load();
  };

  /* ---------- QUICK REVISION ---------- */
  routes.revise = function () {
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Last 48 hours</div><h1 class="mt" style="margin-top:6px">Quick revision</h1><p>Every memory trick and one-liner in one place.</p></section>
    <div class="card mt row"><label for="rsel"><b>Show</b></label><select id="rsel"><option value="1">Paper 1</option><option value="2">Paper 2</option></select><span class="spacer"></span><select id="ru" aria-label="Unit"><option value="">All units</option></select></div><div id="rbody" class="mt"></div>`;
    function paint() {
      const p = +$('#rsel').value; const us = UNITS.filter(u => u.paper === p);
      const ru = $('#ru'); const keep = ru.value; ru.innerHTML = '<option value="">All units</option>' + us.map(u => `<option value="${u.id}">U${u.no} ${esc(u.title)}</option>`).join(''); if (us.some(u => u.id === keep)) ru.value = keep;
      $('#rbody').innerHTML = us.filter(u => !ru.value || u.id === ru.value).map(u => `<div class="sec content"><h2><span class="n">U${u.no}</span>${u.title}</h2>
        <div class="grid g2">${u.tricks.map(t => `<div class="box trick" style="margin:0"><b>${t[0]}</b><p>${t[1]}</p></div>`).join('')}</div>
        <h3>One-liners</h3><table><tbody>${u.flash.map(f => `<tr><td style="width:45%"><b>${f[0]}</b></td><td>${f[1]}</td></tr>`).join('')}</tbody></table></div>`).join('');
    }
    $('#rsel').onchange = () => { $('#ru').value = ''; paint(); }; $('#ru').onchange = paint; paint();
  };

  /* ---------- PRACTICE LIST ---------- */
  function smartPractice() {
    const pool = QS.filter(q => !q.pid);
    const wr = shuffle(Object.keys(S.wrong).filter(id => QBY[id] && !QBY[id].pid)).slice(0, 8);
    const weak = weakUnits(3).map(w => w.u.id);
    const unseenWeak = shuffle(pool.filter(q => weak.includes(q.uid) && !S.answered[q.id])).slice(0, 8).map(q => q.id);
    const set = new Set(wr.concat(unseenWeak));
    shuffle(pool.filter(q => !S.answered[q.id])).some(q => { if (set.size >= 20) return true; set.add(q.id); });
    shuffle(pool).some(q => { if (set.size >= 20) return true; set.add(q.id); });
    startTest({ key: 'smart', title: 'Smart practice', mode: 'practice', qs: shuffle([...set]) });
  }
  routes.practice = function () {
    const acc = unitAcc();
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Practice</div><h1 class="mt" style="margin-top:6px">PYQ practice</h1><p>Every question is a real previous-year question. In practice mode you see the correct answer and its solution as soon as you choose an option.</p>
      <div class="row mt"><button class="btn" id="smart">${ic('sparkles', 'sm')} Smart 20</button><button class="btn ghost" id="rand20">Quick 20 (mixed)</button><button class="btn ghost" id="rand20p1">Quick 20 · Paper 1</button><button class="btn ghost" id="rand20p2">Quick 20 · Paper 2</button></div>
      <p class="small" style="margin:12px 0 0">Smart 20 mixes your past mistakes, unseen questions from your weakest units and fresh ones.</p></section>
    ${[1, 2].map(p => `<div class="sect-h"><h2>Paper ${p}</h2></div><div class="grid g3">${UNITS.filter(u => u.paper === p).map(u => {
      const n = unitQs(u.id).length; const best = S.results['unit-' + u.id]; const a = acc[u.id];
      return `<div class="card unit-card"><div class="row" style="flex-wrap:nowrap"><div class="unit-ico" style="background:${u.color}">${u.no}</div><div style="min-width:0"><div class="num">Unit ${u.no}</div><h3>${u.title}</h3></div></div>
      <div class="progress" title="Questions seen"><span style="width:${pct(a ? a.a : 0, n)}%;background:${u.color}"></span></div>
      <div class="row small muted"><span>${a ? a.a : 0}/${n} seen</span><span class="spacer"></span><span>${a && a.a ? 'Accuracy ' + pct(a.a - a.w, a.a) + '%' : best ? 'Best: ' + best.pct + '%' : 'Not attempted'}</span></div>
      <div class="row"><button class="btn sm" data-prac="${u.id}">Practise</button><a class="btn ghost sm" href="#unit-${u.id}-pyq">Read with solutions</a></div></div>`;
    }).join('')}</div>`).join('')}`;
    $$('[data-prac]', view).forEach(b => b.onclick = () => { const u = UBY[b.dataset.prac]; startTest({ key: 'unit-' + u.id, title: u.title + ' · PYQ practice', mode: 'practice', qs: unitQs(u.id).map(q => q.id) }); });
    const quick = p => startTest({ key: 'quick', title: 'Quick 20' + (p ? ' · Paper ' + p : ''), mode: 'practice', qs: shuffle(QS.filter(q => !q.pid && (!p || q.p === p))).slice(0, 20).map(q => q.id) });
    $('#rand20').onclick = () => quick(0); $('#rand20p1').onclick = () => quick(1); $('#rand20p2').onclick = () => quick(2);
    $('#smart').onclick = smartPractice;
  };

  /* ---------- MOCKS ---------- */
  function passageSets(p) { const m = {}; QS.filter(q => q.p === p && q.pid && !q.mb).forEach(q => (m[q.pid] = m[q.pid] || []).push(q.id)); return Object.keys(m).sort().map(k => m[k]); }
  function buildMock(k) {
    const r = rng(20261226);
    const out = [];
    const p1n = { 1: 3, 2: 3, 4: 2, 5: 2, 6: 3, 8: 2, 9: 2, 10: 3 };
    Object.keys(p1n).forEach(u => { const pool = shuffle(QS.filter(q => q.p === 1 && q.u === +u && !q.pid), r); out.push(...pool.slice(k * p1n[u], (k + 1) * p1n[u]).map(q => q.id)); });
    const s1 = passageSets(1); out.push(...(s1[k % Math.max(1, s1.length)] || []));
    const p2n = [5, 5, 4, 5, 4, 4, 5, 5, 4, 4];
    p2n.forEach((n, i) => { const pool = shuffle(QS.filter(q => q.p === 2 && q.u === i + 1 && !q.pid), r); out.push(...pool.slice(k * n, (k + 1) * n).map(q => q.id)); });
    const s2 = shuffle(passageSets(2), r); out.push(...(s2[k] || []));
    return out;
  }
  function buildFull() {
    const out = [];
    const s1 = shuffle(passageSets(1));
    const di = s1.find(s => QBY[s[0]].u === 7), co = s1.find(s => QBY[s[0]].u === 3);
    out.push(...shuffle(QS.filter(q => q.p === 1 && !q.pid)).slice(0, 40).map(q => q.id), ...(di || []), ...(co || []));
    const s2 = shuffle(passageSets(2));
    out.push(...shuffle(QS.filter(q => q.p === 2 && !q.pid)).slice(0, 90).map(q => q.id), ...(s2[0] || []), ...(s2[1] || []));
    return out;
  }
  routes.mocks = function () {
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Exam mode</div><h1 class="mt" style="margin-top:6px">Mock tests & real papers</h1><p>Six timed mocks in the exam ratio (25 Paper 1 + 50 Paper 2 questions, 90 minutes), built from real PYQs with no repeats across mocks. Solutions appear after you submit.</p></section>
    ${(OS => OS ? `<div class="card mt row" style="border-color:var(--primary)"><b>${esc(OS.title)}</b><span class="muted small">saved — continue where you left off</span><span class="spacer"></span><a class="btn sm" href="#test">Resume</a></div>` : '')(openSession())}
    <div class="sect-h"><h2>Exam-pattern mocks</h2></div>
    <div class="grid g3">${[0, 1, 2, 3, 4, 5].map(k => { const r = S.results['mock' + (k + 1)]; return `<div class="card unit-card"><div class="row"><div class="unit-ico" style="background:var(--grad)">${k + 1}</div><div><div class="num">Mock ${k + 1}</div><h3>75 questions · 90 min</h3></div></div>
      <div class="small muted">25 Paper 1 (incl. 1 DI/passage set) + 50 Commerce (all 10 units + 1 case passage)</div>
      <div class="row"><button class="btn sm" data-mock="${k}">${r ? 'Retake' : 'Start'}</button>${r ? `<span class="pill ${r.pct >= 60 ? 'g' : r.pct >= 45 ? 'a' : 'r'}">Last: ${r.pct}% (${r.marks}/${r.max})</span>` : ''}</div></div>`; }).join('')}
      <div class="card unit-card"><div class="row"><div class="unit-ico" style="background:#12895a">${ic('trophy')}</div><div><div class="num">Full length</div><h3>150 questions · 3 hours</h3></div></div><div class="small muted">A fresh random full exam (50 + 100) every time, like the real test.</div><div class="row"><button class="btn sm" id="fullMock">Start full mock</button>${S.results.full ? `<span class="pill">Last: ${S.results.full.pct}%</span>` : ''}</div></div>
    </div>
    <div class="sect-h"><h2>Previous year papers (full, as asked)</h2></div>
    <div class="grid g4">${[1, 2].flatMap(p => CYCLES[p].map(c => { const n = QS.filter(q => q.p === p && q.c === c).length; const key = 'paper-' + p + '-' + c.replace(' ', ''); const r = S.results[key]; return `<div class="card unit-card"><div class="num">Paper ${p}</div><h3>${c}</h3><div class="small muted">${n} questions · ${p === 1 ? 60 : 120} min</div><div class="row"><button class="btn sm" data-paper="${p}|${c}">${r ? 'Retake' : 'Start'}</button>${r ? `<span class="pill">${r.pct}%</span>` : ''}</div></div>`; })).join('')}
    ${(() => { const seen = new Set(), other = []; QS.forEach(q => { const key = q.p + '|' + q.c; if (seen.has(key) || CYCLES[q.p].includes(q.c) || MEMO.some(m => m[0] === q.p && m[1] === q.c)) return; seen.add(key); other.push([q.p, q.c]); });
      const yr = c => { const m = c.match(/(20\d\d)/); const mo = { Jan: 1, Mar: 3, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Nov: 11, Dec: 12 }[c.slice(0, 3)] || 6; return m ? +m[1] * 100 + mo : 0; };
      other.sort((a, b) => a[0] - b[0] || yr(b[1]) - yr(a[1]) || a[1].localeCompare(b[1]));
      return other.length ? `</div><div class="sect-h"><h2>More real papers & year-wise sets</h2><p class="muted small">Commerce 2014–2018 (old pattern: Paper II + Paper III) and Paper 1 sets by year — real questions with our solutions; law updates are noted inside the solutions.</p></div><div class="grid g4">` + other.map(([p, c]) => { const n = QS.filter(q => q.p === p && q.c === c).length; const r = S.results['paper-' + p + '-' + c.replace(/[^A-Za-z0-9]/g, '')]; return `<div class="card unit-card"><div class="num">Paper ${p}</div><h3>${c}</h3><div class="small muted">${n} questions · ${Math.max(10, Math.round(n * 1.2))} min</div><div class="row"><button class="btn sm" data-paper="${p}|${c}">${r ? 'Retake' : 'Start'}</button>${r ? `<span class="pill">${r.pct}%</span>` : ''}</div></div>`; }).join('') : ''; })()}
    ${MEMO.map(([p, c, lbl]) => { const n = QS.filter(q => q.p === p && q.c === c).length; const r = S.results['paper-' + p + '-' + c.replace(' ', '')]; return n ? `<div class="card unit-card"><div class="num">Paper ${p} · <span class="pill r">unofficial</span></div><h3>${lbl}</h3><div class="small muted">${n} questions recalled by candidates · answers checked by us</div><div class="row"><button class="btn sm" data-paper="${p}|${c}">${r ? 'Retake' : 'Start'}</button>${r ? `<span class="pill">${r.pct}%</span>` : ''}</div></div>` : ''; }).join('')}</div>`;
    $$('[data-mock]', view).forEach(b => b.onclick = () => { const k = +b.dataset.mock; startTest({ key: 'mock' + (k + 1), title: 'Mock Test ' + (k + 1), mode: 'exam', mins: 90, qs: buildMock(k) }); });
    $('#fullMock').onclick = () => startTest({ key: 'full', title: 'Full-length mock', mode: 'exam', mins: 180, qs: buildFull() });
    $$('[data-paper]', view).forEach(b => b.onclick = () => { const [p, c] = b.dataset.paper.split('|'); const qs = QS.filter(q => q.p === +p && q.c === c).sort((a, b) => a.n - b.n).map(q => q.id); const std = CYCLES[+p].includes(c); startTest({ key: 'paper-' + p + '-' + (std ? c.replace(' ', '') : c.replace(/[^A-Za-z0-9]/g, '')), title: 'UGC NET Paper ' + p + ' · ' + c, mode: 'exam', mins: c.endsWith('RE') ? 24 : std ? (+p === 1 ? 60 : 120) : Math.max(10, Math.round(qs.length * 1.2)), qs }); });
  };

  /* ---------- TEST ENGINE ---------- */
  let T = null, LAST = null;
  function startTest(cfg) {
    cfg.qs = (cfg.qs || []).filter(id => QBY[id]);
    if (!cfg.qs.length) return toast('No questions available');
    if (T && T.key !== cfg.key) persistT();   // keep the other open test saved (no data loss)
    const ss = S.sessions[cfg.key];
    if (!cfg.fresh && ss && Object.keys(ss.ans || {}).length && restoreSession(cfg.key)) {
      toast('Continuing where you left off — ' + Object.keys(T.ans).length + ' answers kept'); go('test'); return;
    }
    T = Object.assign({ ans: {}, rev: {}, cur: 0, start: Date.now(), checked: {}, run: 0, bestRun: 0 }, cfg);
    delete T.fresh;
    if (T.mode === 'exam') T.end = Date.now() + T.mins * 60000;
    persistT();
    go('test');
  }
  const SESS_F = ['key', 'title', 'mode', 'mins', 'qs', 'ans', 'rev', 'cur', 'checked', 'run', 'bestRun', 'start', 'end', '_ordered'];
  function persistT() {
    if (!T || !T.key) return;
    const o = {}; SESS_F.forEach(f => { if (T[f] !== undefined) o[f] = T[f]; }); o.saved = Date.now();
    S.sessions[T.key] = o; S.lastSess = T.key; save();
  }
  function restoreSession(key) {
    const ss = S.sessions[key]; if (!ss) return false;
    const qs = (ss.qs || []).filter(id => QBY[id]); if (!qs.length) { delete S.sessions[key]; return false; }
    T = Object.assign({ ans: {}, rev: {}, cur: 0, checked: {}, run: 0, bestRun: 0, start: Date.now() }, JSON.parse(JSON.stringify(ss)), { qs });
    if (/^unit-/.test(key) && !T._ordered) { const cid = T.qs[T.cur]; T.qs = T.qs.slice().sort((x, y) => byRecent(QBY[x], QBY[y])); const ni = T.qs.indexOf(cid); T.cur = ni >= 0 ? ni : 0; T._ordered = 1; }
    T.cur = Math.min(T.cur || 0, qs.length - 1); delete T.saved; S.lastSess = key; return true;
  }
  function openSession() { const k = T ? T.key : S.lastSess; return T || (k && S.sessions[k]) || Object.values(S.sessions).sort((a, b) => (b.saved || 0) - (a.saved || 0))[0] || null; }
  const fmt = ms => { const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60; return (m >= 60 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(s).padStart(2, '0'); };
  routes.test = function () {
    if (!T) { const o = openSession(); if (!(o && restoreSession(o.key))) return go('mocks'); }
    document.body.classList.add('in-test');
    paintTest();
    if (T.mode === 'exam') {
      timer = setInterval(() => {
        if (!T) return;
        const left = Math.max(0, T.end - Date.now()); const el = $('#timer');
        if (el) { el.textContent = fmt(left); el.classList.toggle('low', left < 300000); }
        if (!left) { toast('Time is up — submitting'); submitTest(); }
      }, 1000);
    }
  };
  function paintTest() {
    const q = QBY[T.qs[T.cur]]; const sel = T.ans[q.id]; const checked = T.mode === 'practice' && T.checked[q.id];
    const pass = q.pid && PY.passages[q.pid];
    const nAns = Object.keys(T.ans).length;
    const right = Object.keys(T.checked).filter(id => T.ans[id] === QBY[id].a).length;
    view.innerHTML = `<div class="row mb"><h2 style="margin:0;flex:1 1 240px">${esc(T.title)}</h2>${T.mode === 'exam' ? '<span class="pill p">Exam mode</span>' : '<span class="pill g">Practice · instant solutions</span>'}${T.mode === 'practice' && T.run >= 2 ? `<span class="streak-chip">🔥 ${T.run} in a row</span>` : ''}</div>
    <div class="q-wrap"><div>
      <div class="q-card">
        <div class="q-prog" aria-hidden="true"><span style="width:${pct(T.cur + 1, T.qs.length)}%"></span></div>
        <div class="q-meta"><b>Question ${T.cur + 1} of ${T.qs.length}</b><span class="spacer"></span><span class="pill a">PYQ · ${q.c}</span>${q.mb ? '<span class="pill r">Memory-based, unofficial</span>' : ''}<span class="pill p">P${q.p} · ${uname(q.p, q.u)}</span><button class="btn ghost sm" data-bm="${q.id}" aria-label="${S.bm[q.id] ? 'Remove bookmark' : 'Bookmark question'}">${S.bm[q.id] ? '★' : '☆'}</button></div>
        ${pass ? `<details class="mb" open><summary class="small" style="cursor:pointer;font-weight:700">Passage / data (applies to a set of questions)</summary><div class="content small mt" style="max-height:300px;overflow:auto">${pass}</div></details>` : ''}
        <div class="q-text" style="white-space:pre-line">${q.q}</div>
        <div role="group" aria-label="Options">${q.o.map((o, k) => { let c = ''; if (checked) { if (k === q.a) c = 'right' + (T.justId === q.id ? ' pop' : ''); else if (k === sel) c = 'wrong' + (T.justId === q.id ? ' pop' : ''); } else if (k === sel) c = 'sel'; return `<button class="opt ${c}" data-opt="${k}" ${checked ? 'disabled' : ''} aria-pressed="${k === sel}"><span class="k">${k + 1}</span><span>${o}</span></button>`; }).join('')}</div>
        ${checked ? `<div class="explain ${sel === q.a ? '' : 'bad'}"><h4>${sel === q.a ? '✓ Correct!' : '✗ Correct answer: (' + (q.a + 1) + ') ' + q.o[q.a]}</h4><p style="margin:0">${q.e}</p></div>` : ''}
        <div class="row mt"><button class="btn ghost" id="prev" ${T.cur ? '' : 'disabled'}>${ic('left', 'sm')} Prev</button>
          ${T.mode === 'exam' ? `<button class="btn outline" id="markRev">${T.rev[q.id] ? 'Unmark review' : 'Mark for review'}</button><button class="btn ghost" id="clearAns" ${sel == null ? 'disabled' : ''}>Clear</button>` : ''}
          <span class="spacer"></span><button class="btn" id="next">${T.cur === T.qs.length - 1 ? 'Finish' : 'Next ' + ic('right', 'sm')}</button></div>
      </div>
      <p class="small muted mt hide-m">Keyboard: 1–4 choose · ← → move${T.mode === 'exam' ? ' · M mark for review' : ''}.</p>
    </div>
    <aside class="card palette" aria-label="Question palette">
      ${T.mode === 'exam' ? `<div class="small muted">Time left</div><div class="timer" id="timer" role="timer">${fmt(Math.max(0, T.end - Date.now()))}</div>` : `<div class="small muted">Score so far</div><div class="timer">${right}/${Object.keys(T.checked).length}</div>`}
      <div class="small muted mt mb">${nAns}/${T.qs.length} answered</div>
      <div class="pal-grid">${T.qs.map((id, i) => { let c = ''; if (T.mode === 'practice' && T.checked[id]) c = T.ans[id] === QBY[id].a ? 'r' : 'w'; else if (T.rev[id]) c = 'rev'; else if (T.ans[id] != null) c = 'ans'; return `<button class="${c} ${i === T.cur ? 'cur' : ''}" data-jump="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`; }).join('')}</div>
      <div class="legend">${T.mode === 'exam' ? '<span><i style="background:var(--green)"></i>Answered</span><span><i style="background:var(--amber)"></i>Review</span>' : '<span><i style="background:var(--green-soft);border:1px solid var(--green)"></i>Right</span><span><i style="background:var(--red-soft);border:1px solid var(--red)"></i>Wrong</span>'}</div>
      <button class="btn red mt block" id="submit">Submit ${T.mode === 'exam' ? 'test' : '& see result'}</button>
      <button class="btn ghost sm mt block" id="quit">Save & exit (continue later)</button>
      <button class="btn ghost sm block" id="restart" style="margin-top:6px">↺ Start over (clear answers)</button>
    </aside></div>`;
    T.justId = null;
    persistT();
    hydrateIcons(view);
    $$('[data-opt]', view).forEach(b => b.onclick = () => choose(+b.dataset.opt));
    $$('[data-jump]', view).forEach(b => b.onclick = () => { T.cur = +b.dataset.jump; paintTest(); scrollQ(); });
    $('#prev').onclick = () => { if (T.cur) { T.cur--; paintTest(); scrollQ(); } };
    $('#next').onclick = () => { if (T.cur < T.qs.length - 1) { T.cur++; paintTest(); scrollQ(); } else confirmSubmit(); };
    $('#submit').onclick = confirmSubmit;
    $('#quit').onclick = () => { persistT(); const wasExam = T.mode === 'exam'; clearInterval(timer); T = null; document.body.classList.remove('in-test'); toast('Saved — open it again any time to continue'); go(wasExam ? 'mocks' : 'practice'); };
    $('#restart').onclick = () => { if (!confirm('Clear all your answers in this set and start again from question 1?')) return; Object.assign(T, { ans: {}, rev: {}, checked: {}, cur: 0, run: 0, bestRun: 0, start: Date.now() }); if (T.mode === 'exam') T.end = Date.now() + T.mins * 60000; persistT(); toast('Fresh start ✓'); routes.test(); };
    if ($('#markRev')) $('#markRev').onclick = () => { T.rev[q.id] = !T.rev[q.id]; paintTest(); };
    if ($('#clearAns')) $('#clearAns').onclick = () => { delete T.ans[q.id]; paintTest(); };
    view.querySelector('[data-bm]').onclick = e => { if (S.bm[q.id]) delete S.bm[q.id]; else S.bm[q.id] = 1; save(); e.currentTarget.textContent = S.bm[q.id] ? '★' : '☆'; toast(S.bm[q.id] ? 'Bookmarked' : 'Bookmark removed'); };
  }
  function scrollQ() { const c = view.querySelector('.q-card'); if (c && c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: 'start' }); }
  function choose(k) {
    const q = QBY[T.qs[T.cur]]; if (k >= q.o.length) return;
    if (T.mode === 'practice') {
      if (T.checked[q.id]) return;
      T.ans[q.id] = k; T.checked[q.id] = 1; S.answered[q.id] = 1; T.justId = q.id;
      if (k === q.a) { delete S.wrong[q.id]; T.run++; T.bestRun = Math.max(T.bestRun, T.run); if (T.run % 5 === 0) { confetti(50); toast('🔥 ' + T.run + ' correct in a row!'); } }
      else { S.wrong[q.id] = 1; T.run = 0; }
      save(); touchStreak(); logAct('q');
    } else T.ans[q.id] = k;
    paintTest(); paintChrome();
  }
  function confirmSubmit() {
    const left = T.qs.length - Object.keys(T.ans).length;
    if (left && !T._confirm) { T._confirm = 1; toast(left + ' unanswered. Tap Submit again to finish.'); setTimeout(() => T && (T._confirm = 0), 3000); return; }
    submitTest();
  }
  function submitTest() {
    clearInterval(timer);
    if (!T) return;
    let c = 0, w = 0, sk = 0; const byU = {}; let newly = 0;
    T.qs.forEach(id => {
      const q = QBY[id]; const k = 'P' + q.p + ' · ' + uname(q.p, q.u); byU[k] = byU[k] || { c: 0, n: 0, p: q.p, u: q.u }; byU[k].n++;
      const a = T.ans[id];
      if (a != null && !T.checked[id]) newly++;
      if (a != null) S.answered[id] = 1;
      if (a == null) sk++; else if (a === q.a) { c++; byU[k].c++; delete S.wrong[id]; } else { w++; S.wrong[id] = 1; }
    });
    const res = { marks: c * 2, max: T.qs.length * 2, pct: pct(c, T.qs.length), c, w, sk, date: today(), mins: Math.round((Date.now() - T.start) / 60000) };
    const prev = S.results[T.key]; if (!prev || T.key.startsWith('mock') || T.key.startsWith('paper') || res.pct >= prev.pct) S.results[T.key] = res;
    save(); touchStreak(); if (newly) logAct('q', newly);
    S.sessDone[T.key] = Date.now(); delete S.sessions[T.key]; if (S.lastSess === T.key) S.lastSess = null; save();
    LAST = { T, res, byU }; T = null; document.body.classList.remove('in-test'); go('result');
  }
  routes.result = function () {
    if (!LAST) return go('mocks');
    const { T: t, res, byU } = LAST;
    const deg = Math.round(res.pct * 3.6);
    const verdict = res.pct >= 65 ? 'Excellent: JRF-level accuracy. Keep revising mistakes.' : res.pct >= 55 ? 'Good: qualifying zone. Push weak units up.' : res.pct >= 40 ? 'Getting there. Re-read the weak units below, then retry.' : 'Early days. Read the notes first, then practise unit-wise.';
    const weakest = Object.values(byU).filter(v => v.n >= 2).sort((a, b) => a.c / a.n - b.c / b.n)[0];
    view.innerHTML = `<div class="grid g2">
      <div class="card" style="text-align:center"><div class="eyebrow muted">Result</div><h2>${esc(t.title)}</h2>
        <div class="score-ring" style="background:conic-gradient(var(--primary) ${deg}deg, var(--surface-2) 0)"><div><b>${res.pct}%</b><span class="small muted">${res.marks}/${res.max} marks</span></div></div>
        <p class="mt"><b>${verdict}</b></p>
        <div class="row" style="justify-content:center"><span class="pill g">✓ ${res.c} correct</span><span class="pill r">✗ ${res.w} wrong</span><span class="pill">${res.sk} skipped</span><span class="pill">${res.mins} min</span>${t.bestRun >= 3 ? `<span class="streak-chip">🔥 best run ${t.bestRun}</span>` : ''}</div>
        <div class="row mt" style="justify-content:center">${res.w ? `<button class="btn" id="retryWrong">Retry ${res.w} wrong</button>` : ''}${weakest ? `<a class="btn ghost" href="#unit-p${weakest.p}u${weakest.u}">Revise ${esc(uname(weakest.p, weakest.u))}</a>` : ''}</div>
      </div>
      <div class="card"><h3>Unit-wise accuracy</h3><div class="bars">${Object.entries(byU).sort((a, b) => a[1].p - b[1].p || a[1].u - b[1].u).map(([k, v]) => `<div class="b"><span><a href="#unit-p${v.p}u${v.u}">${k}</a></span><div class="t"><span style="width:${pct(v.c, v.n)}%;${pct(v.c, v.n) < 50 ? 'background:var(--red)' : ''}"></span></div><b>${v.c}/${v.n}</b></div>`).join('')}</div></div>
    </div>
    <div class="card row mt"><b>Review answers</b><span class="spacer"></span><select id="rf" aria-label="Filter review"><option value="all">All</option><option value="w">Wrong only</option><option value="s">Skipped only</option></select><a class="btn ghost sm" href="#mocks">Back to tests</a></div>
    <div id="rev" class="mt"></div>`;
    if (res.pct >= 60) setTimeout(() => confetti(80), 200);
    const rw = $('#retryWrong'); if (rw) rw.onclick = () => startTest({ key: 'mistakes', title: 'Retry wrong answers', mode: 'practice', qs: t.qs.filter(id => t.ans[id] != null && t.ans[id] !== QBY[id].a) });
    function paint() {
      const f = $('#rf').value;
      $('#rev').innerHTML = t.qs.map((id, i) => {
        const q = QBY[id]; const a = t.ans[id];
        if (f === 'w' && (a == null || a === q.a)) return ''; if (f === 's' && a != null) return '';
        return `<div class="q-card mb"><div class="q-meta"><b>Q${i + 1}</b><span class="pill ${a == null ? '' : a === q.a ? 'g' : 'r'}">${a == null ? 'Skipped' : a === q.a ? 'Correct' : 'Wrong'}</span><span class="pill a">PYQ · ${q.c}</span>${q.mb ? '<span class="pill r">Memory-based, unofficial</span>' : ''}<span class="pill p">${uname(q.p, q.u)}</span><span class="spacer"></span><button class="btn ghost sm" data-bm="${q.id}">${S.bm[q.id] ? '★ Saved' : '☆ Save'}</button></div>
          ${q.pid ? `<details class="mb"><summary class="small" style="cursor:pointer;font-weight:700">Show passage / data</summary><div class="content small mt" style="max-height:300px;overflow:auto">${PY.passages[q.pid] || ''}</div></details>` : ''}
          <div class="q-text" style="white-space:pre-line">${q.q}</div>
          ${q.o.map((o, k) => `<div class="opt ${k === q.a ? 'right' : k === a ? 'wrong' : ''}" style="cursor:default"><span class="k">${k + 1}</span><span>${o}</span></div>`).join('')}
          <div class="explain"><h4>Answer: (${q.a + 1})</h4><p style="margin:0">${q.e}</p></div></div>`;
      }).join('') || '<div class="empty"><div class="em">🎯</div>Nothing to show.</div>';
      bindPyqCards($('#rev'));
    }
    $('#rf').onchange = paint; paint();
  };

  /* ---------- SAVED ---------- */
  routes.saved = function () {
    const bm = Object.keys(S.bm).filter(id => QBY[id]); const wr = Object.keys(S.wrong).filter(id => QBY[id]);
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Revision list</div><h1 class="mt" style="margin-top:6px">Bookmarks & mistakes</h1><p>A wrong answer is saved here automatically and is removed once you answer it correctly.</p>
    <div class="row mt"><button class="btn" id="retryW" ${wr.length ? '' : 'disabled'}>Retry ${wr.length} mistakes</button><button class="btn ghost" id="retryB" ${bm.length ? '' : 'disabled'}>Practise ${bm.length} bookmarks</button></div></section>
    <div class="tabs" role="tablist"><button role="tab" class="on" data-t="w">Mistakes (${wr.length})</button><button role="tab" data-t="b">Bookmarks (${bm.length})</button></div><div id="sv"></div>`;
    function paint(t) {
      const arr = t === 'w' ? wr : bm;
      $('#sv').innerHTML = arr.slice(0, 60).map((id, i) => pyqCard(QBY[id], i, { reveal: true })).join('') + (arr.length > 60 ? `<p class="muted small" style="text-align:center">Showing 60 of ${arr.length}. Retry them to clear the list.</p>` : '')
        || `<div class="card empty"><div class="em">${t === 'w' ? '✨' : '⭐'}</div><b>${t === 'w' ? 'No mistakes yet' : 'No bookmarks yet'}</b><p>${t === 'w' ? 'Questions you get wrong in practice or tests appear here.' : 'Tap ☆ Save on any question to keep it here.'}</p><a class="btn" href="#practice">Start practising</a></div>`;
      bindPyqCards($('#sv')); $$('[data-t]', view).forEach(b => { b.classList.toggle('on', b.dataset.t === t); b.setAttribute('aria-selected', b.dataset.t === t); });
    }
    $$('[data-t]', view).forEach(b => b.onclick = () => paint(b.dataset.t)); paint('w');
    $('#retryW').onclick = () => startTest({ key: 'mistakes', title: 'Mistakes retry', mode: 'practice', qs: shuffle(wr) });
    $('#retryB').onclick = () => startTest({ key: 'bookmarks', title: 'Bookmarks practice', mode: 'practice', qs: bm });
  };

  /* ---------- 10-DAY PLAN ---------- */
  const PLAN = [
    ['Day 1', 'Foundation + quick wins', [['Read the exam guide (20 min)', 'guide'], ['P1 Unit 1 · Teaching Aptitude: notes + tricks', 'unit-p1u1'], ['P1 Unit 2 · Research Aptitude: notes + tricks', 'unit-p1u2'], ['P2 Unit 1 · Business Environment & IB', 'unit-p2u1'], ['Practise PYQs of the three units', 'practice']]],
    ['Day 2', 'Accounts day', [['P2 Unit 2 · Accounting & Auditing (Ind AS table!)', 'unit-p2u2'], ['P1 Unit 4 · Communication', 'unit-p1u4'], ['P1 Unit 3 · Comprehension technique + PYQ passages', 'unit-p1u3'], ['Flashcards: P2 Unit 2', 'flash']]],
    ['Day 3', 'Economics + numbers', [['P2 Unit 3 · Business Economics', 'unit-p2u3'], ['P1 Unit 5 · Mathematical Reasoning (formula sheet)', 'unit-p1u5'], ['P1 Unit 7 · Data Interpretation', 'unit-p1u7'], ['Take Mock 1 (90 min) and review', 'mocks']]],
    ['Day 4', 'Finance (highest scoring)', [['P2 Unit 4 · Business Finance: all formulas', 'unit-p2u4'], ['P1 Unit 6 · Logical Reasoning (syllogism, Nyaya)', 'unit-p1u6'], ['Practise PYQs: P2 Unit 4 and P1 Unit 6', 'practice']]],
    ['Day 5', 'Statistics + ICT', [['P2 Unit 5 · Statistics & Research Methods', 'unit-p2u5'], ['P1 Unit 8 · ICT', 'unit-p1u8'], ['Take Mock 2 and review mistakes', 'mocks']]],
    ['Day 6', 'Management + Banking', [['P2 Unit 6 · Management & HRM', 'unit-p2u6'], ['P2 Unit 7 · Banking & Financial Institutions', 'unit-p2u7'], ['P1 Unit 9 · People, Development & Environment', 'unit-p1u9']]],
    ['Day 7', 'Marketing + Higher Education', [['P2 Unit 8 · Marketing Management', 'unit-p2u8'], ['P1 Unit 10 · Higher Education System (NEP 2020)', 'unit-p1u10'], ['Take Mock 3 and review', 'mocks']]],
    ['Day 8', 'Law + Tax', [['P2 Unit 9 · Legal Aspects of Business', 'unit-p2u9'], ['P2 Unit 10 · Income Tax & Corporate Tax Planning', 'unit-p2u10'], ['Take Mock 4', 'mocks']]],
    ['Day 9', 'Full exam simulation', [['Solve a real full paper: Paper 1 Dec 2025 + Commerce Dec 2025', 'mocks'], ['Take Mock 5', 'mocks'], ['Retry all mistakes', 'saved'], ['Flashcards: All Paper 2', 'flash']]],
    ['Day 10', 'Revise, don\'t learn new', [['Take Mock 6 (morning)', 'mocks'], ['Quick revision: Paper 1 tricks', 'revise'], ['Quick revision: Paper 2 tricks & one-liners', 'revise'], ['Retry remaining mistakes; sleep early', 'saved']]]
  ];
  routes.plan = function () {
    const td = planToday();
    const total = PLAN.reduce((a, d) => a + d[2].length, 0), doneN = PLAN.reduce((a, d, di) => a + d[2].filter((t, i) => S.plan['d' + (di + 1) + ':' + i]).length, 0);
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Plan</div><h1 class="mt" style="margin-top:6px">10-day crash plan</h1><p>About 8–9 focused hours a day. Tick tasks as you finish them, and the dashboard always shows the next pending day. Fell behind? Merge two days and skip re-reading. PYQs and mocks matter more.</p>
      <div class="row"><div class="progress" style="flex:1;max-width:360px;background:rgba(255,255,255,.22)"><span style="width:${pct(doneN, total)}%;background:#fff"></span></div><b>${doneN}/${total} tasks</b></div></section>
    <div class="grid g2 mt">${PLAN.map((d, di) => { const key = 'd' + (di + 1); const done = d[2].filter((t, i) => S.plan[key + ':' + i]).length; const all = done === d[2].length; return `<div class="card plan-week ${all ? 'done' : ''} ${td.d === di && !all ? 'today' : ''}"><div class="row"><h3 style="margin:0">${d[0]} · ${d[1]}</h3><span class="spacer"></span>${td.d === di && !all ? '<span class="pill p">Up next</span>' : ''}<span class="pill ${all ? 'g' : ''}">${done}/${d[2].length}</span></div>
      <div class="mt" style="margin-top:8px">${d[2].map((t, i) => `<label class="check-row"><input type="checkbox" data-plan="${key}:${i}" ${S.plan[key + ':' + i] ? 'checked' : ''}><span>${t[0]} <a href="#${t[1]}">open →</a></span></label>`).join('')}</div></div>`; }).join('')}</div>`;
    $$('[data-plan]', view).forEach(cb => cb.onchange = () => { S.plan[cb.dataset.plan] = cb.checked; save(); touchStreak(); const y = scrollY; render(); scrollTo(0, y); });
  };

  /* ---------- SETTINGS ---------- */
  const RATES = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.2, 2.5];
  routes.settings = function () {
    let rate = 1; try { rate = parseFloat(localStorage.getItem('netc_rate')) || 1; } catch (e) { }
    view.innerHTML = `<section class="hero slim"><div class="eyebrow">Preferences</div><h1 class="mt" style="margin-top:6px">Settings</h1><p>${CLOUD ? 'Turn on Sync to keep your progress the same on your MacBook and tablet.' : 'Progress is stored in this browser. Use “Move progress” below to copy it into the installed app.'}</p></section>
    <div class="grid g2 mt">
      <div class="card"><div class="card-h">${ic('target')}<h3>Study goals</h3></div>
        <div class="set-row"><div><b>Exam date</b><span class="small muted">Used for the countdown</span></div><input class="input" type="date" id="stExam" value="${S.exam}"></div>
        <div class="set-row"><div><b>Sections per day</b><span class="small muted">Daily reading goal</span></div><input class="input" type="number" min="1" max="30" id="stGs" value="${S.goal.s}" style="width:90px"></div>
        <div class="set-row"><div><b>Questions per day</b><span class="small muted">Daily practice goal</span></div><input class="input" type="number" min="5" max="300" step="5" id="stGq" value="${S.goal.q}" style="width:90px"></div>
      </div>
      <div class="card"><div class="card-h">${ic('sliders')}<h3>Reading & audio</h3></div>
        <div class="set-row"><div><b>Theme</b></div><select id="stTheme"><option value="">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>
        <div class="set-row"><div><b>Notes text size</b><span class="small muted" id="fsLbl">${S.fs}px</span></div><input type="range" min="13" max="22" id="stFs" value="${S.fs}" aria-label="Notes text size"></div>
        <div class="set-row"><div><b>Audio teacher speed</b><span class="small muted">Default playback speed</span></div><select id="stRate">${RATES.map(r => `<option value="${r}" ${r === rate ? 'selected' : ''}>${r}×</option>`).join('')}</select></div>
        <div class="set-row"><div><b>Welcome tour</b></div><button class="btn ghost sm" id="stTour">Show again</button></div>
      </div>
      ${CLOUD ? `<div class="card" style="border-color:var(--primary)"><div class="card-h">${ic('refresh')}<h3>Sync across devices</h3></div>
        ${syncCode() ? `<p class="small muted">Sync is ON. Enter this code on your other device (Settings → Sync → “I have a code”). Keep it private.</p>
          <div class="row"><code style="font-size:18px;font-weight:800;letter-spacing:.06em">${esc(syncCode())}</code><button class="btn ghost sm" id="syCopy">Copy</button></div>
          <div class="row"><button class="btn sm" id="syNow">Sync now</button><button class="btn ghost sm" id="syOff">Turn off on this device</button></div><p class="small muted" id="syncState">${esc(syncMsg || 'Syncs automatically while you study.')}</p>`
        : `<p class="small muted">One private code links your devices. Create it on the device that has your progress, then enter it on the other device.</p>
          <div class="row"><button class="btn sm" id="syNew">Turn on sync (create code)</button></div>
          <div class="row"><input class="input" id="syCode" placeholder="I have a code: xxxxx-xxxxx-xxxxx" style="flex:1;min-width:0"><button class="btn ghost sm" id="syJoin">Link</button></div><p class="small muted" id="syncState"></p>`}
      </div>
      <div class="card"><div class="card-h">${ic('download')}<h3>Install as an app</h3></div>
        <p class="small muted">${standalone() ? 'You are using the installed app ✓' : 'Install on your tablet or laptop for a full-screen app that also works offline.'}</p>
        ${standalone() ? '' : `<button class="btn sm" id="stInstall">Install app</button>`}
      </div>` : ''}
      <div class="card"><div class="card-h">${ic('upload')}<h3>Move progress (copy & paste)</h3></div>
        <p class="small muted">To bring progress from the old web link into this app: in the old link open Settings → “Show my progress text”, copy it all, then paste it here and press Merge. Nothing you have done is lost — both are combined.</p>
        <div class="row"><button class="btn ghost sm" id="mvShow">Show my progress text</button><button class="btn ghost sm" id="mvCopy" hidden>Copy</button></div>
        <textarea class="input" id="mvOut" rows="3" readonly hidden style="width:100%;font-size:11px"></textarea>
        <textarea class="input" id="mvIn" rows="3" placeholder="Paste progress text here" style="width:100%;font-size:11px;margin-top:8px"></textarea>
        <div class="row"><button class="btn sm" id="mvMerge">Merge into this device</button></div>
      </div>
      <div class="card"><div class="card-h">${ic('download')}<h3>Backup</h3></div>
        <p class="small muted">Save all progress (notes read, results, bookmarks, mistakes, notes, flashcards) to a file, or restore it on another device.</p>
        <div class="row"><button class="btn" id="stExport">${ic('download', 'sm')} Export progress</button><label class="btn ghost" for="stImport" style="cursor:pointer">${ic('upload', 'sm')} Import</label><input type="file" id="stImport" accept="application/json,.json" hidden></div>
      </div>
      <div class="card" style="border-color:color-mix(in srgb,var(--red) 40%,var(--line))"><div class="card-h">${ic('alert')}<h3>Reset</h3></div>
        <p class="small muted">Permanently erase all progress on this device. This cannot be undone. Export a backup first.</p>
        <button class="btn red" id="stReset">Reset all progress</button>
      </div>
    </div>`;
    $('#stTheme').value = S.theme || '';
    const on = (id, f) => { const el = document.getElementById(id); if (el) el.onclick = f; };
    on('stInstall', doInstall);
    on('syNew', async () => { setSyncCode(newSyncCode()); toast('Sync turned on'); await syncNow(); routes.settings(); });
    on('syJoin', async () => { const v = ($('#syCode').value || '').trim(); if (syncId(v).length < 12) return toast('Enter the full code from your other device'); setSyncCode(v.toLowerCase()); toast('Linking…'); const ok = await syncNow(); toast(ok ? 'Linked ✓ progress synced' : 'Could not reach sync — check the code / internet'); routes.settings(); });
    on('syNow', async () => { const ok = await syncNow(); toast(ok ? 'Synced ✓' : 'Sync failed, try again'); });
    on('syOff', () => { if (!confirm('Stop syncing on this device? Your progress stays here.')) return; setSyncCode(''); routes.settings(); });
    on('syCopy', () => { try { navigator.clipboard.writeText(syncCode()); toast('Code copied'); } catch (e) { } });
    on('mvShow', () => { const t = $('#mvOut'); t.value = 'NETC1:' + btoa(unescape(encodeURIComponent(JSON.stringify(S)))); t.hidden = false; $('#mvCopy').hidden = false; t.focus(); t.select(); });
    on('mvCopy', () => { const t = $('#mvOut'); t.select(); try { navigator.clipboard.writeText(t.value).then(() => toast('Copied — now paste it in the app'), () => { document.execCommand('copy'); toast('Copied'); }); } catch (e) { document.execCommand('copy'); toast('Copied'); } });
    on('mvMerge', () => {
      try {
        let v = ($('#mvIn').value || '').trim(); if (!v) return toast('Paste the progress text first');
        const d = v.startsWith('NETC1:') ? JSON.parse(decodeURIComponent(escape(atob(v.slice(6))))) : JSON.parse(v);
        const data = d && d.data ? d.data : d; if (!isObj(data) || !('done' in data || 'answered' in data || 'results' in data)) throw new Error('bad');
        S = mergeState(S, Object.assign({}, data, { updatedAt: data.updatedAt || 1 })); save(); loadState(); applyTheme(); toast('Progress merged ✓'); go('home');
      } catch (e) { toast('That text is not valid progress data'); }
    });
    $('#stExam').onchange = e => { if (e.target.value) { S.exam = e.target.value; save(); toast('Exam date saved'); } };
    const goal = () => { S.goal = { s: Math.max(1, Math.min(30, +$('#stGs').value || 3)), q: Math.max(5, Math.min(300, +$('#stGq').value || 25)) }; save(); toast('Daily goal saved'); };
    $('#stGs').onchange = goal; $('#stGq').onchange = goal;
    $('#stTheme').onchange = e => { S.theme = e.target.value; save(); applyTheme(); };
    $('#stFs').oninput = e => { setFs(+e.target.value); $('#fsLbl').textContent = S.fs + 'px'; };
    $('#stRate').onchange = e => { const r = parseFloat(e.target.value) || 1; try { localStorage.setItem('netc_rate', r); } catch (err) { } if (window.audioSetRate) window.audioSetRate(r); toast('Audio speed set to ' + r + '×'); };
    $('#stTour').onclick = () => { S.onboarded = 0; save(); go('home'); };
    $('#stExport').onclick = () => {
      let rate = null; try { rate = localStorage.getItem('netc_rate'); } catch (e) { }
      const blob = new Blob([JSON.stringify({ app: 'netc', v: 1, exported: new Date().toISOString(), data: S, rate }, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'net-commerce-progress-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); toast('Backup downloaded');
    };
    $('#stImport').onchange = e => {
      const f = e.target.files[0]; if (!f) return; const rd = new FileReader();
      rd.onload = () => {
        try {
          const j = JSON.parse(rd.result); const d = j && j.data ? j.data : j;
          if (!d || typeof d !== 'object' || !('done' in d || 'answered' in d || 'results' in d)) throw new Error('bad');
          if (!confirm('Replace your current progress with the backup from ' + (j.exported ? j.exported.slice(0, 10) : 'this file') + '?')) return;
          localStorage.setItem(KEY, JSON.stringify(d)); if (j.rate) localStorage.setItem('netc_rate', j.rate);
          loadState(); save(); applyTheme(); toast('Progress restored ✓'); go('home');
        } catch (err) { toast('That file is not a valid progress backup'); }
      };
      rd.readAsText(f); e.target.value = '';
    };
    $('#stReset').onclick = () => {
      if (!confirm('Erase ALL progress on this device? This cannot be undone.')) return;
      if (!confirm('Are you absolutely sure? Notes read, results, bookmarks, mistakes and flashcard progress will be deleted.')) return;
      const keep = { theme: S.theme, exam: S.exam, onboarded: 1 }; S = Object.assign(DEF(), keep); save({ force: true }); toast('Progress reset'); go('home');
    };
  };

  /* ---------- SEARCH (full results page) ---------- */
  let SQ = '';
  routes.search = function () {
    view.innerHTML = `<div class="card row mb" style="padding:12px 16px">${ic('search')}<input id="sPage" class="input" style="flex:1;border:0;min-width:0" placeholder="Search notes, tricks and PYQs…" value="${esc(SQ)}" aria-label="Search" autocomplete="off"></div><div id="sRes"></div>`;
    const inp = $('#sPage'); let h;
    inp.oninput = () => { clearTimeout(h); h = setTimeout(() => { SQ = inp.value; paintSearch(); }, 220); };
    paintSearch(); if (!SQ) inp.focus();
  };
  function paintSearch() {
    const box = $('#sRes'); if (!box) return;
    const q = SQ.trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = '<div class="empty"><div class="em">🔎</div><b>Search everything</b>Type at least 2 letters, e.g. NPV, syllogism, Section 80C.</div>'; return; }
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig');
    const mark = t => esc(t).replace(re, m => '<mark>' + m + '</mark>');
    const idx = searchIndex(); const hits = [];
    idx.secs.forEach(x => { const k = x.t.toLowerCase().indexOf(q); if (k >= 0) hits.push({ u: x.u, i: x.i, h: x.h, snip: x.t.slice(Math.max(0, k - 70), k + 130) }); });
    idx.tricks.forEach(x => { if (x.t.toLowerCase().includes(q)) hits.push({ u: x.u, trick: 1, h: x.h, snip: x.b.slice(0, 200) }); });
    const qh = []; for (let j = 0; j < idx.qs.length && qh.length < 30; j++) if (idx.qs[j].t.includes(q)) qh.push(idx.qs[j].q);
    box.innerHTML = `<h2>Results for “${esc(SQ)}”</h2><p class="muted">${hits.length} notes · ${qh.length}${qh.length === 30 ? '+' : ''} PYQs</p>
      ${hits.slice(0, 40).map(h => `<a class="search-hit" href="#unit-${h.u.id}-${h.trick ? 'tricks' : 'learn'}" data-sec="${h.i ?? ''}"><div class="small muted">P${h.u.paper} · Unit ${h.u.no} ${esc(h.u.title)}${h.trick ? ' · memory trick' : ''}</div><b>${mark(strip(h.h))}</b><div class="small">…${mark(h.snip)}…</div></a>`).join('')}
      ${qh.length ? '<h3 class="mt2">From PYQs</h3>' : ''}<div id="sq">${qh.map(x => pyqCard(x, null)).join('')}</div>
      ${!hits.length && !qh.length ? '<div class="empty"><div class="em">🤔</div><b>No matches</b>Try a shorter or different word.</div>' : ''}`;
    bindPyqCards($('#sq'));
    $$('[data-sec]', box).forEach(a => a.addEventListener('click', () => { const s = a.dataset.sec; if (s !== '') { PENDING_SEC = +s; if (location.hash === a.getAttribute('href')) render(); } }));
  }
  let SIDX = null;
  function searchIndex() {
    if (SIDX) return SIDX;
    SIDX = { secs: [], tricks: [], qs: [] };
    UNITS.forEach(u => {
      u.sections.forEach((s, i) => SIDX.secs.push({ u, i, h: s.h, ht: strip(s.h).toLowerCase(), t: strip(s.h + ' ' + (s.html || '')) }));
      u.tricks.forEach(t => SIDX.tricks.push({ u, h: t[0], t: strip(t[0] + ' ' + t[1]), b: strip(t[1]) }));
    });
    SIDX.qs = QS.map(x => ({ q: x, t: strip(x.q + ' ' + x.o.join(' ') + ' ' + x.e).toLowerCase() }));
    return SIDX;
  }

  /* ---------- COMMAND PALETTE (Ctrl/Cmd+K) ---------- */
  const PAGES = [['Dashboard', 'home', 'home'], ['How to qualify', 'guide', 'compass'], ['Trends & weightage', 'trends', 'chart'], ['Paper 1 units', 'paper-1', 'book'], ['Paper 2 units', 'paper-2', 'briefcase'], ['Flashcards', 'flash', 'layers'], ['Quick revision', 'revise', 'zap'], ['PYQ practice', 'practice', 'target'], ['Mock tests & papers', 'mocks', 'timer'], ['Bookmarks & mistakes', 'saved', 'bookmark'], ['10-day crash plan', 'plan', 'calendar'], ['Settings', 'settings', 'sliders']];
  function openPalette() {
    const m = openModal(`<div class="cmd-in">${ic('search')}<input id="cmdQ" placeholder="Search units, sections, tricks, PYQs…" autocomplete="off" aria-label="Search" role="combobox" aria-controls="cmdList" aria-expanded="true"><kbd>Esc</kbd></div><div class="cmd-list" id="cmdList" role="listbox"></div><div class="cmd-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>?</kbd> shortcuts</span></div>`, { pad: false, label: 'Search' });
    const inp = $('#cmdQ'), list = $('#cmdList'); let items = [], sel = 0, h;
    function paint() {
      const q = inp.value.trim().toLowerCase(); items = []; let html = '';
      const group = (name, arr) => { if (!arr.length) return; html += `<div class="cmd-g">${name}</div>`; arr.forEach(it => { it.n = items.length; items.push(it); html += `<div class="cmd-item" role="option" data-n="${it.n}" id="ci${it.n}"><span class="ci" ${it.color ? `style="background:${it.color};color:#fff"` : ''}>${it.icon}</span><div><b>${it.title}</b>${it.sub ? `<small>${it.sub}</small>` : ''}</div></div>`; }); };
      if (!q) {
        const last = S.last && UBY[S.last.u] && UBY[S.last.u].sections[S.last.i];
        if (last) group('Continue', [{ icon: ic('play', 'sm'), title: esc(strip(last.h)), sub: 'Unit ' + UBY[S.last.u].no + ' · ' + esc(UBY[S.last.u].title), go: 'unit-' + S.last.u + '-learn-s' + S.last.i }]);
        group('Actions', [{ icon: ic('sparkles', 'sm'), title: 'Smart practice (20 Qs)', sub: 'Weak units + mistakes + unseen', act: smartPractice }, { icon: ic('moon', 'sm'), title: 'Toggle dark mode', act: toggleTheme }]);
        group('Go to', PAGES.map(p => ({ icon: ic(p[2], 'sm'), title: p[0], go: p[1] })));
      } else {
        const idx = searchIndex();
        group('Pages', PAGES.filter(p => p[0].toLowerCase().includes(q)).slice(0, 4).map(p => ({ icon: ic(p[2], 'sm'), title: p[0], go: p[1] })));
        group('Units', UNITS.filter(u => u.title.toLowerCase().includes(q) || ('p' + u.paper + 'u' + u.no) === q).slice(0, 5).map(u => ({ icon: u.no, color: u.color, title: esc(u.title), sub: 'Paper ' + u.paper + ' · Unit ' + u.no, go: 'unit-' + u.id })));
        const sh = idx.secs.filter(x => x.ht.includes(q)); const sb = q.length >= 3 ? idx.secs.filter(x => !x.ht.includes(q) && x.t.toLowerCase().includes(q)) : [];
        group('Sections', sh.concat(sb).slice(0, 7).map(x => { const k = x.t.toLowerCase().indexOf(q); return { icon: ic('book', 'sm'), title: esc(strip(x.h)), sub: 'P' + x.u.paper + ' U' + x.u.no + ' · ' + esc(x.ht.includes(q) ? x.u.title : '…' + x.t.slice(Math.max(0, k - 30), k + 60) + '…'), go: 'unit-' + x.u.id + '-learn-s' + x.i }; }));
        group('Memory tricks', idx.tricks.filter(x => x.t.toLowerCase().includes(q)).slice(0, 4).map(x => ({ icon: ic('bulb', 'sm'), title: esc(strip(x.h)), sub: 'P' + x.u.paper + ' U' + x.u.no + ' · ' + esc(x.u.title), go: 'unit-' + x.u.id + '-tricks' })));
        if (q.length >= 3) { const qh = []; for (let j = 0; j < idx.qs.length && qh.length < 5; j++) if (idx.qs[j].t.includes(q)) qh.push(idx.qs[j].q); group('PYQs', qh.map(x => ({ icon: ic('target', 'sm'), title: esc(strip(x.q).slice(0, 90)), sub: 'PYQ · ' + x.c + ' · P' + x.p + ' ' + esc(uname(x.p, x.u)), search: true }))); }
        group('Everything', [{ icon: ic('search', 'sm'), title: 'See all results for “' + esc(inp.value.trim()) + '”', search: true }]);
      }
      list.innerHTML = html; sel = 0; hi();
      $$('.cmd-item', list).forEach(el => { el.onclick = () => run(items[+el.dataset.n]); el.onmousemove = () => { if (sel !== +el.dataset.n) { sel = +el.dataset.n; hi(true); } }; });
    }
    function hi(noScroll) { $$('.cmd-item', list).forEach(el => el.classList.toggle('on', +el.dataset.n === sel)); const el = $('#ci' + sel); if (el) { inp.setAttribute('aria-activedescendant', 'ci' + sel); if (!noScroll) el.scrollIntoView({ block: 'nearest' }); } }
    function run(it) {
      if (!it) return; closeModal();
      if (it.act) return it.act();
      if (it.search) { SQ = inp.value.trim(); return go('search'); }
      const s = /-learn-s(\d+)$/.exec(it.go); if (s && location.hash.slice(1) === it.go) { PENDING_SEC = +s[1]; }
      go(it.go);
    }
    inp.oninput = () => { clearTimeout(h); h = setTimeout(paint, 90); };
    inp.onkeydown = e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); hi(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); hi(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(items[sel]); }
    };
    paint();
    return m;
  }
  function helpOverlay() {
    openModal(`<div class="row"><h2 style="margin:0">Keyboard shortcuts</h2><span class="spacer"></span><button class="icon-btn" id="hClose" aria-label="Close">${ic('x')}</button></div>
      <div class="keys mt">
        <span><kbd>Ctrl</kbd> <kbd>K</kbd> / <kbd>/</kbd></span><span>Search everything</span>
        <span><kbd>?</kbd></span><span>Show this help</span>
        <span><kbd>J</kbd> / <kbd>K</kbd></span><span>Next / previous section (notes)</span>
        <span><kbd>F</kbd></span><span>Focus reading mode (Esc exits)</span>
        <span><kbd>1</kbd>–<kbd>4</kbd></span><span>Choose an option (tests)</span>
        <span><kbd>←</kbd> <kbd>→</kbd></span><span>Previous / next question; flashcards: again / know it</span>
        <span><kbd>M</kbd></span><span>Mark for review (exam mode)</span>
        <span><kbd>Space</kbd></span><span>Flip flashcard</span>
        <span><kbd>G</kbd> then <kbd>H</kbd></span><span>Go to dashboard</span>
      </div>`, { label: 'Keyboard shortcuts' });
    $('#hClose').onclick = closeModal;
  }

  /* ---------- global keys ---------- */
  let gPending = 0;
  document.addEventListener('keydown', e => {
    const typing = /input|select|textarea/i.test(e.target.tagName) || e.target.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (MODAL) closeModal(); else openPalette(); return; }
    if (e.key === 'Escape') { if (MODAL) { e.preventDefault(); closeModal(); return; } if (document.body.classList.contains('focus')) { document.body.classList.remove('focus'); return; } if ($('#sidebar').classList.contains('open')) { $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('show'); } return; }
    if (MODAL || typing || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (T && location.hash === '#test') {
      if (['1', '2', '3', '4', '5'].includes(k)) { choose(+k - 1); return; }
      if (k === 'ArrowRight' && T.cur < T.qs.length - 1) { T.cur++; paintTest(); return; }
      if (k === 'ArrowLeft' && T.cur > 0) { T.cur--; paintTest(); return; }
      if ((k === 'm' || k === 'M') && T.mode === 'exam') { const id = T.qs[T.cur]; T.rev[id] = !T.rev[id]; paintTest(); return; }
    }
    if (FC && $('#fc')) {
      if (k === 'ArrowRight') { e.preventDefault(); FC.answer(true); return; }
      if (k === 'ArrowLeft') { e.preventDefault(); FC.answer(false); return; }
      if (k === ' ' && document.activeElement === document.body) { e.preventDefault(); FC.flip(); return; }
    }
    if (k === '/') { e.preventDefault(); openPalette(); return; }
    if (k === '?') { e.preventDefault(); helpOverlay(); return; }
    if (LEARN && (k === 'j' || k === 'J')) { LEARN.next(); return; }
    if (LEARN && (k === 'k' || k === 'K')) { LEARN.prev(); return; }
    if (LEARN && (k === 'f' || k === 'F')) { toggleFocus(); return; }
    if (k === 'g') { gPending = Date.now(); return; }
    if (gPending && Date.now() - gPending < 1000) { gPending = 0; const m = { h: 'home', p: 'practice', m: 'mocks', f: 'flash', s: 'saved', l: 'learn' }[k]; if (m) go(m); }
  });
  window.addEventListener('beforeunload', e => { if (T && T.mode === 'exam') { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- chrome wiring ---------- */
  const ov = document.createElement('div'); ov.className = 'overlay'; ov.id = 'overlay'; document.body.appendChild(ov);
  const openNav = () => { $('#sidebar').classList.add('open'); ov.classList.add('show'); };
  $('#menuBtn').onclick = openNav; $('#moreBtn').onclick = openNav;
  ov.onclick = () => { $('#sidebar').classList.remove('open'); ov.classList.remove('show'); };
  $('#searchBtn').onclick = openPalette;
  $('#helpBtn').onclick = helpOverlay;
  const isDark = () => S.theme ? S.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme() {
    const t = S.theme; if (t) document.documentElement.setAttribute('data-theme', t); else document.documentElement.removeAttribute('data-theme');
    const dark = isDark();
    $('#themeBtn').innerHTML = (dark ? ic('sun', 'sm') + ' Light mode' : ic('moon', 'sm') + ' Dark mode');
    $('#themeTop').innerHTML = ic(dark ? 'sun' : 'moon'); $('#themeTop').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const mc = document.querySelector('meta[name="theme-color"]'); if (mc) mc.content = dark ? '#0a0d17' : '#4f46e5';
  }
  function toggleTheme() { S.theme = isDark() ? 'light' : 'dark'; save(); applyTheme(); }
  $('#themeBtn').onclick = toggleTheme; $('#themeTop').onclick = toggleTheme;
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (!S.theme) applyTheme(); }); } catch (e) { }
  window.addEventListener('storage', e => { if (e.key === KEY) { loadState(); paintChrome(); } });
  hydrateIcons(document);
  document.documentElement.style.setProperty('--read-fs', S.fs + 'px');
  applyTheme(); paintChrome(); render();
  void ucolor;
})();
