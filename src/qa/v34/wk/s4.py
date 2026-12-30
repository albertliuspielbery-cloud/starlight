# iPhone 引擎：遊樂園每個選單點進去的第一頁。python3 s4.py 402x874 v_
from wkl import *
s=open('s2.py',encoding='utf-8').read();exec(s[s.index('MH='):s.index('sz=')])
sz=tuple(map(int,sys.argv[1].split('x')));t=sys.argv[2];w=WK(size=sz)
try:
    v2=dict(V2);w.open(SAVE(name='小星'),v2=v2,wait=3,pre=MH)
    for z in 'bath24 tower33 eact cashier floatsink fossil26 recyclesort postgame chef5 vine6 photo8 bike8 puzzle9 pass30 hop31 dent32 dance idolstage rocket26 craft23 maze33 storyhouse coloring album cbook dex wardrobe'.split():
        go(w,z,3);w.js("document.querySelectorAll('.overlay,.coach,#toast').forEach(x=>x.remove())")
        n=w.js("return [document.querySelectorAll('.e7m').length,[...document.querySelectorAll('.e7c .m34sc,.e7c .m6wp')].filter(e=>e.offsetWidth&&!e.querySelector('.e7cv')).length,document.body.className.match(/e7\\w+/g)]");print(z,n);w.shot(O+t+z+'.png')
    print('錯誤',w.js('return __errs.slice(0,8)'))
finally:w.close()
