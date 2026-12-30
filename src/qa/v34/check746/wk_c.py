# Safari 引擎：畫一次主角／寵物要多久，拿掉各部位後差多少
import sys;sys.path.insert(0,'/home/claude/w/s7/qa/v34/wk')
from wkl import *
www=sys.argv[1];hero=sys.argv[2] if len(sys.argv)>2 else 'princess'
w=WK(size=(402,874),www=www)
JS="""
const done=arguments[arguments.length-1];(async()=>{
const xml=s=>{s=s.trim();if(!/^<svg\\b[^>]*xmlns=/.test(s))s=s.replace(/^<svg\\b/,'<svg xmlns="http://www.w3.org/2000/svg"');return s};
const cost=async(s,W,H)=>{s=xml(s).replace(/^<svg\\b/,'<svg width="'+W+'" height="'+H+'"');const im=new Image();await new Promise((r,j)=>{im.onload=r;im.onerror=()=>j('img');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});const L=[];for(let i=0;i<9;i++){const w2=W+(i%2)*.5;const t=performance.now();g.clearRect(0,0,W,H);g.drawImage(im,0,0,w2,H);g.getImageData(0,0,1,1);L.push(performance.now()-t)}L.sort((a,b)=>a-b);return L[3]};
const P=(0,__ev)('princess(S.look)'),U=(0,__ev)("petSVG('unicorn','')"),K=(0,__ev)("petSVG('kitty','')");const W=426,H=611;const out=[];const base=await cost(P,W,H);out.push(['整個主角',base,P.length]);out.push(['獨角獸',await cost(U,300,273),U.length]);out.push(['小貓',await cost(K,300,273),K.length]);
const D=new DOMParser().parseFromString(xml(P),'image/svg+xml').documentElement;const ser=n=>new XMLSerializer().serializeToString(n);
// 頂層往下找群組，逐一拿掉
const tops=[];const walk=(n,d)=>{for(const c of [...n.children]){if(/^(defs|style|title)$/.test(c.nodeName))continue;const k=c.querySelectorAll('*').length;tops.push([c,d,k]);if(d<4&&k>18)walk(c,d+1)}};walk(D,0);
const res=[];for(const [c,d,k] of tops){if(k<4&&d>1&&!c.getAttribute('filter')&&!c.getAttribute('mask')&&!c.getAttribute('clip-path'))continue;const p=c.parentNode,nx=c.nextSibling;p.removeChild(c);const v=await cost(ser(D),W,H);p.insertBefore(c,nx);res.push([d,(c.nodeName+'.'+(c.getAttribute('class')||'')).slice(0,40),k,(base-v).toFixed(2),[c.getAttribute('opacity')&&'op',c.getAttribute('clip-path')&&'clip',c.getAttribute('mask')&&'mask',c.getAttribute('filter')&&'filter',/mix-blend|filter/.test(c.getAttribute('style')||'')&&'style'].filter(Boolean).join(',')])}
const cnt=t=>D.querySelectorAll(t).length;out.push(['數量','clip-path '+cnt('[clip-path]')+' mask '+cnt('[mask]')+' filter '+cnt('[filter]')+' 半透明群組 '+cnt('g[opacity]')+' 漸層 '+cnt('linearGradient,radialGradient')+' 圖形 '+cnt('path,circle,ellipse,rect'),'']);
res.sort((a,b)=>b[3]-a[3]);done(JSON.stringify([out,res.slice(0,26)]))})().catch(e=>done(JSON.stringify([[['錯',String(e),'']],[]])));
"""
try:
    w.open(SAVE(name='小星'),hero=hero,v2=dict(V2),wait=4)
    w.c('POST',f'/session/{w.sid}/timeouts',{'script':90000})
    r=w.c('POST',f'/session/{w.sid}/execute/async',{'script':JS,'args':[]})
    r=json.loads(r if isinstance(r,str) else r.get('value',r) if isinstance(r,dict) else r)
    for a in r[0]:print(a[0],a[1] if isinstance(a[1],str) else '%.2f ms'%a[1],a[2])
    for a in r[1]:print('  '*a[0]+'-',a[1],'子',a[2],'省',a[3],'ms',a[4])
finally:
    w.close()
