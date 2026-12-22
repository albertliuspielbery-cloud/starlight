/* ================= 3.1 大寶石（n31c_gems.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 20 顆寶石合成 1 顆大寶石；每天最多合成 5 顆（台北時間換日）；舊寶石可以直接合成。大寶石不能拆回、不能用錢買。存 V2.big31（每位小朋友一份，舊存檔沒有就當 0）。
 * window.BIG31={n(),add(k,why),spend(k),mergeLeft(),merge(),openMerge(host),openBag(opt),buy(id),art(size),SHOP:{},fed(),feedOne(),spit(),addFed(k),takeFed(k),has(id),own(id)}
 *  - 存錢小豬咚咚是合成處（n31c1_piggy.js）：咚咚開著時，寶石袋的「做大寶石」帶去找咚咚；關掉或還沒打開才在寶石袋直接做。
 *  - 兌換登記 BIG31.SHOP[id]={cost,name,kind,art(),owned(),give(),need,ask,yay}，共用確認流程：「要用 N 顆大寶石換○○嗎？」→ 慶祝。不用家長鎖；兒童畫面只寫顆數，不出現價格。
 *  - 蜜蜂 bee31 先登記 10 顆（圖和寵物 B31 的 PET61；沒有圖用剪影）。
 *  - 畫面上方：寶石、大寶石兩個數字並排（0 的時候大寶石那格淡淡的）；點一下打開「寶石袋」（合成、兌換）。放在哪裡家長還沒決定：合成畫面是獨立元件 openMerge(host)。
 * 台詞：lines/GM31_gems.tsv（GM31_）。動畫只用淡入、移動、亮光；不放大縮小。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const GM=X.GM31||{};
const T=k=>GM[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{hush()}catch(e){}try{return say(p.filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv=()=>{try{save()}catch(e){}try{save2()}catch(e){}try{renderBar()}catch(e){}};
const W=ms=>new Promise(r=>setTimeout(r,RM()?Math.min(ms,120):ms));
const CNQ=n=>(n|0)===2?'兩':CN(n);   // 數量：兩顆
const CN=n=>{const d='零一二三四五六七八九';n=n|0;if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
let gK=0;const gid=()=>'b31g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const PER=20,DAYMAX=5;
const tpDay=()=>new Date(Date.now()+8*3600e3).toISOString().slice(0,10);   // 台北時間的日期
const st=()=>{let b=V2.big31;if(!b||typeof b!=='object'){b=V2.big31={n:0,d:'',m:0}}if(!(+b.n>=0))b.n=0;if(b.d!==tpDay()){b.d=tpDay();b.m=0}return b};
// 大寶石：金粉色愛心切面＋光環（跟一般寶石完全不一樣）
function art(size,a=''){const g=gid(),h=gid(),k=gid();const s=size?`width="${size}" height="${size}"`:'';
 return `<svg viewBox="0 0 100 100" ${s} ${a} aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD8F0"/><stop offset=".45" stop-color="#C88AF0"/><stop offset="1" stop-color="#8A4AD8"/></linearGradient>
  <linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><radialGradient id="${k}" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#FFE27A" stop-opacity="0"/><stop offset=".85" stop-color="#FFE27A" stop-opacity=".55"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs>
  <circle cx="50" cy="52" r="48" fill="url(#${k})"/><ellipse cx="50" cy="52" rx="42" ry="40" fill="none" stroke="#FFD24D" stroke-width="2.4" stroke-dasharray="3 5" opacity=".9"/>
  <path d="M30 18 H70 L88 38 L50 88 L12 38 Z" fill="url(#${g})"/>
  <path d="M30 18 H70 L88 38 H12 Z" fill="#FFF3C8" opacity=".7"/><path d="M30 18 L38 38 L50 18 L62 38 L70 18 M12 38 L50 88 L88 38 M38 38 L50 88 L62 38 M12 38 H88" stroke="#FFFFFF" stroke-width="1.6" opacity=".6" fill="none"/>
  <path d="M30 18 L38 38 L22 38 Z" fill="url(#${h})"/><path d="M38 38 L50 88 L22 38Z" fill="#FFFFFF" opacity=".16"/><path d="M80 10 l2.4 5 5.6 .8 -4 3.9 1 5.5 -5 -2.6 -5 2.6 1 -5.5 -4 -3.9 5.6 -.8Z" fill="#FFF3B0"/><circle cx="14" cy="72" r="2.6" fill="#FFFFFF" opacity=".9"/></svg>`}
const smallGem=(on)=>{try{return gem(on?(typeof WALLET_GEM!=='undefined'?WALLET_GEM:'#7FD8FF'):'#D8D0F0',!on)}catch(e){return `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="${on?'#7FD8FF':'#D8D0F0'}"/></svg>`}};
const BIG31=window.BIG31={PER,DAYMAX,SHOP:{},art,
 n:()=>+st().n||0,
 add(k,why){k=Math.max(0,k|0);if(!k)return BIG31.n();const b=st();b.n=(+b.n||0)+k;b.last=why||'';sv();try{window.dispatchEvent(new CustomEvent('big31',{detail:{n:b.n,add:k,why}}))}catch(e){}return b.n},
 spend(k){k=k|0;const b=st();if(k<=0||(+b.n||0)<k)return false;b.n-=k;sv();try{window.dispatchEvent(new CustomEvent('big31',{detail:{n:b.n,add:-k}}))}catch(e){}return true},
 mergeLeft(){const b=st();return Math.max(0,DAYMAX-(+b.m||0))},
 canMerge(){return BIG31.mergeLeft()>0&&(+S.wallet||0)>=PER},
 merge(){if(!BIG31.canMerge())return false;const b=st();S.wallet=(+S.wallet||0)-PER;b.m=(+b.m||0)+1;b.n=(+b.n||0)+1;b.last='merge';sv();try{window.dispatchEvent(new CustomEvent('big31',{detail:{n:b.n,add:1,why:'merge'}}))}catch(e){}return true},
 // 存錢小豬咚咚（合成處）：寶石一顆一顆餵進肚子（V2.big31.f），滿 20 顆吐出 1 顆大寶石（算每天 5 顆）
 fed(){return Math.max(0,+st().f||0)},
 feedOne(){const b=st();try{if(V2.pigOff===true)return 'off'}catch(e){}if(BIG31.mergeLeft()<=0)return 'full';if((+S.wallet||0)<1)return 'nogem';S.wallet=(+S.wallet||0)-1;b.f=(+b.f||0)+1;sv();return BIG31.fed()>=PER?'ready':'ok'},
 spit(){const b=st();if((+b.f||0)<PER||BIG31.mergeLeft()<=0)return false;b.f-=PER;b.m=(+b.m||0)+1;b.n=(+b.n||0)+1;b.last='pig';sv();try{window.dispatchEvent(new CustomEvent('big31',{detail:{n:b.n,add:1,why:'pig'}}))}catch(e){}return true},
 addFed(k){k=Math.max(0,k|0);if(!k)return 0;const b=st();b.f=(+b.f||0)+k;sv();return k},
 takeFed(k){const b=st();k=Math.max(0,Math.min(+b.f||0,k|0));if(!k)return 0;b.f-=k;S.wallet=(+S.wallet||0)+k;sv();return k},
 // 用大寶石換到的東西（B31 的我的家、塗色圖集也用）：BIG31.has(id)
 has(id){try{const o=st().own||{};return !!o[id]}catch(e){return false}},
 own(id){const b=st();b.own=b.own||{};b.own[id]=1;sv();try{window.dispatchEvent(new CustomEvent('big31own',{detail:{id}}))}catch(e){}}};

/* ---------- 畫面上方：寶石、大寶石兩個數字；點一下打開寶石袋 ---------- */
{const _rb=renderBar;renderBar=function(){const r=_rb.apply(this,arguments);try{const w=document.getElementById('wallet');if(w){const n=BIG31.n();
  let c=w.querySelector('.w31b');if(!c){w.insertAdjacentHTML('beforeend',`<span class="w31b" aria-label="大寶石"><span class="w31i">${art()}</span><i></i></span>`);c=w.querySelector('.w31b')}
  c.classList.toggle('dim',!n);const i=c.querySelector('i');if(i&&i.textContent!==String(n))i.textContent=n;
  if(!w.__b31){w.__b31=1;w.setAttribute('role','button');w.tabIndex=0;w.addEventListener('click',e=>{e.stopPropagation();try{sfx('pop')}catch(_){}BIG31.openBag()})}}}catch(e){console.log('big31 bar',e)}return r}}
addEventListener('big31',()=>{try{renderBar()}catch(e){}});

/* ---------- 合成畫面（獨立元件）：兩排各 10 顆寶石一顆一顆亮，數「十、二十」，變成 1 顆大寶石 ---------- */
let mTok=0;
BIG31.openMerge=function(host,opt){const my=++mTok;const live=()=>my===mTok&&ov.isConnected;
 const ov=overlay(host||screen,`<div class="card m31card" role="dialog" aria-label="做大寶石"><h2>${esc(T('GM31_mtitle'))}</h2>
  <div class="m31row"><div class="m31gems">${[0,1].map(r=>`<div class="m31g" data-r="${r}">${Array.from({length:10},()=>`<i>${smallGem(false)}</i>`).join('')}</div>`).join('')}</div><div class="m31big"><span class="m31bs">${art()}</span></div></div>
  <div class="m31cnt"><span>${smallGem(true)}<b class="m31w">${S.wallet|0}</b></span><span class="m31bc">${art()}<b class="m31n">${BIG31.n()}</b></span></div>
  <p class="m31tip"></p><div class="row m31btns"><button class="btn m31go">${esc(T('GM31_make'))}</button><button class="btn2 m31x">${esc(T('GM31_close'))}</button></div></div>`);ov.classList.add('m31ov');
 const go=$('.m31go',ov),tip=$('.m31tip',ov),rows=$$('.m31g',ov),bs=$('.m31bs',ov);let busy=false;
 const refresh=(sayIt)=>{$('.m31w',ov).textContent=S.wallet|0;$('.m31n',ov).textContent=BIG31.n();const left=BIG31.mergeLeft();
  const msg=left<=0?T('GM31_full'):(S.wallet|0)<PER?T('GM31_need'):T('GM31_ready');tip.textContent=msg;go.disabled=!BIG31.canMerge();go.classList.toggle('off',!BIG31.canMerge());if(sayIt)sayR([msg])};
 refresh(true);
 go.onclick=async()=>{if(busy||!BIG31.canMerge())return;busy=true;go.disabled=true;hush();
  for(let r=0;r<2;r++){const is=$$('i',rows[r]);for(const i of is){if(!live())return;i.innerHTML=smallGem(true);i.classList.add('on');try{tone(660+r*120,0,.05,'triangle',.05)}catch(e){}await W(70)}
   say([r?'20':'10']);await W(650)}
  if(!live())return;rows.forEach(rw=>rw.classList.add('fly'));await W(500);BIG31.merge();bs.classList.remove('new');void bs.offsetWidth;bs.classList.add('new');try{sfx('gem')}catch(e){}try{if(!RM())burstEl(bs,24)}catch(e){}
  await sayR([T('GM31_made')]);if(!live())return;rows.forEach(rw=>{rw.classList.remove('fly');$$('i',rw).forEach(i=>{i.classList.remove('on');i.innerHTML=smallGem(false)})});busy=false;refresh(!BIG31.canMerge())};
 $('.m31x',ov).onclick=()=>{hush();mTok++;ov.remove();try{opt&&opt.onClose&&opt.onClose()}catch(e){}};
 return ov};

/* ---------- 兌換：共用確認流程 ---------- */
BIG31.buy=function(id,opt){const it=BIG31.SHOP[id];if(!it)return;const host=(opt&&opt.host)||screen;const nm=it.name;const cost=it.cost|0;
 const pic=()=>{try{const s=it.owned&&it.owned()?it.art():(it.sil?it.sil():it.art());if(s)return s}catch(e){}return art()};
 const done=()=>{try{opt&&opt.onDone&&opt.onDone()}catch(e){}};
 if(it.owned&&it.owned()){sayR([it.has||T('GM31_has')]);return done()}
 if(BIG31.n()<cost){const o=overlay(host,`<div class="card b31c"><div class="b31pic">${pic()}</div><p class="b31cost">${'<span class="b31s">'+art()+'</span>'}<b>×${cost}</b></p><button class="btn b31ok">${esc(T('GM31_ok'))}</button></div>`);
  sayR([it.need||`收集${CNQ(cost)}顆大寶石，就可以換${nm}喔！`]);$('.b31ok',o).onclick=()=>{hush();o.remove();done()};return}
 const o=overlay(host,`<div class="card b31c"><h2>${esc(nm)}</h2><div class="b31pic">${pic()}</div><p class="b31cost"><span class="b31s">${art()}</span><b>×${cost}</b></p>
  <div class="row"><button class="btn b31yes">${esc(T('GM31_yes'))}</button><button class="btn2 b31no">${esc(T('GM31_no'))}</button></div></div>`);
 sayR([it.ask||`要用${CNQ(cost)}顆大寶石換${nm}嗎？`]);
 $('.b31no',o).onclick=()=>{sayR([T('GM31_think')]);o.remove();done()};
 $('.b31yes',o).onclick=()=>{if(o.__paid)return;o.__paid=1;if(!BIG31.spend(cost)){o.remove();return done()}const o0=new Set(S.owned||[]),r0=new Set(S.roomOwned||[]);try{it.give()}catch(e){console.log('big31 give',id,e)}try{both(o0,r0)}catch(e){}try{save()}catch(e){}
  $('.b31c',o).innerHTML=`<div class="b31pic got">${(()=>{try{return it.art()}catch(e){return art()}})()}</div><h2>${esc(nm)}</h2><button class="btn b31ok">${esc(T('GM31_yay_btn'))}</button>`;
  try{sfx('gem');if(!RM())confetti()}catch(e){}sayR([it.yay||`換到${nm}了！`]);$('.b31ok',o).onclick=()=>{hush();o.remove();done()}}};
// 大寶石是同一位小朋友的公主、王子共用（存在 V2），換到的寵物、衣服、房間東西兩個主角都要有：記在 V2.big31.gv，換主角時補上
const GV=()=>{const b=st();if(!b.gv||typeof b.gv!=='object')b.gv={o:[],r:[]};if(!Array.isArray(b.gv.o))b.gv.o=[];if(!Array.isArray(b.gv.r))b.gv.r=[];return b.gv};
function both(o0,r0){const g=GV();let ch=0;(S.owned||[]).forEach(id=>{if(!o0.has(id)&&!g.o.includes(id)){g.o.push(id);ch=1}});(S.roomOwned||[]).forEach(k=>{if(!r0.has(k)&&!g.r.includes(k)){g.r.push(k);ch=1}});if(ch)sv()}
const regBee=()=>{try{if(!ITEM.bee31){const it={id:'bee31',slot:'pet',name:'小蜜蜂嗡嗡',price:0,big31:10};ITEMS.push(it);ITEM.bee31=it}}catch(e){}};
function syncBoth(){try{if(!Array.isArray(S.owned))return;const g=GV();
  // 這版以前換的蜜蜂：另一個主角的存檔裡有，就記下來（只有蜜蜂是只能用大寶石換的）
  if(!g.m){g.m=1;try{const oh=window.HERO==='prince'?'princess':'prince';const k=typeof window.__pkey==='function'?__pkey('pp4',window.KID&&KID.id,oh):null;const raw=k&&window.__rawLS?__rawLS.get(k):null;const o=raw?JSON.parse(raw):null;
   if(o&&Array.isArray(o.owned)&&o.owned.includes('bee31')&&!g.o.includes('bee31'))g.o.push('bee31')}catch(e){}if(S.owned.includes('bee31')&&!g.o.includes('bee31'))g.o.push('bee31');sv()}
  // 公主版、王子版 id 不一樣的衣服：換成現在這位主角的那一件
  const PR={dcoat32:'b_dcoat32',run32:'b_run32'},RP={};Object.keys(PR).forEach(k=>RP[PR[k]]=k);const boy=window.HERO==='prince';
  let ch=0;g.o.map(id=>boy?(PR[id]||id):(RP[id]||id)).forEach(id=>{if(id==='bee31')regBee();if(!S.owned.includes(id)){S.owned.push(id);ch=1}});
  if(Array.isArray(S.roomOwned))g.r.forEach(k=>{if(!S.roomOwned.includes(k)){S.roomOwned.push(k);ch=1}});if(ch){try{save()}catch(e){}}}catch(e){console.log('big31 both',e)}}
BIG31.syncBoth=syncBoth;setTimeout(syncBoth,0);setTimeout(syncBoth,2500);
// 蜜蜂嗡嗡（10 顆大寶石）：圖、寵物小屋、走路由 B31（PET61）；這裡只登記和換的流程
const BEESIL=()=>`<svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="66" rx="30" ry="24" fill="#B8A8E8"/><circle cx="86" cy="54" r="16" fill="#B8A8E8"/><ellipse cx="50" cy="36" rx="16" ry="12" fill="#D8D0F4" opacity=".9"/><ellipse cx="70" cy="34" rx="14" ry="11" fill="#D8D0F4" opacity=".9"/><path d="M90 40 Q92 28 98 24 M84 40 Q82 28 76 22" stroke="#B8A8E8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="98" cy="24" r="4" fill="#B8A8E8"/><circle cx="76" cy="22" r="4" fill="#B8A8E8"/></svg>`;
const P61=()=>window.PET61||null;
// 沒有 B31 的圖時：簡單的圓圓小蜜蜂（黃色＋深咖啡條紋、透明翅膀、圓球觸角；沒有黑描邊）
const BEEFB=()=>{const g=gid();return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFF1A0"/><stop offset="1" stop-color="#FFC93C"/></radialGradient></defs><ellipse cx="60" cy="106" rx="28" ry="5" fill="#000" opacity=".1"/><ellipse cx="46" cy="40" rx="18" ry="13" fill="#DFF4FF" opacity=".85"/><ellipse cx="70" cy="38" rx="16" ry="12" fill="#DFF4FF" opacity=".85"/><ellipse cx="56" cy="68" rx="32" ry="26" fill="url(#${g})"/><path d="M40 46 Q36 68 40 90 M54 42 Q50 68 54 94 M68 44 Q64 68 68 92" stroke="#7A4A2A" stroke-width="7" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="88" cy="62" r="16" fill="#FFD95A"/><path d="M92 48 Q94 36 100 32 M86 48 Q84 36 80 30" stroke="#7A4A2A" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="100" cy="31" r="3.6" fill="#7A4A2A"/><circle cx="80" cy="29" r="3.6" fill="#7A4A2A"/><circle cx="93" cy="60" r="2.8" fill="#2A1A14"/><circle cx="93.8" cy="59.2" r=".9" fill="#fff"/><ellipse cx="96" cy="68" rx="4" ry="2.4" fill="#FF9AAE" opacity=".7"/><path d="M86 70 Q90 73 94 70" stroke="#7A4A2A" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="58" rx="8" ry="4" fill="#fff" opacity=".4"/></svg>`};
BIG31.SHOP.bee31={id:'bee31',grp:'new',cost:10,name:'小蜜蜂嗡嗡',kind:'pet',need:T('GM31_bee_need'),ask:T('GM31_bee_ask'),yay:T('GM31_bee_yay'),
 art(){try{const P=P61();if(P){if(typeof P.preview==='function'){const s=P.preview('bee31');if(s)return s}if(typeof P.bee31==='function')return P.bee31('','',2)}}catch(e){}try{if(typeof ICONPET!=='undefined'&&ICONPET.bee31)return petSVG('bee31','')}catch(e){}return BEEFB()},
 sil(){try{const P=P61();if(P&&typeof P.sil==='function'){const s=P.sil('bee31','');if(s)return s}}catch(e){}return BEESIL()},
 owned(){try{return owns('bee31')}catch(e){return false}},
 give(){try{if(!ITEM.bee31){const it={id:'bee31',slot:'pet',name:'小蜜蜂嗡嗡',price:0,big31:10};ITEMS.push(it);ITEM.bee31=it}}catch(e){}if(!owns('bee31'))S.owned.push('bee31');S.newPrize=['bee31'];save()}};

/* ---------- 寶石袋（點上方的寶石數字）：做大寶石＋用大寶石換（分組） ---------- */
const GRP=[['s12','第十二季'],['new','第十一季'],['home','我的家'],['chef','小小廚師'],['craft','手作小工坊'],['col','塗色本'],['old','以前的大東西']];
BIG31.openBag=function(opt){opt=opt||{};const old=$('.g31bag');if(old)old.closest('.overlay').remove();
 const shop=Object.values(BIG31.SHOP).filter(it=>{try{return !it.hide||!it.hide()}catch(e){return true}});
 const own=it=>{try{return !!it.owned()}catch(e){return false}};
 const card=it=>`<button class="g31it${own(it)?' own':''}" data-id="${esc(it.id)}"><span class="g31p">${(()=>{try{return own(it)?it.art():(it.sil?it.sil():it.art())}catch(e){return ''}})()}</span><b>${esc(it.name)}</b><small><span class="b31s">${art()}</span>×${it.cost}</small></button>`;
 const groups=GRP.map(([g,n])=>[n,shop.filter(it=>(it.grp||'new')===g).sort((a,b)=>own(a)-own(b)||a.cost-b.cost)]).filter(x=>x[1].length);
 const ov=overlay(screen,`<div class="card g31bag" role="dialog" aria-label="寶石袋"><h2>${esc(T('GM31_bag'))}</h2>
  <div class="g31two"><div class="g31box"><span class="g31ic">${smallGem(true)}</span><b>${S.wallet|0}</b><small>${esc(T('GM31_gem'))}</small></div><div class="g31box big${BIG31.n()?'':' dim'}"><span class="g31ic">${art()}</span><b>${BIG31.n()}</b><small>${esc(T('GM31_big'))}</small></div></div>
  ${opt.fromPig?'':`<button class="btn g31mk">${art(28)}<span>${esc(T('GM31_mtitle'))}</span></button>`}
  ${groups.length?`<h3>${esc(T('GM31_shop'))}</h3><div class="g31scroll">${groups.map(([n,L])=>`<h4>${esc(n)}</h4><div class="g31shop">${L.map(card).join('')}</div>`).join('')}</div>`:''}
  <button class="btn2 g31x">${esc(T('GM31_close'))}</button></div>`);
 ov.classList.add('g31ov');
 sayR([opt.fromPig?T('GM31_shopSay'):T('GM31_bagSay')]);
 const reopen=()=>BIG31.openBag(opt);
 const mk=$('.g31mk',ov);if(mk)mk.onclick=()=>{try{sfx('pop')}catch(e){}hush();ov.remove();if(typeof BIG31.pigOn==='function'&&BIG31.pigOn()&&typeof BIG31.toPig==='function'){BIG31.toPig();return}BIG31.openMerge(screen,{onClose:reopen})};
 $$('.g31it',ov).forEach(b=>b.onclick=()=>{try{sfx('pop')}catch(e){}hush();ov.remove();BIG31.buy(b.dataset.id,{onDone:reopen})});
 $('.g31x',ov).onclick=()=>{hush();ov.remove();try{opt.onClose&&opt.onClose()}catch(e){}};return ov};

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n31c-css';css.textContent=`
/* iPhone 直放：上方列擠一點，大寶石格不被喇叭鈕蓋住 */
@media (max-width:430px){body #bar .icons{gap:8px!important}body #bar .icons .ibtn{width:48px!important;height:48px!important}body #bar #btnHome{margin-left:8px!important}
 body #bar .lefty{gap:5px!important}body #bar #prog{padding-left:7px!important;padding-right:7px!important}body #bar #wallet{padding-left:6px!important;padding-right:8px!important;gap:3px!important}
 #wallet .w31b{margin-left:3px;padding-left:4px;gap:1px}#wallet .w31b .w31i{width:18px;height:18px}}
#wallet{cursor:pointer}.w31b{display:inline-flex;align-items:center;gap:2px;margin-left:6px;padding-left:6px;border-left:2px solid var(--goldline,#E8C870)}.w31b .w31i{display:inline-block;width:22px;height:22px}.w31b .w31i svg{width:100%;height:100%}.w31b i{font-style:normal;font-weight:700}.w31b.dim{opacity:.42}
.m31card,.g31bag,.b31c{max-width:min(calc(100vw - 24px),620px);box-sizing:border-box;text-align:center}.g31bag .g31scroll{box-sizing:border-box;max-width:100%}.overlay:has(>.g31bag),.overlay:has(>.m31card),.overlay:has(>.b31c){grid-template-columns:minmax(0,1fr)}.g31bag,.m31card,.b31c{min-width:0}.g31bag>*{max-width:100%;box-sizing:border-box;min-width:0}@media (max-width:430px){.g31bag{padding-left:14px;padding-right:14px}.g31bag .g31shop{gap:8px}.g31bag .g31it{width:calc(50% - 4px);box-sizing:border-box;min-width:0}}
.m31row{display:flex;align-items:center;justify-content:center;gap:16px;margin:8px 0}.m31gems{display:flex;flex-direction:column;gap:8px}.m31g{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;transition:transform .5s,opacity .5s}
.m31g i{width:clamp(20px,4.2vw,30px);height:clamp(20px,4.2vw,30px);display:block;transition:filter .2s}.m31g i svg{width:100%;height:100%}.m31g i.on{filter:drop-shadow(0 0 4px #FFE27A)}.m31g.fly{transform:translateX(40px);opacity:0}
.m31big{width:clamp(80px,16vw,120px);height:clamp(80px,16vw,120px)}.m31bs{display:block;width:100%;height:100%}.m31bs svg{width:100%;height:100%}.m31bs.new{animation:m31new .9s ease-out}@keyframes m31new{0%{opacity:0;transform:translateY(10px)}60%{opacity:1;filter:drop-shadow(0 0 14px #FFD24D)}100%{transform:none}}
.m31cnt{display:flex;justify-content:center;gap:20px;font:700 24px var(--latin)}.m31cnt span{display:inline-flex;align-items:center;gap:6px}.m31cnt svg{width:30px;height:30px}
.m31tip{min-height:1.4em;font-size:clamp(16px,2.2vw,20px)}.m31btns{justify-content:center;gap:12px}.m31go.off{opacity:.5}
.b31pic{width:clamp(110px,24vw,170px);height:clamp(110px,24vw,170px);margin:6px auto}.b31pic svg{width:100%;height:100%}.b31pic.got{animation:m31new .9s ease-out}
@media (max-height:480px) and (orientation:landscape){.b31c{padding:10px 20px 18px;max-height:calc(100vh - 12px);overflow:auto}.b31c h2{margin:0 0 2px;font-size:19px;line-height:1.2}.b31pic{width:min(27vh,110px)!important;height:min(27vh,110px)!important;margin:0 auto}.b31cost{margin:2px 0 6px!important}.b31c .btn,.b31c .btn2{margin:0;min-height:46px;padding-top:6px;padding-bottom:6px}.b31c .row{margin:0}}
.b31cost{display:flex;align-items:center;justify-content:center;gap:4px;font:700 26px var(--latin)}.b31s{display:inline-block;width:30px;height:30px}.b31s svg{width:100%;height:100%}.b31c .row{justify-content:center;gap:12px}
.g31two{display:flex;justify-content:center;gap:16px;margin:6px 0 10px}.g31box{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.14);border-radius:18px;padding:8px 18px;min-width:120px}.g31box b{font:700 32px var(--latin)}.g31box small{font-size:16px}.g31box.dim{opacity:.5}
.g31ic{width:48px;height:48px;display:block}.g31ic svg{width:100%;height:100%}.g31mk{display:inline-flex;align-items:center;gap:8px;min-height:52px}.g31mk svg{width:28px;height:28px}
.g31bag h3{margin:12px 0 6px}.g31scroll{max-height:min(46vh,420px);overflow-y:auto;-webkit-overflow-scrolling:touch;padding:2px 4px 8px;border-radius:16px;background:rgba(255,255,255,.06)}.g31scroll h4{margin:10px 0 6px;font-size:17px;text-align:left;padding-left:6px}.g31shop{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.g31it{width:130px;min-height:150px;border:none;border-radius:20px;background:#fff;color:#3A2A6A;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;cursor:pointer;font-family:inherit;box-shadow:0 4px 0 #D8C8F8}
.g31it .g31p{width:84px;height:84px}.g31it .g31p svg{width:100%;height:100%}.g31it small{display:flex;align-items:center;gap:2px;font:700 18px var(--latin)}.g31it.own{box-shadow:0 0 0 3px #6FE3A8}.g31x{margin-top:10px}
@media (prefers-reduced-motion:reduce){.m31bs.new,.b31pic.got{animation:none}.m31g{transition:none}}body.lite .m31bs.new,body.lite .b31pic.got{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n31c',e);window.__big31err=String(e&&e.stack||e)}}).toString()+')()')})();
