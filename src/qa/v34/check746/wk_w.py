import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
www=sys.argv[1] if len(sys.argv)>1 else WWW
w=WK(size=(402,874),www=www)
try:
    w.open(SAVE(name='小星'),v2=dict(V2),wait=4)
    w.ev("(()=>{S.tutWard=1;S.newPrize=null;save()})()")
    w.js("window.__f=[];const f=t=>{__f.push(performance.now());requestAnimationFrame(f)};requestAnimationFrame(f);return 1")
    def run(n,js,T):
        w.js("window.__s=performance.now();__f.length=0;"+js+";return 1");time.sleep(T)
        r=w.js("const o=[];let mx=0,l=__s;for(const t of __f){const k=Math.floor((t-__s)/1000);o[k]=(o[k]||0)+1;mx=Math.max(mx,t-l);l=t}return [[...o].map(x=>x||0).join(' '),Math.round(mx),document.querySelectorAll('#screen *').length]");print(n,'每秒格數',r[0],'｜最長停頓',r[1],'ms｜元素',r[2],flush=True)
    run('首頁','',4)
    run('打開換裝間',"(0,__ev)(\"hush();going=false;S.from='title';go('wardrobe')\")",9)
    run('寵物分類',"[...document.querySelectorAll('.ward .tab')].pop().click()",7)
    run('飾品',"[...document.querySelectorAll('.ward .tab')].find(t=>t.dataset.t==='acc').click()",5)
    run('寵物小屋',"(0,__ev)(\"hush();going=false;S.from='title';go('pethouse')\")",6)
    run('地圖',"(0,__ev)(\"hush();going=false;S.from='title';go('map')\")",5)
finally:
    w.close()
