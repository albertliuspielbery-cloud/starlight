# WebKitGTK 測試小工具（跟 iPhone／iPad 同一套 WebKit 核心）。2026-12-25 星光工作室 Starlight Studio
# 用法：from wk import WK; w=WK('/path/www',size=(440,956)); w.open(save); w.js('return 1'); w.shot('/tmp/x.png')
import json,os,subprocess,time,urllib.request,base64,shutil,http.server,threading,functools
HERE=os.path.dirname(os.path.abspath(__file__));MOCK=open(HERE+'/../../iapmock.js',encoding='utf-8').read()
INIT='''(()=>{const Q=__Q__;window.__rtNow=new Date('2026-12-01T10:00').getTime();try{const S=Storage.prototype.setItem;if(!sessionStorage.getItem('__init')){sessionStorage.setItem('__init','1');localStorage.clear();
S.call(localStorage,'pp4prof',JSON.stringify({cur:'c1',next:2,kids:[{id:'c1',hero:Q.hero,chosen:1}]}));S.call(localStorage,Q.hero==='prince'?'pp4:prince':'pp4',JSON.stringify(Q.save));
S.call(localStorage,'pp4v2',JSON.stringify(Object.assign({listenFirst:false,s3pw:1,seenWorld:1,tutDone:1,parkTour:1,gateTour:1,onb:1,festAutoOff:true},Q.v2||{})));S.call(localStorage,'__iapmock_owned',JSON.stringify(Q.owned));S.call(localStorage,'pp4iap',JSON.stringify(Q.owned));
S.call(localStorage,'pp4promoCfg',JSON.stringify({start:'2026-01-01',days:30}))}}catch(e){}window.__errs=[];addEventListener('error',e=>__errs.push(e.message))})();'''
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
class WK:
    def __init__(s,www,size=(440,956),port=4455,hport=8990,disp=':99',lite=None):
        s.www=www;s.size=size;s.port=port;s.hport=hport;s.P=[]
        s.d=f'/tmp/wk{hport}';shutil.rmtree(s.d,ignore_errors=True);os.makedirs(s.d)
        for f in os.listdir(www):
            if f!='index.html':os.symlink(os.path.join(www,f),os.path.join(s.d,f))
        s.srv=http.server.ThreadingHTTPServer(('127.0.0.1',hport),functools.partial(H,directory=s.d));threading.Thread(target=s.srv.serve_forever,daemon=True).start()
        if not os.path.exists('/tmp/.X11-unix/X'+disp[1:]):s.P.append(subprocess.Popen(['Xvfb',disp,'-screen','0','1500x1500x24'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL));time.sleep(1.5)
        env=dict(os.environ,DISPLAY=disp,WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS='1',LIBGL_ALWAYS_SOFTWARE='1',NO_PROXY='127.0.0.1,localhost',no_proxy='127.0.0.1,localhost')
        for k in ('HTTP_PROXY','HTTPS_PROXY','http_proxy','https_proxy'):env.pop(k,None)
        s.P.append(subprocess.Popen(['WebKitWebDriver',f'--port={port}'],env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL));time.sleep(1.2)
        r=s.c('POST','/session',{'capabilities':{'alwaysMatch':{'webkitgtk:browserOptions':{'binary':'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser','args':['--automation']}}}});s.sid=r['sessionId']
        s.c('POST',f'/session/{s.sid}/timeouts',{'script':120000,'pageLoad':120000});s.fit()
    def c(s,m,p,b=None):
        r=urllib.request.Request(f'http://127.0.0.1:{s.port}{p}',method=m,data=json.dumps(b if b is not None else {}).encode() if m=='POST' else None,headers={'Content-Type':'application/json'})
        op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
        try:return json.loads(op.open(r,timeout=25).read())['value']
        except urllib.error.HTTPError as e:raise RuntimeError(e.read().decode()[:600])
    def fit(s):
        w,h=s.size;s.c('POST',f'/session/{s.sid}/window/rect',{'x':0,'y':0,'width':w,'height':h});time.sleep(.4);a=s.js('return [innerWidth,innerHeight]')
        s.c('POST',f'/session/{s.sid}/window/rect',{'x':0,'y':0,'width':w+w-a[0],'height':h+h-a[1]});time.sleep(.4);s.vp=s.js('return [innerWidth,innerHeight]')
    def js(s,code,*a):return s.c('POST',f'/session/{s.sid}/execute/sync',{'script':code,'args':list(a)})
    def ev(s,code):return s.js('return (0,window.__ev)(arguments[0])',code)
    def open(s,save,hero='princess',owned=('full',),v2=None,wait=5):
        t=open(s.www+'/index.html',encoding='utf-8').read();q=json.dumps({'hero':hero,'save':save,'owned':list(owned),'v2':v2 or {}},ensure_ascii=False)
        i=t.index('<script');t=t[:i]+'<script>'+INIT.replace('__Q__',q)+'</script><script>'+MOCK+'</script>'+t[i:];open(s.d+'/index.html','w',encoding='utf-8').write(t)
        s.c('POST',f'/session/{s.sid}/url',{'url':f'http://127.0.0.1:{s.hport}/index.html'});
        for _ in range(200):
            if s.js("return typeof window.__ev==='function'&&!!document.querySelector('#screen *')"):break
            time.sleep(.2)
        time.sleep(wait)
    def go(s,k,wait=2.5):s.ev("(()=>{try{hush()}catch(e){}document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(o=>o.remove());going=false;S.from='park';go('%s')})()"%k);time.sleep(wait)
    def shot(s,f):open(f,'wb').write(base64.b64decode(s.c('GET',f'/session/{s.sid}/screenshot')))
    def close(s):
        try:s.c('DELETE',f'/session/{s.sid}')
        except Exception:pass
        for p in s.P[::-1]:p.terminate()
        s.srv.shutdown();s.srv.server_close()
def SAVE(n=75,**k):return dict({'look':{'dress':'basic','pet':'unicorn'},'owned':[],'wallet':86,'progs':[10]*n,'ch':n-1,'chDone':n,'diff':'mid','sound':False,'music':False,'voice':False,'name':'','vo':False,'rest':0},**k)
