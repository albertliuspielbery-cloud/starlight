/* ================= 3.3 章末小劇場直放重排（n34c9_theater.js，C33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 手機、平板直放：原本上面六成是空的天空，人物很小、擠在下面。改成一個真的小劇場：上面是布幕和掛著的星星月亮，兩邊有布幕，
 * 下面是舞台前緣（字幕放在這裡）；中間的場景放大（天空多的章放得比較多）、主角和寵物放大站在前排，朋友站後排，獎品亮在主角上面。
 * 橫放也是同一座劇場：布幕、木舞台、奶油色字幕（字幕只在標點的地方換行）；17、25、48 章多一排欄杆，主角不站在馬路上、不靠水邊。演的內容、時間、說的話、獎品、跳過都照原本（base 的 theater93），只換直放的排法。window.__c9off=1 看修前。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.theater93!=='function')return;
const n=v=>+(+v).toFixed(1);
// 場景放大幾倍（第幾章，1 起算）：舊章節的圖畫都在下半部，天空留很多
const ZM=c=>({1:1.5,2:1.62,3:1.72,4:1.72,5:1.5,6:1.6,7:1.6,8:1.55,9:1.6,10:1.6,11:1.62,12:1.5,13:1.4,14:1.35,15:1.45,16:1.5,17:1.15,18:1.45,19:1.3,20:1.5,26:1.15,27:1.25,28:1.2,30:1.35,35:1.4,37:1.25,38:1.2,40:1.3,48:1.1,51:1.25,56:1.2,57:1.25,59:1.2})[c]||1.08;
const LIFT={12:.42};   // 場景往上抬（主角高度的幾倍）：第 12 章的小火車要露在欄杆後面
let UN=0;const star=(x,y,r,q)=>{let d='';for(let i=0;i<10;i++){const a=(-90+i*36)*Math.PI/180,k=i%2?r*(q||.5):r;d+=(i?'L':'M')+n(x+k*Math.cos(a))+' '+n(y+k*Math.sin(a))}return d+'Z'};
function frame(W,H,sat,o){o=o||{};const u=o.u||Math.min(W/390,1.8),id='c9_'+(++UN)+'_',ap=o.ap||Math.max(118,H*.15),y1=H-ap,vh=o.vh||sat+Math.max(50,H*.085),m=Math.max(4,Math.round(W/(84*u))),q=W/m;let s='',D='';
 const G=(k,a,b,x)=>{D+=`<linearGradient id="${id+k}" x1="0" y1="0" x2="${x?1:0}" y2="${x?0:1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;return `url(#${id+k})`},A=G('a','#FF8FB2','#E2527F'),B=G('b','#F2648F','#C63F6C'),Gd=G('g','#FFE79A','#F0B43E'),Wd=G('w','#E8B27A','#B9793F');
 // 掛著的星星、月亮、愛心
 const hang=[[.17,.115,'s','#FFE27A',11],[.31,.055,'h','#FF9FC0',9],[.41,.15,'s','#FFF6CC',7],[.6,.145,'s','#FFE27A',8],[.7,.06,'m','#FFF0A8',12],[.84,.12,'s','#BFE4FF',10]];hang.forEach(([a,b,k,c,r],i)=>{const x=W*a,y=vh+H*b,z=r*u;s+=`<g class="c9hg" style="--d:${-i*.9}s;transform-origin:${n(x)}px ${n(vh*.7)}px"><path d="M${n(x)} ${n(vh*.7)}V${n(y-z)}" stroke="#FFFFFF" stroke-width="${n(1.6*u)}" opacity=".75"/>`+(k==='s'?`<path d="${star(x,y,z*1.15)}" fill="${c}" stroke="#FFFFFF" stroke-width="${n(1.8*u)}" stroke-linejoin="round"/>`:k==='h'?`<path d="M${n(x)} ${n(y+z)}C${n(x-z*1.7)} ${n(y-z*.1)} ${n(x-z)} ${n(y-z*1.2)} ${n(x)} ${n(y-z*.35)}C${n(x+z)} ${n(y-z*1.2)} ${n(x+z*1.7)} ${n(y-z*.1)} ${n(x)} ${n(y+z)}Z" fill="${c}" stroke="#FFFFFF" stroke-width="${n(1.8*u)}"/>`:`<path d="M${n(x+z*.45)} ${n(y-z*.95)}A${n(z*1.05)} ${n(z*1.05)} 0 1 0 ${n(x+z*.45)} ${n(y+z*.95)}A${n(z*.86)} ${n(z*.86)} 0 0 1 ${n(x+z*.45)} ${n(y-z*.95)}Z" fill="${c}" stroke="#FFFFFF" stroke-width="${n(1.6*u)}"/>`)+'</g>'});
 // 兩邊的布幕（中間用金色繩子綁起來）
 const dw=30*u,ty=y1*.6,drape=f=>{const X=v=>n(f?W-v*dw:v*dw);return `<path d="M${X(0)} 0H${X(1.25)}Q${X(1.2)} ${n(ty*.6)} ${X(.5)} ${n(ty)}Q${X(.8)} ${n((ty+y1)/2)} ${X(.86)} ${n(y1+2)}H${X(0)}Z" fill="${f?B:A}"/>`+[.3,.62,.95].map((v,i)=>`<path d="M${X(v)} 0Q${X(v)} ${n(ty*.6)} ${X(v*.4)} ${n(ty)}Q${X(v*.66)} ${n((ty+y1)/2)} ${X(v*.7)} ${n(y1)}" fill="none" stroke="${i%2?'#FFFFFF':'#A82E58'}" stroke-width="${n(2*u)}" opacity="${i%2?.35:.3}"/>`).join('')+`<path d="M${X(-.05)} ${n(ty-3*u)}Q${X(.3)} ${n(ty+5*u)} ${X(.56)} ${n(ty)}" fill="none" stroke="#FFD45A" stroke-width="${n(6*u)}" stroke-linecap="round"/>`};s+=drape(0)+drape(1);
 // 上面的短幕、金邊、燈泡
 for(let i=0;i<m;i++){const x=i*q;s+=`<path d="M${n(x)} 0H${n(x+q)}V${n(vh*.72)}Q${n(x+q/2)} ${n(vh*1.28)} ${n(x)} ${n(vh*.72)}Z" fill="${i%2?B:A}"/>`+[.28,.5,.72].map(t=>`<path d="M${n(x+q*t)} ${n(sat+4*u)}V${n(vh*(.72+.24*Math.sin(t*Math.PI)))}" stroke="${t===.5?'#FFFFFF':'#A82E58'}" stroke-width="${n(2*u)}" opacity=".25"/>`).join('')+`<path d="M${n(x)} ${n(vh*.72)}Q${n(x+q/2)} ${n(vh*1.28)} ${n(x+q)} ${n(vh*.72)}" fill="none" stroke="${Gd}" stroke-width="${n(5*u)}"/>`}
 for(let i=0;i<=m;i++)s+=`<circle cx="${n(i*q)}" cy="${n(vh*.76)}" r="${n(6*u)}" fill="#FFE27A" stroke="#FFFFFF" stroke-width="${n(2*u)}"/>`;
 // 舞台前緣：木頭、金邊、一排小燈
 s+=`<rect x="0" y="${n(y1)}" width="${W}" height="${n(ap+2)}" fill="${Wd}"/>`;const c=Math.max(5,Math.round(W/(62*u)));for(let i=0;i<c;i++)s+=`<rect x="${n(i*W/c+4*u)}" y="${n(y1+17*u)}" width="${n(W/c-8*u)}" height="${n(ap-24*u)}" rx="${n(8*u)}" fill="none" stroke="#9A5E2C" stroke-width="${n(2*u)}" opacity=".45"/>`;
 s+=`<rect x="0" y="${n(y1-3*u)}" width="${W}" height="${n(11*u)}" fill="${Gd}"/><rect x="0" y="${n(y1-3*u)}" width="${W}" height="${n(3*u)}" fill="#FFF6D2"/>`;const k=Math.round(W/(44*u));for(let i=0;i<k;i++){const x=(i+.5)*W/k;s+=`<circle cx="${n(x)}" cy="${n(y1-2*u)}" r="${n(15*u)}" fill="#FFF3B8" opacity=".32"/><path d="M${n(x-8*u)} ${n(y1+6*u)}A${n(8*u)} ${n(8*u)} 0 0 1 ${n(x+8*u)} ${n(y1+6*u)}Z" fill="#FFFDF0" stroke="#E0A33A" stroke-width="${n(1.8*u)}"/>`}
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><defs>${D}</defs>${s}</svg>`}
// 馬路（17、25 章）和游泳池（48 章）：前面加一塊人行道／池畔地板和一排欄杆花台，大家都站在欄杆裡面（橫放原本主角站在馬路中間，也一起改）
const PROP={17:{e:.36,f:['#F0E0C6','#DCC8A8'],l:'#C9B190',r:['#FFFFFF','#5FB98A'],b:'#D98A5A',g:'#5DB06A',c:['#FF8FB2','#FFD45A','#FFFFFF']},25:{e:.36,f:['#A59AB2','#857A96'],l:'#766B88',r:['#E6E0F4','#7A88C8'],b:'#8A6A8C',g:'#4E8F78',c:['#FF9FC0','#FFE08A','#D9C8FF']},48:{e:.5,f:['#FFF6E4','#EFE0C8'],l:'#DCC8A6',r:['#FFFFFF','#4FB3E0'],b:'#FFFFFF',g:'#6CC07A',c:['#FF9FB2','#FFD45A','#FFB27A'],w:1},
 // 後排原本站在海上、池塘裡的章：前面墊一塊草地（木欄杆）、雲朵
 12:{e:.5,gr:1,f:['#A6DB74','#74BE54'],r:['#FFFFFF','#A9BDD8'],c:['#FF8FB2','#FFD45A','#FFFFFF']},53:{e:.5,gr:1,f:['#A9DC78','#78C058'],r:['#F2D3A0','#B9793F'],c:['#FF9FC0','#FFE07A','#FFFFFF']},58:{e:.5,gr:1,f:['#EBD7B4','#D3B98C'],r:['#EBC48E','#A8683A'],c:['#FF9F7A','#FFD45A','#FF8FB2']},51:{e:.5,cl:1,f:['#FFFFFF','#DCEBFB']}};
function prop(c,W,H,ft,ap,yy){const P=PROP[c];if(!P)return '';const pt=H>=W,u=pt?Math.min(W/390,1.8):H/620,y1=ap?H-ap:pt?H-Math.max(118,H*.15):H,sh=Math.min(H*.39,W*.7),y=yy!=null?yy:pt?y1-sh*P.e:ft-H*(P.w?.095:.115),h=58*u,id='c9p_'+(++UN);let s='';
 if(P.cl){const m=Math.round(W/(46*u));for(let i=0;i<=m;i++)s+=`<circle cx="${n(i*W/m)}" cy="${n(y+(i%2?16:9)*u)}" r="${n((i%2?25:31)*u)}" fill="#FFFFFF"/>`;s+=`<rect x="0" y="${n(y+14*u)}" width="${W}" height="${n(y1-y)}" fill="url(#${id})"/>`;for(let i=0;i<7;i++)s+=`<ellipse cx="${n(W*(.08+i*.15))}" cy="${n(y+(y1-y)*(.45+(i%3)*.2))}" rx="${n(34*u)}" ry="${n(7*u)}" fill="#FFFFFF" opacity=".8"/>`;return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.f[0]}"/><stop offset="1" stop-color="${P.f[1]}"/></linearGradient></defs>${s}</svg>`}
 if(P.gr){s+=`<path d="M0 ${n(y+5*u)}Q${n(W*.25)} ${n(y-7*u)} ${n(W*.5)} ${n(y+1*u)}T${W} ${n(y-1*u)}V${n(y1+6)}H0Z" fill="url(#${id})"/>`;for(let i=0;i<9;i++){const x=W*(.05+i*.113),Y=y+(y1-y)*(.34+((i*5)%7)/11);s+=c===58?`<ellipse cx="${n(x)}" cy="${n(Y)}" rx="${n(9*u)}" ry="${n(3*u)}" fill="#C4A878" opacity=".6"/>`:`<path d="M${n(x-5*u)} ${n(Y)}Q${n(x-4*u)} ${n(Y-8*u)} ${n(x-7*u)} ${n(Y-11*u)}M${n(x)} ${n(Y)}V${n(Y-13*u)}M${n(x+5*u)} ${n(Y)}Q${n(x+4*u)} ${n(Y-8*u)} ${n(x+7*u)} ${n(Y-11*u)}" stroke="#5FA848" stroke-width="${n(2*u)}" fill="none" stroke-linecap="round" opacity=".6"/>`}}
 else{s+=`<rect x="0" y="${n(y)}" width="${W}" height="${n(y1-y+6)}" fill="url(#${id})"/><rect x="0" y="${n(y)}" width="${W}" height="${n(7*u)}" fill="${P.w?'#FFFFFF':P.f[0]}"/><path d="M0 ${n(y+7*u)}H${W}" stroke="${P.l}" stroke-width="${n(1.6*u)}"/>`;
 for(let i=1,t=y+7*u;i<=3;i++){t+=(y1-y)*.12*i;if(t<y1)s+=`<path d="M0 ${n(t)}H${W}" stroke="${P.l}" stroke-width="${n(1.4*u)}" opacity=".6"/>`}
 for(let i=-6;i<=6;i++){const x=W/2+i*W*.1;s+=`<path d="M${n(x)} ${n(y+7*u)}L${n(W/2+i*W*.17)} ${n(y1+4)}" stroke="${P.l}" stroke-width="${n(1.4*u)}" opacity=".6"/>`}}
 // 欄杆
 const k=Math.max(4,Math.round(W/(96*u))),q=W/k,by=y+3*u;[.12,.52].forEach(v=>{s+=`<rect x="-4" y="${n(by-h+h*v)}" width="${W+8}" height="${n(6*u)}" rx="${n(3*u)}" fill="${P.r[0]}" stroke="${P.r[1]}" stroke-width="${n(1.4*u)}"/>`});for(let x=q*.125;x<W;x+=q*.25)s+=`<rect x="${n(x-2*u)}" y="${n(by-h*.8)}" width="${n(4*u)}" height="${n(h*.8)}" rx="${n(2*u)}" fill="${P.r[0]}" stroke="${P.r[1]}" stroke-width="${n(1.1*u)}"/>`;
 for(let i=0;i<=k;i++){const x=i*q;s+=`<rect x="${n(x-4.5*u)}" y="${n(by-h)}" width="${n(9*u)}" height="${n(h+2*u)}" rx="${n(3.5*u)}" fill="${P.r[1]}"/><circle cx="${n(x)}" cy="${n(by-h)}" r="${n(6*u)}" fill="${P.r[0]}" stroke="${P.r[1]}" stroke-width="${n(1.6*u)}"/>`}
 // 花台
 for(let i=0;i<k;i++){const x=(i+.5)*q,w=q*.62,t=by-(P.b?9:-7)*u;for(let j=0;j<5;j++)s+=`<circle cx="${n(x-w*.4+w*.2*j)}" cy="${n(t-(j%2?8:5)*u)}" r="${n(8.5*u)}" fill="${P.g||'#5DB06A'}"/>`;for(let j=0;j<4;j++){const X=x-w*.32+w*.215*j,Y=t-(j%2?6:12)*u,C=P.c[(i+j)%3];s+=[0,72,144,216,288].map(a=>`<circle cx="${n(X+3.4*u*Math.cos(a*Math.PI/180))}" cy="${n(Y+3.4*u*Math.sin(a*Math.PI/180))}" r="${n(2.7*u)}" fill="${C}"/>`).join('')+`<circle cx="${n(X)}" cy="${n(Y)}" r="${n(2*u)}" fill="#FFB52E"/>`}
  if(P.b)s+=`<path d="M${n(x-w/2)} ${n(t)}H${n(x+w/2)}L${n(x+w/2-4*u)} ${n(t+19*u)}H${n(x-w/2+4*u)}Z" fill="${P.b}" stroke="${P.r[1]}" stroke-width="${n(1.3*u)}" stroke-linejoin="round"/>`}
 return `<svg viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.f[0]}"/><stop offset="1" stop-color="${P.f[1]}"/></linearGradient></defs>${s}</svg>`}
window.C9={frame,prop,ZM,LIFT,star};   // 章末頁（n34cc_chend.js）用同一套布幕、舞台、欄杆
const _t=SCREENS.theater93,f=function(){const r=_t.apply(this,arguments);try{const root=document.querySelector('#screen .th93');if(root&&!window.__c9off){root.classList.add('c9');root.style.setProperty('--z',ZM((+root.dataset.c||0)+1));root.style.setProperty('--lift',LIFT[(+root.dataset.c||0)+1]||0);
  const e=document.createElement('div');e.className='c9f';e.innerHTML='<i></i>';const d=root.querySelector('.th93deco');d?d.after(e):root.appendChild(e);const cn=(+root.dataset.c||0)+1;let pe=null;if(PROP[cn]&&d){pe=document.createElement('div');pe.className='c9p';if(cn===17){d.after(pe);root.classList.add('c9v')}else d.before(pe)}   // 第 17 章：公車、小汽車在欄杆外面的馬路上開，不開到人行道
  let last='';
  const fit=()=>{const W=root.clientWidth,H=root.clientHeight,k=W+'x'+H;if(W<40||H<40||k===last)return;last=k;const p=e.querySelector('i'),sat=p?p.offsetHeight:0,pt=H>=W;if(pt){e.innerHTML=frame(W,H,sat)+'<i></i>';if(pe)pe.innerHTML=prop(cn,W,H,H*.88);return}
   // 橫放：跟章末頁同一座舞台（布幕、木頭前緣），字幕放在木頭前緣上
   const low=H<=520,u=Math.max(.72,Math.min(1.5,H/560)),ap=low?Math.max(68,H*.185):H*.155,vh=low?42:H*.05+20*u,sh=Math.min(H*.46,W*.5);[['--ap',ap],['--vt',vh],['--sh',sh],['--dw',30*u]].forEach(([a,v])=>root.style.setProperty(a+'L',n(v)+'px'));e.innerHTML=frame(W,H,sat,{u,ap,vh})+'<i></i>';if(pe)pe.innerHTML=prop(cn,W,H,0,ap,H-ap-sh*.5)};fit();if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe(root)}}catch(x){console.log('c9',x)}return r};
Object.keys(_t).forEach(k=>{try{f[k]=_t[k]}catch(e){}});SCREENS.theater93=f;
const s=document.createElement('style');s.id='n34c9-css';s.textContent=`
.c9f{display:none}.c9p{position:absolute;inset:0;pointer-events:none}.c9p>svg{display:block}
@media all{
.c9f{display:block;position:absolute;inset:0;z-index:1;pointer-events:none}.c9f>svg{display:block;position:absolute;inset:0}.c9f>i{position:absolute;left:0;top:0;width:1px;height:env(safe-area-inset-top,0px)}
.c9hg{animation:c9h 3.4s ease-in-out var(--d) infinite}@keyframes c9h{0%,100%{transform:rotate(-1.6deg)}50%{transform:rotate(1.6deg)}}
.th93.c9{--ap:max(118px,15vh);--sh:min(39vh,70vw);--vt:calc(env(safe-area-inset-top,0px) + max(50px,8.5vh))}
.th93.c9 .th93cam{top:auto;bottom:calc(var(--ap) - 4px + var(--sh)*var(--lift,0));height:calc((100vh - var(--ap) + 4px)*var(--z,1.08))}
.th93.c9 .th93deco{z-index:0}.th93.c9 .th93d{left:clamp(calc(var(--sz)*.8vmin + 2vw),var(--x),calc(98% - var(--sz)*.8vmin));top:calc(17vh + var(--y)*.62);width:calc(var(--sz)*1.6vmin);height:calc(var(--sz)*1.6vmin);margin-left:calc(var(--sz)*-.8vmin)}.th93.c9 .th93d.gnd{top:auto;bottom:calc(var(--ap) + var(--sh)*.43 + var(--gy,0vmin)*.5)}
.th93.c9.c9v .th93d.gnd{bottom:calc(var(--ap) + var(--sh)*var(--vy,.37))}
.th93.c9 .th93stage{bottom:calc(var(--ap) + 1.6vh);gap:0;z-index:2}.th93.c9 .th93hero{order:2}.th93.c9 .th93pp{order:1;margin-right:-5vw}.th93.c9 .th93pet{order:3;margin-left:-5vw}.th93.c9 :is(.th93pet,.th93pp){height:41%;position:relative;z-index:1}
.th93.c9 .th93prize{bottom:calc(var(--ap) + var(--sh) + 3.4vh);height:min(21vmin,150px);z-index:2}
.th93.c9 .th93title{left:50%;right:auto;top:calc(var(--vt)*1.12 + 6px);transform:translateX(-50%);z-index:3;width:max-content;max-width:80vw;white-space:normal;word-break:keep-all;text-wrap:balance;text-align:center;background:linear-gradient(#FFFDF4,#FFEFC6);color:#7A2E5A;text-shadow:none;border:0;border-radius:18px;padding:6px 20px 7px;font-weight:800;font-size:clamp(19px,2.8vmin + 9px,32px);line-height:1.25;box-shadow:0 0 0 3px #F2B84A,0 5px 12px rgba(60,20,60,.3)}
.th93.c9 .th93skip{z-index:4}
.th93.c9 .th93cap{z-index:3;bottom:max(12px,env(safe-area-inset-bottom,0px));max-width:min(92vw,760px);background:#FFFBEE;color:#5A2E6A;font-weight:800;font-size:clamp(18px,2.6vmin + 9px,30px);line-height:1.36;border-radius:22px;padding:8px 20px;box-shadow:0 0 0 3px #F2B84A,0 4px 10px rgba(70,30,20,.3);word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
.th93.c9.calm .c9hg,.th93.c9.lite .c9hg{animation:none}}
@media (min-aspect-ratio:1001/1000){
.th93.c9{--vy:.51;--ap:var(--apL,15vh);--sh:var(--shL,46vh);--vt:var(--vtL,8vh)}
.th93.c9 .th93cam{height:calc((100vh - var(--ap) + 4px)*min(1.12,var(--z,1.08)))}
.th93.c9 .th93d{left:clamp(calc(var(--sz)*.5vmin + 5vw),var(--x),calc(95vw - var(--sz)*.5vmin));top:calc(var(--vt) + 1vh + var(--y)*.62);width:calc(var(--sz)*1vmin);height:calc(var(--sz)*1vmin);margin-left:calc(var(--sz)*-.5vmin)}.th93.c9 .th93d.gnd{bottom:calc(var(--ap) + var(--sh)*.3 + var(--gy,0vmin)*.5)}
.th93.c9 .th93stage{bottom:calc(var(--ap) + 1vh)}.th93.c9 .th93pp{margin-right:calc(var(--sh)*-.07)}.th93.c9 .th93pet{margin-left:calc(var(--sh)*-.07)}
.th93.c9 .th93prize{bottom:calc(var(--ap) + var(--sh) + 2.4vh);height:min(15vh,120px)}
.th93.c9 .th93title{left:calc(var(--dwL,40px)*1.35 + env(safe-area-inset-left,0px));transform:none;max-width:36vw}
.th93.c9 .th93cap{bottom:calc(var(--ap)*.47);transform:translate(-50%,calc(50% + 10px));max-width:min(84vw,1000px);font-size:clamp(16px,2.2vmin + 8px,27px);line-height:1.34;padding:6px 22px}.th93.c9 .th93cap.on{transform:translate(-50%,50%)}.th93.c9 .th93cap br{display:none}}
@media (prefers-reduced-motion:reduce){.c9hg{animation:none!important}}
`;document.head.appendChild(s);
}catch(e){console.log('n34c9',e)}}).toString()+')()')})();
