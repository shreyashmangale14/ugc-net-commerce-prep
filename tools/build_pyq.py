import json, re, sys, glob, os, html
RAW, EXPL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
d = [x for r in RAW.split(',') for x in json.load(open(r))]
passages = {x['passage']: x['text'] for x in d if 'passage' in x}
qs = [x for x in d if 'id' in x]
ex = {}
for f in glob.glob(os.path.join(EXPL, '*.txt')):
    base = os.path.basename(f)[:-4]           # p1-dec2023
    p = int(base[1]); cyc = base[3:]
    for line in open(f):
        line = line.rstrip('\n')
        if not line.strip(): continue
        parts = line.split('|')
        n, u, e = parts[0], parts[1], parts[2]
        fix = int(parts[3]) - 1 if len(parts) > 3 and parts[3].strip() else None
        ex[(p, cyc, int(n))] = (u, e, fix)
BREAK = [r'(?<=\S)\s+(?=(?:List|LIST)\s*[-–]?\s*I{1,2}\b(?!\s*(?:with|\.|$)))',
         r'\s+(?=Statement\s+I{1,2}\s*:)',
         r'\s+(?=Assertion\s*[\'‘(]?\s*A\s*[\'’)]?\s*:)', r'\s+(?=Reasons?\s*[\'‘(]?\s*R\s*[\'’)]?\s*:)',
         r'\s+(?=(?:[A-E]\.|\([a-e]\)|[a-e]\))\s)', r'\s+(?=\([A-E]\)\s(?!and\b|is\b|:|\())',
         r'\s+(?=(?:I|II|III|IV|V)\.\s)', r'\s+(?=\((?:i|ii|iii|iv|v)\)\s)', r'\s+(?=(?:i|ii|iii|iv|v)\.\s)',
         r'\s+(?=[a-e]\.\s[A-Z])', r'\s+(?=Choose the)', r'\s+(?=In the light of)']
def fmt(q):
    q = ' '.join(q.split())
    q = html.escape(q, quote=False)
    for b in BREAK: q = re.sub(b, '\n', q)
    q = re.sub(r'(List|LIST)\s*([-–]?)\s*\n\s*(I{1,2})', r'\1 \2 \3', q)
    return q.strip()
def fmt_passage(t):
    t = ' '.join(t.split())
    return html.escape(t, quote=False)
out = []
for x in qs:
    cyc = x['cycle'].replace(' ', '').lower()
    k = (x['paper'], cyc, x['n'])
    if k not in ex: print('missing expl', k); continue
    u, e, fix = ex[k]
    if fix is not None: x['a'] = fix
    if u == 'X' or x['a'] is None: continue
    out.append({'id': x['id'], 'p': x['paper'], 'u': int(u), 'c': x['cycle'], 'n': x['n'], 'q': fmt(x['q']),
                'o': [html.escape(' '.join(o.split()), quote=False) for o in x['o']], 'a': x['a'], 'e': html.escape(e, quote=False),
                'pid': x.get('pid'), **({'mb': 1} if x.get('mb') else {})})
# --- extra PYQs extracted from books (tools/books/out/pyq_*.json) ---
EXTRA_P = {}
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'books', 'out', 'pyq_*.json'))):
    try: dj = json.load(open(f))
    except Exception as e: print('bad json', f, e); continue
    name = os.path.basename(f)[4:-5]
    for pid, t in (dj.get('passages') or {}).items(): EXTRA_P[pid] = t
    for x in dj.get('q', []):
        if str(x.get('u')) in ('X', 'x', 'None') or x.get('a') is None or len(x.get('o', [])) != 4: continue
        out.append({'id': f"bk-{name}-{x['n']}", 'p': dj.get('paper', 2), 'u': int(x['u']), 'c': x.get('label') or x.get('cycle', ''), 'n': x['n'],
                    'q': fmt(x['q']).replace('\n', '\n'), 'o': [html.escape(' '.join(str(o).split()), quote=False) for o in x['o']], 'a': int(x['a']),
                    'e': html.escape(x.get('e', ''), quote=False), 'pid': x.get('pid'), 'bk': 1})
used = {q['pid'] for q in out if q['pid']}
P = {pid: fmt_passage(t) for pid, t in passages.items() if pid in used}
# hand-formatted DI tables
TAB = {
 'p1-Dec2023-1': '<p>The table shows income and expenditure (₹ millions) of a company in 2018–2022 with profit/loss %. Some values are missing (–); calculate them if required.</p><table><tr><th>Year</th><th>Expenditure</th><th>Income</th><th>Profit (+) / Loss (–) %</th></tr><tr><td>2018</td><td>192</td><td>–</td><td>+15%</td></tr><tr><td>2019</td><td>248</td><td>–</td><td>–</td></tr><tr><td>2020</td><td>210</td><td>–</td><td>+20%</td></tr><tr><td>2021</td><td>–</td><td>359.6</td><td>–</td></tr><tr><td>2022</td><td>–</td><td>–</td><td>–12%</td></tr></table>',
 'p1-Jun2025-1': '<p>Number of students who passed a 10+2 exam from six schools (A–F) and percentage of girls among them.</p><table><tr><th>School</th><th>Passed 2023</th><th>% Girls 2023</th><th>Passed 2024</th><th>% Girls 2024</th></tr><tr><td>A</td><td>500</td><td>46%</td><td>550</td><td>44%</td></tr><tr><td>B</td><td>600</td><td>42%</td><td>640</td><td>40%</td></tr><tr><td>C</td><td>650</td><td>56%</td><td>560</td><td>45%</td></tr><tr><td>D</td><td>720</td><td>60%</td><td>800</td><td>48%</td></tr><tr><td>E</td><td>600</td><td>54%</td><td>840</td><td>55%</td></tr><tr><td>F</td><td>650</td><td>50%</td><td>750</td><td>36%</td></tr></table>',
 'p1-Dec2025-1': '<p>Number of students admitted in different programmes of a college, year-wise.</p><table><tr><th>Year</th><th>B.A.</th><th>B.Sc.</th><th>B.B.A.</th><th>B.Com.</th><th>B.C.A.</th></tr><tr><td>2021</td><td>150</td><td>25</td><td>50</td><td>45</td><td>75</td></tr><tr><td>2022</td><td>225</td><td>40</td><td>45</td><td>62</td><td>70</td></tr><tr><td>2023</td><td>450</td><td>65</td><td>30</td><td>90</td><td>73</td></tr><tr><td>2024</td><td>470</td><td>73</td><td>35</td><td>105</td><td>70</td></tr><tr><td>2025</td><td>500</td><td>80</td><td>36</td><td>132</td><td>74</td></tr></table>',
}
for k, f in [('y1-jun2026-p1', 'expl26/p1-jun2026-table.html'), ('y1-sep2026-p1', 'expl26/p1-sep2026-table.html')]:
    if os.path.exists(os.path.join(os.path.dirname(__file__), f)): TAB[k] = open(os.path.join(os.path.dirname(__file__), f)).read().strip()
P.update({k: v for k, v in EXTRA_P.items() if k in used})
for k, v in TAB.items():
    if k in P: P[k] = v
js = 'window.PYQ=' + json.dumps({'passages': P, 'q': out}, ensure_ascii=False, separators=(',', ':')) + ';'
open(OUT, 'w').write(js)
from collections import Counter
print('total', len(out), 'bytes', len(js))
for p in (1, 2):
    print(p, sorted(Counter(q['u'] for q in out if q['p'] == p).items()))
print('passages', len(P))
