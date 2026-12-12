// Classify every PYQ by format and write per-unit digests + a summary JSON
const fs = require('fs'), path = require('path');
global.window = global; global.UNITS = [];
['p1_notes','p1_notes_b','p2_notes_a','p2_notes_b','pyq'].forEach(f => require(process.cwd() + '/data/' + f + '.js'));
const strip = s => String(s).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/[ \t]+/g, ' ').trim();
function fmt(q) {
  const t = strip(q.q), o = q.o.map(strip).join(' | ');
  if (/assertion/i.test(t)) return 'A-R';
  if (/match|list\s*[-–]?\s*i\b|list\s*[-–]?\s*I\b/i.test(t) || /[a-d]\s*[-–]\s*(i{1,3}|iv)\b/i.test(o)) return 'MATCH';
  if (/arrange|sequence|chronolog|ascending|descending|correct order|logical order|order of/i.test(t)) return 'ORDER';
  if (/statement\s*(i|1)\b/i.test(t)) return 'TWO-STATEMENT';
  if (/(which|identify).{0,60}(correct|true|incorrect|false|not)/i.test(t) && /\b(A|B|C|D)\b.*(only|and)/.test(o)) return 'MULTI-STATEMENT';
  if (q.o.every(x => /^[\s₹Rs.\d,%:/\-–()a-z×x]+$/i.test(strip(x)) && /\d/.test(strip(x)))) return 'NUMERIC';
  return 'DIRECT';
}
const units = {}; const sum = {};
for (const q of PYQ.q) {
  const u = 'p' + q.p + 'u' + q.u, f = fmt(q);
  (units[u] = units[u] || []).push({ q, f });
  sum[u] = sum[u] || { total: 0, formats: {}, years: {} };
  sum[u].total++; sum[u].formats[f] = (sum[u].formats[f] || 0) + 1;
  (strip(q.q + ' ' + q.o[q.a]).match(/\b(1[89]\d\d|20[0-2]\d)\b/g) || []).forEach(y => sum[u].years[y] = (sum[u].years[y] || 0) + 1);
}
const out = path.join(__dirname);
for (const [u, arr] of Object.entries(units)) {
  const order = ['ORDER', 'MATCH', 'NUMERIC', 'A-R', 'TWO-STATEMENT', 'MULTI-STATEMENT', 'DIRECT'];
  arr.sort((a, b) => order.indexOf(a.f) - order.indexOf(b.f));
  const lines = arr.map(({ q, f }) => `[${f}] (${q.c}) ${strip(q.q).replace(/\n+/g, ' / ').slice(0, 700)}\n   OPTIONS: ${q.o.map((o, i) => (i + 1) + ') ' + strip(o)).join('  ')}\n   ANSWER: (${q.a + 1}) ${strip(q.o[q.a])}${q.e ? '\n   WHY: ' + strip(q.e).slice(0, 260) : ''}`);
  fs.writeFileSync(path.join(out, 'digest_' + u + '.txt'), `UNIT ${u} — ${arr.length} PYQs. Formats: ${JSON.stringify(sum[u].formats)}\n\n` + lines.join('\n\n'));
}
fs.writeFileSync(path.join(out, 'summary.json'), JSON.stringify(sum, null, 1));
const tot = {}; Object.values(sum).forEach(s => Object.entries(s.formats).forEach(([k, v]) => tot[k] = (tot[k] || 0) + v));
console.log('overall', tot);
for (const [u, s] of Object.entries(sum).sort()) console.log(u, s.total, JSON.stringify(s.formats));
