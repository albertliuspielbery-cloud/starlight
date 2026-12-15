import json,collections
def isemo(s):
    for ch in s:
        o=ord(ch)
        if 0x1F000<=o<=0x1FAFF or 0x2600<=o<=0x27BF or 0x2B00<=o<=0x2BFF or 0x2300<=o<=0x23FF or 0x2190<=o<=0x21FF or o in (0xFE0F,0x3030,0x303D,0x3297,0x3299,0x203C,0x2049,0x2122,0x2139,0x24C2,0x2934,0x2935) or 0x25AA<=o<=0x25FE: return True
    return False
q=json.load(open('emo_quiz.json'))
for x in q: x['emo']=isemo(x['e'])
pic=[x for x in q if x['emo']]
und=[x for x in pic if x['span']]
print('QUIZ questions',len(set(x['k'] for x in q)),'option slots',len(q),'emoji-key slots',len(pic),'undrawn',len(und),'%.1f%%'%(100*len(und)/len(pic)))
print('non-emoji option keys (text/number):',len(q)-len(pic), collections.Counter(x['e'] for x in q if not x['emo']).most_common(8))
c=collections.Counter(x['e'] for x in und)
print('distinct undrawn emoji',len(c),'distinct drawn',len(set(x['e'] for x in pic if x['svg'])))
json.dump({'top':c.most_common(60)},open('data/quiz_top.json','w'),ensure_ascii=False)
print('top30',' '.join(f'{e}{n}' for e,n in c.most_common(30)))
cat=collections.defaultdict(lambda:[0,0])
for x in pic: cat[x['cat']][0]+=1;cat[x['cat']][1]+=x['span']
CAT={k:(v[0],v[1]) for k,v in cat.items()}
json.dump(CAT,open('data/quiz_cat.json','w'),ensure_ascii=False)
print(sorted([(k,v[0],round(100*v[1]/v[0])) for k,v in cat.items()],key=lambda t:-t[2]))
# chapter weighting
ch=json.load(open('chq.json'))
allq=(sum(v[1] for v in CAT.values()),sum(v[0] for v in CAT.values()))
rows=[]
for c in ch:
    cnt=collections.Counter()
    for lv in c['qs']:
        for t in lv:
            if t=='mix': continue
            if t.startswith('quiz'):
                a=t.split(':')
                cnt[a[1] if len(a)>1 else '*']+=1
    for t in c['mix']:
        if t.startswith('quiz'):
            a=t.split(':');cnt[a[1] if len(a)>1 else '*']+=0.3
    tot=0;un=0
    for k,n in cnt.items():
        if k=='*': s,u=allq[1],allq[0]
        else: s,u=CAT.get(k,(0,0))
        if s: tot+=n;un+=n*u/s
    rows.append((c['i'],dict(cnt),round(100*un/tot) if tot else None))
for r in rows: print(r)
json.dump(rows,open('data/quiz_ch.json','w'),ensure_ascii=False)
