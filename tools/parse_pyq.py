import re, json, sys, glob, os
SRC = sys.argv[1]; OUT = sys.argv[2]
NOISE = re.compile(r'(Human Peritus|Call: 97|Get in touch|Page \d+ of \d+|Take a 1-Day|Total Questions:|^UGC NET (Commerce|Paper)|^Held on|^(June|December) 20\d\d Cycle)')
def clean(t):
    return [l.rstrip() for l in t.split('\n') if not NOISE.search(l)]
def meta(t):
    paper = 1 if re.search(r'UGC NET Paper 1', t) else 2
    cyc = re.search(r'(June|December) (20\d\d) Cycle', t)
    held = re.search(r'Held on ([^\n–-]+?\d{4})', t)
    return paper, f"{cyc.group(1)[:3]} {cyc.group(2)}", (held.group(1).strip() if held else '')
papers, keys = {}, {}
for f in glob.glob(os.path.join(SRC, '*.txt')):
    t = open(f).read()
    p, c, h = meta(t)
    if 'Answer Key' in t[:800]:
        pairs = re.findall(r'(?m)^\s*(\d{1,3})\s*\n\s*\(([^)]*)\)', t)
        keys[(p, c)] = {int(a): b.strip() for a, b in pairs}
    else:
        papers[(p, c)] = (clean(t), h)
out = []
for (p, c), (lines, held) in papers.items():
    key = keys.get((p, c), {})
    qs, cur, pending, passage_rng = [], None, [], None
    def flush():
        if cur: qs.append(cur)
    for l in lines:
        m = re.match(r'^\s*(\d{1,3})\.\)\s*(.*)', l)
        o = re.match(r'^\s*\(([1-4])\)\s*(.*)', l)
        if m:
            flush()
            pre = '\n'.join(pending).strip()
            if pre and 'Directions' not in pre and qs:
                if qs[-1]['o']: qs[-1]['o'][-1] += ' ' + ' '.join(pre.split())
                pre = ''
            cur = {'n': int(m.group(1)), 'q': m.group(2), 'o': [], 'pre': pre}
            pending = []
        elif o and cur is not None and len(cur['o']) < 4 and int(o.group(1)) == len(cur['o']) + 1:
            cur['o'].append(o.group(2).strip())
        elif cur is not None and len(cur['o']) == 0:
            cur['q'] += '\n' + l
        elif cur is not None and 0 < len(cur['o']) < 4:
            cur['o'][-1] += ' ' + l.strip()
        else:
            if l.strip(): pending.append(l)
            elif pending: pending.append('')
    flush()
    # passages: attach "pre" text to the range of questions it covers
    passages = {}
    for q in qs:
        if q['pre'] and len(q['pre']) > 40:
            rng = re.search(r'Questions?\s*(\d+)\s*[–-]\s*(\d+)', q['pre'])
            a, b = (int(rng.group(1)), int(rng.group(2))) if rng else (q['n'], q['n'] + 4)
            pid = f"p{p}-{c.replace(' ','')}-{a}"
            passages[pid] = q['pre']
            for q2 in qs:
                if a <= q2['n'] <= b: q2['pid'] = pid
    for q in qs:
        k = key.get(q['n'], '')
        ans = int(k) - 1 if k.isdigit() and 1 <= int(k) <= 4 else None
        if not k:
            k = 'Dropped'
        q['q'] = re.sub(r'\n{2,}', '\n', q['q']).strip()
        out.append({'id': f"y{p}-{c.replace(' ','').lower()}-{q['n']}", 'paper': p, 'cycle': c, 'held': held,
                    'n': q['n'], 'q': q['q'], 'o': q['o'], 'a': ans, 'k': k, 'pid': q.get('pid')})
    for pid, txt in passages.items():
        out.append({'passage': pid, 'text': txt})
json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=0)
from collections import Counter
cnt = Counter((x['paper'], x['cycle']) for x in out if 'id' in x)
print(sorted(cnt.items()))
bad = [x['id'] for x in out if 'id' in x and (len(x['o']) != 4 or x['a'] is None)]
print('bad', len(bad), bad[:40])
print('passages', sum(1 for x in out if 'passage' in x))
