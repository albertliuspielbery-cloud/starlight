from wkl import *
MH="""try{const h={slCloud:{postMessage:m=>Promise.resolve(m.op==='hello'?{ok:true,sync:true,signed:true,dev:'iPhone',tag:'T9',v:1}:m.op==='list'?{ok:true,sync:true,signed:true,items:[]}:{ok:true,sync:true,bytes:9000,drop:[]})}};Object.defineProperty(window,'webkit',{configurable:true,value:{messageHandlers:h}})}catch(e){window.__mhe=String(e)};HTMLMediaElement.prototype.play=function(){return Promise.resolve()};HTMLMediaElement.prototype.load=function(){};"""
sz=tuple(map(int,sys.argv[1].split('x')));t=sys.argv[2]
w=WK(size=sz)
def ov(js,name,wait=1.4):
    w.js("document.querySelectorAll('.overlay').forEach(x=>x.remove())");w.ev(js);time.sleep(wait);aud(w,t+name)
try:
    w.open(SAVE(name='小星'),v2=dict(V2),wait=3,pre=MH);w.ev("(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());S.from='title';show('park')})()");time.sleep(7);w.js("document.querySelectorAll('.overlay,.coach,#toast').forEach(x=>x.remove())");aud(w,t+'gate');print('錯誤',w.js('return __errs.slice(0,8)'))
finally:w.close()
