# usage: python3 dump2026.py <paper 1|2> "<cycle>" [from] [to]
import json, sys
p, cyc = int(sys.argv[1]), sys.argv[2]
a = int(sys.argv[3]) if len(sys.argv) > 3 else 1; b = int(sys.argv[4]) if len(sys.argv) > 4 else 999
d = json.load(open(__file__.rsplit('/', 1)[0] + '/pyq_raw_2026.json'))
P = {x['passage']: x['text'] for x in d if 'passage' in x}; seen = set()
for x in d:
    if 'id' not in x or x['paper'] != p or x['cycle'] != cyc or not (a <= x['n'] <= b): continue
    if x['pid'] and x['pid'] not in seen: seen.add(x['pid']); print('\n### PASSAGE', x['pid'], '\n' + P[x['pid']] + '\n')
    print(f"\nQ{x['n']}. {x['q']}")
    for i, o in enumerate(x['o']): print(f"  ({i+1}) {o}")
    print(f"  KEY: ({x['a']+1}) {x['o'][x['a']]}" if x['a'] is not None else '  KEY: none')
