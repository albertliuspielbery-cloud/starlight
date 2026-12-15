# 模擬每關隨機獎勵：照 pickReward/RW_W/rwAvail 的邏輯，看池子多快抽完
import random,json,statistics
W={'pick':3,'box':3,'petgift':2,'chest':1,'rain':2,'wheel':2,'balloon':2,'room':2,'treat':1}
def run(nreward,nbox_only,npet=13,nroom=15,clears=495,g22=True,seed=None):
    rnd=random.Random(seed)
    reward=nreward; boxonly=nbox_only; pet=npet; room=nroom
    hist=[]; item_at=[]; firstempty={}
    seq=[]
    for n in range(1,clears+1):
        ch=(n-1)//9+1; lv=(n-1)%9+1
        if g22 and ch>=41 and lv in (3,6,9):
            seq.append('g22'); continue
        def avail(t):
            if t=='pick':return reward>0
            if t=='box':return reward+boxonly>0
            if t=='petgift':return pet>0
            if t=='room':return room>0
            return True
        c=[t for t in W if avail(t) and t not in hist[-3:]]
        if not c:c=[t for t in W if avail(t)]
        tot=sum(W[t] for t in c);r=rnd.random()*tot;t=c[0]
        for k in c:
            r-=W[k]
            if r<0:t=k;break
        hist=(hist+[t])[-6:]
        got=None
        def takebox():
            nonlocal reward,boxonly
            tot=reward+boxonly
            if tot<=0:return None
            if rnd.random()<reward/tot: reward-=1;return 'cloth'
            boxonly-=1;return 'cloth'
        if t=='pick': reward-=1;got='cloth'
        elif t=='box': got=takebox()
        elif t=='petgift': pet-=1;got='petacc'
        elif t=='room': room-=1;got='room'
        elif t=='balloon':
            if reward+boxonly>0 and rnd.random()<.5 and rnd.random()<.5: got=takebox()
        elif t=='wheel':
            k=rnd.randrange(6)
            if k==1 and reward+boxonly>0: got=takebox()
            elif k==3 and room>0: room-=1;got='room'
        seq.append(got or 'gem')
        for nm,v in (('reward',reward),('box',reward+boxonly),('pet',pet),('room',room)):
            if v<=0 and nm not in firstempty:firstempty[nm]=n
    return seq,firstempty
def summary(nreward,nboxonly,label):
    E={k:[] for k in ('reward','box','pet','room')};lastitem=[];itemsBy={10:[],20:[],30:[],40:[],55:[]}
    for s in range(400):
        seq,fe=run(nreward,nboxonly,seed=s)
        for k in E:E[k].append(fe.get(k,999))
        idx=[i+1 for i,x in enumerate(seq) if x not in('gem','g22')]
        lastitem.append(max(idx) if idx else 0)
        for c in itemsBy:
            itemsBy[c].append(sum(1 for x in seq[:c*9] if x not in('gem',)))
    print(label)
    for k,v in E.items():
        v=sorted(v);print(f'  {k} 池子抽完：第 {v[len(v)//2]} 次過關（約第 {(v[len(v)//2]-1)//9+1} 章；10%~90%: 第{(v[len(v)//10]-1)//9+1}~{(v[len(v)*9//10]-1)//9+1}章）')
    v=sorted(lastitem);print(f'  最後一次拿到「東西」（不是寶石）的過關：中位數第 {v[len(v)//2]} 次（約第 {(v[len(v)//2]-1)//9+1} 章）')
    for c,v in itemsBy.items():print(f'  到第 {c} 章為止拿到的東西件數（含遊樂園禮物）中位數 {statistics.median(v)}')
    # 第 21~40 章、第 31~55 章每關不是寶石的比例
    seqs=[run(nreward,nboxonly,seed=s)[0] for s in range(400)]
    for a,b in ((1,10),(11,20),(21,30),(31,40),(41,55)):
        tot=0;it=0
        for seq in seqs:
            part=seq[(a-1)*9:b*9];tot+=len(part);it+=sum(1 for x in part if x!='gem')
        print(f'  第 {a}~{b} 章：過關獎勵是「東西」的比例 {it/tot:.0%}（含遊樂園禮物）')
summary(43,35,'公主（每關選禮物池 43、禮物盒池 78、寵物配件 13、房間 15）')
summary(8,5,'王子（每關選禮物池 8、禮物盒池 13、寵物配件 13、房間 15）')

# 寶石：全破大約拿到多少（只算 495 關第一次過關＋章節大獎，不算重玩、小任務、朋友求救、遊樂園每天寶石）
def gems(seq,rnd):
    g=0
    for x in seq: g+=2.7
    return g
def gemsim(nr,nb,label):
    tot=[]
    for s in range(300):
        rnd=random.Random(1000+s);seq,_=run(nr,nb,seed=s)
        # 重跑一次拿到型別：簡化，用 seq 的 gem 次數乘平均 5
        n_gem=sum(1 for x in seq if x=='gem');base=len(seq)*2.7
        tot.append(base+n_gem*5.0+450)
    print(label,'全破時一共拿到寶石（估）中位數',int(statistics.median(tot)))
gemsim(43,35,'公主');gemsim(8,5,'王子')
