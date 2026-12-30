# 3.4 WebKit 檢查共用：真手機寬度（402）放在 iframe 裡，因為測試視窗最窄只到 447。2026-12-30 星光工作室 Starlight Studio
import sys,os,json,time,subprocess
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../v33/perf'))
os.environ.setdefault('WEBKIT_DISABLE_COMPOSITING_MODE','1');os.environ.setdefault('WEBKIT_DISABLE_DMABUF_RENDERER','1')
import wk
from wk import WK as _WK,SAVE,INIT,MOCK
from PIL import Image
AUD=open(os.path.dirname(os.path.abspath(__file__))+'/aud.js',encoding='utf-8').read()
O='/tmp/cz/wk/';os.makedirs(O,exist_ok=True)
WWW='/home/claude/w/s7/out/app/app/www'
V2={'cast36':{'m':{'ruby':'12/27','mia':'12/28','leo':'12/29'},'d':'2026-12-29'},'wish36':{'l':[['y','12/28'],['p','12/28'],['r','12/29']],'n':3,'c':{'y':1,'p':1,'r':1},'q':[],'d':'','k':0}}
class WK(_WK):
    def __init__(s,size=(402,874),www=WWW,port=4461,hport=8996):
        s.fr=size;super().__init__(www,size=(max(460,size[0]),size[1]),port=port,hport=hport)
    def open(s,save,hero='princess',owned=('full',),v2=None,wait=4,pre=''):
        t=open(s.www+'/index.html',encoding='utf-8').read();q=json.dumps({'hero':hero,'save':save,'owned':list(owned),'v2':v2 or {}},ensure_ascii=False)
        i=t.index('<script');t=t[:i]+'<script>'+pre+INIT.replace('__Q__',q)+'</script><script>'+MOCK+'</script>'+t[i:];open(s.d+'/index.html','w',encoding='utf-8').write(t)
        open(s.d+'/f.html','w').write(f'<!doctype html><body style="margin:0;background:#888"><iframe src="index.html" style="width:{s.fr[0]}px;height:{s.fr[1]}px;border:0;display:block"></iframe>')
        s.c('POST',f'/session/{s.sid}/frame',{'id':None});s.c('POST',f'/session/{s.sid}/url',{'url':f'http://127.0.0.1:{s.hport}/f.html'});s.c('POST',f'/session/{s.sid}/frame',{'id':0})
        for _ in range(300):
            if s.js("return typeof window.__ev==='function'&&!!document.querySelector('#screen *')"):break
            time.sleep(.2)
        time.sleep(wait)
    def shot(s,f):   # 直接抓虛擬螢幕（WebDriver 的截圖拍不到用顯示卡畫的那幾層）
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','x11grab','-video_size','1500x1500','-i',':99','-frames:v','1',O+'_x.png']);im=Image.open(O+'_x.png').convert('RGB')
        if not hasattr(s,'ox'):s.ox=s.find(im)
        x,y=s.ox;im.crop((x,y,x+s.fr[0],y+s.fr[1])).save(f)
    def find(s,im):
        s.c('POST',f'/session/{s.sid}/frame',{'id':None});r=s.c('GET',f'/session/{s.sid}/window/rect');h=s.js('return innerHeight');s.c('POST',f'/session/{s.sid}/frame',{'id':0});return (r['x'],r['y']+r['height']-h)
def go(w,k,wait=2.2):   # 等上一次換頁真的結束再換，不然轉場的蓋板會留在畫面上
    for _ in range(40):
        if w.js('return (0,__ev)("going")')==False:break
        time.sleep(.1)
    w.ev("(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(o=>o.remove());S.from='park';if(S.screen!=='%s')go('%s')})()"%(k,k));time.sleep(wait)
def aud(w,name,shot=1,mode=''):
    r=w.js(AUD,mode)
    if shot:w.shot(O+name+'.png')
    print('['+name+']',('\n   '.join(r[:14]) if r else 'ok'),flush=True);return r
