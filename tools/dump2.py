import json,sys,re
d=json.load(open(sys.argv[1])); p=int(sys.argv[2]); c=sys.argv[3]; lo,hi=int(sys.argv[4]),int(sys.argv[5])
BP=[r'In the light of the above statements,? choose the (most )?(appropriate|correct) answer from the (options|questions) given below\s*:?',r'Choose the (most appropriate|correct) answer from the options given below\s*[.:]?',r'Given below are two statements\s*:?\s*one is labell?ed as Assertion \(?A\)? and the other is labell?ed as Reason \(?R\)?\.?']
for x in d:
    if x.get('paper')==p and x.get('cycle')==c and lo<=x['n']<=hi:
        q=' '.join(x['q'].split())
        for b in BP: q=re.sub(b,'',q,flags=re.I)
        o=' '.join(x['o'])
        if 'correct explanation' in o: o='[A/R standard: 1 both+R explains,2 both not explain,3 A only,4 R only]'
        elif re.search(r'Both [Ss]tatement',o) and 'incorrect' in o: o='[S standard: 1 both true,2 both false,3 I true II false,4 I false II true]'
        else: o=' '.join(f'({i+1}){t}' for i,t in enumerate(x['o']))
        print(f"{x['n']}. {q} || {o} || ANS {x['k']}")
