# Safari 引擎：3.5 後半新畫的（獎狀、新朋友卡、南極雨林、盪藤蔓、塗色、小客人、客廳、題目板）。python3 wk5c.py <princess|prince> <a|c>
import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
hero=sys.argv[1] if len(sys.argv)>1 else 'princess';dev=sys.argv[2] if len(sys.argv)>2 else 'a'
w=WK(size=(1180,820) if dev=='a' else (402,874));P=O+f'w5c_{hero}_{dev}_'
CL="(()=>{try{hush()}catch(e){}going=false;document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(o=>o.remove());S.from='park';S.tutWard=1;S.newPrize=null;%s})()"
Q=lambda c,l,q:"document.querySelectorAll('.overlay').forEach(x=>x.remove());setCh(%d);S.prog=%d;S.level=%d;S.q=0;S.qs=['%s','%s'];go('stage')"%(c-1,l,l,q,q)
L=[('cert10',"window.cert10Show()",2.5),('zy',"window.zy60Show()",2.5),('meet',"MEET36.open('ruby')",2.5),('map30',"setCh(29);S.prog=3;go('map')",3),('map36',"setCh(35);S.prog=3;go('map')",3),('vine',"go('vine6')",3.5),('visit',"go('visit25')",3.5),('color',"go('coloring')",3),('page',"go('coloring');setTimeout(()=>colorPic(COLOR5.IDX.kitten),900)",3.5),('living',"go('living31')",3.5),('home',"go('home29')",3.5),('pass',"go('pass30')",3),('traffic',Q(2,8,'traffic'),3),('body',Q(66,0,'body32:face'),3),('fest',"go('room')",3)]
if len(sys.argv)>3:L=[x for x in L if x[0] in sys.argv[3].split(',')]
try:
    w.open(SAVE(name='小星'),hero=hero,v2=dict(V2),wait=4);fs=[]
    for n,c,t in L:
        t0=time.time();w.ev(CL%c);w.js('return 1');print(n,round(time.time()-t0,1),subprocess.run("ps -eo rss,comm | grep -i webkitweb | sort -n | tail -1",shell=True,capture_output=True,text=True).stdout.strip(),flush=True);time.sleep(t);w.shot(P+n+'.png');fs.append(P+n+'.png')
    im=[Image.open(f) for f in fs];W=[480,230][dev=='c'];H=round(W*im[0].height/im[0].width);C=5 if dev=='a' else 8;R=-(-len(im)//C);G=Image.new('RGB',(C*W,R*H),'white')
    for i,x in enumerate(im):G.paste(x.resize((W,H)),((i%C)*W,(i//C)*H))
    G.save(P+'all.png');print('ok',P+'all.png')
except Exception as e:
    print('卡住',type(e).__name__,[l for l in __import__('traceback').format_exc().split('\n') if 'wk5c' in l or 'w.' in l][:6]);print(subprocess.run('top -b -n1 | head -14 | tail -8',shell=True,capture_output=True,text=True).stdout)
finally:
    w.close()
