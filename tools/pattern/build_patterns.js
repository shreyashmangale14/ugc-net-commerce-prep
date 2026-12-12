// Generates app/data/x3_patterns.js: per-unit "PYQ pattern" sections built ONLY from real PYQs + official keys.
// usage (from app/): node ../tools/pattern/build_patterns.js
const fs = require('fs');
global.window = global; global.UNITS = [];
['p1_notes', 'p1_notes_b', 'p2_notes_a', 'p2_notes_b', 'pyq', 'extra_core'].forEach(f => require(process.cwd() + '/data/' + f + '.js'));
fs.readdirSync('data').filter(f => /^x2?_.*\.js$/.test(f)).sort((a, b) => (a.startsWith('x2_') - b.startsWith('x2_')) || a.localeCompare(b)).forEach(f => require(process.cwd() + '/data/' + f));
require(process.cwd() + '/data/sec_map.js');
const QBY = Object.fromEntries(PYQ.q.map(q => [q.id, q]));
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
const rank = c => { c = String(c); const ys = c.match(/20\d\d/g); if (!ys) return 0; const m = (c.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i) || [])[1]; return Math.max(...ys.map(Number)) * 100 + (m ? MON[m.toLowerCase()] : 6.5); };
const byNew = (a, b) => rank(b.c) - rank(a.c) || a.n - b.n;
const esc = s => String(s).replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').trim();
const era = c => { const y = Math.floor(rank(c) / 100); return y <= 2018 ? '2014–18' : y <= 2023 ? '2019–23' : '2024–26'; };
function fmt(q) {
  const t = plain(q.q), o = q.o.map(plain).join(' | ');
  if (/assertion/i.test(t)) return 'A-R';
  if (/match|list\s*[-–]?\s*i\b/i.test(t) || /[a-d]\s*[-–]\s*(i{1,3}|iv)\b/i.test(o)) return 'MATCH';
  if (/arrange|sequence|chronolog|ascending|descending|correct order|logical order|order of/i.test(t)) return 'ORDER';
  if (/statement\s*(i|1)\b/i.test(t)) return 'STATEMENT';
  if (/(which|identify).{0,60}(correct|true|incorrect|false|not)/i.test(t) && /\b(A|B|C|D)\b.*(only|and)/.test(o)) return 'STATEMENT';
  if (q.o.every(x => /^[\s₹Rs.\d,%:/\-–()a-z×x]+$/i.test(plain(x)) && /\d/.test(plain(x)))) return 'NUMERIC';
  return 'DIRECT';
}
const NAMES = { DIRECT: 'Direct fact / concept', MATCH: 'Match the list', ORDER: 'Arrange in order (sequence, chronology, ascending/descending)', NUMERIC: 'Numerical / calculation', 'A-R': 'Assertion–Reason', STATEMENT: 'Statements true/false (two-statement or multi-statement)' };
const TIPS = {
  DIRECT: 'Learn the one-line definitions, names, years and "who said what". Most are recall; eliminate options that belong to a different concept family.',
  MATCH: 'Fix the ONE pair you are surest of, strike every option code that contradicts it, then confirm with a second pair — usually only one code survives.',
  ORDER: 'Find the first and the last item first (oldest/newest, smallest/largest, first step/last step); usually only one option fits both ends.',
  NUMERIC: 'Write the formula first, then plug numbers; check the units (₹ lakh vs crore, % vs points). Use options to back-solve when stuck.',
  'A-R': 'Judge A alone, then R alone. Only if BOTH are true ask "does R explain WHY A happens?" — a true but unrelated R is the classic trap.',
  STATEMENT: 'Mark each statement T/F separately; watch absolute words (always, only, never, all) — they are usually false.'
};
function orderSolved(q) {
  const t = plain(q.q.replace(/\n/g, ' '));
  const items = {}; const re = /(?:^|\s|\()([A-E])[.)]\s+(.+?)(?=\s\(?[A-E][.)]\s|\s*Choose|$)/g; let m;
  while ((m = re.exec(t))) { const v = m[2].trim(); if (v && !items[m[1]]) items[m[1]] = v; }
  const seq = (plain(q.o[q.a]).match(/\b[A-E]\b/g) || []);
  if (seq.length < 3 || seq.some(l => !items[l]) || new Set(seq).size !== seq.length) return null;
  const stem = t.split(/(?:^|\s|\()A[.)]\s/)[0].trim();
  return { stem, list: seq.map(l => items[l]) };
}
function matchSolved(q) {
  const t = plain(q.q.replace(/\n/g, ' \u2028 ')).replace(/\u2028/g, ' ');
  const code = [...plain(q.o[q.a]).matchAll(/([A-Da-d])\s*[-–:]\s*\(?(i{1,3}v?|iv|I{1,3}V?|IV|[1-4])\)?/g)].map(m => [m[1].toUpperCase(), m[2].toUpperCase().replace(/^1$/, 'I').replace(/^2$/, 'II').replace(/^3$/, 'III').replace(/^4$/, 'IV')]);
  if (code.length < 3) return null;
  const mk = /(?:^|\s|\()([A-D]|IV|I{1,3})[.)]?\s+/g; const toks = []; let m;
  while ((m = mk.exec(t))) toks.push({ k: m[1], i: m.index + m[0].length, s: m.index });
  const L = {}, R = {};
  const bad = v => !v || v.length < 2 || v.length > 140 || /^(with|and|of|the|in|to|for|from|by|is|are|as)$/i.test(v) || /^\(.*\)?$/.test(v) || /^\(/.test(v) || /\b(list|column|choose|match|codes?)\b/i.test(v) || /^[\s\-–:()]*$/.test(v);
  for (let j = 0; j < toks.length; j++) {
    const end = j + 1 < toks.length ? toks[j + 1].s : t.length;
    let v = t.slice(toks[j].i, end).replace(/\s*Choose.*$/i, '').replace(/\s*(LIST|List|Column)\s*[-–]?\s*(II|2|B)\b.*$/, '').replace(/[\s:–-]+$/, '').trim();
    if (bad(v)) continue; const k = toks[j].k;
    if (/^[A-D]$/.test(k)) { if (!L[k]) L[k] = v; } else if (!R[k]) R[k] = v;
  }
  const pairs = code.map(([a, b]) => [L[a], R[b]]);
  if (pairs.some(p => !p[0] || !p[1]) || new Set(pairs.map(p => p[1])).size !== pairs.length || new Set(pairs.map(p => p[0])).size !== pairs.length) return null;
  const heads = t.match(/List\s*[-–]?\s*I\s*\(([^)]+)\)[\s\S]*?List\s*[-–]?\s*II\s*\(([^)]+)\)/i);
  return { pairs, h1: heads ? heads[1] : 'List I', h2: heads ? heads[2] : 'List II' };
}
const CDIR = require('path').join(__dirname, 'compiled');
const comp = id => { try { return JSON.parse(fs.readFileSync(require('path').join(CDIR, id + '.json'), 'utf8')); } catch (e) { return {}; } };
const MT = { sequences: 'Master sequence & chronology lists (whole syllabus, sorted)', matches: 'Master match tables (all pairs, compiled)', numbers: 'Master numbers, rates & formulas', traps: 'Master true/false traps (compiled)', keywords: 'Keyword → answer cues (instant recall)' };
const MINTRO = { sequences: 'Every order/chronology family of this unit compiled into one sorted list each — from the whole syllabus and every PYQ, not question by question. Ideal for last-day revision.', matches: 'Every match-the-list family compiled into one complete table each — learn the families; UGC mixes items from them.', numbers: 'All rates, limits, years-as-numbers and formulas of this unit in one place (current law; old values asked in PYQs are noted).', traps: 'The statements UGC keeps testing, compiled and de-duplicated: what is TRUE, what is FALSE, and why.', keywords: 'Trigger words that point straight to the answer — read the question, spot the keyword, pick the option.' };
let js = '/* AUTO-GENERATED by tools/pattern/build_patterns.js from all PYQs + official keys. Do not edit by hand. */\n';
const stats = {};
for (const u of UNITS) {
  const qs = PYQ.q.filter(q => 'p' + q.p + 'u' + q.u === u.id).sort(byNew);
  if (!qs.length) continue;
  const by = {}; qs.forEach(q => (by[fmt(q)] = by[fmt(q)] || []).push(q));
  const C = comp(u.id); const used = {};
  const master = k => (C[k] && C[k].trim()) ? (used[k] = 1, `<p>${MINTRO[k]}</p>` + C[k]) : null;
  const n = qs.length; const eras = ['2014–18', '2019–23', '2024–26'];
  const eraCount = f => eras.map(e => (by[f] || []).filter(q => era(q.c) === e).length);
  const eraTot = eras.map(e => qs.filter(q => era(q.c) === e).length);
  // top topics from the PYQ→section map
  const top = u.sections.map((s, i) => ({ h: s.h, ids: (SECMAP[u.id + ':' + i] || []).filter(id => QBY[id]) })).filter(x => x.ids.length).sort((a, b) => b.ids.length - a.ids.length).slice(0, 10);
  const fmts = Object.keys(NAMES).filter(f => by[f]);
  let html = `<p>Built from <b>all ${n} real PYQs</b> of this unit (2014–2026) and their official keys. Read this first: it shows exactly <b>how</b> this unit is examined, so the notes below make sense in exam terms.</p>
<table><tr><th>Question format</th><th>PYQs</th><th>Share</th><th>Trend 2014–18 → 19–23 → 24–26</th></tr>${fmts.map(f => { const c = eraCount(f); return `<tr><td>${NAMES[f]}</td><td>${by[f].length}</td><td>${Math.round(by[f].length * 100 / n)}%</td><td>${c.map((x, i) => eraTot[i] ? Math.round(x * 100 / eraTot[i]) + '%' : '–').join(' → ')}</td></tr>`; }).join('')}</table>
<h3>Most-asked topics (by number of PYQs)</h3><table><tr><th>#</th><th>Topic in these notes</th><th>PYQs</th></tr>${top.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.h)}</td><td>${x.ids.length}</td></tr>`).join('')}</table>
<h3>How to crack each format here</h3><ul>${fmts.map(f => `<li><b>${NAMES[f]}:</b> ${TIPS[f]}</li>`).join('')}</ul>
<div class="box tip"><b>Below this section</b><p>${[by.ORDER && 'every <b>order / chronology</b> question solved as a ladder', by.MATCH && 'every <b>match-the-list</b> question turned into a ready pairs table', (by.NUMERIC && !(u.id === 'p1u7')) && 'the <b>numbers & calculations</b> asked', (by['A-R'] || by.STATEMENT) && 'the <b>assertion / statement verdicts</b>'].filter(Boolean).join(', ')} — newest papers first.</p></div>`;
  js += `NEW('${u.id}', { h: 'PYQ pattern map: how this unit is asked (${n} PYQs analysed)', hy: 1, pat: 1, html: ${JSON.stringify(html)} });\n`;
  stats[u.id] = { n, fmts: Object.fromEntries(fmts.map(f => [f, by[f].length])) };
  // ORDER ladders
  if (by.ORDER) {
    let ok = 0; const rows = by.ORDER.map(q => { const s = orderSolved(q); if (s) ok++; return s
      ? `<div class="box ex"><b>${esc(q.c)} · ${esc(s.stem.slice(0, 160))}</b><ol>${s.list.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>`
      : `<div class="box ex"><b>${esc(q.c)}</b><p style="white-space:pre-line">${q.q}</p><p><b>Correct order:</b> ${q.o[q.a]}</p></div>`; });
    const mh = master('sequences');
    js += `NEW('${u.id}', { h: ${JSON.stringify(mh ? MT.sequences : 'Order & chronology ladders: every sequence asked (solved)')}, hy: 1, pat: 1, html: ${JSON.stringify(mh || (`<p>${by.ORDER.length} "arrange in order" PYQs of this unit, already solved. Newest papers first.</p>` + rows.join('')))} });\n`;
  }
  if (by.MATCH) {
    const rows = by.MATCH.map(q => { const s = matchSolved(q); return s
      ? `<div class="box ex"><b>${esc(q.c)}</b><table><tr><th>${esc(s.h1)}</th><th>${esc(s.h2)}</th></tr>${s.pairs.map(p => `<tr><td>${esc(p[0])}</td><td>${esc(p[1])}</td></tr>`).join('')}</table></div>`
      : `<div class="box ex"><b>${esc(q.c)}</b><p style="white-space:pre-line">${q.q}</p><p><b>Answer:</b> ${q.o[q.a]}</p></div>`; });
    const mh = master('matches');
    js += `NEW('${u.id}', { h: ${JSON.stringify(mh ? MT.matches : 'Match-the-pair tables: every match question asked (solved)')}, hy: 1, pat: 1, html: ${JSON.stringify(mh || (`<p>${by.MATCH.length} match-the-list PYQs turned into ready pairs. Newest papers first.</p>` + rows.join('')))} });\n`;
  }
  if (by.NUMERIC && u.id !== 'p1u7') {
    const rows = by.NUMERIC.filter(q => !q.pid).slice(0, 80).map(q => `<tr><td>${esc(q.c)}</td><td style="white-space:pre-line">${q.q.length > 420 ? q.q.slice(0, 420) + '…' : q.q}</td><td><b>${q.o[q.a]}</b>${q.e ? `<div class="small muted">${q.e.length > 260 ? q.e.slice(0, 260) + '…' : q.e}</div>` : ''}</td></tr>`);
    if (rows.length) { const mh = master('numbers'); js += `NEW('${u.id}', { h: ${JSON.stringify(mh ? MT.numbers : 'Numbers, rates & calculations asked in PYQs')}, hy: 1, pat: 1, html: ${JSON.stringify(mh || `<p>Every numerical PYQ with answer and working (newest first).</p><table><tr><th>Paper</th><th>Question</th><th>Answer & working</th></tr>${rows.join('')}</table>`)} });\n`; }
  }
  const ar = (by['A-R'] || []).concat(by.STATEMENT || []).sort(byNew);
  if (ar.length) {
    const rows = ar.slice(0, 80).map(q => `<div class="box ex"><b>${esc(q.c)}</b><p style="white-space:pre-line">${q.q}</p><p><b>Verdict:</b> ${q.o[q.a]}</p>${q.e ? `<p class="small muted">${q.e}</p>` : ''}</div>`);
    const mh = master('traps');
    js += `NEW('${u.id}', { h: ${JSON.stringify(mh ? MT.traps : 'Assertion & statement verdicts: what UGC calls true or false')}, hy: 1, pat: 1, html: ${JSON.stringify(mh || (`<p>${ar.length} assertion–reason / statement PYQs with the official verdict. Newest first.</p>` + rows.join('')))} });\n`;
  }
  ['sequences', 'matches', 'numbers', 'traps', 'keywords'].forEach(k => { if (!used[k] && C[k] && C[k].trim()) js += `NEW('${u.id}', { h: ${JSON.stringify(MT[k])}, hy: 1, pat: 1, html: ${JSON.stringify(`<p>${MINTRO[k]}</p>` + C[k])} });\n`; });
}
fs.writeFileSync('data/x3_patterns.js', js);
console.log('written', (js.length / 1024).toFixed(0) + 'KB'); console.log(JSON.stringify(stats));
