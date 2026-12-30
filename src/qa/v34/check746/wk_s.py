import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
www=sys.argv[1]
w=WK(size=(402,874),www=www)
try:
    w.open(SAVE(name='小星'),v2=dict(V2),wait=4)
    w.ev("(()=>{S.tutWard=1;S.newPrize=null;save()})()")
    w.js("window.__f=[];const f=t=>{__f.push(performance.now());requestAnimationFrame(f)};requestAnimationFrame(f);const s=document.createElement('style');s.id='zz';document.head.appendChild(s);return 1")
    def fps(n,css='',T=4):
        w.js("document.getElementById('zz').textContent=arguments[0];return 1",css);time.sleep(.4);w.js("__f.length=0;window.__s=performance.now();return 1");time.sleep(T)
        r=w.js("return [__f.length/((performance.now()-__s)/1000),document.querySelectorAll('#screen *').length,document.querySelectorAll('.w90ph,.thph').length,window.__w90?JSON.stringify(__w90()):'']");print(n.ljust(20),'每秒 %.0f'%r[0],'元素',r[1],'空格',r[2],r[3],flush=True)
    w.js("(0,__ev)(\"hush();going=false;S.from='title';go('wardrobe')\");return 1");time.sleep(22)
    fps('裙子（放久了）');fps('清單藏起來','#opts{visibility:hidden!important}');fps('預覽不動','#pv *,#pv{animation:none!important}')
    w.js("[...document.querySelectorAll('.ward .tab')].pop().click();return 1");time.sleep(14)
    fps('寵物（放久了）');fps('清單藏起來','#opts{visibility:hidden!important}');fps('清單拿掉','#opts{display:none!important}');fps('預覽不動','#pv *,#pv{animation:none!important}')
finally:
    w.close()
