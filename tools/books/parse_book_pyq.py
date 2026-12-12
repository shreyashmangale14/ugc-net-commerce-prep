"""Parse 'UGC NET Commerce previous papers 2014-2019' section of the Trueman/Danika book into raw JSON (questions + official answer sheet)."""
import fitz, re, json, sys
d = fitz.open(sys.argv[1]); OUT = sys.argv[2]
MON = {'June': 'Jun', 'December': 'Dec', 'July': 'Jul', 'January': 'Jan', 'November': 'Nov'}
def readable(t):
    a = sum(c.isascii() and c.isalpha() for c in t); return a / (len(t) + 1) > 0.45
papers, cur, garbled = [], None, []
for i in range(910, d.page_count):
    t = d[i].get_text()
    if not readable(t):
        if t.strip(): garbled.append(i + 1)
        if cur: cur['garbled'].append(i + 1)
        continue
    lines = [l.rstrip() for l in t.split('\n')]
    for j, l in enumerate(lines):
        m = re.match(r'^(June|December|July|January|November),?\s*(20\d\d)\s*$', l.strip())
        if m and j + 2 < len(lines) and re.match(r'^Paper-(II|III)', lines[j + 2].strip()):
            cur = {'cycle': MON[m.group(1)] + ' ' + m.group(2), 'paper': lines[j + 2].strip(), 'lines': [], 'garbled': []}
            papers.append(cur); lines = lines[j + 3:]; break
    if cur is None: continue
    for l in lines:
        s = l.strip()
        if not s or re.match(r'^(UGC NET Specific COMMERCE.*|\(\d{3,4}\)|\d{3,4})$', s) or s == 'Answer Sheet': continue
        cur['lines'].append(s)
res = []
for P in papers:
    L = P['lines']
    # answer sheet: trailing run of "N. (X)"
    ans = {}
    k = len(L)
    while k > 0 and re.match(r'^\d{1,3}\.\s*\([A-D1-4]\)$', L[k - 1]): k -= 1
    for s in L[k:]:
        n, a = re.match(r'^(\d{1,3})\.\s*\(([A-D1-4])\)$', s).groups(); ans[int(n)] = a
    body = L[:k]
    qs, q, exp = [], None, 1
    letters = None
    for s in body:
        m = re.match(r'^(\d{1,3})\.\s+(.*)$', s)
        if m and int(m.group(1)) == exp and (q is None or len(q['o']) == 4):
            q = {'n': exp, 'q': m.group(2), 'o': []}; qs.append(q); exp += 1; continue
        if q is None: continue
        om = re.match(r'^\(([A-D1-4])\)\s*(.*)$', s)
        want = 'ABCD'[len(q['o'])] if len(q['o']) < 4 else None
        want2 = '1234'[len(q['o'])] if len(q['o']) < 4 else None
        if om and om.group(1) in (want, want2) and (len(q['o']) or re.search(r'(Codes?\s*:|\?|:|below|answer|\.|correct)', q['q'][-60:], re.I) or True):
            q['o'].append(om.group(2)); continue
        if q['o']: q['o'][-1] += ' ' + s
        else: q['q'] += '\n' + s
    for q in qs:
        a = ans.get(q['n'])
        ai = ('ABCD'.index(a) if a in 'ABCD' else int(a) - 1) if a else None
        # tidy match-code options: "(i) (ii) (iii) (iv)" -> "a-i, b-ii, ..."
        opts = []
        for o in q['o']:
            o = ' '.join(o.split())
            rn = re.findall(r'\((i{1,3}|iv|v)\)', o)
            if len(rn) == 4 and re.sub(r'[\s()ivx]', '', o) == '' and re.search(r'\(a\)\s*\n?\(b\)', q['q']):
                o = ', '.join(f'{x}–{y}' for x, y in zip('abcd', rn))
            opts.append(o)
        q['q'] = re.sub(r'\n(Codes?\s*:)?\s*\(a\)\s*\n\(b\)\s*\n\(c\)\s*\n\(d\)\s*$', r'\n\1', q['q']).strip()
        res.append({'id': f"b2-{P['cycle'].replace(' ', '').lower()}-{P['paper'][-3:].strip('-').lower()}-{q['n']}", 'paper': 2, 'cycle': P['cycle'], 'part': P['paper'],
                    'n': q['n'], 'q': q['q'], 'o': opts, 'a': ai, 'k': a, 'pid': None})
    print(P['cycle'], P['paper'], 'qs', len(qs), 'answers', len(ans), 'opts!=4', [q['n'] for q in qs if len(q['o']) != 4][:10], 'garbled pages', P['garbled'])
json.dump(res, open(OUT, 'w'), ensure_ascii=False, indent=1)
print('total', len(res))
