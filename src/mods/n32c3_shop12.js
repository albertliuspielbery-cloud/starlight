/* ================= 3.2 第十二季能換的東西（n32c3_shop12.js）—— 2026-12-22 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 資料：dev/s12_data.py 的 SHOP12（id、名字、種類、寶石或大寶石、顆數、上架章節、王子版 id），台詞 SH32_（lines/SH32_shop.tsv）。清單和給 B32 的對照在 dev/a32.txt。
 * 規則（照 3.1 盤點）：每章破關後上架那一章的東西（完成第 N 章才出現）；兒童畫面只寫「幾顆寶石／幾顆大寶石」，不出現價格；大寶石不能用錢買、不能拆回。
 * 「做好了才上架」：東西要有圖、有地方放、有玩法才會出現（不讓小朋友換到看不到的東西）——
 *   大寶石 → 登記到 BIG31.SHOP（grp 's12'，寶石袋「第十二季」那一排）：海底牙醫站（小牙醫做好就有）、塗色本（B32 的 ALB32.body 線稿到了才有）、
 *            手作／點心／浴室升級（做的人登記 window.SHOP12OK[id]=()=>true、換到時呼叫 window.SHOP32GIVE[id]()）。
 *   寶石 → 衣服、髮夾、眼罩放進換裝間的 ITEMS（有 DRESS／BFIT 或 SHOP12OK 才放）、房間東西放進 ROOMITEMS（有 ART32.roomPlace 或 SHOP12OK 才放），用原本的寶石購買流程；
 *          農場種子、寵物小屋玩具、浴室小東西沒有現成的寶石購買畫面：做那個畫面的人呼叫 window.SHOP12.buy(id) 就好（同一套「要用幾顆寶石換○○嗎？」）。
 * window.SHOP12={list(),item(id),open(id),ready(id),has(id),buy(id,{onDone}),sync()}；買到的記在 S.owned（穿的）、S.roomOwned（房間）或 V2.shop12（其他）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s12data||{};const L=X.SHOP12||[];const SH=X.SH32||{};
const T=k=>SH[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{hush()}catch(e){}try{return say((Array.isArray(p)?p:[p]).filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv=()=>{try{save()}catch(e){}try{save2()}catch(e){}try{renderBar()}catch(e){}};
let gK=0;const gid=()=>'s32s'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const B=()=>window.BIG31;
const BOY=()=>{try{return !!ISBOY}catch(e){return false}};
const ITEMOF=id=>L.find(x=>x.id===id||x.bid===id);
const idFor=it=>BOY()&&it.bid?it.bid:it.id;
const nameFor=it=>BOY()&&it.bid?it.bname:it.name;
window.SHOP12OK=window.SHOP12OK||{};window.SHOP32GIVE=window.SHOP32GIVE||{};
const call=(f,...a)=>{try{const A=window.ART32;if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>40)return String(s)}}catch(e){}return ''};
const okFn=id=>{try{const f=window.SHOP12OK[id];return typeof f==='function'?!!f():!!f}catch(e){return false}};
// 房間：B32 的格子 h32「小博士玩具」（ART32.ROOMSLOT32；圖、互動、兩個都放的選項都是 B32 的 n32h）
const RSLOT=id=>{try{const m=window.ART32&&ART32.ROOMSLOT32;if(m&&m[id])return m[id]}catch(e){}return 'h32'};
const S66=()=>window.S66||null;

/* ---------- 有沒有做好、上架了沒 ---------- */
function ready(id){const it=ITEMOF(id);if(!it)return false;if(okFn(it.id)||(it.bid&&okFn(it.bid)))return true;
 try{switch(it.kind){
  case 'game':return it.id==='dent32_sea'&&typeof SCREENS.dent32==='function';
  case 'col':return !!(window.ALB32&&Array.isArray(ALB32.body)&&ALB32.body.length);
  case 'dress':{const k=idFor(it);return BOY()?!!(typeof BFIT!=='undefined'&&BFIT[k]):!!(typeof DRESS!=='undefined'&&DRESS[k])}
  case 'head':return !!(S66()&&S66().HEAD&&S66().HEAD[it.id]);
  case 'room':return !!(call('roomPlace',it.id)||(S66()&&typeof S66().roomPlace==='function'&&S66().roomPlace(it.id)));
  case 'pet':return typeof window.__has32==='function'&&!!call('item',it.id);
  case 'bath':case 'bathup':return typeof window.__H32tubF==='function';
  default:return false}}catch(e){return false}}
const open=id=>{const it=ITEMOF(id);return !!it&&(S.chDone|0)>=it.ch};
function has(id){const it=ITEMOF(id);if(!it)return false;const k=idFor(it);
 try{if(it.unit==='big')return !!(B()&&B().has(it.id));
  if(['dress','clip','head'].includes(it.kind))return (S.owned||[]).includes(k);
  if(it.kind==='room')return (S.roomOwned||[]).includes(RSLOT(it.id)+':'+it.id);
  const o=V2.shop12;return !!(o&&o[it.id])}catch(e){return false}}

/* ---------- 圖（B32 的 ART32.item(id)；沒有用簡單的暫代圖，只有「海底牙醫站」會用到） ---------- */
const W100=s=>`<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="92" rx="34" ry="4.5" fill="#3A2A5A" opacity=".14"/>${s}</svg>`;
const FB={
 dent32_sea:()=>{const g=gid();return W100(`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDCF4"/><stop offset="1" stop-color="#3F9ED0"/></linearGradient></defs><rect x="12" y="14" width="76" height="74" rx="20" fill="url(#${g})"/>
  <path d="M38 40 Q38 30 46 30 Q50 30 52 33 Q54 30 58 30 Q66 30 66 40 Q66 50 62 58 Q60 70 56 70 Q53 70 53 62 Q52 57 52 57 Q50 57 50 62 Q49 70 46 70 Q42 70 40 58 Q38 50 38 40Z" fill="#FFFFFF"/>
  <path d="M22 84 Q18 70 24 60 M30 84 Q30 72 36 66" stroke="#5FC88A" stroke-width="5" fill="none" stroke-linecap="round"/>${[[26,30,5],[74,26,4],[78,50,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" opacity=".6"/>`).join('')}`)},
 generic:()=>W100(`<rect x="20" y="22" width="60" height="58" rx="16" fill="#BFEFE4"/><path d="M50 34 L54 46 L66 46 L56 54 L60 66 L50 58 L40 66 L44 54 L34 46 L46 46Z" fill="#FFFFFF"/>`)};
const ICON={mk32_teeth:'cr32_teeth',mk32_scope:'cr32_scope',ck32_roll:'cook32_roll',dent32_sea:'seadent32'};
const artOf=id=>call('item',ICON[id]||id)||call('item',id)||(FB[id]||FB.generic)();

/* ---------- 大寶石：登記到 BIG31.SHOP（上架章節到了、做好了才登記） ---------- */
function regBig(){const b=B();if(!b||!b.SHOP)return false;
 L.filter(it=>it.unit==='big').forEach(it=>{const on=open(it.id)&&ready(it.id);
  if(!on){if(b.SHOP[it.id]&&b.SHOP[it.id].s12&&!b.has(it.id))delete b.SHOP[it.id];return}
  if(b.SHOP[it.id])return;
  b.SHOP[it.id]={id:it.id,grp:'s12',cost:it.cost,name:it.name,kind:it.kind,s12:1,need:T('SH32_need_'+it.id),ask:T('SH32_ask_'+it.id),yay:T('SH32_yay_'+it.id),has:T('SH32_has'),
   art:()=>artOf(it.id),owned:()=>b.has(it.id),give:()=>{b.own(it.id);try{const f=window.SHOP32GIVE[it.id];if(typeof f==='function')f()}catch(e){console.log('shop12 give',it.id,e)}}}});
 return true}

/* ---------- 寶石：穿的放進換裝間、房間的放進房間（用原本的寶石購買流程） ---------- */
function regGem(){try{
 L.filter(it=>it.unit==='gem').forEach(it=>{const on=open(it.id)&&ready(it.id);
  if(['dress','clip','head'].includes(it.kind)){[[it.id,it.name],[it.bid,it.bname]].forEach(([k,n])=>{if(!k)return;if(it.bid&&(BOY()?k===it.id:k===it.bid))return;const i=ITEMS.findIndex(x=>x.id===k);
    if(on&&i<0){ITEMS.push({id:k,slot:it.kind,name:n,price:it.cost,s12shop:1});ITEM[k]=ITEMS[ITEMS.length-1]}
    else if(!on&&i>=0&&ITEMS[i].s12shop&&!(S.owned||[]).includes(k)){ITEMS.splice(i,1);delete ITEM[k]}})}
  else if(it.kind==='room'){const sl=RSLOT(it.id);const R=ROOMITEMS[sl];if(!R)return;const i=R.findIndex(x=>x[0]===it.id);
   if(on&&i<0)R.push([it.id,it.name,it.cost]);else if(!on&&i>=0&&!has(it.id))R.splice(i,1)}})}catch(e){console.log('shop12 gem',e)}}
function sync(){regBig();regGem()}
// （寵物小屋、浴室、農場的「換換看」格子是 B32 的 n32h 做的，點了走 SHOP12.buy；這裡的 bagRow 留著備用，沒有呼叫）
function bagRow(){try{const bag=document.querySelector('.g31bag');if(!bag||bag.querySelector('.s32row'))return;
 const its=L.filter(it=>it.unit==='gem'&&['farm','pet','bath'].includes(it.kind)&&open(it.id)&&ready(it.id));if(!its.length)return;
 const gemI=(()=>{try{return gem('#7FD8FF')}catch(e){return ''}})();
 const row=document.createElement('div');row.className='s32row';row.innerHTML=`<b class="s32rh">${esc(T('SH32_bag')||'用寶石換')}</b><div class="s32its">${its.map(it=>`<button class="s32it${has(it.id)?' own':''}" data-id="${it.id}"><span>${artOf(it.id)}</span><small>${esc(it.name)}</small><i>${has(it.id)?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10 L8 14 L16 5" stroke="#4CB86A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':`${gemI}×${it.cost}`}</i></button>`).join('')}</div>`;
 const host=bag.querySelector('.g31scroll');if(host)host.insertBefore(row,host.firstChild);else{const x=bag.querySelector('button:last-of-type');bag.insertBefore(row,x||null)}
 row.querySelectorAll('.s32it').forEach(b=>b.onclick=e=>{e.stopPropagation();try{sfx('pop');hush()}catch(_){}buy(b.dataset.id,{host:screen,onDone:()=>{try{const o=bag.closest('.overlay');if(o){o.remove();B().openBag()}}catch(_){}}})});
 setTimeout(()=>{try{const c=document.querySelector('.s32c');const o=c&&c.closest('.overlay');if(o)o.style.zIndex='90'}catch(_){}},0)}catch(e){console.log('shop12 bag',e)}}
setTimeout(sync,0);setTimeout(sync,20);
{const b=B();if(b&&typeof b.openBag==='function'&&!b.openBag.__s12){const _ob=b.openBag;b.openBag=function(){try{sync()}catch(e){}const r=_ob.apply(this,arguments);return r};b.openBag.__s12=1}}
['wardrobe','room','chend','park','dent32'].forEach(k=>{try{const f=SCREENS[k];if(typeof f==='function'&&!f.__s12shop){const nf=function(){try{sync()}catch(e){}return f.apply(this,arguments)};nf.__s12shop=1;SCREENS[k]=nf}}catch(e){}});

/* ---------- 寶石購買（農場種子、寵物小屋玩具、浴室小東西：做那個畫面的人呼叫 SHOP12.buy） ---------- */
function give(it){const k=idFor(it);
 if(['dress','clip','head'].includes(it.kind)){S.owned=S.owned||[];if(!S.owned.includes(k))S.owned.push(k)}
 else if(it.kind==='room'){S.roomOwned=S.roomOwned||[];const rk=RSLOT(it.id)+':'+it.id;if(!S.roomOwned.includes(rk))S.roomOwned.push(rk)}
 else{V2.shop12=Object.assign({},V2.shop12||{},{[it.id]:1})}
 try{const f=window.SHOP32GIVE[it.id];if(typeof f==='function')f()}catch(e){console.log('shop12 give',it.id,e)}}
function buy(id,opt){const it=ITEMOF(id);const done=()=>{try{opt&&opt.onDone&&opt.onDone()}catch(e){}};if(!it)return done();
 if(it.unit==='big'){regBig();if(B()&&B().SHOP[it.id])return B().buy(it.id,opt);return done()}
 if(has(id)){sayR([T('SH32_has')]);return done()}
 const host=(opt&&opt.host)||screen;const nm=nameFor(it),k=idFor(it);const gemI=(()=>{try{return gem('#7FD8FF')}catch(e){return ''}})();
 if((S.wallet|0)<it.cost){const o=overlay(host,`<div class="card s32c"><div class="s32pic">${artOf(k)}</div><p class="s32cost"><span>${gemI}</span><b>×${it.cost}</b></p><button class="btn s32ok">${esc(T('SH32_ok'))}</button></div>`);
  sayR([T('SH32_need_'+k)]);$('.s32ok',o).onclick=()=>{hush();o.remove();done()};return}
 const o=overlay(host,`<div class="card s32c"><h2>${esc(nm)}</h2><div class="s32pic">${artOf(k)}</div><p class="s32cost"><span>${gemI}</span><b>×${it.cost}</b></p><div class="row"><button class="btn s32yes">${esc(T('SH32_yes'))}</button><button class="btn2 s32no">${esc(T('SH32_no'))}</button></div></div>`);
 sayR([T('SH32_ask_'+k)]);
 $('.s32no',o).onclick=()=>{sayR([T('SH32_think')]);o.remove();done()};
 $('.s32yes',o).onclick=()=>{if(o.__paid)return;o.__paid=1;if((S.wallet|0)<it.cost){o.remove();return done()}S.wallet-=it.cost;give(it);sv();
  $('.s32c',o).innerHTML=`<div class="s32pic got">${artOf(k)}</div><h2>${esc(nm)}</h2><button class="btn s32ok">${esc(T('SH32_ok'))}</button>`;
  try{sfx('gem');if(!RM())confetti()}catch(e){}sayR([T('SH32_yay_'+k)]);$('.s32ok',o).onclick=()=>{hush();o.remove();done()}}}

/* ---------- 塗色本「身體小博士」：B32 的線稿 window.ALB32.body（6 張）接在「寶石畫冊」分類（照 n31c2 的做法；換到才出現、塗的時候不扣寶石） ---------- */
const NOPEA='__alb32_none';
function addAlbum(){try{const A=window.ALB32;if(!A||!Array.isArray(A.body)||typeof PICS==='undefined')return false;
 A.body.forEach(Q=>{if(!Q||!Q.r||PICS.some(x=>x&&x.alb32p===Q.id))return;
  const P={n:Q.n,r:Q.r,deco43:typeof Q.deco43==='function'?Q.deco43():(Q.deco43||''),lw43:5,lv47:Q.lv47||3,alb31:'alb32_body',alb32p:Q.id,occ:1,cat47:'alb31'};
  Object.defineProperty(P,'petKind',{enumerable:true,configurable:true,get(){return B()&&B().has('alb32_body')?undefined:NOPEA}});PICS.push(P)});
 try{if(window.COL25&&COL25.addLate&&window.COL32)COL25.addLate(COL32.P)}catch(e){console.log('col32 late',e)}return true}catch(e){console.log('alb32 add',e);return false}}
setTimeout(addAlbum,0);setTimeout(addAlbum,30);

window.SH32={has:id=>has(id)};   // B32 的 __has32 先問 SH32.has（art32_api 第 4 節）
window.SHOP12={list:()=>L.map(it=>Object.assign({},it,{open:open(it.id),ready:ready(it.id),has:has(it.id)})),item:ITEMOF,open,ready,has,buy,sync,artOf};
const css=document.createElement('style');css.id='n32c3-css';css.textContent=`
.s32c{text-align:center;max-width:min(92vw,420px)}.s32pic{width:min(44vw,180px);aspect-ratio:1;margin:0 auto}.s32pic svg{width:100%;height:100%}.s32pic.got{filter:drop-shadow(0 0 12px #FFE27A)}
.s32cost{display:flex;align-items:center;justify-content:center;gap:6px;font:700 26px var(--latin);color:#3A7AE0}.s32cost span{display:inline-block;width:30px;height:30px}.s32cost svg{width:100%;height:100%}
@media (max-height:480px) and (orientation:landscape){.s32c{padding:10px 20px 18px;max-height:calc(100vh - 12px);overflow:auto}.s32c h2{margin:0 0 2px;font-size:19px;line-height:1.2}.s32pic{width:min(27vh,110px)!important;height:min(27vh,110px)!important;margin:0 auto}.s32cost{margin:2px 0 6px!important}.s32c .btn,.s32c .btn2{margin:0;min-height:46px;padding-top:6px;padding-bottom:6px}.s32c .row{margin:0}}
.s32c .row{display:flex;gap:12px;justify-content:center}
.s32row{margin:4px 0 8px}.s32rh{display:block;font-size:15px;margin:4px 0}.s32its{display:flex;gap:8px;flex-wrap:wrap}.s32it{display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:14px;background:rgba(255,255,255,.9);padding:6px;min-width:84px;min-height:84px;cursor:pointer}.s32it span{display:block;width:52px;height:52px}.s32it span svg{width:100%;height:100%}.s32it small{font-size:14px;color:#5A3AB0}.s32it i{display:inline-flex;align-items:center;gap:2px;font:700 14px var(--latin);font-style:normal;color:#3A7AE0}.s32it i svg{width:16px;height:16px}.s32it.own{opacity:.6}.s32c .btn,.s32c .btn2{min-height:52px;min-width:120px}`;document.head.appendChild(css);
}catch(e){console.log('n32c3',e);window.__shop12err=String(e&&e.stack||e)}}).toString()+')()')})();
