"""Parse Human Peritus 2026-style Paper 1 PDFs (questions '1. ...', options '1. ...' to '4. ...', passage repeated per question).
usage: python3 parse_p1_2026.py paper.txt key.txt "Jun 2026" "24 June 2026 (Evening)" idprefix out.json"""
import re, json, sys
qf, kf, cyc, held, pre, out = sys.argv[1:7]
t = open(qf).read()
t = re.sub(r'\n₹\n', ' ₹\n', t).replace('\n₹', ' ₹')
lines = [l.rstrip() for l in t.split('\n')[1:]]
key = {int(a): int(b) for a, b in re.findall(r'(?m)^(\d{1,2})\n\((\d)\)', open(kf).read())}
qs, cur, expect, opt = [], None, 1, 0
for l in lines:
    m = re.match(r'^(\d{1,2})\.\s*(.*)', l)
    if m:
        n = int(m.group(1))
        if cur is not None and opt < 4 and n == opt + 1:       # option line
            cur['o'].append(m.group(2)); opt += 1; continue
        if n == expect and (cur is None or opt == 4):           # new question
            cur = {'n': n, 'q': m.group(2), 'o': []}; qs.append(cur); expect += 1; opt = 0; continue
    if cur is None: continue
    if opt == 0: cur['q'] += '\n' + l
    else: cur['o'][-1] += ' ' + l.strip()
res, passages = [], {}
for q in qs:
    txt = q['q'].strip(); pid = None
    pm = re.match(r'(Read the following passage[^\n]*\n)(.*)', txt, re.S)
    if pm:
        body = pm.group(2)
        # split passage vs question: the question is the last paragraph ending with '?' or ':' or blank
        parts = body.rsplit('\n', 0)
        # heuristic: passage = text shared with the next/prev question
        res.append(('P', q, body)); continue
    res.append(('Q', q, txt))
# passage sets: find common prefix among consecutive passage questions
final, i = [], 0
while i < len(res):
    kind, q, body = res[i]
    if kind == 'P':
        j = i
        while j + 1 < len(res) and res[j + 1][0] == 'P': j += 1
        group = res[i:j + 1]
        import os
        pref = os.path.commonprefix([g[2] for g in group])
        cut = pref.rfind('\n') if len(group) > 1 else -1
        ptxt = pref[:cut] if cut > 0 else ''
        pid = f'{pre}-p{len(passages) + 1}'
        passages[pid] = ptxt.strip()
        for g in group:
            final.append((g[1], g[2][len(ptxt):].strip() if ptxt else g[2].strip(), pid))
        i = j + 1
    else:
        final.append((q, body, None)); i += 1
items = []
for q, body, pid in final:
    a = key.get(q['n'])
    items.append({'id': f"{pre}-{q['n']}", 'paper': 1, 'cycle': cyc, 'held': held, 'n': q['n'], 'q': re.sub(r'(?<=[a-z,])\n(?=[a-z(])', ' ', body), 'o': [o.strip() for o in q['o']], 'a': (a - 1) if a else None, 'k': str(a), 'pid': pid})
json.dump({'q': items, 'passages': passages}, open(out, 'w'), ensure_ascii=False, indent=1)
print(len(items), 'questions', len(passages), 'passages', 'opts!=4:', [x['n'] for x in items if len(x['o']) != 4], 'nokey:', [x['n'] for x in items if x['a'] is None])
