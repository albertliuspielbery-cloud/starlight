import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
import shutil
def variant(name,subs):
    d='/tmp/var_'+name;os.makedirs(d,exist_ok=True)
    for f in os.listdir(WWW):
        t=d+'/'+f
        if os.path.lexists(t):os.unlink(t)
        if f!='index.html':os.symlink(WWW+'/'+f,t)
    h=open(WWW+'/index.html',encoding='utf-8').read()
    for a,b in subs:
        assert h.count(a)==1,(h.count(a),a[:60]);h=h.replace(a,b)
    open(d+'/index.html','w',encoding='utf-8').write(h);return d
V={'now':[],
 'nobg':[("const next=()=>{busy=false;setTimeout(bg90,60)};","const next=()=>{busy=false};return;")],
 'slow':[("const next=()=>{busy=false;setTimeout(bg90,60)};","const next=()=>{busy=false;setTimeout(bg90,220)};")]}
for n in sys.argv[1].split(','):
    www='/tmp/old745app' if n=='old' else variant(n,V[n])
    w=WK(size=(402,874),www=www)
    try:
        w.open(SAVE(name='小星'),v2=dict(V2),wait=4);w.ev("(()=>{S.tutWard=1;S.newPrize=null;save()})()")
        w.js("window.__f=[];const f=t=>{__f.push(performance.now());requestAnimationFrame(f)};requestAnimationFrame(f);return 1")
        w.js("window.__s=performance.now();__f.length=0;(0,__ev)(\"hush();going=false;S.from='title';go('wardrobe')\");return 1");time.sleep(16)
        r=w.js("const o=[];let mx=0,l=__s;for(const t of __f){const k=Math.floor((t-__s)/1000);o[k]=(o[k]||0)+1;mx=Math.max(mx,t-l);l=t}return [[...o].map(x=>x||0).join(' '),Math.round(mx),JSON.stringify(__w90()),document.querySelectorAll('.w90ph').length]");print(n.ljust(6),r[0],'最長停頓',r[1],r[2],'空格',r[3],flush=True)
    finally:
        w.close()
