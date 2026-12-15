import json,glob,collections
D={}
for f in sorted(glob.glob('data/emo_dyn_*.json')):
    for r in json.load(open(f)): D[r['c']]=r
tot_e=collections.Counter();rows=[]
alltypes=collections.defaultdict(lambda:[0,0,0])
for c in sorted(D):
    r=D[c];e=0;s=0;q=0;qe=0;cnt=collections.Counter();pe=0
    for lv in r['lv']:
        for x in lv:
            if 'emo' not in x: continue
            q+=1;ne=len(x['emo']);e+=ne;s+=x['svg'];cnt.update(x['emo']);pe+=len(x.get('pemo',[]))
            if ne: qe+=1
            t=x['t'].split(':')[0]+(':h22' if ':h22' in x['t'] else '')
            alltypes[t][0]+=1;alltypes[t][1]+=ne;alltypes[t][2]+=x['svg']
    tot_e.update(cnt)
    rows.append(dict(c=c,q=q,qe=qe,emo=e,svg=s,pemo=pe,ratio=round(100*e/(e+s),1) if e+s else 0,qpct=round(100*qe/q) if q else 0,top=cnt.most_common(6)))
for x in rows: print(x['c'],'q',x['q'],'題有emoji',x['qe'],f"({x['qpct']}%)",'emoji',x['emo'],'畫的',x['svg'],'比例',x['ratio'],'%','prompt',x['pemo'],' '.join(f'{a}{b}' for a,b in x['top']))
print('TOTAL emoji',sum(tot_e.values()),'distinct',len(tot_e))
print(' '.join(f'{a}{b}' for a,b in tot_e.most_common(30)))
print(sorted([(k,v[0],v[1],v[2]) for k,v in alltypes.items()],key=lambda t:-t[2])[:40])
json.dump(dict(rows=rows,top=tot_e.most_common(80)),open('emo_summary.json','w'),ensure_ascii=False)
