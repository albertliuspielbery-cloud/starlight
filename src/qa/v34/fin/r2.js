// R2 畫面審查共用（只看只測）2026-12-29 星光工作室 Starlight Studio
const L=require('/home/claude/w/s7/qa/v33/shots33/lib.js');const fs=require('fs');
const O='/tmp/cz/f/';
// 五種大小＋真的裝置的安全區（瀏海、Home 橫條）
const VP={a:[1180,820,0,{top:24,bottom:20}],b:[820,1180,0,{top:24,bottom:20}],c:[402,874,1,{top:62,bottom:34}],d:[375,667,1,{top:20,bottom:0}],e:[874,402,1,{top:0,left:62,right:62,bottom:21}]};
for(const k in VP)L.DEV['v'+k]={viewport:{width:VP[k][0],height:VP[k][1]},deviceScaleFactor:1,isMobile:!!VP[k][2]};
async function insets(p,k){const s=await p.context().newCDPSession(p);const i=VP[k][3];const o={};for(const q in i){o[q]=i[q];o[q+'Max']=i[q]}await s.send('Emulation.setSafeAreaInsetsOverride',{insets:o});p.__s=s}
async function open(b,k,{hero='princess',tod='day',save={},v2={},scale=1,inset=1,owned=['full'],n=75,rtNow='2027-01-05T10:00'}={}){
 const p=await L.open(b,{dev:'v'+k,hero,owned,scale,rtNow,save:L.save55(hero,Object.assign({look:require('./looks').of(hero),progs:Array(n).fill(10),ch:Math.max(0,n-1),chDone:n},save)),v2:Object.assign({gateTour:1,cast36:{m:{ruby:'12/27',mia:'12/28',leo:'12/29'},d:'2026-12-29'}},v2)});
 if(inset)await insets(p,k);p.k=k;await L.clean(p);await tod36(p,tod);return p}
const tod36=(p,t)=>p.evaluate(x=>{window.__TOD36=x;try{window.dispatchEvent(new Event('tod36'))}catch(e){}},t);
const ev=L.ev;
const go=(p,s,o='')=>ev(p,`(()=>{document.querySelectorAll('.overlay').forEach(x=>x.remove());hush();going=false;S.from='park';${o};go('${s}')})()`);
const clr=p=>p.evaluate(()=>document.querySelectorAll('.overlay,.coach,#toast,.toast').forEach(x=>x.remove()));
const shot=(p,n,o={})=>p.screenshot(Object.assign({path:O+n+'.jpg',type:'jpeg',quality:82},o)).catch(e=>console.log('拍不到',n,String(e).slice(0,100)));
const w=(p,t)=>p.waitForTimeout(t);
/* 文字、按鈕檢查：被切、超出畫面、被蓋、按鈕太小、字太小 */
const AUD=()=>{const vis=e=>{for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<.05)return false}return true};const W=innerWidth,H=innerHeight,out=[];
 const tops=[...document.querySelectorAll('.overlay')].filter(vis);const root=tops.length?tops[tops.length-1]:document.querySelector('#app')||document.body;const seen=new Set();
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const T=[];while((n=tw.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;const e=n.parentElement;if(!e||e.closest('style,script,noscript,title,desc,defs')||!vis(e))continue;const r=document.createRange();r.selectNodeContents(n);const rs=[...r.getClientRects()].filter(q=>q.width>1&&q.height>1);if(!rs.length)continue;const cs=getComputedStyle(e),fs=parseFloat(cs.fontSize);
  for(const q of rs){let x0=q.left,x1=q.right,y0=q.top,y1=q.bottom,sc=false;const pad=Math.max(0,(q.height-fs)/2);let gy0=y0+pad,gy1=y1-pad;let cx0=0,cx1=W,cy0=0,cy1=H;for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(/hidden|clip|auto|scroll/.test(c.overflowX+c.overflowY)){const b=x.getBoundingClientRect();if(/auto|scroll/.test(c.overflowY)&&x.scrollHeight>x.clientHeight+3)sc=true;if(/auto|scroll/.test(c.overflowX)&&x.scrollWidth>x.clientWidth+3)sc=true;if(c.overflowX!=='visible'){cx0=Math.max(cx0,b.left);cx1=Math.min(cx1,b.right)}if(c.overflowY!=='visible'){cy0=Math.max(cy0,b.top);cy1=Math.min(cy1,b.bottom)}}}
   const cut=[cx0-x0>2?'左'+Math.round(cx0-x0):'',x1-cx1>2?'右'+Math.round(x1-cx1):'',cy0-gy0>2?'上'+Math.round(cy0-gy0):'',gy1-cy1>2?'下'+Math.round(gy1-cy1):''].filter(Boolean).join('');
   let cov='';if(!cut){for(const f of [.06,.3,.5,.7,.94]){const X=x0+(x1-x0)*f,Y=(y0+y1)/2;const h=document.elementFromPoint(X,Y);if(h&&h!==e&&!e.contains(h)&&!h.contains(e)){cov=(h.tagName+'.'+(h.className.baseVal??h.className)).slice(0,50);break}}}
   T.push({t:t.slice(0,18),x:Math.round(x0),y:Math.round(y0),w:Math.round(x1-x0),h:Math.round(y1-y0),fs:Math.round(fs*10)/10,c:cs.color,cut,cov,sc,ts:cs.textShadow!=='none'?1:0,st:parseFloat(cs.webkitTextStrokeWidth)||0,svg:e.closest('svg')?1:0,cl:(e.tagName+'.'+(e.className.baseVal??e.className)).slice(0,40)})}}
 const B=[...root.querySelectorAll('button,[role=button],a[href],input,select')].filter(vis).map(b=>{const r=b.getBoundingClientRect();if(r.width<2||r.height<2||r.right<0||r.left>W||r.bottom<0||r.top>H)return null;let s='';if(r.width<43.5||r.height<43.5){const cx=r.left+r.width/2,cy=r.top+r.height/2;const ok=(x,y)=>{const h=document.elementFromPoint(x,y);return h&&(h===b||b.contains(h))};const ext=ok(cx-21,cy)&&ok(cx+21,cy)&&ok(cx,cy-21)&&ok(cx,cy+21);s=ext?'':'小'}const off=r.left<-2||r.right>W+2||r.top<-2||r.bottom>H+2;return s||off?{n:(b.getAttribute('aria-label')||b.innerText||b.className||'').replace(/\s+/g,' ').slice(0,20),cl:String(b.className.baseVal??b.className).slice(0,30),r:[r.left,r.top,r.width,r.height].map(Math.round).join(','),s,off:off?1:0}:null}).filter(Boolean);
 return {T,B,W,H,doc:document.scrollingElement.scrollWidth>W+1?document.scrollingElement.scrollWidth:0}};
async function aud(p,n,{contrast=1}={}){const r=await p.evaluate(AUD);const bad=r.T.filter(t=>t.cut&&!(t.sc)||t.cov);const small=r.T.filter(t=>t.fs<12&&!t.svg);
 const o=[];if(r.doc)o.push('整頁變寬 '+r.doc);bad.forEach(t=>o.push(`字「${t.t}」${t.cut?'切'+t.cut:''}${t.cov?'被蓋 '+t.cov:''} @${t.x},${t.y} ${t.w}x${t.h} ${t.cl}`));small.slice(0,6).forEach(t=>o.push(`小字 ${t.fs}px「${t.t}」`));r.B.forEach(b=>o.push(`按鈕${b.s}${b.off?'出界':''}「${b.n}」${b.r} .${b.cl}`));
 if(contrast){const st=await p.addStyleTag({content:'*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;-webkit-text-stroke-color:transparent!important;animation-play-state:paused!important}'}).catch(()=>null);await p.screenshot({path:O+n+'__t.png'}).catch(()=>{});if(st)await st.evaluate(e=>e.remove()).catch(()=>{});fs.writeFileSync(O+n+'__t.json',JSON.stringify(r.T))}
 console.log('['+n+'] '+(o.length?o.slice(0,14).join('\n   '):'ok'));return r}
const errs=(p,n)=>{if(p.errs&&p.errs.length)console.log('錯誤',n,p.errs.slice(0,4).join('|').slice(0,500))};
module.exports={L,O,VP,open,ev,go,clr,shot,w,aud,errs,tod36,insets,launch:()=>L.chromium.launch(),clean:L.clean};
