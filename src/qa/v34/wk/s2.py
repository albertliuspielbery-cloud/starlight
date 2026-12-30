from wkl import *
MH="""try{const h={slCloud:{postMessage:m=>Promise.resolve(m.op==='hello'?{ok:true,sync:true,signed:true,dev:'iPhone',tag:'T9',v:1}:m.op==='list'?{ok:true,sync:true,signed:true,items:[]}:{ok:true,sync:true,bytes:9000,drop:[]})}};Object.defineProperty(window,'webkit',{configurable:true,value:{messageHandlers:h}})}catch(e){window.__mhe=String(e)};HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.load=function(){};"""
sz=tuple(map(int,sys.argv[1].split('x')));t=sys.argv[2]
w=WK(size=sz)
def ov(js,name,wait=1.4):
    w.js("document.querySelectorAll('.overlay').forEach(x=>x.remove())");w.ev(js);time.sleep(wait);aud(w,t+name)
try:
    v2=dict(V2);v2['ic36']={'on':0}
    w.open(SAVE(name='小星'),v2=v2,wait=3,pre=MH);print('接口',w.js("return !!(window.webkit&&webkit.messageHandlers.slCloud)"),w.js('return window.__mhe||""'))
    ov("homeHub()",'hub');w.js("const c=document.querySelector('.card.hub');c.scrollTop=9999");time.sleep(.5);w.shot(O+t+'hub2.png')
    r=w.js("const b=document.querySelector('.hrow[data-k=ic36]');if(b)b.click();return !!b");time.sleep(1.5);aud(w,t+'icloud');print('iCloud 列',r)
    ov("homeHub()",'hubx',.8);w.js("const b=document.querySelector('.hrow[data-k=rate36]');if(b)b.click()");time.sleep(1.2);aud(w,t+'rate')
    ov("WISH36.openParent()",'wish');ov("parentPanel()",'panel')
    w.js("document.querySelectorAll('.overlay').forEach(x=>x.remove())")
    go(w,'home29',3.2);aud(w,t+'house')
    w.js("document.querySelector('.h29hit[data-k=bath24]').click()")
    for i in range(60):
        time.sleep(.1)
        if w.js("return document.querySelectorAll('.h29pl .h29dr.open').length"):break
    time.sleep(.35);w.shot(O+t+'open.png');time.sleep(2)
    w.ev("(()=>{S.from='title';show('park')})()");time.sleep(6);aud(w,t+'gate');go(w,'maze33',4);aud(w,t+'maze')
    for z in ('games','home','story'):
        w.ev("(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());S.from='title';show('park')})()");time.sleep(.9);w.js("const t=document.querySelector('.gzt[data-z='+arguments[0]+']');t&&t.click()",z);time.sleep(3.5);w.js("document.querySelectorAll('.overlay,.coach,#toast').forEach(x=>x.remove())");aud(w,t+'z_'+z)
    go(w,'practice',2.6);aud(w,t+'prac')
    print('錯誤',w.js('return __errs.slice(0,8)'))
finally:w.close()
