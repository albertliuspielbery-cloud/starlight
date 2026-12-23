/*WIRE*/
/* ======== 接進遊戲（只換背景，不動玩法） ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const A=window.ART33;if(!A||typeof SCREENS==='undefined')return;
const ON=()=>A.on!==false;const G9=window.GC29;const $o=s=>document.querySelector(s);const NS='http://www.w3.org/2000/svg';
const mk=h=>{const t=document.createElementNS(NS,'g');t.innerHTML=h;return t};
const LITE=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
/* ---------- 1. 星光舞台 ---------- */
try{const _bg=IST.bg;IST.bg=function(W,H,g){if(!ON())return _bg.apply(this,arguments);try{let k='candy';if(S.screen==='idolstage')k=(G9&&G9.v&&G9.v.idolstage)||'night';return A.stage(W,H,g,k)}catch(e){console.log('n33b stage',e);return _bg.apply(this,arguments)}};IST.bg.__old=_bg}catch(e){console.log('n33b ist',e)}
/* ---------- 2. 小鎮街道：小小郵差、選單後面、戴安全帽後面 ---------- */
const PP={hood:null,kind:'day'};
if(G9&&typeof G9.scene==='function'){const _sc=G9.scene;G9.scene=function(kind){if(!ON())return _sc.apply(this,arguments);try{let k=kind||'day',hood=null;if(S.screen==='postgame'&&$o('.ppscene')){hood=PP.hood;if(hood==='snow'&&k!=='rain')k='snow';PP.kind=k}return A.town(k,{hood:k==='snow'?null:hood==='snow'?null:hood})}catch(e){console.log('n33b town',e);return _sc.apply(this,arguments)}}}
try{const P=window.__PP24;if(P&&typeof P.house==='function'){const RF={'#5FA86A':'forest','#4F8FD0':'beach','#8A70C8':'snow'};const _b=P.bg,_h=P.house;
 P.bg=function(){PP.hood=null;return _b.apply(this,arguments)};
 P.house=function(h){const s=_h.apply(this,arguments);if(!ON())return s;try{const m=String(s).match(/<path d="M3 52[^>]*fill="([^"]+)"/);PP.hood=(m&&RF[m[1]])||'town';return A.doorHouse(s,PP.hood)}catch(e){console.log('n33b house',e);return s}}}}catch(e){console.log('n33b pp',e)}
// 天氣跟著選的玩法走：晴天送信、送包裹不下雨；下雨天送信一定下雨（雪村：晴天送信＝出太陽的雪地，送包裹＝下雪）
try{const d0=Object.getOwnPropertyDescriptor(window,'__pp24wx');let ov=d0?d0.value:undefined;Object.defineProperty(window,'__pp24wx',{configurable:true,enumerable:true,set(v){ov=v},get(){if(ov)return ov;try{if(!ON()||S.screen!=='postgame'||!G9||!G9.v||!G9.v.postgame)return undefined;const v=G9.v.postgame;if(v==='rain')return 'rain';const h=V2.p24&&V2.p24.pp&&V2.p24.pp.last;if(h==='snow')return v==='sun'?'sun':'snow';return ['sun','rainbow','wind'][Math.floor(Math.random()*3)]}catch(e){return undefined}}})}catch(e){console.log('n33b wx',e)}
const YARD=new Map();
// 「信被雨淋濕了」那一步：晴天、送包裹的時候畫面上先飄一陣小雨，信擦乾就停（玩法和台詞照原本）
function showerFix(){const L=document.getElementById('ppletter'),sc=$o('.ppscene');if(!L||!sc)return;new MutationObserver(()=>{const w=L.querySelector('.gc9wet'),o=sc.querySelector('.b33shower');if(!w){if(o)o.remove();return}if(o||sc.querySelector('.p24wx.wx-rain'))return;
  const d=document.createElement('div');d.className='p24wx b33shower';d.setAttribute('aria-hidden','true');d.innerHTML=Array.from({length:14},(_,i)=>`<i class="dr" style="--y:${(8+(i*37)%72)}%;left:${3+i*7}%;--d:${(.8+(i%4)*.12).toFixed(2)}s;--dl:-${((i*.31)%1.2).toFixed(2)}s"><svg viewBox="0 0 12 18"><path d="M6 1Q11 9 11 12.4A5 5 0 0 1 1 12.4Q1 9 6 1Z" fill="#7CC4F4"/><ellipse cx="4.2" cy="11.6" rx="1.2" ry="2" fill="#fff" opacity=".8"/></svg></i>`).join('');sc.appendChild(d)}).observe(L,{childList:true})}
function postFix(){const hs=document.getElementById('pphouses');if(!hs||!ON())return;const key=PP.kind+'|'+(PP.hood||'');if(!YARD.has(key)){const s=`<svg xmlns="${NS}" viewBox="0 0 1000 360" width="1000" height="360" preserveAspectRatio="xMidYMax slice">${A.yard(PP.kind,PP.kind==='snow'?null:PP.hood)}</svg>`;YARD.set(key,URL.createObjectURL(new Blob([s],{type:'image/svg+xml'})))}
 hs.classList.add('b33yard');hs.style.backgroundImage=`url(${YARD.get(key)})`}
if(SCREENS.postgame){const _p=SCREENS.postgame;SCREENS.postgame=function(){const r=_p.apply(this,arguments);try{postFix();showerFix()}catch(e){console.log('n33b post',e)}return r}}
/* ---------- 3. 動物園：場景、遊客 ---------- */
try{const Z=window.ZOO8;if(Z&&typeof Z.bg==='function'){const _z=Z.bg;let C=null;Z.bg=function(){if(!ON())return _z.apply(this,arguments);if(!C){try{C=A.zoo()}catch(e){console.log('n33b zoo',e);return _z.apply(this,arguments)}}return C}}}catch(e){console.log('n33b zoo0',e)}
function zooFolk(wEl){if(!ON())return;wEl.querySelectorAll('g.z9bg').forEach(bg=>{if(bg.dataset.b33)return;bg.dataset.b33=1;const sv=bg.closest('svg'),slot=sv&&sv.querySelector('.z33ppl');const n0=Math.floor(Math.random()*40);
  bg.querySelectorAll('.z9ppl').forEach((p,i)=>{const f=p.firstElementChild;if(!f)return;const k=n0+i,kid=k%3===1,s=kid?.8:1.04;f.innerHTML=`<g transform="translate(${-50*s} ${-94*s}) scale(${s})"><g class="i33step" style="animation-delay:-${(i*.17%.6).toFixed(2)}s">${A.visitor(k)}</g></g>`;const o=p.parentNode;if(slot&&o&&o.parentNode===bg)slot.appendChild(o)});
  // 幾位站著看動物的（大人帶小朋友）
  if(slot){let h='';[430,1080,1900,2760,3420,4460,5060].forEach((x,i)=>{if(Math.random()<.35)return;const a=n0+20+i*3;h+=[[a-a%3,1.04,0],[a-a%3+1,.8,58]].map(([k,s,dx])=>`<g transform="translate(${x+dx+Math.random()*30|0} ${486}) scale(1.45) translate(${-50*s} ${-94*s}) scale(${s})">${A.visitor(k)}</g>`).join('')});const g=mk(h);while(g.firstChild)slot.appendChild(g.firstChild)}})}
if(SCREENS.photo8){const _f=SCREENS.photo8;SCREENS.photo8=function(){const r=_f.apply(this,arguments);try{const w=document.getElementById('ph8w');if(w){zooFolk(w);new MutationObserver(()=>{try{zooFolk(w)}catch(e){console.log('n33b folk',e)}}).observe(w,{childList:true,subtree:true})}}catch(e){console.log('n33b photo',e)}return r};Object.keys(_f).forEach(k=>{if(!(k in SCREENS.photo8))SCREENS.photo8[k]=_f[k]})}
/* ---------- 4. 腳踏車小路：公園地圖（車道、馬路、斑馬線是原本的，不動） ---------- */
function bikeFix(svg){if(!ON()||!window.__BK8||typeof window.__BK8.G!=='function')return;const X=window.__BK8.G(),M=X&&X.M,G=X&&X.G;const base=svg.querySelector(':scope>g'),deco=svg.querySelector(':scope>g.bk8deco');if(!M||!G||!base||!deco||base===deco||base.dataset.b33)return;base.dataset.b33=1;
 const PORT=X.PORT,vb=svg.viewBox.baseVal,VW=PORT?vb.height:vb.width,C=M.C,R=M.R,cR=M.cR,SX=(VW-160)/(C-1),SY=350/(R-1),kind=(G9&&G9.v&&G9.v.bike8)||'sun',seed=Math.floor(Math.random()*900)+1;
 const F=(c,r)=>{const x=80+c*SX,y=70+r*SY;return PORT?[y,x]:[x,y]};const x0=80+cR*SX+SX*.3,x1=80+cR*SX+SX*.7;
 // 草地、河：換掉前面三個（草地、河、波紋）
 const K=[...base.children],first=K.find(e=>e.getAttribute('stroke')==='#E9B98E');K.slice(0,3).forEach(e=>e.remove());base.insertBefore(mk(A.bikeGround(VW,{kind,seed})),base.firstChild);if(first)base.insertBefore(mk(A.bikeBridge(x0,x1)),first);
 // 草地上的東西
 const blocks=[];for(let r=0;r<R-1;r++)for(let c=0;c<C-1;c++){if(c===cR)continue;const [x,y]=F(c+.5,r+.5);blocks.push({x,y,w:(PORT?SY:SX)-46,h:(PORT?SX:SY)-46})}
 for(let r=0;r<R-1;r++){const [x,y]=F(cR+.5,r+.5);void x;void y}
 const ns=[X.XY(G.start),X.XY(G.fin)],near=(x,y,d)=>ns.some(p=>Math.abs(p[0]-x)<d&&Math.abs(p[1]-y)<d+30);const rim=[],water=[];let i=0;
 if(!PORT){for(let x=22;x<VW-10;x+=58,i++){if(x>x0-26&&x<x1+26)continue;if(near(x,44,52))continue;rim.push(i%3===2?[x,44,.62,'b']:[x,44,.5+(i%2)*.06,'t'])}
  for(let y=92;y<430;y+=62,i++)[24,VW-24].forEach((x,z)=>{if(near(x,y,50))return;rim.push((i+z)%3===0?[x,y,.5,'t']:(i+z)%3===1?[x,y,.6,'b']:[x,y,1.4,'f'])});
  [[.12,.9,'boat'],[.3,.9,''],[.36,1,''],[.62,1,'lily'],[.78,.95,''],[.92,.85,'boat'],[.5,.8,'lily']].forEach(([q,s,k])=>{const x=q*VW;if(x>x0-50&&x<x1+50)return;water.push([x,k==='boat'?490:486+(q*70%8),s,k])})}
 else{for(let y=100;y<VW-20;y+=66,i++){if(y>x0-20&&y<x1+34)continue;if(near(24,y,46))continue;rim.push(i%3===2?[24,y,.6,'b']:[24,y,.52,'t'])}
  for(let x=70;x<430;x+=62,i++){if(near(x,52,50))continue;rim.push(i%2?[x,50,.6,'b']:[x,50,.52,'t'])}
  [[.16,.95,''],[.3,.8,'lily'],[.42,.9,''],[.7,.85,'lily'],[.86,1,'']].forEach(([q,s,k])=>{const y=q*VW;if(y>x0-40&&y<x1+40)return;water.push([474,y,s*.9,k])})}
 const fin=deco.querySelector('.bk8fin');while(deco.firstChild&&deco.firstChild!==fin)deco.firstChild.remove();deco.insertBefore(mk(A.bikeDeco({kind,seed,first:seed%12,blocks,rim,water})),deco.firstChild)}
if(SCREENS.bike8){const _k=SCREENS.bike8;SCREENS.bike8=function(){const r=_k.apply(this,arguments);try{const sv=document.getElementById('bk8map');if(sv)new MutationObserver(()=>{try{bikeFix(sv)}catch(e){console.log('n33b bike',e)}}).observe(sv,{childList:true})}catch(e){console.log('n33b bk',e)}return r}}
/* ---------- 5. 雨林盪藤蔓：三層背景換成有光影的（位置、捲動照原本） ---------- */
const URL33=new Map(),imgURL=(key,vb,w,h,f)=>{if(!URL33.has(key)){const x=`<svg xmlns="${NS}" viewBox="${vb}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax slice">${f()}</svg>`;URL33.set(key,URL.createObjectURL(new Blob([x],{type:'image/svg+xml'})))}return URL33.get(key)};
function vineFix(L,li){if(!ON())return;const st=$o('#vn29st');if(!st)return;const k=st.dataset.w||'day';[...L.children].forEach((sv,i)=>{if(sv.tagName.toLowerCase()!=='svg')return;const h=sv.innerHTML;const rt=li!==1?'mid':/M0 404 Q100 396/.test(h)?'down':/q6 -6 12 0 q6 -6 12 0/.test(h)?'up':'mid';
  const v=li===0?i%2:li===1?1+i%4:1+i%5;const u=imgURL(['vn',li,k,rt,v].join('|'),li===0?'0 0 400 450':'-100 0 600 450',li===0?800:1200,900,()=>A.vineTile(li,k,rt,v));
  const d=document.createElement('div');d.className='vn33t'+(li===0?' far':'');const im=new Image();im.alt='';im.draggable=false;im.src=u;d.appendChild(im);sv.replaceWith(d)})}
if(SCREENS.vine6){const _v=SCREENS.vine6;SCREENS.vine6=function(){const r=_v.apply(this,arguments);try{[0,1,2].forEach(i=>{const L=document.getElementById('vnL'+i);if(!L)return;const f=()=>{try{vineFix(L,i)}catch(e){console.log('n33b vine',e)}};f();new MutationObserver(f).observe(L,{childList:true})})}catch(e){console.log('n33b vn',e)}return r}}
/* ---------- 6. 回收分類：公園、海邊、廚房、教室 ---------- */
function recFix(){const sc=document.getElementById('rcscene');if(!sc||!ON())return;const rt=sc.closest('.rcsort'),k=rt&&rt.dataset.p24,bg=sc.querySelector('.p24rcbg');if(!bg||!/^(park|beach|kitchen|school)$/.test(k||'')||bg.dataset.b33)return;bg.dataset.b33=1;rt.classList.add('b33rc');bg.innerHTML=`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${A.recBG(k).replace(/x="-400"/g,'x="-401"')}</svg>`;sc.querySelectorAll('.gc9rcf').forEach(e=>e.remove())}
if(SCREENS.recyclesort){const _r=SCREENS.recyclesort;SCREENS.recyclesort=function(){const r=_r.apply(this,arguments);try{recFix()}catch(e){console.log('n33b rc',e)}return r}}
/* ---------- 7. 世界大拼圖：地圖放在小探險家的書桌上 ---------- */
if(SCREENS.puzzle9){const _q=SCREENS.puzzle9;SCREENS.puzzle9=function(){const r=_q.apply(this,arguments);try{const h=$o('#screen .pz9');if(h&&ON()&&!h.querySelector('.b33desk')){h.classList.add('b33pz');const d=document.createElement('div');d.className='b33desk';d.setAttribute('aria-hidden','true');h.insertBefore(d,h.firstChild);let last='';
  const fit=()=>{const w=Math.round(d.clientWidth),t=Math.round(d.clientHeight);if(w<60||t<60||last===w+'x'+t)return;last=w+'x'+t;d.innerHTML=`<svg viewBox="0 0 ${w} ${t}" preserveAspectRatio="none">${A.deskBG(w,t)}</svg>`};fit();
  if(typeof ResizeObserver==='function')new ResizeObserver(fit).observe(d);const off=()=>{if(h.style.backgroundImage&&h.style.backgroundImage!=='none')h.style.setProperty('background-image','none','important')};off();new MutationObserver(off).observe(h,{attributes:true,attributeFilter:['style']})}}catch(e){console.log('n33b pz',e)}return r}}
/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n33bcss';css.textContent=`
.i33sway{animation:i33sway 2.3s ease-in-out infinite;transform-box:view-box}@keyframes i33sway{0%,100%{transform:rotate(-2.6deg)}50%{transform:rotate(2.6deg)}}
.i33rip{animation:i33rip 2.2s ease-out infinite;transform-box:fill-box;transform-origin:50% 50%}@keyframes i33rip{0%{opacity:0;transform:scale(.4)}35%{opacity:1}100%{opacity:0;transform:scale(1.5)}}
.i33step{animation:i33step .62s ease-in-out infinite}@keyframes i33step{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4px)}}
.gc9is .gc9istint,.gc9is .gc9israin{display:none!important}
.gc9bk-rain .gc9bktint{background:rgba(70,90,140,.07)!important}.gc9bk-dusk .gc9bktint{background:linear-gradient(180deg,rgba(255,150,100,.16),rgba(255,200,130,.06))!important}
.gc9hb>.gc9hbg{filter:none!important}
.gc9pp .ppletter{z-index:2}.farm svg.bg circle[cx="688.0"][cy="60.0"]{display:none}
.gc9pp .p24wx .rb{right:auto;left:38%;top:3%;width:min(24%,210px);opacity:.75}.gc9pp .p24wx .cl{right:auto;left:55%;top:26%;width:min(9%,64px)}
.vn29L .vn33t{position:relative;height:100%;aspect-ratio:400/450;flex:none}.vn29L .vn33t img{position:absolute;left:-25%;top:0;width:150%;height:100%;display:block;pointer-events:none}.vn29L .vn33t.far{overflow:hidden}.vn29L .vn33t.far img{left:-.3%;width:100.6%}
/* 農場、浮沉、其他借用章節場景的小遊戲：蓋在背景上那層白霧調淡，顏色才會亮 */
.dball svg.bg rect[x="-400"][opacity=".5"]{opacity:.14}
.rcsort.b33rc .p24rcbg svg{filter:none!important}.rcsort.b33rc .p24rcbg::after{background:radial-gradient(ellipse 30% 58% at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,0))!important}
.pz9.b33pz{isolation:isolate}.b33desk{position:absolute;left:0;right:0;top:46px;bottom:0;z-index:-1;border-radius:22px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,217,138,.55)}.b33desk svg{display:block;width:100%;height:100%}
/* 飄來飄去的雲不要蓋到舞台、房子、地圖；郵差的小路上不要有人從主角後面走過（只露半個） */
.gc9pz .gc9pza,.gc9rcs .gc9walk,.gc9is .gc9cl,.gc9pp .gc9cl,.gc9pp .gc9walk,[class*="gc9bk-"] .gc9cl{display:none!important}
.postgame .pphouses.b33yard{background-size:cover;background-position:50% 100%;border-radius:22px;margin:0 12px 10px;box-shadow:inset 0 0 0 2px rgba(255,217,138,.55)}
.postgame .pphouses.b33yard.p24route::before{display:none}
.postgame .ppscene{box-shadow:0 0 0 2px rgba(255,217,138,.55)}
@media (max-height:500px){.postgame .pphouses.b33yard{margin:0 0 4px}}
body.lite .i33sway,body.lite .i33rip,body.lite .i33step{animation:none}
@media (prefers-reduced-motion:reduce){.i33sway,.i33rip,.i33step{animation:none}}`;document.head.appendChild(css);
}catch(e){console.log('n33b_bg wire',e)}}).toString()+')()')})();
