// 字看不看得清楚：每個畫面拍兩張（有字／字變透明），算字色跟底色的對比，太接近的列出來
// 用法：APPURL=… node qa/v35/readable.js [裝置 c] [princess|prince] [day|night] [最低對比 2.6] [只跑哪幾個畫面，逗號分開]
const R=require('/home/claude/w/s7/qa/v34/fin/r2.js'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process');
const [dev='c',hero='princess',tod='day',min='2.6',only='']=process.argv.slice(2);
const grab=()=>{const out=[];const vis=e=>{for(let q=e;q;q=q.parentElement){const c=getComputedStyle(q);if(c.visibility==='hidden'||c.display==='none')return 0}return 1};const op=e=>{let o=1;for(let q=e;q;q=q.parentElement)o*=+getComputedStyle(q).opacity;return o};
 const W=innerWidth,H=innerHeight,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(!t||!n.parentElement)continue;const e=n.parentElement;if(/^(STYLE|SCRIPT|TITLE|DESC|DEFS)$/i.test(e.tagName)||e.closest('defs'))continue;const r=document.createRange();r.selectNodeContents(n);const q=[...r.getClientRects()].filter(b=>b.width>4&&b.height>5);if(!q.length)continue;const b=q[0],x=Math.max(0,b.left),y=Math.max(0,b.top),X=Math.min(W,b.right),Y=Math.min(H,b.bottom);if(X-x<4||Y-y<5||!vis(e))continue;const o=op(e);if(o<.08)continue;
  const el=document.elementFromPoint((x+X)/2,(y+Y)/2);if(el&&!e.contains(el)&&!el.contains(e)){const a=getComputedStyle(el);if(!(a.pointerEvents==='none'))continue}
  const cs=getComputedStyle(e),svg=e.namespaceURI.includes('svg');out.push({t:t.slice(0,16),c:svg?cs.fill:(cs.webkitTextFillColor&&cs.webkitTextFillColor!=='currentcolor'?cs.webkitTextFillColor:cs.color),o,fs:parseFloat(cs.fontSize),sh:cs.textShadow!=='none'||parseFloat(cs.webkitTextStrokeWidth)>0||svg&&cs.stroke!=='none',b:[x,y,X,Y].map(v=>Math.round(v)),k:(e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className||e.tagName)+' < '+((e.parentElement&&(e.parentElement.className.baseVal!==undefined?e.parentElement.className.baseVal:e.parentElement.className))||'')})}return out};
const PY=`
import sys,json
from PIL import Image
im=Image.open(sys.argv[1]).convert('RGB');L=json.load(open(sys.argv[2]));mn=float(sys.argv[3])
def lin(v):
    v/=255;return v/12.92 if v<=.03928 else ((v+.055)/1.055)**2.4
def lum(c):return .2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2])
import re
out=[]
for q in L:
    m=[float(x) for x in re.findall(r'[\\d.]+',q['c'])]
    if len(m)<3: continue
    a=(m[3] if len(m)>3 else 1)*q['o'];x,y,X,Y=q['b'];rs=[]
    for i in range(10):
        for j in range(3):
            px=min(im.width-1,int(x+(X-x)*(i+.5)/10));py=min(im.height-1,int(y+(Y-y)*(j+.5)/3));bg=im.getpixel((px,py));fg=[m[k]*a+bg[k]*(1-a) for k in range(3)];l1,l2=lum(fg),lum(bg);rs.append(((max(l1,l2)+.05)/(min(l1,l2)+.05),bg))
    rs.sort(key=lambda r:r[0]);r=rs[len(rs)//4][0];mid=rs[len(rs)//2]
    if r<mn:out.append([round(r,2),round(mid[0],2),q['t'],q['c'],'#%02x%02x%02x'%mid[1],q['o'].__round__(2),q['fs'],'描邊' if q['sh'] else '',q['k'][:70]])
print(json.dumps(out,ensure_ascii=False))`;
(async()=>{const b=await R.launch();const p=await R.open(b,dev,{hero,tod,scale:1});await R.w(p,900);const T=fs.mkdtempSync(path.join(os.tmpdir(),'rd'));fs.writeFileSync(path.join(T,'c.py'),PY);
 const seen=new Set();let shots=0;
 const check=async nm=>{await p.addStyleTag({content:'.zzp,.zzp *{animation-play-state:paused!important;transition:none!important}'}).catch(()=>{});await p.evaluate(()=>document.documentElement.classList.add('zzp'));const L=await p.evaluate(grab);
  await p.evaluate(()=>{const s=document.createElement('style');s.id='zzt';s.textContent='html *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;-webkit-text-stroke:0!important;caret-color:transparent!important}html svg text,html svg tspan{fill:transparent!important;stroke:none!important}';document.head.appendChild(s)});await p.waitForTimeout(60);
  const f=path.join(T,'a.png');await p.screenshot({path:f});await p.evaluate(()=>{document.getElementById('zzt').remove();document.documentElement.classList.remove('zzp')});fs.writeFileSync(path.join(T,'l.json'),JSON.stringify(L));shots++;
  const o=JSON.parse(execFileSync('python3',[path.join(T,'c.py'),f,path.join(T,'l.json'),min]).toString()).filter(x=>{const k=x[2]+x[8]+x[4];if(seen.has(k))return 0;seen.add(k);return 1});if(o.length)console.log('■ '+nm+'（'+L.length+' 段字）\n'+o.map(x=>'   '+x.join('  ')).join('\n'))};
 const go=async(nm,code,t=1700)=>{try{await p.evaluate(()=>document.querySelectorAll('.overlay').forEach(x=>x.remove()));await R.ev(p,`(()=>{hush();going=false;S.from='park';try{${code}}catch(e){console.log('x',e)}})()`);await p.waitForTimeout(t);await check(nm)}catch(e){console.log('跑不到',nm,String(e).slice(0,90))}};
 await R.ev(p,`(()=>{S.wallet=9999;S.tutWard=1;S.newPrize=null})()`);
 const ks=only?only.split(','):await R.ev(p,`Object.keys(SCREENS).filter(k=>!/^(rest|limit|eact|finale|chend|postgame|r99stage)$/.test(k))`);
 for(const k of ks){await go(k,`go('${k}')`);
  if(k==='room'||k==='home29'){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>x.textContent.includes('佈置房間'));x&&x.click()});await p.waitForTimeout(900)}
  if(/^(room|wardrobe|home29)$/.test(k)){const n=await p.evaluate(()=>[...document.querySelectorAll('button.tab,#tabs button')].length);for(let i=0;i<n;i++){const nm=await p.evaluate(i=>{const x=[...document.querySelectorAll('button.tab,#tabs button')][i];if(!x)return '';x.click();return x.textContent.trim()||x.getAttribute('aria-label')||''},i);await p.waitForTimeout(1100);await check(k+'／'+nm)}}}
 console.log('看了',shots,'張',(p.errs||[]).slice(0,3));fs.rmSync(T,{recursive:true,force:true});await b.close()})()
