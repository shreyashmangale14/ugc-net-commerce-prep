// Maps every PYQ to the best-matching section of its unit (TF-IDF cosine) and writes app/data/sec_map.js
// usage (from app/): node ../tools/map_sections.js
const fs = require('fs');
global.window = global; global.UNITS = [];
const load = f => { if (fs.existsSync('data/' + f)) require(process.cwd() + '/data/' + f); };
['p1_notes.js', 'p1_notes_b.js', 'p2_notes_a.js', 'p2_notes_b.js', 'pyq.js', 'extra_core.js', 'audio_p1a.js'].forEach(load);
fs.readdirSync('data').filter(f => /^x2?_.*\.js$/.test(f)).sort((a, b) => (a.startsWith('x2_') - b.startsWith('x2_')) || a.localeCompare(b)).forEach(load);
const STOP = new Set(('the of and to in a is for by on with as an or be are which from that this at its all none above both only not their it was has have can than other into such these those under any more one two three four five given following correct statement statements list match choose answer options option below incorrect true false regard regarding respect reference also when what who whom whose how many most least may must should would could will shall there then them they his her him she he we our you your about after before between during each per out over same some very just like used using use called known refers refer means meaning based type types case example examples').split(' '));
const tok = s => (s.replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-z][a-z0-9]+/g) || []).filter(w => w.length > 2 && !STOP.has(w)).map(w => w.replace(/(ies)$/, 'y').replace(/(?<!s)s$/, ''));
const out = {}, stat = {};
for (const u of UNITS) {
  const docs = u.sections.map((s, i) => { const x = (EXTRA[u.id + ':' + i] || { w: [] }); return tok(s.h + ' ' + s.h + ' ' + s.html + ' ' + x.w.map(w => w[0]).join(' ')); });
  const df = {}; docs.forEach(d => new Set(d).forEach(w => df[w] = (df[w] || 0) + 1));
  const N = docs.length, idf = w => Math.log((N + 1) / ((df[w] || 0) + 0.5));
  const vec = toks => { const v = {}; toks.forEach(w => v[w] = (v[w] || 0) + 1); let n = 0; for (const w in v) { v[w] = (1 + Math.log(v[w])) * idf(w); n += v[w] * v[w]; } n = Math.sqrt(n) || 1; for (const w in v) v[w] /= n; return v; };
  const SV = docs.map(vec);
  const qs = PYQ.q.filter(q => 'p' + q.p + 'u' + q.u === u.id);
  for (const q of qs) {
    const pass = q.pid && PYQ.passages[q.pid];
    if (u.id === 'p1u3' || u.id === 'p1u7') { // passage/table units: map to the first section (method)
      (out[u.id + ':0'] = out[u.id + ':0'] || []).push(q.id); continue;
    }
    const qv = vec(tok(q.q + ' ' + q.o.join(' ') + ' ' + q.o[q.a] + ' ' + q.e));
    let best = 0, bs = -1;
    SV.forEach((sv, i) => { let s = 0; for (const w in qv) if (sv[w]) s += qv[w] * sv[w]; if (s > bs) { bs = s; best = i; } });
    (out[u.id + ':' + best] = out[u.id + ':' + best] || []).push(q.id);
  }
}
fs.writeFileSync('data/sec_map.js', 'window.SECMAP=' + JSON.stringify(out) + ';');
const byId = Object.fromEntries(PYQ.q.map(q => [q.id, q]));
let zero = 0, tot = 0;
for (const u of UNITS) u.sections.forEach((s, i) => { tot++; const ids = out[u.id + ':' + i] || []; const cyc = new Set(ids.map(id => byId[id].c)); if (!ids.length) zero++; if (process.argv[2]) console.log(u.id + ':' + i, ids.length, cyc.size, s.h); });
console.log('sections', tot, 'with no PYQ', zero, 'mapped', Object.values(out).flat().length, 'of', PYQ.q.length);
