/* ================= 3.3 章末頁＝小劇場的謝幕（n34cc_chend.js，C33，G36）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 「第幾章完成！」原本是深藍色的空框。改成跟章末小劇場（n34c9_theater.js）同一座舞台：布幕、舞台、這一章的場景留著，主角、寵物和這一章的朋友站在台上謝幕，
 * 標題、下一站的名字和按鈕放在奶油色牌子上（直放在舞台前面，橫放掛在右邊）。每一季的大結局也一樣：原本的典禮背景留著，朋友站在後面的頒獎台上。
 * 只搬位置、換樣子：說的話、時間、按鈕做的事、獎狀都是原本的程式（元素搬進牌子裡，id 和事件都還在）。window.__ccoff=1 看修前。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.chend!=='function'||!window.C9)return;
const n=v=>+(+v).toFixed(1),$1=(s,r)=>(r||document).querySelector(s),cl=(v,a,b)=>Math.max(a,Math.min(b,v));let UN=0,CUR=null;
const calm=()=>{try{return !!reduced||!!S.lite}catch(e){return false}};
const mk=(c,h)=>{const e=document.createElement('div');e.className=c;if(h)e.innerHTML=h;return e};
/* ---------- 這一章的朋友：關卡裡出現最多次的幾位（海裡的動物只在海底王國那一章站出來） ---------- */
const SEA=/^(fish|dolphin|salmon|octopus)$/;
function pals(c,max){const m={};try{(CHAPTERS[c].levels||[]).forEach(l=>{const k=l.helper;if(k&&k!=='star')m[k]=(m[k]||0)+1})}catch(e){}const pet=(CHAPTERS[c].prize||[])[0]||'',my=(S.look||{}).pet||'';
 return Object.keys(m).filter(k=>(c===5||!SEA.test(k))&&pet.indexOf(k)!==0&&my.indexOf(k)!==0).sort((a,b)=>m[b]-m[a]).slice(0,max)}
/* ---------- 場景：跟小劇場同一張 ---------- */
const clean=s=>s.replace(/<([a-zA-Z][\w:-]*)((?:\s+[^\s=>\/]+="[^"]*")+)\s*(\/?)>/g,(m,t,at,sl)=>{const seen=new Set();return '<'+t+at.replace(/\s+([^\s=>\/]+)="[^"]*"/g,(x,k)=>{if(seen.has(k))return '';seen.add(k);return x})+(sl?'/':'')+'>'});
function scene(c){const H=600,W=Math.round(cl(H*innerWidth/Math.max(1,innerHeight),480,1300));const f=CHBG[CHAPTERS[c].bg]||CHBG.lake;let b='';try{b=f(W,H)}catch(e){}
 const u=URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" preserveAspectRatio="xMidYMax slice">${clean(b)}</svg>`],{type:'image/svg+xml'}));const i=new Image();i.alt='';i.decoding='async';i.onload=i.onerror=()=>setTimeout(()=>URL.revokeObjectURL(u),400);i.src=u;return i}
/* ---------- 頒獎台（季完結：朋友站在主角後面高一點的台子上） ---------- */
function podium(W,h1,h2,u){const id='cc'+(++UN),H=h1+h2,p=8*u,T=H+p,Y=v=>T-v;let s='';const tier=(y0,y1,w0,w1)=>{const k=Math.max(1,Math.round((y1-y0)/(46*u))),q=(y1-y0)/k;for(let i=k-1;i>=0;i--){const w=w0+(w1-w0)*((i+1)/k),x=(W-w)/2,t=Y(y0+q*(i+1));
   s+=`<rect x="${n(x)}" y="${n(t)}" width="${n(w)}" height="${n(q+4*u)}" rx="${n(5*u)}" fill="url(#${id}f)"/>`;for(let j=1,m=Math.round(w/(58*u));j<m;j++)s+=`<path d="M${n(x+w*j/m)} ${n(t+17*u)}V${n(t+q-3*u)}" stroke="#E2B47C" stroke-width="${n(1.3*u)}" opacity=".5"/>`;
   s+=`<rect x="${n(x-4*u)}" y="${n(t)}" width="${n(w+8*u)}" height="${n(11*u)}" rx="${n(5*u)}" fill="url(#${id}t)"/><rect x="${n(x-4*u)}" y="${n(t+8.5*u)}" width="${n(w+8*u)}" height="${n(4*u)}" rx="${n(2*u)}" fill="url(#${id}g)"/>`;
   for(const X of [x+9*u,x+w-9*u])s+=`<circle cx="${n(X)}" cy="${n(t+q*.6)}" r="${n(4.6*u)}" fill="#FFF6C8" stroke="#F0B43E" stroke-width="${n(1.6*u)}"/>`}return [k,q]};
 if(h2)tier(h1,H,W*.96,W*.8);const [k,q]=tier(0,h1,W,W*.96);
 // 中間的紅毯，一階一階往下鋪
 const w=v=>W*(.2+.12*(1-v/h1)),c=W/2;let d='';for(let i=k;i>=1;i--){const a=q*i,b=q*(i-1);s+=`<path d="M${n(c-w(a)/2)} ${n(Y(a))}H${n(c+w(a)/2)}L${n(c+w(b)/2)} ${n(Y(b))}H${n(c-w(b)/2)}Z" fill="url(#${id}r)"/><path d="M${n(c-w(a)/2)} ${n(Y(a))}H${n(c+w(a)/2)}V${n(Y(a)+11*u)}H${n(c-w(a)/2)}Z" fill="#FFB3CB"/>`;d+=`M${n(c-w(a)/2+4*u)} ${n(Y(a))}L${n(c-w(b)/2+4*u)} ${n(Y(b))}M${n(c+w(a)/2-4*u)} ${n(Y(a))}L${n(c+w(b)/2-4*u)} ${n(Y(b))}`}s+=`<path d="${d}" stroke="#FFD978" stroke-width="${n(2.4*u)}" fill="none"/>`;
 const G=(k2,a,b)=>`<linearGradient id="${id+k2}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 return `<svg viewBox="0 0 ${n(W)} ${n(T)}" width="${n(W)}" height="${n(T)}" aria-hidden="true"><defs>${G('f','#FBE3BD','#EFC48E')}${G('t','#FFFCF1','#FFEFD0')}${G('g','#FFDF86','#EDAE3A')}${G('r','#FF8FB4','#E85F8E')}</defs>${s}</svg>`}
// 一句一段（放不下才換行），不會斷在「冒險／中認識的朋友」
function sent(p){p.querySelectorAll('wbr').forEach(e=>e.remove());p.normalize();const L=[];const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(/[。！？]./.test(t.nodeValue)||t.nodeValue.length>12)L.push(t);L.forEach(t=>{const a=t.nodeValue.match(/[^。！？]*[。！？]+[」』]*|[^。！？]+$/g)||[t.nodeValue];const f=document.createDocumentFragment();a.forEach(x=>{const b=document.createElement('span');b.className='ccs';b.textContent=x;f.appendChild(b)});t.replaceWith(f)});if(window.PH34)p.querySelectorAll('.ccs').forEach(b=>{const q=/^([^：「]{2,8}：)?([^「]*)(「[^」]*」)(.*)$/.exec(b.textContent);if(q){const Q=q.slice(1);if((Q[3]||'').length<3){Q[2]+=Q[3];Q[3]=''}b.textContent='';Q.forEach(x=>{if(!x)return;const e=document.createElement('span');e.style.display='inline-block';e.textContent=x;b.appendChild(e)});return}if(b.textContent.length>14)try{PH34(b)}catch(e){}})}
/* ---------- 搭起來 ---------- */
function mount(){const root=$1('#screen .chend')||$1('#screen .ending');if(!root||root.classList.contains('cc34')||window.__ccoff)return;const c=S.ch,fin=root.classList.contains('ending'),quiet=calm();document.documentElement.classList.add('cc34on');
 root.classList.add('cc34',fin?'ccf':'ccn');if(quiet)root.classList.add('ccq');
 // 牌子：標題、說明、下一站、按鈕（整個元素搬過來，事件都在）
 const bd=mk('ccbd'),kids=[...root.children],bt=$1('.endbtns',root);kids.forEach(e=>{if(e!==bt&&e.matches('h2,p'))bd.appendChild(e)});if(bt)bd.appendChild(bt);bd.querySelectorAll('h2,p').forEach(sent);
 const hd=$1('h2',bd),st=mk('ccst'),fr=mk('ccfr'),tr=$1('.trio',root);root.append(st);
 const bg=mk('ccbg');let was=null;if(!fin){bg.appendChild(scene(c));root.insertBefore(bg,root.firstChild)}
 else{root.querySelectorAll('.a27finbg>svg').forEach(v=>v.setAttribute('preserveAspectRatio','xMidYMax slice'));const b5=$1('.fin5bg',root);if(b5)b5.classList.remove('fin4bg')}   // 第五季的背景借用第四季的名字，重畫時會被畫成太空基地，拿掉
 const pp=mk('ccpp'),cf=mk('ccf9'),rs=mk('ccrs');root.insertBefore(pp,st);root.insertBefore(cf,st);
 // 朋友
 const gp=$1('.gparade',root);if(gp){[...gp.children].forEach(e=>fr.appendChild(e));gp.hidden=true}
 else{pals(c,4).forEach((k,i)=>{let h='';try{h=animal(k)}catch(e){}if(!h)return;const e=document.createElement('span');e.className='ccp';e.style.setProperty('--d',(.5+i*.2).toFixed(1)+'s');e.innerHTML=h;fr.appendChild(e)})}
 if(tr){[...tr.children].forEach((d,i)=>{d.classList.add(i===0?'cch':d.classList.contains('fromdoor')?'ccm':'ccpt')});if(!fin&&tr.children[1]&&!(CHAPTERS[c].prize||[]).length)tr.children[1].hidden=true}
 st.append(rs,fr);if(tr)st.appendChild(tr);root.appendChild(bd);
 let last='';const lay=()=>{if(!root.isConnected)return;const W=root.clientWidth,H=root.clientHeight;if(W<40||H<40)return;const pt=H>=W,low=!pt&&H<=520,bar=$1('#bar'),bb=bar?Math.round(bar.getBoundingClientRect().bottom):0,b0=bb>0&&bb<H*.3?bb:8;
  root.classList.toggle('pt',pt);root.classList.toggle('low',low);if(!fin&&was!==null&&was!==pt)bg.replaceChildren(scene(c));was=pt;bg.style.setProperty('--z',pt?C9.ZM(c+1):Math.min(1.12,C9.ZM(c+1)));const sec=bt?[...bt.children].filter(e=>e.offsetWidth&&!e.classList.contains('btn')):[];const K=pt&&W>=600?(sec.length===4?4:3):2;if(bt){bt.style.setProperty('--k',K);bt.classList.toggle('ccn4',K>2)}
  const u=pt?Math.min(W/390,1.8):cl(H/560,.72,1.5),bw=pt?Math.min(W-20*u,720):low?cl(W*.4,270,360):cl(W*.36,330,460);bd.style.width=n(bw)+'px';root.style.setProperty('--u',n(u));
  // 標題一行放得下（長的標題字縮小一點，不會斷在「典／禮」）
  if(hd){const f0=low?21:27*u;hd.style.setProperty('font-size',n(f0)+'px','important');hd.style.setProperty('white-space','nowrap','important');const w1=hd.scrollWidth,w0=bw-(low?26:30*u);if(w1>w0)hd.style.setProperty('font-size',n(Math.max(17,f0*w0/w1-.3))+'px','important')}
  const bh=bd.offsetHeight;
  const ap=pt?bh+34*u:low?H*.09:H*.12,vh=b0+(pt?18*u:low?10:20*u),k=[W,H,bh,b0,fr.children.length].join();if(k===last)return;last=k;
  root.style.setProperty('--ap',n(ap)+'px');root.style.setProperty('--cx',n(pt?W/2:(18*u+W-26*u-bw-6*u)/2)+'px');root.style.setProperty('--cw',n(pt?Math.min(W*.86,460):Math.min((W-50*u-bw)*.82,460))+'px');root.style.setProperty('--vt',n(vh)+'px');root.style.setProperty('--u',n(u));
  cf.innerHTML=C9.frame(W,H,0,{u,ap,vh});
  // 牌子的位置：直放放在舞台前面；橫放從上面的布幕掛下來
  const rgt=W-26*u-bw;if(pt){bd.style.left=n((W-bw)/2)+'px';bd.style.top=n(H-ap+20*u)+'px'}else{const free=H-ap-vh;bd.style.left=n(rgt)+'px';bd.style.top=n(vh+Math.max(low?4:16*u,(free-bh)*.42)-(low?0:0))+'px'}
  root.style.setProperty('--rope',n(pt?0:Math.max(0,parseFloat(bd.style.top)-vh*.8))+'px');
  // 台上：可以站的寬度和高度
  const X0=pt?0:18*u,Ws=pt?W:rgt-X0-6*u,Zh=H-ap-vh,N=fr.children.length;st.style.left=n(X0)+'px';st.style.width=n(Ws)+'px';
  let sh=fin?Math.min(Zh*(N>5?.4:.44),Ws*.5):Math.min(Zh*.62,Ws*.68);const row=(e,cx,ft,h)=>{const sv=e.querySelector('svg');e.style.height=n(h)+'px';e.style.bottom=n(ft)+'px';let w=h;if(sv){const v=(sv.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);if(v.length===4&&v[3])w=h*v[2]/v[3]}e.style.width=n(w)+'px';e.style.left=n(cx-w/2)+'px'};
  st.style.setProperty('--sh',n(sh)+'px');bg.style.setProperty('--lift',n(sh*(C9.LIFT[c+1]||0))+'px');const F=[...fr.children],fl=H*.012;
  if(fin&&N){const two=N>5,fh=Math.min(Zh*(two?.17:.21),Ws*(two?1.5:.92)/(N+.6)*1.05),t1=sh*1.02,t2=two?fh*.95:0,b=two?F.filter((_,i)=>i%2):[],a=two?F.filter((_,i)=>i%2===0):F,lw=Ws*.94;
   rs.innerHTML=podium(lw,t1,t2,u);rs.style.cssText=`left:${n(Ws*.03)}px;bottom:0;width:${n(lw)}px`;
   a.forEach((e,i)=>{row(e,Ws*.03+lw*(.02+.96*(i+.5)/a.length),t1-3*u,fh);e.style.zIndex=2});b.forEach((e,i)=>{row(e,Ws*.03+lw*(.13+.74*(i+.5)/b.length),t1+t2-3*u,fh);e.style.zIndex=1})}
  else{const fh=sh*(pt?.34:.36),P=pt?[[.14,.4],[.87,.4],[.1,.03]]:[[.13,.34],[.86,.34],[.2,.02]];const two2=tr&&[...tr.children].filter(d=>!d.hidden).length>2;if(two2)P.splice(2,1);F.forEach((e,i)=>{const p=P[i];e.hidden=!p;if(p){row(e,Ws*p[0],sh*p[1]+fl,fh);e.style.zIndex=i>1?2:1}})}
  // 馬路、泳池的章：欄杆花台
  pp.innerHTML=fin?'':C9.prop(c+1,W,H,0,ap,H-ap-sh*.5)||'';
  root.querySelectorAll('.a27finbg>svg').forEach(v=>{const b=(v.__vb||(v.__vb=(v.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number)));if(b.length!==4||!b[2])return;const h=Math.min(b[3],b[2]*(H-ap)/W);v.setAttribute('viewBox',[b[0],n(b[1]+cl(b[3]*.66-h*.6,0,b[3]-h)),b[2],n(h)].join(' '))});
  // 典禮背景照台上的大小重畫（原本的程式照框的大小畫）
  if(fin){root.getBoundingClientRect=()=>({left:0,top:0,right:W,bottom:H-ap,width:W,height:H-ap,x:0,y:0});clearTimeout(lay.t);lay.t=setTimeout(()=>{if(root.isConnected)try{dispatchEvent(new Event('resize'))}catch(e){}},0)}};
 lay();if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(lay);ro.observe(root);ro.observe(bd)}setTimeout(lay,350);CUR=root}
const again=()=>{try{mount()}catch(e){console.log('cc',e)}};
['chend','finale'].forEach(k=>{const _f=SCREENS[k];if(typeof _f!=='function')return;const f=function(){const r=_f.apply(this,arguments);again();return r};Object.keys(_f).forEach(x=>{try{f[x]=_f[x]}catch(e){}});SCREENS[k]=f});
{const _s=show;show=function(k){const r=_s.apply(this,arguments);if(!$1('#screen .cc34'))document.documentElement.classList.remove('cc34on');return r}}
const s=document.createElement('style');s.id='n34cc-css';const R='#screen .cc34';s.textContent=`
html.cc34on #bar{z-index:6}html.cc34on #screen.in{animation:ccin .5s ease}html.cc34on #screen.out{transform:none}@keyframes ccin{from{opacity:0}}
html.cc34on #screen>.overlay{position:fixed;inset:0;border-radius:0;padding-top:max(64px,calc(env(safe-area-inset-top,0px) + 60px))}/* 獎狀打開時，暗色蓋滿整個舞台 */
${R}{position:fixed!important;inset:0!important;z-index:0;display:block!important;width:auto!important;height:auto!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;overflow:hidden!important;background:#2A2466!important;isolation:isolate;--ap:240px;--vt:74px;--sh:240px}
${R}>.gparade[hidden],${R} [hidden],${R} .ccfr>span[hidden],${R} .trio>div[hidden]{display:none!important}
.ccbg{position:absolute;left:0;right:0;bottom:calc(var(--ap) - 4px + var(--lift,0px));height:calc((100% - var(--ap) + 4px)*var(--z,1));z-index:0}.ccbg img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 100%}
${R}.ccf>svg[class*="bg"],${R}.ccf>.a27finbg{position:absolute!important;left:0!important;right:0!important;top:0!important;bottom:auto!important;width:100%!important;height:calc(100% - var(--ap) + 4px)!important;z-index:0!important;border-radius:0!important}
${R}.ccf>.endcastle,${R}.ccf>.a27castle{position:absolute!important;left:var(--cx,50%)!important;top:calc(var(--vt) + 2vh)!important;transform:translateX(-50%)!important;width:var(--cw,320px)!important;height:auto!important;z-index:0!important;margin:0!important}
.ccpp,.ccf9{position:absolute;inset:0;pointer-events:none}.ccpp{z-index:1}.ccf9{z-index:2}.ccpp svg,.ccf9 svg{display:block}
.ccst{position:absolute;bottom:calc(var(--ap) + .4vh);height:0;z-index:3;pointer-events:none}.ccst>.ccrs,.ccst>.ccfr{position:absolute;left:0;bottom:0}.ccst>.ccfr{right:0;height:0}.ccst>.ccrs svg{display:block;overflow:visible}
${R} .ccfr>span{position:absolute!important;display:block!important;margin:0!important;max-width:none!important}${R} .ccfr svg{display:block;width:100%!important;height:100%!important;overflow:visible}
.ccp{animation:ccup .7s cubic-bezier(.3,1.5,.5,1) var(--d,.4s) backwards}@keyframes ccup{from{opacity:0;transform:translateY(24px)}}
${R} .ccfr .gfr.gtalk{transform:translateY(-8px) scale(1.12);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));z-index:9!important}
${R} .trio{position:absolute!important;left:0!important;right:0!important;bottom:.8vh!important;top:auto!important;width:auto!important;max-width:none!important;height:var(--sh)!important;margin:0!important;display:flex!important;justify-content:center!important;align-items:flex-end!important;gap:calc(var(--sh)*.03)!important;z-index:3}
${R} .trio>div{height:100%!important;flex:none;order:3}${R} .trio>.cch{order:1}${R} .trio>.ccm{order:2}${R} .trio>.ccpt{height:42%!important;margin-left:calc(var(--sh)*-.07)}${R}.ccn .trio>.ccpt:nth-child(2){order:0;margin:0 calc(var(--sh)*-.07) 0 0}
${R} .trio svg{display:block;height:100%!important;width:auto!important}
.ccbd{position:absolute;z-index:5;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*6px);padding:calc(var(--u)*11px) calc(var(--u)*14px) calc(var(--u)*14px);border-radius:calc(var(--u)*24px);background:linear-gradient(#FFFDF4,#FFF1CE);box-shadow:0 0 0 3px #F2B84A,0 0 0 6px #FFF6DA,0 8px 18px rgba(60,20,60,.35);animation:ccup .6s ease .25s backwards}
${R}:not(.pt) .ccbd::before,${R}:not(.pt) .ccbd::after{content:'';position:absolute;bottom:100%;width:5px;height:var(--rope,0px);border-radius:3px;background:linear-gradient(90deg,#E0A33A,#FFE79A,#E0A33A)}${R}:not(.pt) .ccbd::before{left:16%}${R}:not(.pt) .ccbd::after{right:16%}
${R} .ccbd>*{order:0!important;align-self:center!important}${R} .ccbd :is(h2,p){position:static!important;margin:0!important;padding:0!important;max-width:100%!important;width:auto!important;background:none!important;box-shadow:none!important;border:0!important;text-shadow:none!important;text-align:center!important;white-space:normal!important;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance;letter-spacing:0!important}
${R} .ccbd .ccs{display:inline-block;text-wrap:balance}
${R} .ccbd h2{max-width:none!important;color:#8A2E66!important;font-weight:800!important;font-size:calc(var(--u)*27px)!important;line-height:1.25!important;animation:none!important}
${R} .ccbd p{color:#5A2E6A!important;font-weight:700;font-size:max(15px,calc(var(--u)*16.5px))!important;line-height:1.42!important;animation:none!important}
${R} .ccbd .locknext{color:#A05A18!important}
${R}.ccf .f4screens{position:absolute!important;left:0!important;top:calc(var(--vt) + 1.4vh)!important;right:auto!important;width:calc(var(--cx,50%)*2)!important;display:flex!important;justify-content:center!important;gap:6%!important;z-index:2!important;margin:0!important}${R}.ccf .f4scr{width:clamp(76px,calc(var(--u)*118px),190px)!important}${R}.low .f4scr{width:92px!important}
${R} .ccbd .endbtns{animation-delay:.9s!important;align-self:stretch!important;position:static!important;--g:calc(var(--u)*9px);display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:var(--g)!important;width:100%!important;max-width:none!important;margin:calc(var(--u)*3px) 0 0!important;padding:0!important}
${R} .ccbd .endbtns>button{position:relative;box-sizing:border-box;flex:0 0 calc((100% - (var(--k,2) - 1)*var(--g))/var(--k,2) - .5px);width:auto!important;min-width:0!important;min-height:44px!important;margin:0!important;padding:.3em .4em!important;font-size:max(16px,calc(var(--u)*18.5px))!important;white-space:nowrap}
${R} .ccbd .endbtns>.btn{flex-basis:100%;font-size:max(19px,calc(var(--u)*23px))!important;min-height:calc(var(--u)*52px)!important}
${R} .ccbd .endbtns.ccn4>button:not(.btn){font-size:calc(var(--u)*13.5px)!important;padding:.3em .15em!important;min-height:calc(var(--u)*30px)!important;letter-spacing:.04em}
${R}.low .ccbd{gap:4px;padding:8px 12px 10px;border-radius:20px}${R}.low .ccbd h2{font-size:21px!important}${R}.low .ccbd p{font-size:14.5px!important;line-height:1.32!important}${R}.low .ccbd .endbtns{--g:6px;margin-top:1px!important}${R}.low .ccbd .endbtns>button{font-size:16px!important}${R}.low .ccbd .endbtns>.btn{font-size:19px!important;min-height:44px!important}
${R}.ccf .gstar{position:absolute!important;top:calc(var(--vt) + 1vh)!important;right:12%!important;width:min(14vw,72px)!important;z-index:1}
${R}.ccq .ccbd,${R}.ccq .ccp{animation:none!important}@media (prefers-reduced-motion:reduce){.ccbd,.ccp{animation:none!important}html.cc34on #screen.in{animation:none}}
`;document.head.appendChild(s);
}catch(e){console.log('n34cc',e)}}).toString()+')()')})();
