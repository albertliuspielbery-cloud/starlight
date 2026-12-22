/* ================= 3.2 我的家：東西自己挪位置（n32j4_move.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 房間（SCREENS.room）、客廳（SCREENS.living31）上面那排右邊多一顆「挪一挪」（手的圖示）。按了進入挪位置：
 *  - 可以挪的東西外面出現虛線框、輕輕晃（只轉一點點，不放大縮小）；用手指拖到想放的地方放開，會自己貼到地板或牆上
 *    （地上的東西貼地板、畫／時鐘／手作展示／身高尺貼牆）；不會疊到客廳的書房門、「挪一挪」按鈕上；不會拖出畫面。
 *  - 下面一排：「放好了」離開；「放回原位」一次全部恢復原本的位置。挪的時候其他東西點了沒反應（window.__hm32moving=true，B32 的房間東西也照這個）。
 *  可以挪的：房間＝玩具、時鐘、窗台盆栽、擺飾架（h25）、手作展示（h23）、3.1／3.2 的房間獎品（svg.bg 裡的 .s11rm：鼓、身高尺 ruler32、小夜燈 lamp32、小綿羊抱枕 cloud32、五感猜猜箱 sensebox32…）；
 *           客廳＝3 個畫框、獎狀牆、手作展示、沙發、玩具箱、小帳篷、小鋼琴、小桌子、花瓶、水果盤、玩具角 3 格（書房門不能挪）。床、衣櫃、書桌、窗戶是房間背景本身，不能挪。
 * 存檔：V2.hm32={room:{key:[x,y]},liv:{key:[x,y]}}（每個小朋友一份；x,y 是場景座標：房間 800×400、客廳 800×450，所以 iPad、iPhone 直放、手機橫放都對得上）。沒挪過照舊。
 * 台詞 lines/HM32_home.tsv（HM32_）。減少動態／流暢模式不晃。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
/*HM32LINES*/
const HL={
HM32_win_done:'換好了！',
HM32_move_hi:'挪一挪！把東西拖到你喜歡的地方！',
HM32_move_ok:'放好了！',
HM32_move_reset:'都放回原位了！',
HM32_move_wall:'這個要掛在牆上喔！',
HM32_move_floor:'這個要放在地上喔！'
};
/*HM32END*/
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const snd=k=>{try{sfx(k)}catch(e){}};
const sv=()=>{try{save2()}catch(e){}};
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});if(!q.length)return;try{hush()}catch(e){}try{say(q)}catch(e){}}
function st(){let o=V2.hm32;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.hm32={};['room','liv'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});return o}
const HAND=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 17 V8.5 a2 2 0 0 1 4 0 V15 V6 a2 2 0 0 1 4 0 V15 V7.5 a2 2 0 0 1 4 0 V16 V11 a2 2 0 0 1 4 0 V19 q0 9 -8 10 q-6 0 -9 -5 L5 18.5 a2 2 0 0 1 3 -2.4Z" fill="#FFE4D4"/><path d="M13 15 V9 M17 15 V8 M21 16 V10" stroke="#E8B8A0" stroke-width="1.4" stroke-linecap="round"/><path d="M3 9 l3 -3 M2 14 h3 M27 4 l-2 3" stroke="#FFE27A" stroke-width="2" stroke-linecap="round"/></svg>`;

/* ---------- 每個畫面：場景大小、牆和地板、哪些東西可以挪 ---------- */
// 房間：svg.bg 的座標（800×400）。牆的下緣（腰板）約 y286，地板 y300 起。
const ROOM={kind:'room',W:800,H:400,wallMax:286,floorMin:306,floorMax:398,blocks:[]};
const LIV={kind:'liv',W:800,H:450,wallMax:292,floorMin:310,floorMax:448,blocks:[[718,96,80,196]]};
const WALLB={ruler32:1};
function roomStage(){return document.querySelector('#screen .rscene2')}
function bgCTM(){const bg=document.querySelector('#screen .rscene2>svg.bg');return bg&&bg.getScreenCTM?bg.getScreenCTM():null}
// 房間的東西：轉成統一的介面 {key,el,zone,get():[x,y,w,h], set(x,y), reset()}
function roomItems(){const sc=roomStage();if(!sc)return [];const out=[];const M=bgCTM();if(!M)return [];
 const u2c=(x,y)=>[M.a*x+M.e,M.d*y+M.f],c2u=(X,Y)=>[(X-M.e)/M.a,(Y-M.f)/M.d];
 // HTML 疊在場景上的（玩具、時鐘、盆栽）：用 % 定位
 [['toy','.rtoy','floor'],['clock','.rtclock','wall'],['pot','.r99pot','floor']].forEach(([key,sel,zone])=>{const el=sc.querySelector(':scope>'+sel);if(!el)return;
  if(!el.__hm32d)el.__hm32d={l:el.style.left,t:el.style.top,b:el.style.bottom};
  out.push({key,el,zone,get(){const r=el.getBoundingClientRect();const a=c2u(r.left,r.top),b=c2u(r.right,r.bottom);return [a[0],a[1],b[0]-a[0],b[1]-a[1]]},
   set(x,y){const R=sc.getBoundingClientRect();const c=u2c(x,y);el.style.left=((c[0]-R.left)/R.width*100).toFixed(3)+'%';el.style.top=((c[1]-R.top)/R.height*100).toFixed(3)+'%';el.style.bottom='auto'},
   reset(){const d=el.__hm32d;el.style.left=d.l;el.style.top=d.t;el.style.bottom=d.b}})});
 // 整層的（擺飾架 h25sh、手作展示 h23rm）：位移整層
 [['shelf25','svg.h25sh','floor'],['craft23','svg.h23rm','wall']].forEach(([key,sel,zone])=>{const el=sc.querySelector(':scope>'+sel);if(!el)return;let b0=null;
  try{const b=el.getBBox();if(b&&b.width>4&&b.height>4)b0=[b.x,b.y,b.width,b.height]}catch(e){}if(!b0)return;
  out.push({key,el,zone,get(){const o=el.__hm32o||[0,0];return [b0[0]+o[0],b0[1]+o[1],b0[2],b0[3]]},
   set(x,y){const o=[x-b0[0],y-b0[1]];el.__hm32o=o;el.style.transform=`translate(${(o[0]/ROOM.W*100).toFixed(3)}%,${(o[1]/ROOM.H*100).toFixed(3)}%)`},
   reset(){el.__hm32o=[0,0];el.style.transform=''}})});
 // svg.bg 裡的房間獎品（3.1 s61rm、3.2 s66rm：x,y,width,height 屬性）
 sc.querySelectorAll(':scope>svg.bg>svg.s11rm').forEach(el=>{const id=el.dataset.id||((el.getAttribute('class')||'').match(/s11rm-(\w+)/)||[])[1];if(!id)return;
  const g=a=>+el.getAttribute(a)||0;if(!el.__hm32d)el.__hm32d=[g('x'),g('y')];const d=el.__hm32d;const h=g('height')||g('width');
  const zone=WALLB[id]?'wall':(d[1]+h>ROOM.wallMax+4?'floor':'wall');
  out.push({key:'rm:'+id,el,zone,get(){return [g('x'),g('y'),g('width'),g('height')||g('width')]},set(x,y){el.setAttribute('x',x.toFixed(1));el.setAttribute('y',y.toFixed(1))},reset(){el.setAttribute('x',d[0]);el.setAttribute('y',d[1])}})});
 return out}
// 客廳：.l31st 上 % 定位的按鈕（800×450）
function livStage(){return document.querySelector('#screen .liv31:not(.stu31) .l31st')}
function livItems(){const sg=livStage();if(!sg)return [];const out=[];const cnt={};
 sg.querySelectorAll(':scope>.l31it').forEach(el=>{if(el.classList.contains('l31door'))return;
  // 還沒換到的（淡淡的剪影＋大寶石）、空的玩具格不能挪
  if((el.classList.contains('l31fr')||el.classList.contains('l31fu'))&&!el.classList.contains('on'))return;if(el.classList.contains('l31toy')&&el.querySelector('.l31dash'))return;const a=el.dataset.a||(el.classList.contains('l31tb')?'table':'');if(!a)return;
  cnt[a]=(cnt[a]||0);const key=a+(['frame','toy'].includes(a)?cnt[a]:'');cnt[a]++;
  const zone=['frame','cert','craft'].includes(a)?'wall':'floor';
  const pc=v=>parseFloat(v)||0;if(!el.__hm32d)el.__hm32d={l:el.style.left,t:el.style.top};
  out.push({key,el,zone,get(){return [pc(el.style.left)*8,pc(el.style.top)*4.5,pc(el.style.width)*8,pc(el.style.height)*4.5]},
   set(x,y){el.style.left=(x/8).toFixed(3)+'%';el.style.top=(y/4.5).toFixed(3)+'%'},reset(){el.style.left=el.__hm32d.l;el.style.top=el.__hm32d.t}})});
 return out}
const CFG={room:{...ROOM,stage:roomStage,items:roomItems,u2px:(x,y)=>{const M=bgCTM(),R=roomStage().getBoundingClientRect();return M?[M.a*x+M.e-R.left,M.d*y+M.f-R.top]:[0,0]},s:()=>{const M=bgCTM();return M?M.a:1}},
 liv:{...LIV,stage:livStage,items:livItems,u2px:(x,y)=>{const R=livStage().getBoundingClientRect();return [x/800*R.width,y/450*R.height]},s:()=>{const R=livStage().getBoundingClientRect();return R.width/800}}};

/* ---------- 位置：套用、貼牆貼地 ---------- */
function snap(C,it,x,y,w,h){const bl=C.blocks.concat(C.btn?[C.btn]:[]);
 if(it.zone==='wall'){if(y+h>C.wallMax)y=C.wallMax-h;if(y<2)y=2}
 else{let b=y+h;if(b<C.floorMin)b=C.floorMin;if(b>C.floorMax)b=C.floorMax;y=b-h}
 x=Math.max(0,Math.min(C.W-w,x));
 for(const [bx,by,bw,bh] of bl){if(x<bx+bw&&x+w>bx&&y<by+bh&&y+h>by){const L=bx-w-4,R=bx+bw+4;x=(Math.abs(L-x)<=Math.abs(R-x)&&L>=0)||R+w>C.W?L:R;x=Math.max(0,Math.min(C.W-w,x))}}
 return [x,y]}
function apply(kind){try{const C=CFG[kind];if(!C.stage())return;const P=st()[kind];const its=C.items();
 its.forEach(it=>{const p=P[it.key];if(!Array.isArray(p))return;const b=it.get();const [x,y]=snap(C,it,+p[0]||0,+p[1]||0,b[2],b[3]);it.set(x,y)});zsort()}catch(e){console.log('hm32 apply',e)}}
let rq=0;const later=kind=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;apply(kind);if(MV&&MV.kind===kind)handles()})};

/* ---------- 誰在前面：照地板前後（腳越低＝越前面） ----------
 * 挪過東西以後才排（沒挪過照原本）。玩具、盆栽、擺飾架、主角、寵物用 z-index（--hz）；畫在背景裡的房間獎品（鼓、小夜燈、抱枕…）
 * 比主角前面的時候，在主角前面再畫一份一樣的（svg.hm32fr，不擋點擊）。主角、寵物走動時會重排。客廳：地上的東西也照前後排。 */
let zq=0;const zsort=()=>{if(zq)return;zq=requestAnimationFrame(()=>{zq=0;try{zroom();zliv()}catch(e){console.log('hm32 z',e)}})};
function zroom(){const sc=roomStage();if(!sc||S.screen!=='room')return;const on=Object.keys(st().room).length>0||(MV&&MV.kind==='room');let fr=sc.querySelector(':scope>svg.hm32fr');
 const pr=sc.querySelector(':scope>.rpr'),pet=sc.querySelector(':scope>.rpet'),M=bgCTM();
 if(!on||!M||!pr||pr.classList.contains('rmsleep')){if(sc.classList.contains('hm32z'))sc.classList.remove('hm32z');if(fr)fr.remove();return}
 const base=el=>(el.getBoundingClientRect().bottom-M.f)/M.d;const its=roomItems().filter(i=>i.zone==='floor');const L=[{el:pr,y:base(pr)}];if(pet&&pet.innerHTML)L.push({el:pet,y:base(pet)});
 its.filter(i=>['toy','pot','shelf25'].includes(i.key)).forEach(i=>{const b=i.get();L.push({el:i.el,y:b[1]+b[3]})});L.sort((a,b)=>a.y-b.y);
 L.forEach((o,i)=>{const z=String(6-L.length+i);if(o.el.style.getPropertyValue('--hz')!==z)o.el.style.setProperty('--hz',z)});if(!sc.classList.contains('hm32z'))sc.classList.add('hm32z');
 const py=base(pr),F=its.filter(i=>i.key.startsWith('rm:')&&(b=>b[1]+b[3]>py+1)(i.get()));
 if(!F.length){if(fr)fr.remove();return}const bg=sc.querySelector(':scope>svg.bg');if(!fr){fr=document.createElementNS('http://www.w3.org/2000/svg','svg');fr.setAttribute('class','hm32fr');fr.setAttribute('aria-hidden','true');['viewBox','preserveAspectRatio'].forEach(a=>{const v=bg.getAttribute(a);if(v)fr.setAttribute(a,v)});sc.appendChild(fr)}
 const h=F.map(i=>i.el.outerHTML.replace(/ hm32wig/g,'')).join('');if(fr.__h!==h){fr.__h=h;fr.innerHTML=h}}
function zliv(){if(S.screen!=='living31'||!livStage())return;const on=Object.keys(st().liv).length>0||(MV&&MV.kind==='liv');livItems().filter(i=>i.zone==='floor').map(i=>{const b=i.get();return {el:i.el,y:b[1]+b[3]}}).sort((a,b)=>a.y-b.y).forEach((o,i)=>{o.el.style.zIndex=on?String(2+Math.min(i,12)):''})}
function zwatch(sc){if(sc.__hm32z)return;sc.__hm32z=1;const again=()=>{if(!sc.classList.contains('hm32z')&&!Object.keys(st().room).length&&!MV)return;zsort();[300,620,960].forEach(ms=>setTimeout(zsort,ms))};
 sc.querySelectorAll(':scope>.rpr,:scope>.rpet').forEach(el=>{let was='';new MutationObserver(()=>{const k=el.style.left+'|'+el.style.bottom+'|'+el.classList.contains('rmsleep');if(k===was)return;was=k;again()}).observe(el,{attributes:true,attributeFilter:['style','class']})})}
/* 挪完的反應：東西亮晶晶、主角開心跳兩下、寵物走過來看一眼再走回去（只有聲音和動作，不多說話） */
let petT=0;function react(it){try{burstEl(it.el,12)}catch(e){}const ton=(f,d,l)=>{try{tone(f,d,l,'triangle',.05)}catch(e){}};[660,784,988].forEach((f,i)=>ton(f,i*.09,.13));if(calm())return;
 const sc=roomStage();if(!sc||S.screen!=='room')return;const pr=sc.querySelector(':scope>.rpr'),pet=sc.querySelector(':scope>.rpet');
 if(pr){pr.classList.remove('hm32joy');void pr.offsetWidth;pr.classList.add('hm32joy');setTimeout(()=>pr.classList.remove('hm32joy'),1100)}
 if(pet&&pet.innerHTML&&!pet.classList.contains('rtsleep')){const R=sc.getBoundingClientRect(),q=pet.getBoundingClientRect(),b=it.get();const pw=q.width/R.width*100,cx=(b[0]+b[2]/2)/8,hw=b[2]/16;let l=cx-hw-pw*.9;if(l<1)l=cx+hw;l=Math.max(1,Math.min(99-pw,l));
  clearTimeout(petT);pet.classList.remove('rmwalk');pet.classList.add('rmrun');pet.style.left=l.toFixed(1)+'%';pet.style.bottom='3%';setTimeout(()=>{pet.classList.remove('rmrun');pet.classList.add('hm32joy');ton(1175,0,.08);ton(1397,.09,.1)},950);
  petT=setTimeout(()=>{pet.classList.remove('hm32joy');pet.style.left='';pet.style.bottom='';pet.classList.add('rmwalk')},3400)}}

/* ---------- 挪位置模式 ---------- */
let MV=null;
function btn(kind){const host=kind==='room'?document.querySelector('#screen .phead'):document.querySelector('#screen .liv31:not(.stu31) .phead');if(!host||document.querySelector('#screen .hm32btn'))return;
 const b=document.createElement('button');b.type='button';b.className='btn2 small hm32btn';b.setAttribute('aria-label','挪一挪');b.innerHTML=`<span class="hm32bi">${HAND}</span><span>挪一挪</span>`;
 const deco=host.querySelector('.p88deco');const sp=host.querySelector('.phsp');
 // 手機直放（窄）：上面那排放不下（會擠掉標題），改成浮在場景右上角的圓鈕
 const scr=document.getElementById('screen');const view=kind==='room'?(roomStage()&&roomStage().parentElement):document.querySelector('#screen .liv31:not(.stu31) .l31wrap');
 if(innerWidth<600&&scr&&view){b.classList.add('hm32float');const R=view.getBoundingClientRect(),S0=scr.getBoundingClientRect();b.style.top=Math.max(4,R.top-S0.top+8)+'px';scr.appendChild(b)}
 else if(deco)host.insertBefore(b,deco);else if(sp)sp.replaceWith(b);else host.appendChild(b);
 b.onclick=e=>{e.stopPropagation();if(MV)return;start(kind)}}
function start(kind){const C=CFG[kind];const sg=C.stage();if(!sg)return;
 try{const r=document.querySelector('.rside');if(r&&r.offsetParent){const d=document.querySelector('.p88deco');if(d)d.click()}}catch(e){}
 try{document.querySelectorAll('#screen .overlay').forEach(o=>o.remove())}catch(e){}
 window.__hm32moving=true;MV={kind,C};snd('pop');
 // 「挪一挪」按鈕在畫面上的位置當成不能放的地方（換成場景座標）
 C.btn=null;
 const L=document.createElement('div');L.className='hm32layer'+(calm()?' still':'');sg.appendChild(L);MV.L=L;
 const bar=document.createElement('div');bar.className='hm32bar';bar.innerHTML=`<span class="hm32tip">${HAND}<b>把東西拖到喜歡的地方</b></span><button type="button" class="btn2 hm32reset">放回原位</button><button type="button" class="btn hm32ok">放好了</button>`;
 (document.getElementById('screen')||document.body).appendChild(bar);MV.bar=bar;
 bar.querySelector('.hm32ok').onclick=()=>{snd('gem');stop();sayL([HL.HM32_move_ok])};
 bar.querySelector('.hm32reset').onclick=()=>{snd('pop');st()[kind]={};sv();C.items().forEach(it=>it.reset());handles();zsort();sayL([HL.HM32_move_reset])};
 document.body.classList.add('hm32on');handles();sayL([HL.HM32_move_hi]);
 addEventListener('resize',onRes)}
function onRes(){if(MV)handles()}
function stop(){if(!MV)return;try{MV.L.remove();MV.bar.remove()}catch(e){}(MV.items||[]).forEach(it=>{try{it.el.classList.remove('hm32wig')}catch(e){}});MV=null;window.__hm32moving=false;document.body.classList.remove('hm32on');removeEventListener('resize',onRes)}
function handles(){if(!MV)return;const {C,L}=MV;if(!L.isConnected){stop();return}const its=C.items();MV.items=its;const s=C.s();
 L.innerHTML='';its.forEach((it,i)=>{const b=it.get();const p=C.u2px(b[0],b[1]);const w=Math.max(44,b[2]*s),h=Math.max(44,b[3]*s);
  const d=document.createElement('div');d.className='hm32h';d.dataset.i=i;Object.assign(d.style,{left:(p[0]+(b[2]*s-w)/2)+'px',top:(p[1]+(b[3]*s-h)/2)+'px',width:w+'px',height:h+'px'});
  if(!calm())d.style.animationDelay=(-(i%5)*.23).toFixed(2)+'s';L.appendChild(d);if(!calm())it.el.classList.add('hm32wig');bind(d,it)})}
function bind(d,it){const {C}=MV;let st0=null;
 d.onpointerdown=e=>{e.preventDefault();e.stopPropagation();try{d.setPointerCapture(e.pointerId)}catch(_){}const b=it.get();st0={X:e.clientX,Y:e.clientY,b,s:C.s()};d.classList.add('drag');snd('pop')};
 d.onpointermove=e=>{if(!st0)return;e.preventDefault();const dx=(e.clientX-st0.X)/st0.s,dy=(e.clientY-st0.Y)/st0.s;const b=st0.b;
  const x=Math.max(-b[2]*.3,Math.min(C.W-b[2]*.7,b[0]+dx)),y=Math.max(-b[3]*.3,Math.min(C.H-b[3]*.3,b[1]+dy));it.set(x,y);const p=C.u2px(x,y);const w=parseFloat(d.style.width),h=parseFloat(d.style.height);
  d.style.left=(p[0]+(b[2]*st0.s-w)/2)+'px';d.style.top=(p[1]+(b[3]*st0.s-h)/2)+'px';zsort()};
 const up=()=>{if(!st0)return;const b=it.get();st0=null;d.classList.remove('drag');const [x,y]=snap(C,it,b[0],b[1],b[2],b[3]);const moved=Math.hypot(x-b[0],y-b[1]);it.set(x,y);
  const P=st()[C.kind];P[it.key]=[Math.round(x*10)/10,Math.round(y*10)/10];sv();snd('ding22');handles();zsort();react(it);
  if(moved>30)sayL([it.zone==='wall'?HL.HM32_move_wall:HL.HM32_move_floor])};
 d.onpointerup=up;d.onpointercancel=up}
// 挪的時候：場景上其他東西點了沒反應
document.addEventListener('click',e=>{if(!MV)return;const t=e.target;if(t.closest&&(t.closest('.hm32bar')||t.closest('.hm32btn')||t.closest('.p88back')))return;const sg=MV.C.stage();if(sg&&sg.contains(t)){e.stopImmediatePropagation();e.preventDefault()}},true);

/* ---------- 接到畫面上 ---------- */
function hookRoom(){const sc=roomStage();if(!sc)return;btn('room');apply('room');zwatch(sc);
 if(!sc.__hm32o){sc.__hm32o=1;new MutationObserver(()=>{if(S.screen==='room')later('room')}).observe(sc,{childList:true});
  const bg=sc.querySelector(':scope>svg.bg');if(bg)new MutationObserver(()=>{if(S.screen==='room')later('room')}).observe(bg,{childList:true})}}
{const _r=SCREENS.room;SCREENS.room=function(){if(MV)stop();const r=_r.apply(this,arguments);setTimeout(hookRoom,0);setTimeout(hookRoom,300);return r}}
try{if(typeof rmEnhance==='function'){const _re=rmEnhance;rmEnhance=function(){const r=_re.apply(this,arguments);try{setTimeout(()=>{if(S.screen==='room')hookRoom()},0)}catch(e){}return r}}}catch(e){}
if(typeof SCREENS.living31==='function'){const _l=SCREENS.living31;SCREENS.living31=function(){if(MV)stop();const r=_l.apply(this,arguments);setTimeout(()=>{if(S.screen==='living31'&&livStage()){btn('liv');apply('liv')}},0);return r}}
// 換畫面就離開挪位置
{const _go=go;go=function(){if(MV)stop();return _go.apply(this,arguments)}}

const css=document.createElement('style');css.id='n32j4-move';css.textContent=`
/* 誰在前面 */
.rscene2.hm32z:not(.r99dance)>.rpr,.rscene2.hm32z:not(.r99dance)>.rpet,.rscene2.hm32z:not(.r99dance)>.rtoy,.rscene2.hm32z:not(.r99dance)>.r99pot,.rscene2.hm32z:not(.r99dance)>svg.h25sh{z-index:var(--hz)}
.rscene2>svg.hm32fr{position:absolute;inset:0;width:100%;height:100%;z-index:5;pointer-events:none}.rscene2>svg.hm32fr *{pointer-events:none!important}
.rscene2>.hm32joy>svg{animation:hm32jy .5s ease-in-out 2!important}@keyframes hm32jy{0%,100%{transform:none}45%{transform:translateY(-7%)}}
.hm32btn{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 12px 0 6px;white-space:nowrap}
.hm32bi{width:30px;height:30px;display:block}.hm32bi svg{width:100%;height:100%}
.liv31 .phead .hm32btn{margin-left:auto}
.hm32layer{position:absolute;inset:0;z-index:60;touch-action:pan-x;background:rgba(40,20,90,.08)}
.hm32h{position:absolute;box-sizing:border-box;border:3px dashed #FFE27A;border-radius:14px;background:rgba(255,246,200,.16);box-shadow:0 0 0 2px rgba(90,62,154,.35);touch-action:none;cursor:grab;animation:hm32wh 1.2s ease-in-out infinite}
.hm32h.drag{border-style:solid;background:rgba(255,246,200,.28);cursor:grabbing;animation:none}
.hm32layer.still .hm32h{animation:none}
@keyframes hm32wh{0%,100%{rotate:-1.5deg}50%{rotate:1.5deg}}
.hm32wig{animation:hm32wg 1.2s ease-in-out infinite!important;transform-box:fill-box;transform-origin:50% 100%}
@keyframes hm32wg{0%,100%{rotate:-2deg}50%{rotate:2deg}}
.hm32bar{position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:80;display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:22px;background:rgba(46,36,112,.94);box-shadow:0 0 0 3px #FFE27A,0 6px 0 rgba(0,0,0,.25);max-width:calc(100vw - 16px);box-sizing:border-box}
.hm32bar .btn,.hm32bar .btn2{min-height:50px;white-space:nowrap}
.hm32tip{display:flex;align-items:center;gap:4px;color:#FFF3D0;font-size:16px;min-width:0}.hm32tip svg{width:28px;height:28px;flex:none}.hm32tip b{font-weight:400;white-space:nowrap}
@media (max-width:600px),(max-height:500px){.hm32tip b{display:none}}
@media (max-height:500px){.hm32bar{left:auto;right:max(6px,env(safe-area-inset-right));top:50%;bottom:auto;transform:translateY(-50%);flex-direction:column;padding:8px 6px;gap:8px}.hm32bar .btn,.hm32bar .btn2{min-height:44px;width:100%;padding-left:10px;padding-right:10px}}
.hm32btn.hm32float{position:absolute;right:10px;z-index:20;width:52px;height:52px;min-height:52px;padding:0;border-radius:50%;justify-content:center;box-shadow:0 3px 0 rgba(0,0,0,.25),0 0 0 3px #FFE27A}.hm32btn.hm32float>span:last-child{display:none}.hm32btn.hm32float .hm32bi{width:34px;height:34px}
@media (prefers-reduced-motion:reduce){.hm32h,.hm32wig{animation:none!important}}
body.lite .hm32h,body.lite .hm32wig{animation:none!important}`;document.head.appendChild(css);
window.__HM32={start,stop,apply,st,CFG,HL,items:k=>CFG[k].items()};
}catch(e){console.log('n32j4_move',e)}}).toString()+')()')})();
