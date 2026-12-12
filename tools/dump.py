import json,sys
d=json.load(open(sys.argv[1])); p=int(sys.argv[2]); c=sys.argv[3]
for x in d:
    if x.get('paper')==p and x.get('cycle')==c:
        o=' '.join(f'({i+1}){t}' for i,t in enumerate(x['o']))
        print(f"{x['n']}. {' '.join(x['q'].split())} || {o} || ANS {x['k']}")
