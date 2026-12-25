/* ================= 3.3 第十三季能換的東西（n34a4_shop13.js）—— 2026-12-24 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 資料：dev/s13_shop.py 的 SHOP13（id、名字、種類、寶石或大寶石、顆數、上架章節、王子版 id），台詞 SH33_（lines/SH33_shop.tsv）。做法和規則同 3.2 的 n32c3_shop12.js：
 *   每章破關後上架那一章的東西；畫面只寫幾顆寶石／幾顆大寶石，不出現價格；做好了（有圖、有地方放、有玩法）才上架：window.SHOP13OK[id]()（B33、C33 登記）。
 *   大寶石 → BIG31.SHOP（grp 's13'，寶石袋「第十三季」那一排）；穿的放進換裝間 ITEMS、房間的放進 ROOMITEMS.h33；農場、寵物小屋、浴室的小格子叫 SHOP13.buy(id)。
 *   換到大寶石的東西時會呼叫 window.SHOP33GIVE[id]()（有登記才叫）。寵物遊戲室 play33 是 B33 的 n34b5 自己登記，這裡沒有。
 * 城堡花園 tower33_garden：積木塔的新場地，換到以後選單右上角可以選（n34a3_tower.js 的 owns()）。
 * window.SHOP13={list(),item(id),open(id),ready(id),has(id),buy(id,{onDone}),sync(),artOf(id)}；買到的記在 S.owned（穿的）、S.roomOwned（房間 h33:id）、BIG31（大寶石）或 V2.shop13（其他）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(!window.__s13on)return;const X=window.__s13data||{};const L=X.SHOP13||[];const SH=Object.assign({},(window.__s12data||{}).SH32||{},X.SH33||{});if(!L.length)return;
const T=k=>SH[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{hush()}catch(e){}try{return say((Array.isArray(p)?p:[p]).filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv=()=>{try{save()}catch(e){}try{save2()}catch(e){}try{renderBar()}catch(e){}};
let gK=0;const gid=()=>'s33s'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const B=()=>window.BIG31;
const BOY=()=>{try{return !!ISBOY}catch(e){return false}};
const ITEMOF=id=>L.find(x=>x.id===id||x.bid===id);
const idFor=it=>BOY()&&it.bid?it.bid:it.id;
const nameFor=it=>BOY()&&it.bid?it.bname:it.name;
window.SHOP13OK=window.SHOP13OK||{};window.SHOP33GIVE=window.SHOP33GIVE||{};
const call=(f,...a)=>{try{const A=window.ART33;if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>40)return String(s)}}catch(e){}return ''};
const okFn=id=>{try{const f=window.SHOP13OK[id];return typeof f==='function'?!!f():!!f}catch(e){return false}};
// 房間：B33 的格子 h33（ART33.ROOMSLOT33；圖、互動、兩個都放的選項是 n34b3_home）
const RSLOT=id=>{try{const m=window.ART33&&ART33.ROOMSLOT33;if(m&&m[id])return m[id]}catch(e){}return 'h33'};

/* ---------- 有沒有做好、上架了沒 ---------- */
function ready(id){const it=ITEMOF(id);if(!it)return false;if(okFn(it.id)||(it.bid&&okFn(it.bid)))return true;
 try{switch(it.kind){
  case 'game':return it.id==='tower33_garden'&&typeof SCREENS.tower33==='function'&&!!(window.C34KIT&&C34KIT.garden);
  case 'dress':{const k=idFor(it);return BOY()?!!(typeof BFIT!=='undefined'&&BFIT[k]):!!(typeof DRESS!=='undefined'&&DRESS[k])}
  case 'room':return !!call('roomPlace',it.id);
  default:return false}}catch(e){return false}}
const open=id=>{const it=ITEMOF(id);return !!it&&(S.chDone|0)>=it.ch};
function has(id){const it=ITEMOF(id);if(!it)return false;const k=idFor(it);
 try{if(it.unit==='big')return !!(B()&&B().has(it.id));
  if(['dress','clip','head'].includes(it.kind))return (S.owned||[]).includes(k);
  if(it.kind==='room')return (S.roomOwned||[]).includes(RSLOT(it.id)+':'+it.id);
  const o=V2.shop13;return !!(o&&o[it.id])}catch(e){return false}}

/* ---------- 圖（B33 的 ART33.item(id)；沒有就用簡單的星星） ---------- */
const W100=s=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="92" rx="34" ry="4.5" fill="#3A2A5A" opacity=".14"/>${s}</svg>`;
const FB={
 generic:()=>W100(`<rect x="20" y="22" width="60" height="58" rx="16" fill="#BFEFE4"/><path d="M50 34 L54 46 L66 46 L56 54 L60 66 L50 58 L40 66 L44 54 L34 46 L46 46Z" fill="#FFFFFF"/>`)};
const artOf=id=>call('item',id)||(FB[id]||FB.generic)();

/* ---------- 大寶石：登記到 BIG31.SHOP（上架章節到了、做好了才登記） ---------- */
function regBig(){const b=B();if(!b||!b.SHOP)return false;
 L.filter(it=>it.unit==='big').forEach(it=>{const on=open(it.id)&&ready(it.id);
  if(!on){if(b.SHOP[it.id]&&b.SHOP[it.id].s13&&!b.has(it.id))delete b.SHOP[it.id];return}
  if(b.SHOP[it.id])return;
  b.SHOP[it.id]={id:it.id,grp:'s13',cost:it.cost,name:it.name,kind:it.kind,s13:1,need:T('SH33_need_'+it.id),ask:T('SH33_ask_'+it.id),yay:T('SH33_yay_'+it.id),has:T('SH32_has'),
   art:()=>artOf(it.id),owned:()=>b.has(it.id),give:()=>{b.own(it.id);try{const f=window.SHOP33GIVE[it.id];if(typeof f==='function')f()}catch(e){console.log('shop13 give',it.id,e)}}}});
 return true}

/* ---------- 寶石：穿的放進換裝間、房間的放進房間（用原本的寶石購買流程） ---------- */
function regGem(){try{
 L.filter(it=>it.unit==='gem').forEach(it=>{const on=open(it.id)&&ready(it.id);
  if(['dress','clip','head'].includes(it.kind)){[[it.id,it.name],[it.bid,it.bname]].forEach(([k,n])=>{if(!k)return;if(it.bid&&(BOY()?k===it.id:k===it.bid))return;const i=ITEMS.findIndex(x=>x.id===k);
    if(on&&i<0){ITEMS.push({id:k,slot:it.kind,name:n,price:it.cost,s13shop:1});ITEM[k]=ITEMS[ITEMS.length-1]}
    else if(!on&&i>=0&&ITEMS[i].s13shop&&!(S.owned||[]).includes(k)){ITEMS.splice(i,1);delete ITEM[k]}})}
  else if(it.kind==='room'){const sl=RSLOT(it.id);const R=ROOMITEMS[sl];if(!R)return;const i=R.findIndex(x=>x[0]===it.id);
   if(on&&i<0)R.push([it.id,it.name,it.cost]);else if(!on&&i>=0&&!has(it.id))R.splice(i,1)}})}catch(e){console.log('shop13 gem',e)}}
function sync(){regBig();regGem()}
// 寵物小屋、浴室、農場的「換換看」格子是 B33 的 n34b2／n34b3，點了走 SHOP13.buy
setTimeout(sync,0);setTimeout(sync,20);
{const b=B();if(b&&typeof b.openBag==='function'&&!b.openBag.__s13b){const _ob=b.openBag;b.openBag=function(){try{sync()}catch(e){}const r=_ob.apply(this,arguments);return r};b.openBag.__s13b=1}}
['wardrobe','room','chend','park','tower33','bath24','chef5','craft23'].forEach(k=>{try{const f=SCREENS[k];if(typeof f==='function'&&!f.__s13shop){const nf=function(){try{sync()}catch(e){}return f.apply(this,arguments)};nf.__s13shop=1;SCREENS[k]=nf}}catch(e){}});

/* ---------- 寶石購買（農場種子、寵物小屋玩具、浴室小東西：做那個畫面的人呼叫 SHOP12.buy） ---------- */
function give(it){const k=idFor(it);
 if(['dress','clip','head'].includes(it.kind)){S.owned=S.owned||[];if(!S.owned.includes(k))S.owned.push(k)}
 else if(it.kind==='room'){S.roomOwned=S.roomOwned||[];const rk=RSLOT(it.id)+':'+it.id;if(!S.roomOwned.includes(rk))S.roomOwned.push(rk)}
 else{V2.shop13=Object.assign({},V2.shop13||{},{[it.id]:1})}
 try{const f=window.SHOP33GIVE[it.id];if(typeof f==='function')f()}catch(e){console.log('shop13 give',it.id,e)}}
function buy(id,opt){const it=ITEMOF(id);const done=()=>{try{opt&&opt.onDone&&opt.onDone()}catch(e){}};if(!it)return done();
 if(it.unit==='big'){regBig();if(B()&&B().SHOP[it.id])return B().buy(it.id,opt);return done()}
 if(has(id)){sayR([T('SH32_has')]);return done()}
 const host=(opt&&opt.host)||screen;const nm=nameFor(it),k=idFor(it);const gemI=(()=>{try{return gem('#7FD8FF')}catch(e){return ''}})();
 if((S.wallet|0)<it.cost){const o=overlay(host,`<div class="card s33c"><div class="s33pic">${artOf(k)}</div><p class="s33cost"><span>${gemI}</span><b>×${it.cost}</b></p><button class="btn s33ok">${esc(T('SH32_ok'))}</button></div>`);
  sayR([T('SH33_need_'+k)]);$('.s33ok',o).onclick=()=>{hush();o.remove();done()};return}
 const o=overlay(host,`<div class="card s33c"><h2>${esc(nm)}</h2><div class="s33pic">${artOf(k)}</div><p class="s33cost"><span>${gemI}</span><b>×${it.cost}</b></p><div class="row"><button class="btn s33yes">${esc(T('SH32_yes'))}</button><button class="btn2 s33no">${esc(T('SH32_no'))}</button></div></div>`);
 sayR([T('SH33_ask_'+k)]);
 $('.s33no',o).onclick=()=>{sayR([T('SH32_think')]);o.remove();done()};
 $('.s33yes',o).onclick=()=>{if(o.__paid)return;o.__paid=1;if((S.wallet|0)<it.cost){o.remove();return done()}S.wallet-=it.cost;give(it);sv();
  $('.s33c',o).innerHTML=`<div class="s33pic got">${artOf(k)}</div><h2>${esc(nm)}</h2><button class="btn s33ok">${esc(T('SH32_ok'))}</button>`;
  try{sfx('gem');if(!RM())confetti()}catch(e){}sayR([T('SH33_yay_'+k)]);$('.s33ok',o).onclick=()=>{hush();o.remove();done()}}}

window.SHOP13={list:()=>L.map(it=>Object.assign({},it,{open:open(it.id),ready:ready(it.id),has:has(it.id)})),item:ITEMOF,open,ready,has,buy,sync,artOf};
const css=document.createElement('style');css.id='n34a4-css';css.textContent=`
.s33c{text-align:center;max-width:min(92vw,420px)}.s33pic{width:min(44vw,180px);aspect-ratio:1;margin:0 auto}.s33pic svg{width:100%;height:100%}.s33pic.got{filter:drop-shadow(0 0 12px #FFE27A)}
.s33cost{display:flex;align-items:center;justify-content:center;gap:6px;font:700 26px var(--latin);color:#3A7AE0}.s33cost span{display:inline-block;width:30px;height:30px}.s33cost svg{width:100%;height:100%}
@media (max-height:480px) and (orientation:landscape){.s33c{padding:10px 20px 18px;max-height:calc(100vh - 12px);overflow:auto}.s33c h2{margin:0 0 2px;font-size:19px;line-height:1.2}.s33pic{width:min(27vh,110px)!important;height:min(27vh,110px)!important;margin:0 auto}.s33cost{margin:2px 0 6px!important}.s33c .btn,.s33c .btn2{margin:0;min-height:46px;padding-top:6px;padding-bottom:6px}.s33c .row{margin:0}}
.s33c .row{display:flex;gap:12px;justify-content:center}
.s33c .btn,.s33c .btn2{min-height:52px;min-width:120px}`;document.head.appendChild(css);
}catch(e){console.log('n34a4',e);window.__shop13err=String(e&&e.stack||e)}}).toString()+')()')})();
