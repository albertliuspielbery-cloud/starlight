from wkl import *
import sys
sz=tuple(map(int,sys.argv[1].split('x'))) if len(sys.argv)>1 else (402,874);t=sys.argv[2] if len(sys.argv)>2 else ''
w=WK(size=sz)
try:
    w.open(SAVE(name='小星'),v2=V2,wait=3)
    w.ev("homeHub()");time.sleep(1.5);aud(w,t+'hub')
    w.js("const c=document.querySelector('.card.hub');c.scrollTop=9999");time.sleep(.6);w.shot(O+t+'hub2.png')
    w.ev("document.querySelectorAll('.overlay').forEach(x=>x.remove());WISH36.openParent()");time.sleep(1.5);aud(w,t+'wish')
    w.js("['b','v'].forEach(k=>document.querySelector('.w36b[data-c='+k+']').click())");time.sleep(.6);aud(w,t+'wish2')
    w.js("document.querySelector('#w36go').click()");time.sleep(1);aud(w,t+'ask')
    w.js("document.querySelector('.w36yes').click()");time.sleep(1.2);aud(w,t+'sent')
    print(w.ev("JSON.stringify([V2.wish36.q,WISH36.left()])"))
    w.js("['y','g'].forEach(k=>document.querySelector('.w36b[data-c='+k+']').click())");time.sleep(.3);print(w.js("return document.querySelector('.w36t').textContent+'／'+document.querySelector('#w36go').textContent"))
    w.js("document.querySelector('#w36go').click();document.querySelector('.w36yes').click()");time.sleep(.5);print(w.js("return document.querySelector('.w36t').textContent+'／'+document.querySelector('#w36go').textContent+'／'+[...document.querySelectorAll('.w36b')].every(b=>b.disabled)"),w.js('return __errs'))
finally:w.close()
