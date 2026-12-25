# 建置時把「最右邊是 :is(甲,乙)」的選擇器攤開成「甲、乙」兩條（意思一樣，瀏覽器才能用 class／id 快速跳過）。
# 2026-12-25 星光工作室 Starlight Studio。用法：from cssopt import opt; s,log=opt(s)
import re
def split(s,sep=','):
    o=[];d=0;q='';c=''
    for ch in s:
        if q:
            c+=ch
            if ch==q:q=''
            continue
        if ch in '"\'':q=ch;c+=ch;continue
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==sep and not d:o.append(c);c='';continue
        c+=ch
    o.append(c);return o
def last(s):  # 切成（前面＋連接符, 最右邊那一段）
    d=0;i=len(s)-1
    while i>=0:
        ch=s[i]
        if ch in ')]':d+=1
        elif ch in '([':d-=1
        elif not d and ch in ' \t\n>+~':break
        i-=1
    return s[:i+1],s[i+1:]
def bare(c):
    o='';d=0
    for ch in c:
        if ch=='(':d+=1
        if not d:o+=ch
        if ch==')':d-=1
    return re.sub(r'::?[\w-]+','',o)
def spec(sel):  # 只算簡單的（沒有巢狀 :is/:not）；算不出來回 None
    if re.search(r':(is|not|has|where|nth)',sel):return None
    x=re.sub(r'\[[^\]]*\]','§',sel);a=len(re.findall(r'#[\w-]+',x))
    b=len(re.findall(r'\.[\w-]+',x))+x.count('§')+len(re.findall(r'(?<!:):[\w-]+',x));y=re.sub(r'[#.][\w-]+|::?[\w-]+|§',' ',x)
    return (a,b,len(re.findall(r'[A-Za-z][\w-]*',y))+len(re.findall(r'::[\w-]+',x)))
def expand(sel):
    lead=re.match(r'\s*',sel).group(0);body=sel.strip();P,c=last(body)
    if re.search(r'[#.\[\w*]',bare(c)):return None
    m=re.match(r':is\(',c)
    if not m:return None
    d=0
    for i,ch in enumerate(c):
        if ch=='(':d+=1
        if ch==')':
            d-=1
            if not d:break
    args=[a.strip() for a in split(c[4:i])];suf=c[i+1:]
    if len(args)<2 or re.search(r':(is|not|has|where)',suf):return None
    simple=lambda a:not re.search(r'[\s>+~]',re.sub(r'\([^)]*\)|\[[^\]]*\]','',a))
    if P.strip() and not all(map(simple,args)):return None
    sp=[spec(a) for a in args]
    if None in sp:return None
    mx=max(sp);out=[]
    for a,q in zip(args,sp):
        if '::' in a:return None               # :is() 裡的 ::before 本來就無效，攤開反而會生效
        if q[1]>mx[1]:return None             # 補不成完全一樣的優先順序就不動
        pad=':not(#_)'*(mx[0]-q[0])+':not(._)'*(mx[1]-q[1])
        if q[2]>mx[2]:return None
        pad+=':not(_)'*(mx[2]-q[2])
        ps=re.search(r'::[\w-]+$',a)
        out.append(P+(a if not ps else a[:ps.start()])+pad+(ps.group(0) if ps else '')+suf)
    return lead+','.join(out)
def cut(s,st,e):  # 選擇器有一部分在程式裡（`${變數} :is(…)`、'…'+變數+' :is(…)'）：拆開會漏掉前面的限制，不動
    if s[e-1]=='$':return True
    if st and s[st-1]=='}':
        d=0;i=st-1
        while i>=0 and st-i<600:
            if s[i]=='}':d+=1
            elif s[i]=='{':
                d-=1
                if not d:break
            i-=1
        if i>0 and s[i]=='{' and s[i-1]=='$':return True
    return bool(re.search(r'["\']\s*\+|\+\s*["\']',s[st:e]))
def opt(s):
    log=[];skip=[]
    def f(m):
        pre=m.group(1);k=pre.rfind('*/');k=k+2 if k>=0 else 0;head,sel=pre[:k],pre[k:]
        if '${' in sel or '@' in sel or re.search(r'[^\w\s.#>+~:()\[\]="\'*,\-^$|\u4e00-\u9fff]',sel) or sel.count('(')!=sel.count(')') or sel.count("'")%2:
            if ':is(' in sel:skip.append(sel.strip()[-120:])
            return m.group(0)
        L=split(sel);ch=0
        for i,x in enumerate(L):
            e=expand(x)
            if e:L[i]=e;ch+=1
        if not ch:return m.group(0)
        log.append((sel.strip(),','.join(L).strip()));return head+','.join(L)+'{'
    B=re.compile(r'[{}`;]');out=[];pos=0;i=s.find(':is(')
    while i>=0:
        st=max(s.rfind(c,pos,i) for c in '{}`;')+1
        if st==0:st=pos
        m=B.search(s,i)
        if not m:break
        if m.group(0)=='{' and m.start()-st<4000 and not cut(s,st,m.start()):
            out.append(s[pos:st]);out.append(f(re.match(r'([\s\S]*)\{',s[st:m.end()])));pos=m.end()
        i=s.find(':is(',m.end())
    out.append(s[pos:]);return ''.join(out),log,skip
if __name__=='__main__':
    import sys
    s=open(sys.argv[1],encoding='utf-8').read();r,log,skip=opt(s);print(len(log),'條改寫',len(skip),'條略過',len(r)-len(s),'字')
    for a,b in log[:400]:print('-',a[:170],'\n  →',b[:260])
    print('略過：');[print('  ',x) for x in skip if last(x)[1].startswith(':is')]
