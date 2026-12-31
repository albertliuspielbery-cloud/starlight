# Safari 引擎來回切畫面，看會不會當掉。python3 wkloop.py <www 資料夾> <hero> <輪數> "<畫面,…>"
import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
www,hero,N,ks=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4].split(',')
w=WK(size=(402,874),www=www)
def rss():return subprocess.run("ps -eo rss,comm | grep -i webkitweb | sort -n | tail -1",shell=True,capture_output=True,text=True).stdout.split()[:1]
last='';t0=time.time();ok=0
try:
    w.open(SAVE(name='小星'),hero=hero,v2=dict(V2),wait=3);w.ev("(()=>{S.tutWard=1;S.newPrize=null})()")
    for i in range(N):
        for k in ks:
            last=f'{i} {k}'
            c="go('coloring');setTimeout(()=>colorPic(window.COLOR5?COLOR5.IDX.kitten:4),900)" if k=='page' else "go('%s')"%k
            w.ev("(()=>{try{hush()}catch(e){}going=false;document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(o=>o.remove());S.from='park';%s})()"%c);time.sleep(1.3 if k!='page' else 3);w.js('return 1');ok+=1
    print('都沒當',ok,'次',round(time.time()-t0),'秒',rss())
except Exception as e:print('當掉 在',last,'第',ok,'次',type(e).__name__,rss())
finally:
    try:w.close()
    except Exception:pass
