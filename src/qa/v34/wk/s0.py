from wkl import *
w=WK()
try:
    w.open(SAVE(name='小星'),v2=V2,wait=1)
    q='const e=document.querySelector("#wipe");const c=getComputedStyle(e);return [e.className,c.opacity,c.animationName,(0,__ev)("S.screen"),(0,__ev)("String(going)")]'
    for i in range(6):print(w.js(q));time.sleep(1)
    w.ev("go('park')")
    for i in range(8):print(w.js(q));time.sleep(.7)
finally:w.close()
