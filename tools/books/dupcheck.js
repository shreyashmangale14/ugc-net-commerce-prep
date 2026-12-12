// usage: node dupcheck.js "<question text>"  -> prints the closest existing PYQ(s) in app/data/pyq.js and out/pyq_*.json
const fs = require('fs'), path = require('path');
global.window = global; require(path.join(__dirname, '../../app/data/pyq.js'));
let bank = PYQ.q.map(q => ({ id: q.id, c: q.c, t: q.q }));
for (const f of fs.readdirSync(path.join(__dirname, 'out')).filter(f => /^pyq_.*\.json$/.test(f))) {
  try { const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', f))); (d.q || d).forEach(q => bank.push({ id: f + '#' + q.n, c: q.label || q.cycle, t: q.q })); } catch (e) {}
}
const tok = s => new Set((s.replace(/<[^>]+>/g, ' ').toLowerCase().match(/[a-z0-9]{3,}/g) || []));
const A = tok(process.argv.slice(2).join(' '));
const sc = bank.map(b => { const B = tok(b.t); let i = 0; A.forEach(w => B.has(w) && i++); return { ...b, s: i / (A.size + B.size - i || 1) }; }).sort((x, y) => y.s - x.s).slice(0, 3);
sc.forEach(b => console.log(b.s.toFixed(2), b.c, b.id, '|', b.t.replace(/\s+/g, ' ').slice(0, 110)));
