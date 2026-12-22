/* ================= 3.2 我的家：身高尺、小夜燈、第十二季的家具和浴室升級（n32h_home.js）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 房間（格子 id 和位置見 dev/art32_api.txt；房間畫哪一格由 A32 的獎品流程放，挪位置由 D32 做）：
 *   ruler32 身高尺：每完成一季（每 5 章）多亮一格，點一下說「你長高了！」、亮的格子閃一下。lamp32 小夜燈：點一下亮起來／暗下去（存 V2.h32lamp）。
 *   pillow32 小綿羊抱枕：點一下扁一下。guess32 五感猜猜箱：點一下「猜猜看，箱子裡是什麼？」，箱子上面跑出一樣東西、說出來。
 * 浴室（patches/9zzg_b32.py：浴缸前板呼叫 window.__H32tubF、牆上呼叫 window.__H32wall）：bath32_tub 泡泡大浴缸（浴缸前板換成粉紅泡泡浴缸、上面堆滿彩色泡泡）、bath32_duck 小鴨架、
 *   brushrack32 牙刷架、sand32 刷牙小沙漏；點了會動、念一句。換到了沒（第十二季商店）：SH32.has(id)（A32）→ BIG31.has → owns()。
 * 台詞：lines/H32_home.tsv。lite／減少動態：不跳動、不冒泡。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const has32=id=>{try{if(window.SHOP12&&typeof SHOP12.item==='function'&&SHOP12.item(id))return !!SHOP12.has(id)}catch(e){}try{if(window.BIG31&&typeof BIG31.has==='function'&&BIG31.has(id))return true}catch(e){}try{return typeof owns==='function'&&!!owns(id)}catch(e){return false}};
window.__has32=window.__has32||has32;
const LITE=()=>{try{return document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const sv2=()=>{try{save2()}catch(e){}};
const T={tall:'你長高了！',lampOn:'小夜燈亮了！',lampOff:'晚安，小夜燈！',guess:'猜猜看，箱子裡是什麼？',orange:'是橘子！',bell:'是小鈴鐺！',flower:'是香香的花！',duck:'是小鴨子！',ball:'是軟軟的球！',
 cloud:'軟軟的小綿羊抱枕！',tub:'泡泡好多好多！',ducks:'小鴨子排排站！',rack:'牙刷排排站，早晚都要刷！',glass:'沙子漏完，就刷好囉！'};
const say32=(...ks)=>{try{const a=[];ks.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return;try{hush()}catch(e){}return say(a)}catch(e){}};
// 身高尺亮幾格（每 5 章一格，最多 14 格）、小夜燈開關（每個小朋友一份）
try{Object.defineProperty(window,'__h32lit',{configurable:true,get(){try{const f=window.__s12seasons;if(typeof f==='function')return Math.max(0,Math.min(14,f()|0));return Math.max(0,Math.min(14,Math.floor((S.chDone||0)/5)))}catch(e){return 0}}});
 Object.defineProperty(window,'__h32lampOff',{configurable:true,get(){try{return !!V2.h32lamp}catch(e){return false}}})}catch(e){console.log('h32 props',e)}
const NS='http://www.w3.org/2000/svg';
function sparkle(el){try{if(LITE())return;const b=el.getBBox();const g=document.createElementNS(NS,'g');g.setAttribute('class','h32spk');
 g.innerHTML=[[.2,.1],[.8,.2],[.5,-.05],[.15,.6],[.85,.7]].map(([a,c],i)=>`<path d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#FFF2A8" transform="translate(${(b.x+b.width*a).toFixed(1)} ${(b.y+b.height*c).toFixed(1)})" style="animation-delay:${i*.08}s"/>`).join('');
 el.appendChild(g);setTimeout(()=>g.remove(),1200)}catch(e){}}
function redraw(el,id){try{const F=window.S66&&S66.ROOM&&S66.ROOM[id];if(F)el.innerHTML=F()}catch(e){}}
function guess(el){try{const L=window.S66&&S66.GUESS;if(!L||!L.length)return;const it=L[Math.floor(Math.random()*L.length)];const g=document.createElementNS(NS,'g');g.setAttribute('class','h32pop');
 g.innerHTML=`<g transform="translate(50 30) scale(1.8)">${it[2]()}</g>`;el.querySelectorAll('.h32pop').forEach(x=>x.remove());el.appendChild(g);say32('guess');setTimeout(()=>{try{hush()}catch(_){}say([T[it[0]]])},1600);setTimeout(()=>g.remove(),4200)}catch(e){console.log('h32 guess',e)}}
document.addEventListener('pointerdown',e=>{try{const t=e.target;if(!t||!t.closest)return;if(window.__hm32moving)return;const el=t.closest('[data-id="ruler32"],[data-id="lamp32"],[data-id="pillow32"],[data-id="guess32"],.h32bt');if(!el)return;
 const id=el.getAttribute('data-id')||el.getAttribute('data-k');
 if(id==='ruler32'){sparkle(el);say32('tall')}
 else if(id==='lamp32'){try{V2.h32lamp=!V2.h32lamp;sv2()}catch(_){}redraw(el,'lamp32');say32(V2.h32lamp?'lampOff':'lampOn')}
 else if(id==='pillow32'){if(!LITE()){el.classList.remove('h32squish');void el.getBoundingClientRect();el.classList.add('h32squish');setTimeout(()=>el.classList.remove('h32squish'),700)}say32('cloud')}
 else if(id==='guess32')guess(el);
 else if(id==='bath32_tub'){bubbleBurst(el);const now=Date.now();if(!window.__h32tubT||now-window.__h32tubT>20000){window.__h32tubT=now;if(!document.querySelector('.bt24hd'))say32('tub')}}
 else if(id==='bath32_duck'){if(!LITE()){el.classList.remove('h32hop');void el.getBoundingClientRect();el.classList.add('h32hop');setTimeout(()=>el.classList.remove('h32hop'),900)}say32('ducks')}
 else if(id==='brushrack32'){sparkle(el);say32('rack')}
 else if(id==='sand32'){if(!LITE()){el.classList.remove('h32flip');void el.getBoundingClientRect();el.classList.add('h32flip');setTimeout(()=>el.classList.remove('h32flip'),1300)}say32('glass')}}catch(_){}},true);
function bubbleBurst(el){try{if(LITE())return;const b=el.getBBox();const g=document.createElementNS(NS,'g');g.setAttribute('class','h32bb');
 g.innerHTML=Array.from({length:9},(_,i)=>`<circle cx="${(b.x+b.width*(.1+i*.1)).toFixed(1)}" cy="${(b.y+b.height*.2).toFixed(1)}" r="${4+i%3*3}" fill="#FFFFFF" stroke="#9AD8F2" stroke-width="1" opacity=".9" style="animation-delay:${i*.07}s"/>`).join('');el.appendChild(g);setTimeout(()=>g.remove(),1600)}catch(e){}}
// ---------- 浴室升級（浴室畫面 500×400；T＝浴缸 {x:250,y:250,w:330}） ----------
const inn=s=>String(s||'').replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
function bubbleTub(u,T,full,hero){const x=T.x,y=T.y,w=T.w,h=86;const L=x-w/2,R=x+w/2;
 let d=`<defs><linearGradient id="${u}bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD8E6"/><stop offset="1" stop-color="#FFB8D0"/></linearGradient></defs>`;
 d+=`<path d="M${L+4} ${y+8} H${R-4} Q${R-10} ${y+h-6} ${R-50} ${y+h+4} H${L+50} Q${L+10} ${y+h-6} ${L+4} ${y+8}Z" fill="url(#${u}bt)"/>`;
 d+=`<rect x="${L-6}" y="${y-2}" width="${w+12}" height="18" rx="9" fill="#FFFFFF"/>`+[[L+60,y+46,9],[x,y+40,7],[R-70,y+52,8],[L+110,y+66,6],[R-120,y+64,6]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="#FFFFFF" opacity=".75"/>`).join('');
 d+=`<path d="M${x-14} ${y+58} C${x-34} ${y+44} ${x-20} ${y+30} ${x} ${y+42} C${x+20} ${y+30} ${x+34} ${y+44} ${x+14} ${y+58} L${x} ${y+70}Z" fill="#FFFFFF" opacity=".9"/>`;
 // 浴缸上面堆滿彩色泡泡
 const cs=['#FFFFFF','#E8F6FF','#FFF0F6','#F2ECFF','#FFFBE0'];let b='';for(let i=0;i<22;i++){const t=i/21,bx=L+18+t*(w-36),by=hero?y-1-(i%3)*5:y-6-Math.sin(t*Math.PI)*18-(i%3)*7;b+=`<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${(hero?8+(i*7)%5:9+(i*7)%9).toFixed(1)}" fill="${cs[i%5]}" stroke="#B8E0F2" stroke-width=".8"/>`}
 return `<g class="h32bt" data-k="bath32_tub">${(full?b:'')+d}</g>`}
// 泡泡大浴缸：買到就一直看得到（放水前只有粉紅浴缸，水滿了才堆滿泡泡）
window.__H32tubF=function(o,u,GEO,fm,T){if(!o)return '';T=T||(GEO&&GEO.tub)||{x:250,y:250,w:330};try{if(has32('bath32_tub'))return bubbleTub(u+'h32',T,!!o.floats,!!o.hero)}catch(e){console.log('h32 bath32_tub',e)}return ''};
// 牆上：小鴨架在窗戶和主角頭上中間；洗髮精上面多一塊小層板放牙刷架、沙漏（畫在主角和水龍頭後面）。刷牙的洗手台上只放沙漏（牙刷架放這裡會跟「選自己的牙刷」搞混）
window.__H32wall=function(o,u,kind){let d='';try{const A=window.ART32;if(!A||!A.item)return '';
 const put=(id,x,y,w,noSh)=>{let s=A.item(id);if(!s)return '';s=inn(s);if(noSh)s=s.replace(/<ellipse[^>]*fill="#3A2A5A"[^>]*\/>/,'');return `<g class="h32bt" data-k="${id}"><svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100" overflow="visible">${s}</svg></g>`};
 if(kind==='sink'){if(has32('sand32'))d+=put('sand32',304,190,42);return d}
 if(has32('bath32_duck'))d+=put('bath32_duck',122,5,92,true);
 const rk=has32('brushrack32'),sd=has32('sand32');if(rk||sd){d+=`<rect x="404" y="66" width="88" height="7" rx="3.5" fill="#E8D8F8"/><rect x="414" y="73" width="6" height="7" rx="2" fill="#D8C8F0"/><rect x="476" y="73" width="6" height="7" rx="2" fill="#D8C8F0"/>`;
  if(rk)d+=put('brushrack32',402,8,68,true);if(sd)d+=put('sand32',452,24,48,true)}}catch(e){console.log('h32 wall',e)}return d};
/* ---------- 第十二季商店（A32 的 window.SHOP12；id 照 dev/a32.txt）：做好的東西打開上架，沒有寶石購買畫面的地方放「換換看」小格子 ---------- */
const OK32=['clip32','b_badge32','mask32','carrot32','brushrack32','sand32','bath32_tub','bath32_duck'];
window.SHOP12OK=window.SHOP12OK||{};OK32.forEach(id=>{window.SHOP12OK[id]=()=>true});
const SH=()=>window.SHOP12;
const inS=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const canBuy=id=>{try{const X=SH();return !!X&&X.open(id)&&X.ready(id)&&!X.has(id)}catch(e){return false}};
const costArt=it=>{let g='';try{g=it.unit==='big'?(window.BIG31&&BIG31.art?BIG31.art(18):''):gem('#7FD8FF')}catch(e){}return `<span class="h32cg">${g}</span><b>×${it.cost}</b>`};
// 換換看小格子：東西的圖淡淡的＋要幾顆寶石；點了打開 A32 的「要用幾顆寶石換○○嗎？」
window.__h32tile=function(id,onDone){try{const X=SH();if(!X||!canBuy(id))return null;const it=X.item(id);const A=window.ART32;const art=A&&A.item?A.item(id):'';
 const b=document.createElement('button');b.type='button';b.className='h32tile';b.dataset.id32=id;b.setAttribute('aria-label',(it.name||'')+'（用寶石換）');
 b.innerHTML=`<span class="h32ta">${art}</span><span class="h32tc">${costArt(it)}</span>`;
 b.onclick=e=>{e.stopPropagation();try{sfx('pop')}catch(_){}X.buy(id,{host:document.getElementById('screen')||undefined,onDone:()=>{try{if(X.has(id)&&typeof onDone==='function')onDone()}catch(_){}}})};return b}catch(e){console.log('h32 tile',e);return null}};
const tiles=(ids,host,cls,again,before)=>{try{if(!host||host.querySelector('.'+cls))return;const bs=ids.map(id=>window.__h32tile(id,again)).filter(Boolean);if(!bs.length)return;
 const w=document.createElement('div');w.className='h32tiles '+cls;bs.forEach(x=>w.appendChild(x));if(before&&before.parentNode===host)host.insertBefore(w,before);else host.appendChild(w)}catch(e){console.log('h32 tiles',e)}};
// 浴室：開始卡下面多一排（牙刷架、刷牙小沙漏、泡泡大浴缸、浴室小鴨架）
{const _b=SCREENS.bath24;if(typeof _b==='function'&&!_b.__h32){const nb=function(){const r=_b.apply(this,arguments);setTimeout(()=>{try{if(S.screen!=='bath24')return;const mc=document.querySelector('.bt24mc');tiles(['brushrack32','sand32','bath32_tub','bath32_duck'],mc,'h32bshop',()=>SCREENS.bath24(),mc&&mc.querySelector('.bt24row2'))}catch(e){}},0);return r};nb.__h32=1;SCREENS.bath24=nb}}
// 農場：紅蘿蔔種子（換到了就出現在種子裡；4 個長大階段＝ART32.farm 0～3，last 3）
const FMK='carrot32';
const fmSync32=()=>{try{const F=V2.farm||{};const used=[...(F.sill||[]),F.cur&&F.cur.s,F.cur2&&F.cur2.s].includes(FMK);if((has32(FMK)||used)&&typeof FM_SEEDS!=='undefined'&&!FM_SEEDS[FMK])FM_SEEDS[FMK]={n:'紅蘿蔔',last:3}}catch(e){}};
try{const _fp=fmPlant;fmPlant=function(s,st){if(s===FMK){try{const A=window.ART32;const v=A&&A.farm?A.farm(FMK,Math.max(0,Math.min(3,st|0))):'';if(v)return `<g transform="translate(10 21)">${inS(v)}</g>`}catch(e){}}return _fp.apply(this,arguments)}}catch(e){console.log('h32 fmPlant',e)}
window.__fmMini32=k=>{if(k!==FMK)return '';try{const A=window.ART32;const v=A&&A.farm?A.farm(FMK,3):'';return v?`<g transform="translate(-24 -26) scale(.48)">${inS(v)}</g>`:''}catch(e){return ''}};
fmSync32();
{const _f=SCREENS.farm;if(typeof _f==='function'&&!_f.__h32){const nf=function(){fmSync32();const r=_f.apply(this,arguments);setTimeout(()=>{try{if(S.screen!=='farm')return;tiles([FMK],document.querySelector('.fmscene'),'h32fshop',()=>{fmSync32();SCREENS.farm()})}catch(e){}},0);return r};nf.__h32=1;SCREENS.farm=nf}}
// 房間：B32 的格子 h32「小博士玩具」（小綿羊抱枕 pillow32、五感猜猜箱 guess32；兩個都換到可以選「兩個都放」）。A32 換到時記成 h32:id。
const RS32='h32',RN32='小博士玩具',BOTH32='h32both',BOTHN32='小綿羊抱枕和猜猜箱';
try{if(typeof ROOMITEMS!=='undefined'&&!ROOMITEMS[RS32])ROOMITEMS[RS32]=[['none','空空的角落',0]]}catch(e){}
const rOwn32=k=>{try{return (S.roomOwned||[]).includes(RS32+':'+k)}catch(e){return false}};
const h32opts=()=>{try{const R=ROOMITEMS[RS32];if(!R)return;const i=R.findIndex(x=>x[0]===BOTH32);if(rOwn32('pillow32')&&rOwn32('guess32')){if(i<0)R.push([BOTH32,BOTHN32,0])}else if(i>=0)R.splice(i,1)}catch(e){}};
const tabOn32=()=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${RS32}"][aria-selected="true"]`)}catch(e){return false}};
const val32=()=>{try{if(tabOn32()){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}try{return roomGet(RS32)}catch(e){return 'none'}};
try{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=val32();const add=id=>{const s=window.S66&&S66.roomPlace?S66.roomPlace(id):'';if(s)R.bg=(R.bg||'')+s};
 if(v==='pillow32'||v===BOTH32)add('pillow32');if(v==='guess32'||v===BOTH32)add('guess32')}catch(e){console.log('h32 room',e)}return R}}catch(e){console.log('h32 roomSVG',e)}
const XS32='xmlns="http://www.w3.org/2000/svg"';
const thumb32=v=>{try{const T1=id=>window.S66&&S66.roomThumb?S66.roomThumb(id):'';if(v===BOTH32)return `<svg ${XS32} viewBox="0 0 200 100"><svg x="0" y="0" width="100" height="100" viewBox="0 0 100 100">${inS(T1('pillow32'))}</svg><svg x="100" y="0" width="100" height="100" viewBox="0 0 100 100">${inS(T1('guess32'))}</svg></svg>`;
 if(v==='pillow32'||v==='guess32')return T1(v);return `<svg ${XS32} viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF4E8"/><rect x="22" y="30" width="56" height="40" rx="8" fill="none" stroke="#E8C8A8" stroke-width="3" stroke-dasharray="4 6"/></svg>`}catch(e){return ''}};
{const _rm=SCREENS.room;if(typeof _rm==='function'&&!_rm.__h32){const nr=function(sel){
  try{const X=SH();if(X)X.sync()}catch(e){}h32opts();
  try{const want=!!(ROOMITEMS[RS32]&&ROOMITEMS[RS32].length>1);const k=ROOMSLOTS.findIndex(x=>x[0]===RS32);if(want&&k<0)ROOMSLOTS.push([RS32,RN32]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===RS32)sel='bed'}catch(e){}
  const r=_rm.call(this,sel);
  try{const tab=document.querySelector(`.tab[data-s="${RS32}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)ti.innerHTML=`<span class="h32tn">${thumb32(roomGet(RS32))}</span>`}
   if(sel===RS32)document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)th.innerHTML=`<span class="h32tn">${thumb32(v)}</span>`;else if(!b.querySelector('.h32tn'))b.insertAdjacentHTML('afterbegin',`<span class="h32tn h32sm">${thumb32(v)}</span>`)})}catch(e){console.log('h32 room thumb',e)}
  return r};nr.__h32=1;SCREENS.room=nr}}
const css=document.createElement('style');css.id='h32css';css.textContent=`
.h32spk path{animation:h32spk 1s ease-out forwards;transform-box:fill-box;transform-origin:50% 50%}@keyframes h32spk{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
.h32pop{animation:h32pop 4s ease-out forwards}@keyframes h32pop{0%{opacity:0;transform:translateY(16px)}15%,80%{opacity:1;transform:translateY(0)}100%{opacity:0}}
.h32squish{animation:h32squish .6s ease-out;transform-box:fill-box;transform-origin:50% 100%}@keyframes h32squish{0%,100%{transform:rotate(0)}30%{transform:rotate(-6deg)}65%{transform:rotate(5deg)}}
.h32hop{animation:h32hop .42s ease-out 2;transform-box:fill-box}@keyframes h32hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-10px)}}
.h32flip{animation:h32flip 1.2s ease-in-out;transform-box:fill-box;transform-origin:50% 50%}@keyframes h32flip{0%{transform:rotate(0)}100%{transform:rotate(180deg)}}
.h32bb circle{animation:h32bb 1.4s ease-out forwards}@keyframes h32bb{0%{opacity:0;transform:translateY(0)}20%{opacity:.9}100%{opacity:0;transform:translateY(-70px)}}
.h32glow{pointer-events:none}
.h32tiles{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:8px 0 2px}
.h32tile{display:flex;flex-direction:column;align-items:center;gap:2px;border:3px dashed #C8B8E8;border-radius:18px;background:rgba(255,255,255,.82);padding:6px 8px;min-width:76px;min-height:76px;cursor:pointer}
.h32tile .h32ta{width:58px;height:58px;opacity:.6;display:block}.h32tile .h32ta svg{width:100%;height:100%;display:block}
.h32tile .h32tc{display:flex;align-items:center;gap:3px;font:700 18px var(--latin,sans-serif);color:#3A7AE0}.h32tile .h32cg{display:inline-block;width:22px;height:22px}.h32tile .h32cg svg{width:100%;height:100%}
.h32fshop{position:absolute;left:2%;top:16%;z-index:6;margin:0}
@media (orientation:landscape) and (max-height:500px){/* 手機橫放：格子縮小放卡片右上角，「開始！」才不會被推到畫面外 */
 .bt24mc:has(>.h32bshop){position:relative}.h32bshop{position:absolute;right:12px;top:6px;margin:0;gap:6px;flex-wrap:nowrap}
 .h32bshop .h32tile{flex-direction:row;gap:4px;min-width:84px;min-height:48px;padding:1px 6px;border-width:2px;border-radius:14px}.h32bshop .h32ta{width:36px;height:36px;opacity:.75}.h32bshop .h32tc{font-size:16px;gap:1px}.h32bshop .h32cg{width:18px;height:18px}}
@media (max-width:699px),(max-height:699px){/* 寵物小屋那排在手機是橫捲、右邊淡出：格子跟寵物一樣高，右邊留空才捲得出來 */
 .h32tile.p32tile{flex:0 0 auto;box-sizing:border-box;width:72px;min-width:72px;height:64px;min-height:64px;padding:1px 4px;gap:0;border-width:2px;margin-right:60px}.p32tile .h32ta{width:36px;height:36px}.p32tile .h32tc{font-size:16px;line-height:20px}.p32tile .h32cg{width:18px;height:18px}}
@media (orientation:portrait) and (max-width:540px){.h32tile.p32tile{width:64px;min-width:64px;padding:1px 2px;margin:0}}
.h32tn{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.h32tn svg{width:100%;height:100%;display:block}.h32tn.h32sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
@media (prefers-reduced-motion:reduce){.h32spk path,.h32pop,.h32squish,.h32hop,.h32flip,.h32bb circle{animation:none}}
body.lite .h32spk path,body.lite .h32squish,body.lite .h32hop,body.lite .h32flip,body.lite .h32bb circle{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n32h_home',e)}}).toString()+')()')})();
