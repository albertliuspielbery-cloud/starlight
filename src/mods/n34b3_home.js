/* ================= 3.3 我的家：好朋友角落、第十三季商店的東西放進家裡（n34b3_home.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 圖在 n34b_art.js（ART33.item／roomPlace／farm、ALB33、CR33）。商店資料、價格、「要用幾顆寶石換…嗎？」是 A33 的 n34a4_shop13（window.SHOP13，介面跟 SHOP12 一樣）；SHOP13 還沒有的時候，下面換東西的格子不會出現，其他照常。
 * 1. 房間：好朋友照片牆點一下（好朋友都在這裡）；格子 h33「好朋友玩具」：愛心抱枕 pillow33、紙杯小電話亭 phone33（點了會有一位朋友接電話），兩個都換到可以選「兩個都放」。
 * 2. 浴室：愛心肥皂盤 soap33、泡泡魔棒 wand33（牆上小層板、洗手台），點了冒泡泡。
 * 3. 農場：小雛菊種子 daisy33（4 個長大階段）。
 * 4. 手作小工坊：立體愛心卡 mk33_card、紙袋小手偶 mk33_puppet（各 3 顆大寶石；還沒換到的排在選單最後）。
 * 5. 塗色：小客人的「闖關接力賽」、塗色本「好朋友」6 張，照這個順序接在所有舊頁後面（顏色用編號存，不能插在中間）。A33 不用再加。
 * 6. 客廳獎狀牆：完成第 75 章多一張「星光好朋友」。
 * 台詞 lines/H33_home.tsv。lite／減少動態：不跳、不冒泡。存檔只存代號。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const A=()=>window.ART33||{};const SH=()=>window.SHOP13;
const LITE=()=>{try{return !!S.lite||document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const has33=window.__has33=window.__has33||(id=>{try{const X=SH();if(X&&X.item&&X.item(id))return !!X.has(id)}catch(e){}try{if(window.BIG31&&BIG31.has&&BIG31.has(id))return true}catch(e){}try{return !!owns(id)}catch(e){return false}});
const T={photo:'好朋友都在這裡！',pillow:'愛心抱枕，抱一抱！',phone:'喂喂，聽得到嗎？',soap:'愛心肥皂，搓出好多泡泡！',wand:'泡泡魔棒，揮一揮！',
 donkey71:'我是朵朵！',rhino72:'我是墩墩！',cheetah73:'我是飛飛！',parrot74:'我是巧巧！',goat75:'我是山羊爺爺！',
 n_card33:'立體愛心卡！',d_card33:'色紙對折，請大人幫忙剪，打開來，一顆大愛心就站起來了！',r_card33:'這是我做的立體愛心卡！',
 n_puppet33:'紙袋小手偶！',d_puppet33:'紙袋塗上顏色，貼上耳朵和笑臉，手伸進去，牠就會說話囉！',r_puppet33:'這是我做的紙袋小手偶！'};
const sayN=(...a)=>{const q=[];a.filter(Boolean).forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});try{hush()}catch(e){}try{return say(q)}catch(e){}};
const NS='http://www.w3.org/2000/svg';const inn=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const kick=(el,c,ms)=>{if(LITE()||!el)return;el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);setTimeout(()=>el.classList.remove(c),ms)};
/* ---------- 1. 房間 ---------- */
let lastF=-1;
function phoneCall(el){try{const F=['donkey71','rhino72','cheetah73','parrot74','goat75'].filter((k,i)=>(S.chDone|0)>=71+i);if(!F.length)F.push('donkey71');let i=Math.floor(Math.random()*F.length);if(F.length>1&&i===lastF)i=(i+1)%F.length;lastF=i;const k=F[i];
 el.querySelectorAll('.h33pop').forEach(x=>x.remove());const g=document.createElementNS(NS,'g');g.setAttribute('class','h33pop');
 g.innerHTML=`<path d="M-14 -20 Q-14 -58 -50 -58 Q-88 -58 -88 -22 Q-88 12 -50 12 Q-36 12 -26 4 L-4 12 L-14 -8Z" fill="#FFFFFF"/><svg x="-84" y="-56" width="66" height="66" viewBox="0 0 100 100">${A().friendIn?A().friendIn(k,{pose:'talk',ear:'up'}):''}</svg>`;
 el.appendChild(g);sayN(T.phone);setTimeout(()=>{if(S.screen==='room'&&g.isConnected){try{hush()}catch(_){}say([T[k]])}},1700);setTimeout(()=>g.remove(),4600)}catch(e){console.log('h33 phone',e)}}
// 房間牆上有一層透明的「點牆壁」，用座標找底下的東西，找到就不再往下傳
document.addEventListener('click',e=>{try{if(S.screen!=='room'||window.__hm32moving||e.clientX==null||(!e.clientX&&!e.clientY))return;if(e.target.closest&&e.target.closest('.overlay,.phead,.topbar,.ropts,.tabs,.s13mlb'))return;
 for(const id of ['photo33','pillow33','phone33']){const el=document.querySelector(`#screen svg.bg [data-id="${id}"]`);if(!el)continue;const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)continue;
  const top=document.elementFromPoint(e.clientX,e.clientY);if(top&&top.closest&&top.closest('.rpet,.rhero,.rtoy,.r99pot,[data-act]'))return;
  e.stopPropagation();e.preventDefault();if(id==='photo33'){kick(el,'h33sway',900);sayN(T.photo)}else if(id==='pillow33'){kick(el,'h33sq',900);sayN(T.pillow)}else phoneCall(el);return}}catch(_){}},true);
const SL='h33',SN='好朋友玩具',BOTH='h33both',BOTHN='愛心抱枕和小電話亭';
try{if(typeof ROOMITEMS!=='undefined'&&!ROOMITEMS[SL])ROOMITEMS[SL]=[['none','空空的角落',0]]}catch(e){}
const rOwnd=k=>{try{return (S.roomOwned||[]).includes(SL+':'+k)}catch(e){return false}};
const opts=()=>{try{const Q=ROOMITEMS[SL];[['pillow33','愛心抱枕'],['phone33','紙杯小電話亭']].forEach(([k,n])=>{if(rOwnd(k)&&!Q.some(x=>x[0]===k))Q.push([k,n,20])});const i=Q.findIndex(x=>x[0]===BOTH);if(rOwnd('pillow33')&&rOwnd('phone33')){if(i<0)Q.push([BOTH,BOTHN,0])}else if(i>=0)Q.splice(i,1)}catch(e){}};
const tabOn=()=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${SL}"][aria-selected="true"]`)}catch(e){return false}};
const val=()=>{try{if(tabOn()){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}try{return roomGet(SL)}catch(e){return 'none'}};
try{const _rs=roomSVG;roomSVG=function(){const Q=_rs.apply(this,arguments);try{const v=val(),add=id=>{const s=A().roomPlace?A().roomPlace(id):'';if(s)Q.bg=(Q.bg||'')+s};if(v==='pillow33'||v===BOTH)add('pillow33');if(v==='phone33'||v===BOTH)add('phone33')}catch(e){console.log('h33 room',e)}return Q}}catch(e){console.log('h33 roomSVG',e)}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumb=v=>{const t=id=>A().roomThumb?A().roomThumb(id):'';if(v===BOTH)return `<svg ${XS} viewBox="0 0 200 100"><svg x="0" y="0" width="100" height="100" viewBox="0 0 100 100">${inn(t('pillow33'))}</svg><svg x="100" y="0" width="100" height="100" viewBox="0 0 100 100">${inn(t('phone33'))}</svg></svg>`;
 if(v==='pillow33'||v==='phone33')return t(v);return `<svg ${XS} viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF0F4"/><rect x="22" y="30" width="56" height="40" rx="8" fill="none" stroke="#F0BCCB" stroke-width="3" stroke-dasharray="4 6"/></svg>`};
{const _rm=SCREENS.room;if(typeof _rm==='function'){const nr=function(sel){
  try{const X=SH();if(X&&X.sync)X.sync()}catch(e){}opts();
  try{const want=ROOMITEMS[SL].length>1;const k=ROOMSLOTS.findIndex(x=>x[0]===SL);if(want&&k<0)ROOMSLOTS.push([SL,SN]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===SL)sel='bed'}catch(e){}
  const r=_rm.call(this,sel);
  try{const tab=document.querySelector(`.tab[data-s="${SL}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)ti.innerHTML=`<span class="h32tn">${thumb(roomGet(SL))}</span>`}
   if(sel===SL)document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v,th=b.querySelector('.p88th');if(th)th.innerHTML=`<span class="h32tn">${thumb(v)}</span>`;else if(!b.querySelector('.h32tn'))b.insertAdjacentHTML('afterbegin',`<span class="h32tn h32sm">${thumb(v)}</span>`)})}catch(e){console.log('h33 thumb',e)}
  return r};Object.assign(nr,_rm);SCREENS.room=nr}}
/* ---------- 換換看小格子（SHOP13 有上架、還沒換到的） ---------- */
const canBuy=id=>{try{const X=SH();return !!X&&X.open(id)&&X.ready(id)&&!X.has(id)}catch(e){return false}};
window.SHOP13OK=window.SHOP13OK||{};['pillow33','phone33','daisy33','soap33','wand33','alb33_pals','bow33','b_heart33','knit33','raincoat33','b_raincoat33','bookworm33','b_bookworm33'].forEach(id=>{window.SHOP13OK[id]=()=>true});
window.__h33tile=function(id,onDone){try{const X=SH();if(!canBuy(id))return null;const it=X.item(id);let g='';try{g=it.unit==='big'?BIG31.art(18):gem('#7FD8FF')}catch(e){}
 const b=document.createElement('button');b.type='button';b.className='h32tile';b.dataset.id33=id;b.setAttribute('aria-label',(it.name||'')+'（用寶石換）');b.innerHTML=`<span class="h32ta">${A().item?A().item(id):''}</span><span class="h32tc"><span class="h32cg">${g}</span><b>×${it.cost}</b></span>`;
 b.onclick=e=>{e.stopPropagation();try{sfx('pop')}catch(_){}X.buy(id,{host:document.getElementById('screen')||undefined,onDone:()=>{try{if(X.has(id)&&onDone)onDone()}catch(_){}}})};return b}catch(e){console.log('h33 tile',e);return null}};
const tiles=(ids,host,cls,again,before)=>{try{if(!host||host.querySelector('.'+cls))return;const bs=ids.map(id=>window.__h33tile(id,again)).filter(Boolean);if(!bs.length)return;const old=host.querySelector('.h32bshop,.h32fshop');if(old){bs.forEach(x=>{x.classList.add(cls);old.appendChild(x)});return}
 const w=document.createElement('div');w.className='h32tiles '+cls+(cls==='h33bshop'?' h32bshop':' h32fshop');bs.forEach(x=>w.appendChild(x));if(before&&before.parentNode===host)host.insertBefore(w,before);else host.appendChild(w)}catch(e){console.log('h33 tiles',e)}};
/* ---------- 2. 浴室（500×400） ---------- */
{const _w=window.__H32wall;window.__H32wall=function(o,u,kind){let d='';try{d=typeof _w==='function'?(_w.apply(this,arguments)||''):''}catch(e){}
 try{const put=(id,x,y,w)=>`<g class="h33bt" data-k="${id}"><svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100" overflow="visible">${inn(A().item(id)).replace(/<ellipse[^>]*fill="#3A2A5A"[^>]*\/>/,'')}</svg></g>`;
  const so=has33('soap33'),wa=has33('wand33');if(kind==='sink'){if(so)d+=put('soap33',160,196,46);return d}
  if(so||wa){d+='<rect x="124" y="132" width="88" height="7" rx="3.5" fill="#FFD6E2"/><rect x="134" y="139" width="6" height="7" rx="2" fill="#F4BFD0"/><rect x="196" y="139" width="6" height="7" rx="2" fill="#F4BFD0"/>';if(so)d+=put("soap33",122,90,50);if(wa)d+=put("wand33",166,82,52)}}catch(e){console.log('h33 wall',e)}return d}}
document.addEventListener('pointerdown',e=>{try{const g=e.target&&e.target.closest&&e.target.closest('.h33bt');if(!g||window.__hm32moving)return;if(window.__b33bubbles)window.__b33bubbles(g,9);kick(g,'h33sq',900);sayN(g.dataset.k==='soap33'?T.soap:T.wand)}catch(_){}},true);
{const _b=SCREENS.bath24;if(typeof _b==='function'){const nb=function(){const r=_b.apply(this,arguments);setTimeout(()=>{try{if(S.screen!=='bath24')return;const mc=document.querySelector('.bt24mc');tiles(['soap33','wand33'],mc,'h33bshop',()=>SCREENS.bath24(),mc&&mc.querySelector('.bt24row2'))}catch(e){}},10);return r};Object.assign(nb,_b);SCREENS.bath24=nb}}
/* ---------- 3. 農場：小雛菊 ---------- */
const FMK='daisy33';
const fmSync=()=>{try{const F=V2.farm||{};const used=[...(F.sill||[]),F.cur&&F.cur.s,F.cur2&&F.cur2.s].includes(FMK);if((has33(FMK)||used)&&typeof FM_SEEDS!=='undefined'&&!FM_SEEDS[FMK])FM_SEEDS[FMK]={n:'小雛菊',last:3}}catch(e){}};
try{const _fp=fmPlant;fmPlant=function(s,st){if(s===FMK){try{const v=A().farm(FMK,Math.max(0,Math.min(3,st|0)));if(v)return `<g transform="translate(10 21)">${inn(v)}</g>`}catch(e){}}return _fp.apply(this,arguments)}}catch(e){console.log('h33 fmPlant',e)}
{const _m=window.__fmMini32;window.__fmMini32=k=>{if(k===FMK){try{return `<g transform="translate(-24 -26) scale(.48)">${inn(A().farm(FMK,3))}</g>`}catch(e){}}return typeof _m==='function'?_m(k):''}}
fmSync();
{const _f=SCREENS.farm;if(typeof _f==='function'){const nf=function(){fmSync();const r=_f.apply(this,arguments);setTimeout(()=>{try{if(S.screen==='farm')tiles([FMK],document.querySelector('.fmscene'),'h33fshop',()=>{fmSync();SCREENS.farm()})}catch(e){}},10);return r};Object.assign(nf,_f);SCREENS.farm=nf}}
/* ---------- 4. 手作 ---------- */
const SHOPK={mk33_card:'card33',mk33_puppet:'puppet33'};const B=()=>window.BIG31;
function install(){try{const H=window.__H23&&__H23.art,C=window.CR33;if(!H||!H.CR||!C)return false;const O=window.__H23ORD,TT=window.__H23T;
 Object.keys(SHOPK).forEach(id=>{const k=SHOPK[id];if(!H.CR[k])H.CR[k]=C.NEWCR[k];if(H.SAMPLE&&!H.SAMPLE[k])H.SAMPLE[k]=C.NEWSAMPLE[k];if(Array.isArray(O)&&!O.includes(k))O.push(k);if(TT&&typeof TT==='object')['n_','d_','r_'].forEach(p=>{if(!TT[p+k])TT[p+k]=T[p+k]})});return true}catch(e){console.log('h33 craft',e);return false}}
install();setTimeout(install,0);Object.keys(SHOPK).forEach(id=>{window.SHOP13OK[id]=()=>{try{return !!__H23.art.CR[SHOPK[id]]}catch(e){return false}}});
const hookG=()=>{try{const G=window.G22;if(!G||typeof G.has!=='function')return false;if(G.has.__s33)return true;const _h=G.has;const f=function(id){try{if(/^mk33_/.test(String(id)))return !!(B()&&B().has(id))}catch(e){}return _h.apply(this,arguments)};Object.assign(f,_h);f.__s33=1;G.has=f;return true}catch(e){return false}};if(!hookG())setTimeout(hookG,0);
function menu(){const o=document.getElementById('cr23opts');if(!o||!B())return;try{const X=SH();if(X&&X.sync)X.sync()}catch(e){}o.querySelectorAll('.mk33lock').forEach(b=>b.remove());
 Object.keys(SHOPK).forEach(id=>{const k=SHOPK[id];if(B().has(id))return;const it=B().SHOP&&B().SHOP[id];if(!it)return;let pic='';try{pic=__H23.workSVG(CR33.NEWSAMPLE[k])}catch(e){}
  o.insertAdjacentHTML('beforeend',`<button class="cr23opt mk32lock mk33lock" type="button" data-big="${id}"><span class="cr23oi">${pic}</span><b>${CR33.NEWCR[k].n}</b><small class="mk31big"><i>${B().art()}</i>×${it.cost}</small></button>`)});
 o.querySelectorAll('.mk33lock').forEach(b=>b.onclick=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}B().buy(b.dataset.big,{onDone:()=>{if(S.screen!=='craft23')return;try{if(B().has(b.dataset.big))V2.cr23last=SHOPK[b.dataset.big];SCREENS.craft23()}catch(_){}}})})}
if(typeof SCREENS.craft23==='function'){const _c=SCREENS.craft23;const f=function(){install();const r=_c.apply(this,arguments);try{menu()}catch(e){console.log('h33 menu',e)}return r};Object.assign(f,_c);SCREENS.craft23=f}
/* ---------- 5. 塗色：先「闖關接力賽」、再塗色本 6 張；一定在第十二季的頁（n32c3，0 和 30 毫秒）之後 ---------- */
const NOPE='__alb33_none';
window.__b33addCol=function(){try{if(typeof PICS==='undefined'||!window.COL33||!window.ALB33)return false;if(!(window.COL25&&COL25.addLate))return false;
 COL25.addLate(COL33.P);
 ALB33.pals.forEach(Q=>{if(PICS.some(x=>x&&x.alb33p===Q.id))return;const P={n:Q.n,r:Q.r,deco43:Q.deco43,lw43:5,lv47:3,alb31:'alb33_pals',alb33p:Q.id,occ:1,cat47:'alb31'};
  Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return window.BIG31&&BIG31.has('alb33_pals')?undefined:NOPE}});PICS.push(P)});return true}catch(e){console.log('h33 col',e);return false}};
setTimeout(window.__b33addCol,60);
/* ---------- 6. 客廳獎狀牆：兩排，張數多就一排多放幾張（8 張以內 4 張一排、10 張以內 5 張、12 張以內 6 張、再多 7 張），牆的位置和大小不變，直放一樣看得到 ---------- */
const certFit=window.__certFit33=c=>{const k=c.children.length;c.classList.toggle('c5',k>8&&k<=10);c.classList.toggle('c6',k>10&&k<=12);c.classList.toggle('c7',k>12)};
{const _l=SCREENS.living31;if(typeof _l==='function'){const f=function(){const r=_l.apply(this,arguments);try{if((S.chDone|0)>=75){const c=document.querySelector('.liv31 .l31cert');if(c&&!c.querySelector('.h33ce')){const e=c.querySelector('.l31empty');if(e)e.remove();c.insertAdjacentHTML('beforeend',`<span class="h33ce"><svg viewBox="0 0 200 190" aria-hidden="true">${inn(A().cert())}</svg></span>`);certFit(c)}}}catch(e){console.log('h33 cert',e)}return r};Object.assign(f,_l);SCREENS.living31=f}}
const css=document.createElement('style');css.id='b33g3';css.textContent=`
.h33sway{animation:h33sway .45s ease-in-out 2;transform-box:fill-box;transform-origin:50% 0%}@keyframes h33sway{0%,100%{transform:rotate(0)}30%{transform:rotate(-2.4deg)}70%{transform:rotate(2.4deg)}}
.h33pop{animation:h33pop 4.4s ease-out both;pointer-events:none}@keyframes h33pop{0%{opacity:0;transform:translateY(10px)}10%,86%{opacity:1;transform:translateY(0)}100%{opacity:0}}
.h33ce svg{width:100%;height:100%;display:block}.l31cert.c6{grid-template-columns:repeat(6,1fr)!important}.l31cert.c7{grid-template-columns:repeat(7,1fr)!important}
@media (prefers-reduced-motion:reduce){.h33sway,.h33pop{animation:none}}body.lite .h33sway,body.lite .h33pop{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n34b3_home',e);window.__n34b3err=String(e&&e.stack||e)}}).toString()+')()')})();
