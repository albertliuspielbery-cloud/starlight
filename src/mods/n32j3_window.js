/* ================= 3.2 房間窗外換風景（n32j3_window.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 「點窗戶換窗外風景」base 的 m99zx9（2026-11-13）已經有了：點窗戶 → 選風景（第一格「現在的天空」，去過的章節一章一格）→ 窗外換成那一章的場景，存 V2['win9_'+主角]。
 * 3.2 這個檔加強（配合 patches/9zzh_d32.py 在 m99zx9 留的掛鉤，沒有掛鉤就照原本）：
 *  1. 第 1～11 章用升級後的白天版（RD40BG['d27_章']，C32；跟闖關畫面一樣），其他章照原本呼叫現有場景函式 CHBG（C32 升級場景後自動變好看，這裡不複製場景）。
 *  2. 選風景畫面一季一排、可以左右滑；縮圖只畫看得到的那幾張（patch 的 IntersectionObserver）。
 *  3. 窗戶裡有會動的：白天兩朵雲慢慢飄、隔一陣子飛過一隻小鳥；選了夜空的地方（太空、月亮、天文台…）改成星星一閃一閃。晚上時段不放。減少動態／流暢模式不放。
 *  4. 選好以後自動打開窗簾、念「換好了！」（HM32_win_done）。不用寶石。台詞 lines/HM32_home.tsv。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!SCREENS.room)return;
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const HW={HM32_win_done:'換好了！'};
// 1. 第 1～11 章白天版
// C32 升級後的白天版＝RD40BG['d27_章']（dev/c32.txt）；沒有才退回 2.7 的 A27BG。第 1～11、15、25 章用白天版；其他章回傳 null，照舊 CHBG[key]（已經是升級版）
window.__hm32scene=function(k,c){try{if((c>=0&&c<=10)||c===14||c===24){const R=(typeof RD40BG!=='undefined'&&RD40BG)||window.RD40BG;const f=R&&R['d27_'+(c+1)];
 // 第 15 章：C32 把夜景版 CHBG.school15 也加了光，2.7 的白天版是「第一個漸層＝天空」去換色，會換錯（天空變綠）。先用沒加光的夜景做好白天底圖（A27BG 會記住這個大小），再交給 d27_15 升級。C32 修好以後這段不影響
 if(c===14&&typeof f==='function'&&window.A27BG&&window.SCN31)return (W,H)=>{const o=SCN31.on;try{SCN31.on=false;A27BG[15](W,H)}catch(e){}finally{SCN31.on=o}return f(W,H)};
 if(typeof f==='function')return f;if(window.A27BG&&typeof A27BG[c+1]==='function')return A27BG[c+1]}}catch(e){}return null};
// 2. 一季一排（季：第 1～15 章、之後每 5 章一季）
const CN=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
const seaOf=c=>c<15?1:Math.floor((c-15)/5)+2;           // c＝0 起算的章
// 只放戶外的風景（主對話 12/22：室內的章節看起來像窗外是另一間房間）
const INDOOR=new Set(['hall','museum','festival19','market','lab','digsite','home31','stationery32','kitchen33','party34','safety39','metro41','library42','clinic43','museum45','fire46','police47','home50','map52','music61','rehearsal62','theater64','check66','gym67','snack68','bath69','night70','class71','block72','shelf74']);
window.__hm32indoor=k=>INDOOR.has(k);
const SKYIC='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="40" cy="24" r="13" fill="#FFD84A"/><circle cx="36" cy="20" r="4" fill="#fff" opacity=".6"/><path d="M8 50 Q2 50 4 42 Q8 34 16 37 Q18 26 30 28 Q38 24 43 33 Q56 32 56 43 Q56 50 50 50Z" fill="#fff"/></svg>';
window.__hm32rows=function(tile,P){try{P=P.filter(p=>!INDOOR.has(p.k));const by={};P.forEach(p=>{const s=seaOf(p.c);(by[s]=by[s]||[]).push(p)});
  const done=i=>{try{return window.__WIN9?__WIN9.doneCh(i):i<(S.chDone||0)}catch(e){return false}};
  const ss=Object.keys(by).map(Number).sort((a,b)=>a-b);let top=0;ss.forEach(s=>{if(by[s].some(p=>done(p.c)))top=s});
  // 縮圖還沒畫好之前：先放那一章的大地圖圓章（WORLD[章].ic），畫好了才蓋上風景（主對話 12/22）
  const t0=tile;tile=p=>{const h=t0(p);if(!p)return h.replace('<span class="win9th">',`<span class="win9th hm32th" style="--c1:#8FD0FF;--c2:#DDF1FF"><i class="hm32med" aria-hidden="true">${SKYIC}</i>`);if(!done(p.c))return h;let ic='';try{const w=WORLD[p.c];ic=w&&w.ic?w.ic():''}catch(e){}const c=(()=>{try{return WORLD[p.c].c||[]}catch(e){return []}})();
   return ic?h.replace('<span class="win9th">',`<span class="win9th hm32th" style="--c1:${c[0]||'#8AB8F0'};--c2:${c[1]||'#4A6AB0'}"><i class="hm32med" aria-hidden="true">${ic}</i>`):h};
  // 最近去過的季排最上面（閒的時候先畫好的就是這幾張）；下一季還沒去過的放最後
  const row=(lab,html)=>`<div class="hm32sea"><b class="hm32sl">${lab}</b><div class="hm32row">${html}</div></div>`;
  return row('現在的天空',tile(null))+ss.filter(s=>s<=top).reverse().concat(ss.filter(s=>s===top+1)).map(s=>row('第'+(CN[s]||s)+'季',by[s].map(tile).join(''))).join('')}catch(e){console.log('hm32 rows',e);return ''}};
// 4. 選好了
window.__hm32winDone=function(k){try{
 // 窗簾拉上的時候選了風景：自動打開窗簾，馬上看到換好的樣子
 if(RM.closed){RM.closed=false;const sc=document.querySelector('.rscene2');if(sc)rmApply(sc)}
 setTimeout(()=>{if(S.screen==='room'){try{say([HW.HM32_win_done])}catch(e){}life(true)}},950)}catch(e){}};
// 3. 窗戶裡會動的雲、小鳥、星星（玻璃中間那塊，不蓋窗簾；拉上窗簾時窗簾那層本來就在上面）
const NIGHTK=/space|moon|observatory|night|star|polar30|spacebase/;
const cloud=o=>`<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M14 44 Q2 44 4 34 Q6 24 18 26 Q20 10 38 12 Q48 2 62 10 Q78 4 86 18 Q104 14 108 30 Q118 34 112 44Z" fill="#FFFFFF" opacity="${o}"/></svg>`;
const bird=`<svg viewBox="0 0 40 20" aria-hidden="true"><path d="M2 10 Q10 2 20 10 Q30 2 38 10 Q30 6 20 13 Q10 6 2 10Z" fill="#5A5A78"/></svg>`;
function slot(){try{return typeof rtSlot==='function'?rtSlot():''}catch(e){return ''}}
function life(force){try{const sc=document.querySelector('.rscene2');if(!sc||S.screen!=='room')return;let L=sc.querySelector(':scope>.hm32life');
 // 選了窗外風景：節日佈置的「窗戶」那一件（例如聖誕節下雪的窗戶）先不畫，才看得到她選的風景；選回「現在的天空」就照原本
 sc.classList.toggle('hm32scn',!!(window.__WIN9&&__WIN9.cur()));
 const k=(window.__WIN9&&__WIN9.cur())||'';const nt=['night','late'].includes(slot());
 // 晚上：選了風景就在窗戶右上角放彎彎的月亮和幾顆星星（風景還是看得到顏色）；沒選風景照原本的夜空
 if(calm()&&!nt||nt&&!k){if(L)L.remove();return}
 const mode=nt?(NIGHTK.test(k)?'star':'moon'):NIGHTK.test(k)?'star':'day';
 if(L&&!force&&L.dataset.m===mode)return;if(L)L.remove();
 L=document.createElement('div');L.className='hm32life';L.dataset.m=mode;L.setAttribute('aria-hidden','true');
 L.innerHTML=mode==='moon'?`<i class="hm32mn"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#FFF6C8" opacity=".3"/><path d="M25 6 A15 15 0 1 0 34 27 A12.5 12.5 0 0 1 25 6Z" fill="#FFF0A8"/></svg></i>`+[[16,14],[40,24],[58,10]].map(([x,y],i)=>`<i class="hm32st" style="left:${x}%;top:${y}%;--d:${(1.8+i*.5).toFixed(1)}s"></i>`).join(''):mode==='star'?[[18,30],[52,18],[78,44],[34,62],[66,70]].map(([x,y],i)=>`<i class="hm32st" style="left:${x}%;top:${y}%;--d:${(1.6+i*.4).toFixed(1)}s"></i>`).join('')
  :`<i class="hm32cl a" style="--d:46s;--dl:-8s;top:6%">${cloud(.9)}</i><i class="hm32cl b" style="--d:64s;--dl:-40s;top:34%">${cloud(.75)}</i><i class="hm32bd">${bird}</i>`;
 const bg=sc.querySelector(':scope>svg.bg');if(bg&&bg.nextSibling)sc.insertBefore(L,bg.nextSibling);else sc.appendChild(L)}catch(e){console.log('hm32 life',e)}}
try{if(typeof rmEnhance==='function'){const _re=rmEnhance;rmEnhance=function(){const r=_re.apply(this,arguments);try{setTimeout(()=>life(false),60)}catch(e){}return r}}}catch(e){console.log('hm32 rmEnhance',e)}
{const _rm=SCREENS.room;SCREENS.room=function(){const r=_rm.apply(this,arguments);setTimeout(()=>life(true),120);warm();return r}}
// 在「我的家」的地圖上就先慢慢畫，走進房間時縮圖已經好了
if(typeof SCREENS.home29==='function'){const _h=SCREENS.home29;SCREENS.home29=function(){const r=_h.apply(this,arguments);try{if(!calm())warm()}catch(e){}return r}}
// 進房間閒著的時候：先畫她最近幾章的縮圖（一次一張、離開房間就停；已經畫過的從裝置拿，不重畫）
let wT=0;function warm(){clearTimeout(wT);wT=setTimeout(async()=>{try{const W9=window.__WIN9;if(!W9||!W9.ensure)return;const c=W9.cur();
  const L=W9.places().filter(p=>W9.doneCh(p.c)&&!INDOOR.has(p.k)).sort((a,b)=>b.c-a.c).slice(0,14).map(p=>p.k);if(c&&!L.includes(c))L.unshift(c);
  const idle=()=>new Promise(r=>{try{window.requestIdleCallback?requestIdleCallback(()=>r(),{timeout:2500}):setTimeout(r,400)}catch(e){setTimeout(r,400)}});
  for(const k of L){await idle();if(S.screen!=='room'&&S.screen!=='home29')return;while(document.querySelector('.win9card'))await new Promise(r=>setTimeout(r,600));   // 選風景的時候讓看得到的先畫
   await W9.ensure('t',k);await new Promise(r=>setTimeout(r,120))}}catch(e){console.log('hm32 warm',e)}},1500)}
const css=document.createElement('style');css.id='n32j3-window';css.textContent=`
.rscene2.hm32scn>svg.fs9l .fs9-win{display:none}
.win9g.hm32g{display:flex;flex-direction:column;gap:6px}
.hm32th .hm32med{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at 50% 38%,rgba(255,255,255,.45),rgba(255,255,255,0) 62%),linear-gradient(180deg,var(--c1),var(--c2));transition:opacity .25s}
.win9card .win9th .hm32med svg{width:62%;height:auto;max-height:78%;opacity:1;object-fit:contain}
.win9t.ready .hm32med{opacity:0}.win9card .win9th.hm32th img{position:relative}
.hm32sea{display:flex;flex-direction:column;gap:2px;min-width:0}
.hm32sl{font-weight:400;font-size:16px;color:#FFE7B0;padding-left:4px}
.hm32row{display:flex;gap:8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;padding:2px 2px 8px}
.win9card .hm32row .win9t{flex:0 0 118px;scroll-snap-align:start}
@media (max-width:600px),(max-height:500px){.win9card .hm32row .win9t{flex-basis:98px}.hm32sl{font-size:15px}}
/* 選風景的時候，後面的房間先停下來，縮圖畫得比較快 */
body:has(.win9card) .rscene2,body:has(.win9card) .rscene2 *{animation-play-state:paused!important}
/* 只在兩片窗簾中間、窗框直條的兩邊（雲不會蓋到窗簾和窗框）；兩邊淡淡地進出 */
.rscene2>.hm32life{position:absolute;left:71.3%;top:15.2%;width:14%;height:21%;overflow:hidden;pointer-events:none;z-index:1;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 9%,#000 50%,transparent 50.5%,transparent 55.5%,#000 56%,#000 91%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 9%,#000 50%,transparent 50.5%,transparent 55.5%,#000 56%,#000 91%,transparent 100%)}
/* 晚上房間會蓋一層暗暗的色調：選了風景的時候，窗戶那一塊不蓋（邊邊淡淡地接起來），風景才看得到顏色 */
.rscene2.hm32scn>.rttint{-webkit-mask-image:radial-gradient(ellipse 9.4% 21% at 78.6% 31%,transparent 0,transparent 72%,#000 100%);mask-image:radial-gradient(ellipse 9.4% 21% at 78.6% 31%,transparent 0,transparent 72%,#000 100%)}
.hm32life .hm32cl{position:absolute;left:0;width:42%;animation:hm32cl var(--d) linear infinite;animation-delay:var(--dl)}
.hm32life .hm32cl svg{width:100%;height:auto;display:block}
@keyframes hm32cl{from{transform:translateX(-110%)}to{transform:translateX(260%)}}
.hm32life .hm32bd{position:absolute;left:0;top:40%;width:14%;opacity:0;animation:hm32bd 13s linear infinite 3s}
.hm32life .hm32bd svg{width:100%;height:auto;display:block}
@keyframes hm32bd{0%{transform:translate(-120%,0);opacity:1}22%{transform:translate(760%,-60%);opacity:1}23%,100%{opacity:0;transform:translate(760%,-60%)}}
.hm32life .hm32mn{position:absolute;right:7%;top:5%;width:23%}.hm32life .hm32mn svg{width:100%;height:auto;display:block}
.hm32life .hm32st{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:#FFF6C8;box-shadow:0 0 6px #FFF3B0;animation:hm32tw var(--d) ease-in-out infinite}
@keyframes hm32tw{0%,100%{opacity:.2}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.rscene2>.hm32life:not([data-m="moon"]){display:none}.hm32life .hm32st{animation:none!important;opacity:.9}}
body.lite .rscene2>.hm32life:not([data-m="moon"]){display:none}body.lite .hm32life .hm32st{animation:none!important;opacity:.9}`;document.head.appendChild(css);
window.__HM32W={life,HW,seaOf};
}catch(e){console.log('n32j3_window',e)}}).toString()+')()')})();
