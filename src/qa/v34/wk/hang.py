import threading
from wkl import *
import socket
sz=tuple(map(int,sys.argv[1].split('x')));N=int(sys.argv[2]);off=len(sys.argv)>3
for n in range(N):
    w=WK(size=sz)
    try:
        w.open(SAVE(name='小星'),v2=V2,wait=3,pre="window.__house36off=1;" if off else "")
        for k in range(3):
            t=time.time();go(w,'home29',2.5)
            r=w.js("return [__ev('S.screen'),document.querySelectorAll('.h36room canvas').length,innerWidth,innerHeight]");print(n,k,r,round(time.time()-t,1),flush=True)
            aud(w,'hg');go(w,'park',.8)
        print('錯誤',w.js('return __errs.slice(0,5)'))
    except Exception as e:
        print(n,'壞',type(e).__name__,flush=True)
        import subprocess;print(subprocess.run("ps -eo pid,pcpu,etimes,rss,comm --sort=-pcpu|head -8;free -m|head -2",shell=True,capture_output=True,text=True).stdout,flush=True)
        break
    finally:
        try:w.close()
        except Exception:pass
