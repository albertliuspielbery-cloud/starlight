from wk import *
import sys
w=WK('/home/claude/w/s7/out/app/app/www',port=4457,hport=8992)
try:
    w.open(SAVE(),wait=3);print('lite',w.js("return document.body.className"),flush=True)
    for k in sys.argv[1].split(','):
        t=time.time();w.ev("(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay').forEach(o=>o.remove());going=false;S.from='park';go('%s')})()"%k);a=time.time()-t
        w.js('return document.body.offsetHeight');b=time.time()-t
        L=[]
        for i in range(8):
            q=time.time();w.js('return 1');L.append(round(time.time()-q,2));time.sleep(.5)
        print(k,round(a,2),round(b,2),'之後每次回應',L,flush=True)
finally:w.close()
