/* ================= 3.3 存錢小豬咚咚的家（n34dc_piggy.js，D33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 一間溫暖的小銀行：後面是圓圓的金庫門，咚咚坐在中間的圓墊子上，肚子是一扇玻璃窗，餵進去的寶石一顆一顆從下面堆起來。
 * 下面的木盤是「我的寶石」，旁邊的櫃子放大寶石和「用大寶石換」。灰色的底圖拿掉。
 * 只換樣子和擺的位置：餵寶石、滿 20 顆變大寶石、每天幾顆、拿出來要找大人、說的話、存檔都是 n31c1_piggy.js 原本的（那 20 格原本在卡片裡，現在排進肚子）。沒有新台詞。
 * window.__d34oldpig=1 看改之前的樣子（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){const MAIN=TRY=>{try{
if(!window.MENU34||!MENU34.e5lay||!window.__pig31||typeof SCREENS.piggy5!=='function'){if(TRY<60)setTimeout(()=>MAIN(TRY+1),TRY<3?0:100);else console.log('n34dc: 少了要用的東西');return}
const M=window.MENU34,K=M.K,D=M.e5;const {n,E,C,R,P,L,T,G,GX,GR,GW,OP,SH,rng,lt,rope}=K,star=K.star;
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];
const night=()=>{try{if(window.TOD36&&TOD36.phase)return TOD36.phase()==='night'}catch(e){}const h=new Date().getHours();return h<5||h>=18};
/* ---------- 房間：牆、金庫門、窗戶、架子、地板、圓墊子 ---------- */
const jar=(x,y,k,c)=>T(x,y,k,E(0,0,13,2.4,'#7A4A2A',OP(.16))+R(-12,-25,24,25,'#F4FBFF',7,OP(.95))+[[-6,-4],[1,-4],[7,-4],[-3,-9.5],[4,-9.5],[0,-15]].map(([a,b],i)=>P(`M${a-3.4} ${b-1.4}L${a-1.8} ${b-3.4}H${a+1.8}L${a+3.4} ${b-1.4}L${a} ${b+3}Z`,i%3?c:lt(c,.35))).join('')+R(-10,-29,20,5,'#F4B860',2.4)+L('M-8 -21V-8','#FFFFFF',2,OP(.9)));
const book=(x,y,k,c)=>T(x,y,k,R(-5,-26,10,26,c,2)+R(-5,-21,10,3,'#FFFFFF',0,OP(.6))+R(-5,-8,10,2,'#FFFFFF',0,OP(.6)));
D.pgbk=(W,H,o)=>{const p=W<600,u=p?W/390:Math.max(.6,Math.min(W/1000,H/640)),gy=o.gy,nt=o.nt;let s=R(0,0,W,gy+4,nt?G('#FFE9C6','#FFD3A6'):G('#FFF6E2','#FFE4C4'));
 const sw=26*u;for(let i=0;i*sw*2<W;i++)s+=R(i*sw*2,0,sw,gy,'#FFFFFF',0,OP(.34));
 // 牆裙
 const wh=Math.min(74*u,gy*.24);s+=R(0,gy-wh,W,wh+3,G('#FFD9B4','#F6C194'))+R(0,gy-wh-5*u,W,7*u,'#FFFFFF',3*u,OP(.85));{const m=Math.max(4,Math.round(W/(74*u))),q=W/m;for(let i=0;i<m;i++)s+=R(i*q+7*u,gy-wh+11*u,q-14*u,wh-19*u,'#FFE9D2',7*u,OP(.75))}
 // 圓圓的金庫門（在咚咚後面）
 const [cx,cy,r]=o.v;s+=C(cx,cy+5*u,r*1.02,'#8A5A3A',OP(.13))+C(cx,cy,r,G('#FFE9A6','#EDB24C'))+C(cx,cy,r*.93,'#FFF6D6',OP(.8))+C(cx,cy,r*.9,GR('#EAFBF4','#A9E2CE'))+C(cx,cy,r*.72,'#FFFFFF',OP(.28));for(let i=0;i<16;i++){const a=i*Math.PI/8+.2;s+=C(cx+Math.cos(a)*r*.965,cy+Math.sin(a)*r*.965,r*.02,'#C98A2E')}for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=P(star(cx+Math.cos(a)*r*.81,cy+Math.sin(a)*r*.81,r*.036,.5),'#FFFFFF',OP(.9))}
 // 窗戶（白天亮亮的、晚上藍藍的）
 if(o.w){const [x,y,w]=o.w,h=w*1.16;s+=R(x-7*u,y-7*u,w+14*u,h+14*u,'#8A5A3A',16*u,OP(.1))+R(x-6*u,y-6*u,w+12*u,h+12*u,G('#FFFFFF','#F3E4D2'),15*u)+R(x,y,w,h,nt?G('#3E66C4','#8FB2F2'):G('#8FD6F8','#E4F7FF'),10*u);if(nt){s+=C(x+w*.7,y+h*.24,w*.11,'#FFF2B8');for(const [a,b] of [[.2,.18],[.42,.32],[.18,.5],[.84,.52],[.5,.12]])s+=P(star(x+w*a,y+h*b,2.6*u,.5),'#FFFFFF')}else s+=C(x+w*.74,y+h*.24,w*.13,'#FFE27A')+E(x+w*.3,y+h*.32,w*.17,h*.055,'#FFFFFF')+E(x+w*.4,y+h*.28,w*.1,h*.05,'#FFFFFF');s+=P(`M${n(x)} ${n(y+h*.74)}Q${n(x+w*.3)} ${n(y+h*.58)} ${n(x+w*.6)} ${n(y+h*.74)}T${n(x+w)} ${n(y+h*.7)}V${n(y+h-8*u)}Q${n(x+w)} ${n(y+h)} ${n(x+w-9*u)} ${n(y+h)}H${n(x+9*u)}Q${n(x)} ${n(y+h)} ${n(x)} ${n(y+h-8*u)}Z`,nt?'#5F9A8A':'#9ADA86')+R(x+w/2-2.4*u,y,4.800*u,h,'#FFFFFF')+R(x,y+h*.5-2.4*u,w,4.800*u,'#FFFFFF');
  for(const d of [0,1]){const a=d?x+w:x,z=d?-1:1;s+=P(`M${n(a-z*13*u)} ${n(y-15*u)}H${n(a+z*w*.34)}Q${n(a+z*w*.24)} ${n(y+h*.5)} ${n(a-z*3*u)} ${n(y+h*.7)}L${n(a-z*13*u)} ${n(y+h*.72)}Z`,G('#FFB3C4','#F58CA8'))}s+=R(x-20*u,y-21*u,w+40*u,8*u,'#D99A5E',4*u)}
 // 架子：幾罐寶石、小書
 if(o.s){const [x,y,w]=o.s;s+=R(x+5*u,y+7*u,w-10*u,5*u,'#8A5A3A',2*u,OP(.13))+R(x,y,w,9*u,G('#EFC088','#CF9A5E'),3*u);const it=[(a)=>jar(a,y,1.2*u,'#6CD0F0'),(a)=>book(a-7*u,y,1.1*u,'#8ED27A')+book(a+5*u,y,1.2*u,'#FF9A7A'),(a)=>jar(a,y,1.2*u,'#C79AF4'),(a)=>jar(a,y,1.1*u,'#FF9AC0')];const m=Math.max(2,Math.min(4,Math.floor(w/(38*u))));for(let i=0;i<m;i++)s+=it[i](x+w*(i+.5)/m)}
 // 彩旗
 s+=rope(-10,W+10,3*u,(p?9:12)*u,p?9:17,(x,y,i)=>T(x,y,1.2*u,i%2?P(star(0,8,6),['#FFD24D','#8ED27A','#7EC6F0'][i%3]):P('M-8 0H8L0 14Z',['#FF9A7A','#FFC0D4','#B8A4F4'][i%3])));
 // 地板、圓地毯
 s+=R(0,gy,W,H-gy+2,G('#F6D3A2','#E2AE72'))+R(0,gy,W,4*u,'#B97C46',0,OP(.35));for(let i=-7;i<=7;i++)s+=L(`M${n(W/2+i*W*.11)} ${n(gy+4*u)}L${n(W/2+i*W*.17)} ${n(H)}`,'#CF9A5E',1.3*u,OP(.45));
 const [rx,ry,rw]=o.r;s+=E(rx,ry+4*u,rw*1.02,rw*.2,'#8A5A3A',OP(.13))+E(rx,ry,rw,rw*.19,G('#FFC4D4','#F797B2'))+E(rx,ry,rw*.9,rw*.163,'none',` stroke="#FFFFFF" stroke-width="${n(2.4*u)}" stroke-dasharray="${n(7*u)} ${n(6*u)}" opacity=".85"`);
 // 咚咚坐的圓墊子
 const q=rw*.62,ph=rw*.13;s+=E(rx,ry+ph*.2,q*1.05,q*.18,'#7A3A5A',OP(.16))+P(`M${n(rx-q)} ${n(ry-ph)}V${n(ry-ph*.1)}A${n(q)} ${n(q*.17)} 0 0 0 ${n(rx+q)} ${n(ry-ph*.1)}V${n(ry-ph)}Z`,GX('#F6BC5A','#FFE09A','#E9A53E'))+E(rx,ry-ph,q,q*.17,G('#FFF2C8','#FFD982'));
 if(o.j){const [x,y,w]=o.j,k=w/190;s+=jar(x-70*k,y,2*k,'#6CD0F0')+book(x-22*k,y,1.9*k,'#8ED27A')+book(x+0*k,y,2.1*k,'#FF9A7A')+book(x+22*k,y,1.8*k,'#8AB8F4')+jar(x+70*k,y,2.2*k,'#C79AF4')}
 return s};
/* ---------- 咚咚的身體：頭還是原本的咚咚（表情照舊），下面是玻璃肚子 ---------- */
let U=0;
const bodySVG=()=>{const u='pg34'+(++U);return `<svg class="pgbd" viewBox="0 0 220 268" aria-hidden="true"><defs><radialGradient id="${u}a" cx=".38" cy=".26" r=".85"><stop offset="0" stop-color="#FFF8FA"/><stop offset=".45" stop-color="#FFE2EA"/><stop offset="1" stop-color="#F4A6BC"/></radialGradient><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2FCFF"/><stop offset="1" stop-color="#BFE6F6"/></linearGradient><linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF0A8"/><stop offset="1" stop-color="#F2B63A"/></linearGradient></defs>
 <path d="M198 196Q218 190 212 174Q206 164 198 171Q194 179 204 181" stroke="#F4A6BC" stroke-width="7" fill="none" stroke-linecap="round"/>
 <ellipse cx="66" cy="254" rx="25" ry="12" fill="#F4A6BC" stroke="#D27894" stroke-width="2.6"/><ellipse cx="154" cy="254" rx="25" ry="12" fill="#F4A6BC" stroke="#D27894" stroke-width="2.6"/>
 <ellipse cx="110" cy="178" rx="93" ry="80" fill="url(#${u}a)" stroke="#D27894" stroke-width="3"/>
 <path d="M33 150Q40 124 58 112" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
 <circle cx="110" cy="190" r="63" fill="url(#${u}c)" stroke="#C98A2E" stroke-width="2"/><circle cx="110" cy="190" r="56.500" fill="url(#${u}b)" stroke="#E0A238" stroke-width="1.600"/></svg>`};
const frontSVG='<svg class="pgfr" viewBox="0 0 220 268" aria-hidden="true"><path d="M66 172Q72 150 90 142" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="63" cy="184" r="3.400" fill="#FFFFFF" opacity=".85"/><path d="M158 214Q150 230 134 238" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/><g fill="#FBC3D1" stroke="#D27894" stroke-width="2.600"><path d="M22 168Q12 190 30 204Q44 210 50 198Q42 180 38 166Z"/><path d="M198 168Q208 190 190 204Q176 210 170 198Q178 180 182 166Z"/></g></svg>';
// 20 顆寶石的位置：由下往上 3、5、5、4、3（像真的倒進去）
const POS=[];[[3,39],[5,21],[5,2.5],[4,-16],[3,-34]].forEach(([m,y],r)=>{for(let i=0;i<m;i++)POS.push([110+(i-(m-1)/2)*20.5,190+y+((i+r)%2?1.2:-1.2)])});
// 原本的咚咚：只留頭（腳、影子、尾巴由大身體來畫）
const headOnly=v=>{if(!v||v.__h34)return;v.__h34=1;try{v.innerHTML=v.innerHTML.replace(/<ellipse cx="50" cy="95"[^>]*?(?:\/>|><\/ellipse>)/,'').replace(/<path d="M86 60 Q96[^>]*?(?:\/>|><\/path>)/,'').replace(/<rect x="[\d.]+" y="[\d.]+" width="12" height="12" rx="5"[^>]*?(?:\/>|><\/rect>)<ellipse[^>]*?(?:\/>|><\/ellipse>)/g,'')}catch(e){}};
function deco(){if(window.__d34oldpig||S.screen!=='piggy5')return;const root=$1('#screen .pg5.p31');if(!root||root.classList.contains('pg34'))return;const pig=$1('#pg5pig',root),right=$1('.pg5right',root),box=$1('.p31box',root),rows=$1('.p31rows',root),h=$1('.p31h',root),bub=$1('#pg5bub',root),left=$1('.pg5left',root),main=$1('.pg5main',root),tray=$1('.pg5tray',root),big=$1('.p31bigbox',root);
 if(!pig||!right||!box||!rows||!h||!main||!tray||!big||!$1('svg.pg5dd',pig))return;root.classList.add('pg34','e5p');root.classList.remove('p31','h29up');{const l=$1('.h29life',left);if(l)l.remove()}M.e5no('piggy5',root);
 box.insertBefore(pig,box.firstChild);headOnly($1('svg.pg5dd',pig));new MutationObserver(()=>headOnly($1('svg.pg5dd',pig))).observe(pig,{childList:true});
 pig.insertAdjacentHTML('beforeend',bodySVG()+'<div class="pgbl"></div>'+frontSVG);$1('.pgbl',pig).appendChild(rows);
 $a('.p31row i',rows).forEach(i=>{const q=POS[+i.dataset.i];if(q){i.style.left=(q[0]/220*100).toFixed(2)+'%';i.style.top=(q[1]/268*100).toFixed(2)+'%'}});
 {const w=$1('#pg5wn',root);if(w)w.classList.add('pgwn')}
 // 字：只在詞和標點的中間換行
 const ph=()=>{try{if(window.PH34&&bub.firstChild&&!bub.querySelector('wbr')){delete bub.dataset.w34;PH34(bub)}}catch(e){}};new MutationObserver(ph).observe(bub,{childList:true});ph();
 let pw=0;const fit=()=>{const w=box.clientWidth,hh=box.clientHeight-h.offsetHeight*.5;if(w<60||hh<60)return;const q=Math.round(Math.min(w*.96,hh*220/268,470));if(q!==pw){pw=q;pig.style.width=q+'px';pig.style.height=Math.round(q*268/220)+'px'}};
 fit();const f=M.e5lay(root,'pgfr0',m=>{fit();const a=m.b(pig),b=m.b(box),t=m.b(tray),X=a.x-4,Y=a.y-m.top,cx=X+a.w/2,pt=m.H>m.W*1.02,base=Y+a.h*.975;
  const r=Math.min(a.h*.56,pt?m.W*.485:b.w*.52,(base-26)/1.72),gy=base-a.h*.16;const o={nt:night()?1:0,gy:Math.round(gy/4)*4,v:[cx,Math.max(r+14,base-a.h*.5),r].map(Math.round),r:[cx,base+a.h*.012,Math.min(a.w*.74,pt?m.W*.47:b.w*.52)].map(Math.round)};
  const fr=cx-r;if(pt){if(m.W>600){o.w=[34,Math.round(m.H*.12),Math.round(Math.min(150,fr-60))];if(o.w[2]<70)delete o.w}}else if(m.H>420){const x0=cx+r+26;const fr=m.H-(t.b-m.top);if(m.W-x0>240&&fr>110)o.j=[Math.round((x0+m.W)/2),Math.round(m.H-Math.max(20,fr*.2)),Math.round(Math.min(fr*1.6,m.W-x0-60))]}
  return {n:'pgbk',o}},[box,tray]);
 new ResizeObserver(()=>{fit();f.__run&&f.__run()}).observe(box)}
{const _p=SCREENS.piggy5;SCREENS.piggy5=function(){const r=_p.apply(this,arguments);try{deco()}catch(e){console.log('n34dc',e);window.__d34pigerr=String(e&&e.stack||e)}return r}}
if(S.screen==='piggy5')deco();
const BUB='background:linear-gradient(#FFFEF9,#FFF1DA);color:#4A2A7A;border:0;border-radius:24px;box-shadow:0 0 0 3px #FFFFFF,0 0 0 6px #FFC98A,0 8px 14px rgba(90,50,60,.26);font-weight:800';
const CREAM='background:linear-gradient(#FFFEF9,#FFF1DA);border-radius:24px;box-shadow:0 0 0 3px #FFFFFF,0 5px 0 3px #E2B46E,0 10px 14px rgba(80,44,16,.24)';
const WOOD='background:linear-gradient(#D9A66C,#C98E54);border-radius:24px;box-shadow:inset 0 5px 8px rgba(110,60,20,.28),0 0 0 7px #E6B67E,0 0 0 9px #B07A44,0 14px 16px rgba(80,44,16,.3)';
const css=document.createElement('style');css.id='d34css-pig';css.textContent=`
#screen>.pg5.pg34{display:flex;flex-direction:column;height:100%;box-sizing:border-box;background:none!important;border-radius:0;box-shadow:none;overflow:visible}
.pg34>.pgfr0{box-shadow:0 0 0 4px rgba(255,255,255,.72)}.pg34>.phead{position:relative;z-index:6;flex:none}#screen .pg34>.phead .gtitle{color:#FFE2A0!important;text-shadow:0 2px 4px rgba(20,10,60,.5)}
.pg5.pg34 .pg5main{position:relative;z-index:2;flex:1 1 0;min-height:0;max-width:none;margin:0;display:grid;align-items:stretch;justify-items:stretch;padding:22px 18px 18px!important;gap:11px!important;grid-template:"b" auto "p" minmax(0,1fr) "t" auto "g" auto/minmax(0,1fr)}
.pg34 .pg5right{display:contents}.pg34 .pg5left{grid-area:b;display:block;flex:none;width:auto}
.pg34 .pg5bub{${BUB};box-sizing:border-box;width:max-content;max-width:100%;margin:0 auto;min-height:52px;padding:8px 20px;font-size:18px;display:flex;align-items:center;justify-content:center;text-wrap:balance}.pg34 .pg5bub.pop{animation:pgfade .3s}@keyframes pgfade{from{opacity:.3}to{opacity:1}}
/* 咚咚 */
.pg5.pg34 .p31box.p31box{grid-area:p;position:relative;min-height:0;min-width:0;padding:0!important;background:none;box-shadow:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:0}
.pg34 .pg5pig.pg5pig{position:relative;flex:none;aspect-ratio:auto;cursor:pointer}.pg34 .pg5pig svg.pg5dd{position:absolute;left:14.800%;top:-3.400%;width:70.400%;height:auto;aspect-ratio:1;z-index:4;overflow:visible}
.pg34 .pgbd,.pg34 .pgfr{position:absolute;left:0;top:0;width:100%!important;height:100%!important;overflow:visible}.pg34 .pgbd{z-index:1}.pg34 .pgfr{z-index:3;pointer-events:none}.pg34 .pg5pig .pg5slot{left:43%;top:12.500%;width:14%;height:4%;z-index:5}
.pg34 .pg5pig.bump{animation:pgbob .45s}@keyframes pgbob{30%{transform:translateY(-3.500%)}65%{transform:translateY(1%)}}
.pg34 .pgbl{position:absolute;inset:0;z-index:2}.pg34 .p31rows,.pg34 .p31row{display:contents}
.pg34 .p31row i{position:absolute;width:10.600%;max-width:none;aspect-ratio:1;translate:-50% -50%;opacity:.8;filter:brightness(.8) saturate(2.2);transition:opacity .3s}.pg34 .p31row i.on{opacity:1;filter:drop-shadow(0 1px 1px rgba(40,90,140,.35))}.pg34 .p31row i svg{display:block;width:100%;height:100%}
.pg34 .p31row i.in{animation:pgdrop .5s cubic-bezier(.4,0,.7,1) both}@keyframes pgdrop{0%{opacity:0;transform:translateY(-330%)}25%{opacity:1}78%{transform:translateY(0)}88%{transform:translateY(-14%)}100%{opacity:1;transform:none}}
.pg34 .p31row.lit i.on{filter:drop-shadow(0 0 5px #FFE27A) drop-shadow(0 0 9px #FFD24D)}.pg34 .p31row.go i.on{opacity:0;transform:translateY(-120%);transition:opacity .4s,transform .45s}
.pg34 .p31h{position:relative;z-index:6;flex:none;margin-top:-14px;padding:3px 20px 4px;border-radius:999px;background:linear-gradient(#FFF6CC,#FFD977);box-shadow:0 0 0 3px #FFFFFF,0 4px 0 2px #D99A3A,0 8px 10px rgba(80,44,16,.25)}.pg34 .p31h>b{display:none}.pg34 .p31n{font-size:24px;line-height:1.2;color:#5A3AB0;white-space:nowrap}.pg34 .p31n b{font-size:28px;color:#D8447E}
.pg34 .p31more{position:absolute;right:0;bottom:6px;min-height:0;z-index:6}.pg34 .p31more:not(:empty){padding:2px 12px;border-radius:999px;background:#FFFFFF;color:#4A2A7A;box-shadow:0 2px 4px rgba(80,44,16,.25)}
/* 我的寶石：木盤 */
.pg34 .pg5tray.pg5tray{grid-area:t;${WOOD};padding:8px 14px 12px!important;margin:2px 7px 8px}.pg34 .pg5th{display:flex;align-items:center;gap:10px}.pg34 .pg5th>*{white-space:nowrap;flex:none}.pg34 .pg5th #pg5out{margin:0 0 0 auto}.pg34 .pg5th b{font-size:19px;color:#FFF9E8;font-weight:800;text-shadow:0 1px 2px rgba(90,50,20,.6)}.pg34 .pgwn{min-width:2em;text-align:center;padding:0 12px;border-radius:999px;background:#FFFDF4;color:#4A2A7A;font:800 19px/1.6 var(--latin)}
#screen .pg34 #pg5out{min-height:44px;padding:0 18px;font-size:17px;background:linear-gradient(#FFFFFF,#FFF0D4);border:0;color:#4A2A7A;font-weight:800;box-shadow:0 0 0 2px #FFFFFF,0 3px 0 2px #B07A44}
.pg34 .pg5gems.pg5gems{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(2,var(--gh,46px));gap:9px;margin-top:9px;min-height:0;justify-items:center;align-items:stretch}.pg34 .pg5g{width:100%;max-width:88px;height:auto;min-width:0;padding:4px;border-radius:18px;background:linear-gradient(#FFFFFF,#EAF6FF);box-shadow:0 0 0 2px #FFFFFF,0 4px 0 1px #A8703A}.pg34 .pg5g:active{translate:0 3px;box-shadow:0 0 0 2px #FFFFFF,0 1px 0 1px #A8703A}.pg34 .pg5g svg{display:block;width:100%;height:100%}
.pg34 .pg5more{display:none}.pg34 .pg5e.pg5e{grid-column:1/-1;grid-row:1/-1;align-self:center;color:#FFF9E8;font-size:19px!important;font-weight:800;padding:0;text-align:center;text-shadow:0 1px 2px rgba(90,50,20,.6)}
/* 大寶石 */
.pg34 .p31bigbox.p31bigbox{grid-area:g;${CREAM};display:flex;align-items:center;flex-wrap:nowrap;padding:8px 14px!important;gap:12px}.pg34 .p31bi{flex:none;width:60px;height:60px}.pg34 .p31bn{flex-direction:column}.pg34 .p31bn b{font-size:32px;color:#7A3AC8;line-height:1}.pg34 .p31bn small{color:#4A2A7A;font-weight:800;white-space:nowrap}
#screen .pg34 .p31shop{min-height:56px;padding:4px 20px 6px 14px;font-size:20px;letter-spacing:.04em;white-space:nowrap}
@media (min-width:601px){.pg34 .pg5bub{font-size:24px;min-height:66px;padding:12px 32px}.pg34 .p31n{font-size:32px}.pg34 .p31n b{font-size:38px}.pg34 .p31h{padding:4px 30px 6px;margin-top:-20px}.pg34 .pg5th b{font-size:24px}.pg34 .pgwn{font-size:24px}#screen .pg34 #pg5out{font-size:20px!important;min-height:52px}.pg34 .p31bi{width:96px;height:96px}.pg34 .p31bn b{font-size:46px}.pg34 .p31bn small{font-size:20px!important}.pg34 .pg5e.pg5e{font-size:26px!important}#screen .pg34 .p31shop{font-size:26px;min-height:72px;padding:6px 30px 8px 22px}.pg34 .p31shop svg{width:36px;height:36px}.pg34 .p31bigbox.p31bigbox{padding:14px 24px!important;gap:18px}}
@media (min-width:601px) and (orientation:portrait){.pg5.pg34 .pg5main{padding:40px 48px 40px!important;gap:26px!important}.pg34 .pg5tray.pg5tray{padding:16px 26px 22px!important}.pg34{--gh:82px}.pg34 .pg5g{max-width:116px}.pg34 .pg5gems.pg5gems{gap:14px}}
@media (orientation:landscape){.pg5.pg34 .pg5main{grid-template:"p b" auto "p g" auto "p t" minmax(0,auto)/minmax(0,1.050fr) minmax(0,1fr);align-content:center;column-gap:36px!important;row-gap:30px!important;padding:30px 44px 34px 34px!important}.pg34 .p31box.p31box{align-self:stretch}.pg34 .pg5bub{margin:0;position:relative}.pg34 .pg5tray.pg5tray{padding:16px 24px 22px!important}}
@media (orientation:landscape) and (min-height:501px){.pg5.pg34 .pg5main{grid-template-rows:minmax(0,1fr) auto auto minmax(0,1fr);grid-template-areas:"p b" "p g" "p t" "p ."}.pg34 .pg5left{align-self:end}.pg34{--gh:72px}}
@media (orientation:landscape) and (max-height:500px){.pg5.pg34 .pg5main{row-gap:12px!important;column-gap:20px!important;padding:16px 22px 14px 14px!important}.pg34 .pg5bub{font-size:17px;min-height:44px;padding:5px 16px}.pg34 .p31n{font-size:20px}.pg34 .p31n b{font-size:24px}.pg34 .p31h{padding:2px 16px 3px;margin-top:-12px}.pg34 .pg5tray.pg5tray{padding:6px 12px 10px!important}.pg34 .pg5th b{font-size:17px}.pg34 .pgwn{font-size:17px}#screen .pg34 #pg5out{font-size:16px!important;min-height:44px}.pg34 .pg5e.pg5e{font-size:18px!important}.pg34 .p31bi{width:44px;height:44px}.pg34 .p31bn{flex-direction:row;align-items:center;gap:6px}.pg34 .p31bn b{font-size:28px}.pg34 .p31bn small{font-size:16px!important}.pg34 .p31bigbox.p31bigbox{padding:4px 12px!important;gap:8px}#screen .pg34 .p31shop{font-size:18px;min-height:46px;padding:2px 16px 4px 10px}.pg34 .pg5gems.pg5gems{gap:6px;margin-top:6px}.pg34{--gh:40px}.pg34 .pg5g{padding:2px;border-radius:13px}.pg34>.phead.phead{position:absolute;left:0;right:0;top:-46px;height:38px;margin:0;padding:0;display:flex;align-items:center;justify-content:center;pointer-events:none}#screen .pg34>.phead .gtitle{font-size:22px!important;margin:0}}
@media (orientation:landscape) and (max-height:500px) and (max-width:760px){.pg5.pg34 .pg5main{row-gap:8px!important;padding-top:11px!important;padding-bottom:10px!important}.pg34 .pg5bub{font-size:15.500px;padding:4px 12px;line-height:1.3}.pg34 .p31bi{width:36px;height:36px}#screen .pg34 .p31shop{font-size:17px;padding:2px 12px 4px 6px}}
@media (max-height:720px) and (orientation:portrait){.pg5.pg34 .pg5main{padding:22px 16px 18px!important;gap:9px!important}.pg34 .pg5bub{font-size:17px;min-height:44px;padding:5px 14px}.pg34 .pg5tray.pg5tray{padding:5px 12px 9px!important}.pg34 .pg5gems.pg5gems{gap:6px;margin-top:6px}.pg34{--gh:40px}.pg34 .p31bigbox.p31bigbox{padding:4px 12px!important}.pg34 .p31bi{width:46px;height:46px}#screen .pg34 .p31shop{min-height:50px;font-size:19px}}
@media (prefers-reduced-motion:reduce){.pg34 .p31row i.in,.pg34 .pg5pig.bump,.pg34 .pg5bub.pop{animation:none!important}.pg34 .p31row i{transition:none}}body.lite .pg34 :is(.p31row i.in,.pg5pig.bump,.pg5bub.pop){animation:none!important}body.lite .pg34 .p31row i{transition:none}
`;document.head.appendChild(css);
}catch(e){console.log('n34dc',e);window.__d34pigerr=String(e&&e.stack||e)}};MAIN(0)}).toString()+')()')})();
