/* ================= 3.1 存錢小豬咚咚 → 做大寶石的地方（n31c1_piggy.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 家長 12/15 定案（contract2 第 2 點）：
 *  - 咚咚改成「合成大寶石的地方」：寶石一顆一顆餵給咚咚，滿 20 顆兩排各 10 顆一起亮、數「十、二十」，咚咚吐出 1 顆大寶石（BIG31.feedOne／spit，算每天 5 顆）。
 *  - 小豬裡的硬幣不再當成另一種錢。舊存款第一次打開咚咚時一次換成大寶石（每 20 元 1 顆，零頭變回寶石；這次不算每天 5 顆）。
 *  - 家長專區的「拿出來」「關閉存錢小豬」保留：拿出來＝咚咚肚子裡還沒做成大寶石的寶石還給孩子；關掉時從寶石袋合成（BIG31.openMerge）。
 *  - 第 31～35 章過關「咚咚幫你存」的零錢：改成寶石直接放進咚咚肚子（__PIGGY.addCoins → BIG31.addFed）。
 *  - 原本 20 顆以上、要用小豬換的大東西（換裝間、房間）：改成用大寶石換（20 顆＝1 顆大寶石，四捨五入、最少 1 顆），走 BIG31.buy 同一個確認流程。
 *  - 小熊擺鐘 1 顆、雲朵鬧鐘 2 顆大寶石（n30g_clock 的 PIGGY_GOALS 拿來登記）。
 * 不改 base：包 SCREENS.piggy5（保留別的 mod 改過的返回鍵），換掉 .pg5right 的內容；家長專區、遊戲設定用外層包起來改字。
 * 台詞：GM31_pg_*（lines/GM31_gems.tsv）。動畫只用淡入、移動、亮光，咚咚不放大縮小。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||typeof SCREENS.piggy5!=='function'||!window.__PIGGY)return;
const X=window.__s11data||{};const GM=X.GM31||{};const T=k=>GM[k]||'';
const P5T=(window.__P5&&__P5.T)||{};
const B=()=>window.BIG31;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{hush()}catch(e){}try{return say(p.filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv=()=>{try{save()}catch(e){}try{save2()}catch(e){}try{renderBar()}catch(e){}};
const PER=20;
const P=window.__PIGGY;const PG=()=>P.PG();
const td=()=>{const d=new Date();return `${d.getMonth()+1}/${d.getDate()}`};
const logIt=(a,n,k)=>{try{const p=PG();p.log.push({d:td(),a,n,k});if(p.log.length>60)p.log=p.log.slice(-60)}catch(e){}};
const pigOn=()=>{try{return S.chDone>=31&&V2.pigOff!==true}catch(e){return false}};
const gemI=(on=true)=>{try{return gem(on?(typeof WALLET_GEM!=='undefined'?WALLET_GEM:'#7FD8FF'):'#D8D0F0',!on)}catch(e){return `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="${on?'#7FD8FF':'#D8D0F0'}"/></svg>`}};
const bigI=s=>{try{return B().art(s)}catch(e){return ''}};
const dongSVG=e=>{try{if(typeof DONG31==='function')return DONG31(e||'happy','class="pg5dd"')}catch(_){}try{return `<svg viewBox="0 0 100 100" class="pg5dd" aria-hidden="true">${window.__P5.dong(e)}</svg>`}catch(_){return ''}};

/* ---------- 舊存款：第一次打開咚咚時換成大寶石（家長關掉小豬的，進遊戲就先換，免得存款卡在裡面） ---------- */
function convertOld(){try{const b=B();if(!b)return null;const st=V2.big31=V2.big31||{n:0,d:'',m:0};if(st.cv)return null;const p=PG();const bal=Math.max(0,+p.bal||0);
 st.cv=1;const k=Math.floor(bal/PER),r=bal%PER;p.bal=0;p.goal=null;if(r)S.wallet=(+S.wallet||0)+r;if(k)b.add(k,'pig-old');logIt('換成大寶石',bal,k?`${k} 顆大寶石`:'');sv();return bal?{bal,k,r}:null}catch(e){console.log('pig31 cv',e);return null}}
setTimeout(()=>{try{if(V2.pigOff===true)convertOld()}catch(e){}},0);

/* ---------- __PIGGY 的入口改成大寶石版 ---------- */
P.addCoins=function(n,why){n=Math.max(0,Math.floor(+n||0));if(!n||!B())return 0;B().addFed(n);logIt(why||'咚咚幫你存',n);try{save2()}catch(e){}return n};
P.withdraw=function(n){convertOld();const k=B()?B().takeFed(n):0;if(k)logIt('拿出',k);try{save2()}catch(e){}return k};
// 過關時「咚咚幫你存了 N 元！」→ 寶石
{const _t=toast;toast=function(m,...a){try{if(typeof m==='string'){const mm=m.match(/^咚咚幫你存了 (\d+) 元！$/);if(mm)m=`咚咚幫你存了 ${mm[1]} 顆寶石！`}}catch(e){}return _t.call(this,m,...a)}}

/* ---------- 咚咚的畫面 ---------- */
let tok=0;
{const _pg=SCREENS.piggy5;SCREENS.piggy5=function(){const r=_pg.apply(this,arguments);try{build()}catch(e){console.log('pig31',e)}return r}}
// 家長關掉存錢小豬（V2.pigOff）：我的家不出現咚咚，也進不去（n29e_home.js 不改，這裡包起來）
{const _pg2=SCREENS.piggy5;SCREENS.piggy5=function(){try{if(V2.pigOff===true){const back=window.H29&&H29.active&&typeof SCREENS.home29==='function'?'home29':'park';const kick=n=>{if(S.screen!=='piggy5'||n>8)return;try{go(back)}catch(e){}setTimeout(()=>kick(n+1),350)};setTimeout(()=>kick(0),30);return}}catch(e){}return _pg2.apply(this,arguments)}}
const hidePig=()=>{try{if(V2.pigOff!==true||S.screen!=='home29')return;document.querySelectorAll('#screen [data-k="piggy5"]').forEach(e=>e.remove())}catch(e){}};
if(typeof SCREENS.home29==='function'){const _h29=SCREENS.home29;SCREENS.home29=function(){const r=_h29.apply(this,arguments);hidePig();setTimeout(hidePig,60);setTimeout(hidePig,400);return r}}
function build(){const my=++tok;const live=()=>my===tok&&S.screen==='piggy5';const calm=RM();
 const root=$('#screen .pg5');if(!root||!B())return;root.classList.add('p31');try{hush()}catch(e){}
 const right=$('.pg5right',root),bub=$('#pg5bub',root),pigEl=$('#pg5pig',root);if(!right||!pigEl)return;
 const h2=$('.gtitle',root);if(h2)h2.textContent='存錢小豬咚咚';
 right.innerHTML=`<div class="pg5box p31box"><div class="p31h"><b>咚咚的肚子</b><span class="p31n"><b id="p31f">0</b>／20</span></div>
   <div class="p31rows">${[0,1].map(r=>`<div class="p31row" data-r="${r}">${Array.from({length:10},(_,i)=>`<i data-i="${r*10+i}">${gemI(false)}</i>`).join('')}</div>`).join('')}</div>
   <div class="p31more" id="p31more"></div></div>
  <div class="pg5box p31bigbox"><span class="p31bi" id="p31bi">${bigI()}</span><span class="p31bn"><b id="p31bn">0</b><small>大寶石</small></span><button class="btn p31shop" id="p31shop">${bigI(26)}<span>用大寶石換</span></button></div>
  <div class="pg5tray"><div class="pg5th"><b>我的寶石</b><span id="pg5wn"></span><button class="btn2 small" id="pg5out">拿出來</button></div><div class="pg5gems" id="pg5gems"></div></div>`;
 const tell=(t,parts)=>{if(bub){bub.textContent=t;bub.classList.remove('pop');void bub.offsetWidth;bub.classList.add('pop')}return sayR(parts||[t])};
 const face=(e,ms)=>{try{const s=pigEl.querySelector('svg');if(s)s.outerHTML=dongSVG(e);if(ms)setTimeout(()=>{if(live())face('happy')},ms)}catch(_){}};
 let busy=false;
 function draw(newI){const f=B().fed();$('#p31f').textContent=Math.min(f,PER);$('#p31bn').textContent=B().n();
  $$('.p31row i',right).forEach(i=>{const k=+i.dataset.i,on=k<f;if(on!==i.classList.contains('on')){i.classList.toggle('on',on);i.innerHTML=gemI(on)}if(on&&k===newI-1&&!calm){i.classList.remove('in');void i.offsetWidth;i.classList.add('in')}});
  $('#p31more').textContent=f>PER?`＋${f-PER}`:'';
  const n=S.wallet|0;$('#pg5wn').textContent=n;const show=Math.min(n,10);
  $('#pg5gems').innerHTML=Array.from({length:show},(_,i)=>`<button class="pg5g" data-i="${i}" aria-label="寶石">${gemI()}</button>`).join('')+(n>10?`<span class="pg5more">＋${n-10}</span>`:'')+(n?'':'<p class="pg5e">寶石都餵給咚咚了</p>');
  $$('#pg5gems .pg5g').forEach(bindGem)}
 const W=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,150):ms));
 async function spit(){busy=true;face('wow');const rows=$$('.p31row',right);
  for(let r=0;r<2;r++){if(!live())return;rows[r].classList.add('lit');try{tone(660+r*160,0,.14,'triangle',.08)}catch(e){}await Promise.all([sayR([r?'20':'10']),W(700)])}
  if(!live())return;rows.forEach(x=>x.classList.add('go'));await W(450);B().spit();logIt('做成大寶石',PER);
  const bi=$('#p31bi');const fly=document.createElement('span');fly.className='p31fly';fly.innerHTML=bigI();
  try{const a=pigEl.getBoundingClientRect(),b=bi.getBoundingClientRect();fly.style.left=(a.left+a.width*.5-30)+'px';fly.style.top=(a.top+a.height*.35)+'px';document.body.appendChild(fly);
   requestAnimationFrame(()=>{fly.style.transform=`translate(${b.left-a.left-a.width*.5+30}px,${b.top-a.top-a.height*.35}px)`;fly.style.opacity='.2'});setTimeout(()=>fly.remove(),calm?0:700)}catch(e){fly.remove()}
  try{sfx('gem')}catch(e){}try{if(!calm)burstEl(bi,18)}catch(e){}
  rows.forEach(x=>x.classList.remove('lit','go'));draw();face('happy');
  await tell(T('GM31_pg_spit'));busy=false;
  if(!live())return;if(B().fed()>=PER&&B().mergeLeft()>0)return spit();
  if(B().mergeLeft()<=0)tell(T('GM31_full'))}
 // 咚咚正在吐大寶石（2～3 秒）：點寶石不扣，只讓咚咚動一下、叮一聲
 const wig=()=>{try{pigEl.classList.remove('bump');void pigEl.offsetWidth;pigEl.classList.add('bump');tone(980,0,.07,'sine',.05)}catch(e){}};
 function feed(fromEl){if(busy){wig();return}const r=B().feedOne();if(r==='off')return;
  if(r==='full'){face('normal',1400);tell(T('GM31_full'));return}
  if(r==='nogem'){face('normal',1400);tell(T('GM31_pg_nogem'));return}
  const go=()=>{if(!live())return;const f=B().fed();draw(Math.min(f,PER));try{sfx('right')}catch(e){}face('yum',700);pigEl.classList.remove('bump');void pigEl.offsetWidth;pigEl.classList.add('bump');
   if(r==='ready')spit();else if(f%10===0)sayR([String(f)]);else sayR([String(f)])};
  if(calm||!fromEl){go();return}
  try{const a=fromEl.getBoundingClientRect(),s=$('#pg5slot').getBoundingClientRect();const fl=document.createElement('div');fl.className='pg5fly';fl.innerHTML=gemI();fl.style.left=a.left+'px';fl.style.top=a.top+'px';document.body.appendChild(fl);
   requestAnimationFrame(()=>{fl.style.transform=`translate(${s.left+s.width/2-a.left-18}px,${s.top-a.top-12}px)`;fl.style.opacity='.4'});setTimeout(()=>{fl.remove();go()},380)}catch(e){go()}}
 // 點一下寶石就餵；也可以拖到咚咚身上
 function bindGem(b){let st=null;
  b.addEventListener('pointerdown',e=>{e.preventDefault();st={x:e.clientX,y:e.clientY,id:e.pointerId,el:null};try{b.setPointerCapture(e.pointerId)}catch(_){}});
  b.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;if(!st.el&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>8){st.el=document.createElement('div');st.el.className='pg5drag';st.el.innerHTML=gemI();document.body.appendChild(st.el);b.style.opacity=.3}
   if(st.el){st.el.style.left=e.clientX+'px';st.el.style.top=e.clientY+'px'}});
  const up=e=>{if(!st||e.pointerId!==st.id)return;const s=st;st=null;b.style.opacity='';if(!s.el){if(e.type==='pointerup')feed(b);return}s.el.remove();
   const r=pigEl.getBoundingClientRect();if(e.type==='pointerup'&&e.clientX>r.left-20&&e.clientX<r.right+20&&e.clientY>r.top-30&&e.clientY<r.bottom+20)feed(null);else{try{sfx('hint')}catch(_){}tell(T('GM31_pg_tap'))}};
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}
 pigEl.onclick=()=>{if(busy){wig();return}try{sfx('pop')}catch(e){}face('wow',900);tell(B().fed()?T('GM31_pg_keep'):T('GM31_pg_tap'))};
 $('#pg5out').onclick=()=>{try{sfx('pop')}catch(e){}face('normal',1400);tell(P5T.p_out||T('GM31_pg_out'))};
 $('#p31shop').onclick=()=>{try{sfx('pop')}catch(e){}tok++;B().openBag({fromPig:1,onClose:()=>{if(S.screen==='piggy5'){try{SCREENS.piggy5()}catch(e){}}}})};
 S.__pig31=()=>({fed:B().fed(),n:B().n(),w:S.wallet|0,left:B().mergeLeft()});
 window.__pig31feed=()=>feed(null);
 draw();
 // 舊存款：第一次打開，一次換成大寶石
 const cv=convertOld();
 if(cv){draw();const ov=overlay(screen,`<div class="card p31cv"><div class="p31cvp">${dongSVG('wow')}<span>${bigI()}</span></div><h2>咚咚的驚喜！</h2>
   <p class="p31cvn">${cv.k?`<span>${bigI(30)}<b>×${cv.k}</b></span>`:''}${cv.r?`<span>${gemI()}<b>×${cv.r}</b></span>`:''}</p><div class="row"><button class="btn" id="p31cvok">好棒！</button></div></div>`);ov.classList.add('pg5ov');
  try{sfx('gem');if(!calm)confetti()}catch(e){}sayR([T('GM31_pg_old'),...(cv.r?[{pause:250},T('GM31_pg_oldr')]:[])]);
  $('#p31cvok',ov).onclick=()=>{try{sfx('pop');hush()}catch(e){}ov.remove();if(live())hello()};return}
 hello();
 function hello(){const st=V2.big31||{};if(!st.pigHi){st.pigHi=1;sv();tell(T('GM31_pg_hi'));return}
  if(B().fed()>=PER&&B().mergeLeft()>0){spit();return}
  if(B().mergeLeft()<=0)tell(T('GM31_full'));else if((S.wallet|0)<1)tell(T('GM31_pg_nogem'));else tell(T('GM31_pg_tap'))}}

/* ---------- 寶石袋的「做大寶石」：咚咚開著就去找咚咚 ---------- */
const SAFE=['park','home29','room','piggy5','title','world','map','pethouse','wardrobe'];
setTimeout(()=>{const B0=B();
if(B0){B0.pigOn=pigOn;
 B0.toPig=function(){if(!pigOn())return false;const ok=SAFE.includes(S.screen)||/^home/.test(S.screen||'');
  const ov=overlay(screen,`<div class="card b31c"><div class="b31pic">${dongSVG('happy')}</div><p>${esc(T('GM31_gopig'))}</p><div class="row">${ok?`<button class="btn" id="p31go">${esc(T('GM31_pg_go'))}</button>`:''}<button class="btn2" id="p31no">${esc(T('GM31_ok'))}</button></div></div>`);
  sayR([T('GM31_gopig')]);$('#p31no',ov).onclick=()=>{try{hush()}catch(e){}ov.remove()};const g=$('#p31go',ov);if(g)g.onclick=()=>{try{hush()}catch(e){}ov.remove();S.from=S.screen;go('piggy5')};return true}}},0);

/* ---------- 家長：存錢小豬（大寶石版） ---------- */
function parentPig31(){convertOld();const p=PG(),b=B();const off=V2.pigOff===true;const f=b?b.fed():0;
 const ov=overlay(screen,`<div class="card left pg5hub"><h2>存錢小豬（做大寶石）</h2>
  <p>孩子把寶石一顆一顆餵給咚咚，滿 20 顆會變成 1 顆大寶石（每天最多做 5 顆）。現在咚咚肚子裡有 <b class="gold">${f}</b> 顆寶石，孩子有 <b class="gold">${b?b.n():0}</b> 顆大寶石。</p>
  <p class="small">以前存在小豬裡的錢，第一次打開咚咚時已經換成大寶石（每 20 元 1 顆，零頭變回寶石）。大寶石不能拆回寶石、不能用錢買。</p>
  <div class="row"><button class="btn2" id="pg5take"${f?'':' disabled'}>拿出來（還給孩子）</button></div>
  <span class="lab">紀錄（最近 20 筆）</span><div class="pg5log">${p.log.slice(-20).reverse().map(x=>`<div><span>${esc(x.d)}</span><span>${esc(x.a)}${x.n?' '+x.n:''}${x.k?'「'+esc(x.k)+'」':''}</span></div>`).join('')||'<div>還沒有紀錄</div>'}</div>
  <span class="lab">存錢小豬</span><div class="seg"><button data-po="0" aria-pressed="${!off}">開</button><button data-po="1" aria-pressed="${off}">關（從寶石袋做大寶石）</button></div>
  <p class="small">關掉後，遊樂園「我的家」不會出現咚咚，孩子改在畫面上方的寶石袋做大寶石；咚咚肚子裡的寶石不會不見。</p>
  <div class="row"><button class="btn2" id="pg5hb">回家長專區</button></div></div>`);
 ov.classList.add('pg5ov');
 $$('[data-po]',ov).forEach(x=>x.onclick=()=>{V2.pigOff=x.dataset.po==='1';try{save2()}catch(e){}$$('[data-po]',ov).forEach(y=>y.setAttribute('aria-pressed',y===x))});
 $('#pg5take',ov).onclick=()=>{ov.remove();takeOut31(parentPig31)};
 $('#pg5hb',ov).onclick=()=>{ov.remove();try{homeHub()}catch(e){}}}
function takeOut31(back){const b=B();const f=b?b.fed():0;
 const ov=overlay(screen,`<div class="card left pg5take"><h2>從咚咚肚子拿出來</h2><p>咚咚肚子裡有 <b class="gold">${f}</b> 顆寶石（還沒做成大寶石）。拿出來會全部變回孩子的寶石，孩子的寶石會變成 ${(S.wallet|0)+f} 顆。</p>
  <div class="row"><button class="btn" id="pg5tk"${f?'':' disabled'}>拿出來</button><button class="btn2" id="pg5tkno">取消</button></div></div>`);ov.classList.add('pg5ov');
 const done=()=>{ov.remove();if(typeof back==='function')back()};
 $('#pg5tk',ov).onclick=async()=>{let y=true;try{if(typeof window.__s8ask1==='function')y=await window.__s8ask1({title:`拿出 ${f} 顆寶石？`,body:`<p>咚咚肚子裡的 ${f} 顆寶石會還給孩子，會記在紀錄裡。</p>`,ok:'拿出來'})}catch(e){y=false}
  if(!y||!ov.isConnected)return;const got=P.withdraw(f);try{toast(got?`拿出 ${got} 顆寶石，還給孩子了`:'沒有拿出')}catch(e){}done()};
 $('#pg5tkno',ov).onclick=done;return ov}
P.parentPig=parentPig31;P.takeOut=takeOut31;
try{if(typeof homeHub==='function'){const _hh=homeHub;homeHub=function(){const r=_hh.apply(this,arguments);try{const ov=$$('.overlay').pop();const row=ov&&$('.hrow[data-k="pig5"]',ov);
  if(row&&!row.__p31){row.__p31=1;const sm=$('.htx small',row);if(sm)sm.textContent=`咚咚肚子裡 ${B()?B().fed():0} 顆・大寶石 ${B()?B().n():0} 顆・紀錄・開關`;
   const nb=row.cloneNode(true);row.replaceWith(nb);nb.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();parentPig31()}}}catch(e){console.log('pig31 hub',e)}return r};window.__homeHub=homeHub}}catch(e){}
// 遊戲設定「寶石和存錢小豬」：改字
try{if(typeof parentPanel==='function'){const _pp=parentPanel;parentPanel=function(){const r=_pp.apply(this,arguments);try{fixSet()}catch(e){console.log('pig31 set',e)}return r}}}catch(e){}
function fixSet(){const b=B();if(!b)return;
 // 遊戲設定的「寶石和存錢小豬」分類頁是點了才畫的：每次出現都改成大寶石版的說明
 const n=document.getElementById('s8pgn');if(n&&!n.__p31){n.__p31=1;const p=n.closest('p');if(p)p.innerHTML=`咚咚肚子裡有 <b class="gold" id="s8pgn31">${b.fed()}</b> 顆寶石（滿 20 顆變成 1 顆大寶石，每天最多 5 顆）；孩子有 <b class="gold">${b.n()}</b> 顆大寶石，可以換房間的大東西。孩子不能自己把肚子裡的寶石拿出來，要由您在這裡拿。`;
  const ot=document.getElementById('s8pgout');if(ot){ot.disabled=!b.fed();ot.textContent='從咚咚肚子拿出來…'}
  const lg=document.getElementById('s8pglog');if(lg)lg.textContent='紀錄和開關'}
 // 還沒到第三十一章：舊說明「存夠了由您確認換大獎」換掉
 document.querySelectorAll('[data-s8po]').forEach(x=>{const box=x.closest('.seg')&&x.closest('.seg').parentElement;if(!box||box.__p31)return;const p=box.querySelector('p.small');if(!p)return;
  if(/存夠了由您確認換大獎/.test(p.textContent)){box.__p31=1;p.textContent='完成第三十一章後，遊樂園「我的家」會出現存錢小豬咚咚。孩子把寶石一顆一顆餵給咚咚，滿 20 顆變成 1 顆大寶石，可以換房間的大東西。'}
  else if(document.getElementById('s8pgn31'))box.__p31=1})}
try{let qd=0;const mo=new MutationObserver(()=>{if(qd)return;qd=1;requestAnimationFrame(()=>{qd=0;try{if(document.getElementById('s8pgn')||document.querySelector('[data-s8po]'))fixSet()}catch(e){}})});mo.observe(document.body,{childList:true,subtree:true})}catch(e){}

/* ---------- 20 顆以上的大東西：改成用大寶石換 ---------- */
const costOf=pr=>Math.max(1,Math.round((+pr||0)/PER));
function oldBig(){const b=B();if(!b)return;
 try{(ITEMS||[]).forEach(it=>{if(!(it.price>=PER&&it.price<999)||it.chapter||it.reward||it.big31)return;const id='old:'+it.id;if(b.SHOP[id])return;
  b.SHOP[id]={id,grp:'old',cost:costOf(it.price),name:it.name,kind:it.slot,
   art(){try{return still(it.slot==='pet'?petSVG(it.id):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]||VB.dress))}catch(e){return ''}},
   owned(){try{return owns(it.id)}catch(e){return false}},give(){if(!owns(it.id))S.owned.push(it.id);try{S.newPrize=[it.id]}catch(e){}save()}}})}catch(e){console.log('pig31 old it',e)}
 try{for(const s in ROOMITEMS)ROOMITEMS[s].forEach(([v,n,pr])=>{if(!(pr>=PER&&pr<999))return;const id='old:'+s+':'+v;if(b.SHOP[id])return;
  b.SHOP[id]={id,grp:'old',cost:costOf(pr),name:n,kind:'room',
   art(){try{if(/32$/.test(v)&&window.ART32&&ART32.item){const s=ART32.item(v);if(s&&s.length>200)return s}}catch(e){}   // 3.2 的房間東西用真的圖
    try{const A=window.S31&&S31.TOY&&S31.TOY[v];if(A)return A}catch(e){}try{if(typeof roomThumb==='function'){const t=roomThumb(s,v);if(t)return t}}catch(e){}return roomIc()},
   owned(){return S.roomOwned.includes(s+':'+v)},give(){if(!S.roomOwned.includes(s+':'+v))S.roomOwned.push(s+':'+v);S.room[s]=v;   // 換到就直接放進房間（跟用寶石換一樣）
    save()}}})}catch(e){console.log('pig31 old rm',e)}}
const roomIc=()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="12" width="48" height="40" rx="6" fill="#FFF4DD"/><path d="M14 44 H50" stroke="#C88A50" stroke-width="3"/><rect x="18" y="26" width="12" height="16" rx="2" fill="#FFB3C8"/><circle cx="42" cy="34" r="7" fill="#9AD0FF"/></svg>`;
// 時鐘：小熊擺鐘 1、雲朵鬧鐘 2（n30g_clock 的 PIGGY_GOALS）
function clocks(){const b=B();if(!b)return;try{(window.PIGGY_GOALS||[]).forEach(g=>{if(!g||!/^c30:/.test(g.id))return;const id=g.id.replace('c30:','clk30_');if(b.SHOP[id])return;
  b.SHOP[id]={id,grp:'home',cost:g.id==='c30:bear'?1:2,name:g.name,kind:'room',art:()=>g.art(),owned:()=>{try{return !!g.has()}catch(e){return false}},give:()=>g.give()}})}catch(e){console.log('pig31 clocks',e)}
 // 舊的「存錢小豬目標」清單不再用（goals 只剩空的，咚咚畫面也不顯示）
 try{window.PIGGY_GOALS.length=0}catch(e){}}
setTimeout(()=>{oldBig();clocks()},0);
// 換裝間、房間點到這些大東西：用大寶石換（window 的捕捉階段，比 base 的「帶去存錢小豬」先處理）
addEventListener('click',e=>{try{const t=e.target.closest&&e.target.closest('.opt[data-id],.ropt[data-v]');if(!t||!B())return;let id=null;
 if(t.matches('.opt[data-id]')){const it=ITEM[t.dataset.id];if(!it||owns(it.id)||it.chapter||!(it.price>=PER)||it.price>=999)return;id='old:'+it.id}
 else if(S.screen==='room'){const sel=($('.tab[data-s][aria-selected="true"]')||{}).dataset;const s=sel&&sel.s;if(!s||!ROOMITEMS[s])return;const it=ROOMITEMS[s].find(x=>x[0]===t.dataset.v);
  if(!it||!(it[2]>=PER)||it[2]>=999||S.roomOwned.includes(s+':'+it[0]))return;id='old:'+s+':'+it[0]}
 if(!id)return;oldBig();if(!B().SHOP[id])return;e.stopImmediatePropagation();e.preventDefault();try{sfx('pop')}catch(_){}
 const back=S.screen;B().buy(id,{onDone:()=>{try{if(S.screen===back&&SCREENS[back]){if(back==='room'){const s=($('.tab[data-s][aria-selected="true"]')||{dataset:{}}).dataset.s;SCREENS.room(s)}else SCREENS[back]()}}catch(_){}}})}catch(err){console.log('pig31 big',err)}},true);
// 價錢那一格：小豬圖示改成「大寶石 ×N」
const setPr=(b,cost,name)=>{if(b.dataset.p31==='1')return;
 const pg=b.querySelector('.p88gem');   // 房間的格子（縮圖＋價錢）
 if(pg){const ok=(()=>{try{return B().n()>=cost}catch(e){return true}})();pg.innerHTML=`<span class="p31pr">${bigI()}</span><b>×${cost}</b>`;pg.classList.toggle('p88no',!ok);b.classList.toggle('p88poor',!ok);b.dataset.p31='1';try{b.setAttribute('aria-label',`${name}，${cost}顆大寶石`)}catch(e){}return}
const lk=b.querySelector('.w90lk');
 if(lk){const gi=lk.querySelector('.w90gem');const bb=lk.querySelector('b');if(!bb)return;b.dataset.p31='1';if(gi)gi.innerHTML=bigI();bb.textContent='×'+cost}
 else{const em=b.querySelector('em.price,em');if(!em)return;b.dataset.p31='1';em.innerHTML=`<span class="p31pr">${bigI()}</span>×${cost}`}
 try{b.setAttribute('aria-label',`${name}，${cost}顆大寶石`)}catch(e){}};
const markBig=()=>{try{$$('.opt[data-id]').forEach(b=>{const it=ITEM[b.dataset.id];if(!it||it.chapter||!(it.price>=PER)||it.price>=999||owns(it.id))return;setPr(b,costOf(it.price),it.name)});
 if(S.screen==='room'){const s=($('.tab[data-s][aria-selected="true"]')||{dataset:{}}).dataset.s;if(s&&ROOMITEMS[s])$$('.ropt[data-v]').forEach(b=>{const it=ROOMITEMS[s].find(x=>x[0]===b.dataset.v);if(!it||!(it[2]>=PER)||it[2]>=999||S.roomOwned.includes(s+':'+it[0]))return;setPr(b,costOf(it[2]),it[1])})}}catch(e){}};
{let q=0;new MutationObserver(()=>{if(q||!(S.screen==='wardrobe'||S.screen==='room'))return;q=requestAnimationFrame(()=>{q=0;markBig()})}).observe(document.body,{childList:true,subtree:true})}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n31c1-css';css.textContent=`
.pg5.p31 .p31box{display:flex;flex-direction:column;gap:8px}
.p31h{display:flex;align-items:center;justify-content:space-between;gap:8px}.p31h b{font-size:clamp(17px,2vw,20px)}.p31n{font:700 clamp(18px,2.2vw,24px) var(--latin);color:#5A3AB0}.p31n b{color:#D84A8A}
.p31rows{display:flex;flex-direction:column;gap:6px}.p31row{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px;padding:4px;border-radius:12px;transition:background .3s,box-shadow .3s,transform .45s,opacity .45s}
.p31row i{display:block;aspect-ratio:1;max-width:34px}.p31row i svg{width:100%;height:100%}.p31row i.in{animation:p31in .4s ease-out both}
.p31row.lit{background:rgba(255,226,122,.3);box-shadow:0 0 0 3px #FFE27A inset,0 0 14px rgba(255,226,122,.6)}.p31row.go{transform:translateX(-40px);opacity:0}
@keyframes p31in{from{opacity:.2;transform:translateY(-10px)}to{opacity:1;transform:none}}
.p31more{min-height:1em;font:700 16px var(--latin);text-align:right;color:#5A3AB0}
.p31bigbox{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.p31bi{width:clamp(46px,6vw,60px);height:clamp(46px,6vw,60px);display:block}.p31bi svg{width:100%;height:100%}
.p31bn{display:flex;flex-direction:column;line-height:1.05}.p31bn b{font:700 clamp(26px,3vw,34px) var(--latin)}.p31bn small{font-size:16px}
.p31shop{margin-left:auto;display:inline-flex;align-items:center;gap:6px;min-height:48px}.p31shop svg{width:26px;height:26px}
.pg5.p31 .pg5th{display:flex;align-items:center;gap:8px}.pg5.p31 .pg5th #pg5out{margin-left:auto}
.p31fly{position:fixed;width:60px;height:60px;z-index:9999;pointer-events:none;transition:transform .65s ease-in,opacity .65s}.p31fly svg{width:100%;height:100%}
.p31cv{text-align:center}.p31cvp{display:flex;align-items:center;justify-content:center;gap:10px}.p31cvp>svg,.p31cvp .pg5dd{width:clamp(110px,22vw,150px);height:auto}.p31cvp span{width:70px;height:70px;display:block}.p31cvp span svg{width:100%;height:100%}
.p31cvn{display:flex;justify-content:center;gap:18px;font:700 28px var(--latin)}.p31cvn span{display:inline-flex;align-items:center;gap:4px}.p31cvn svg{width:34px;height:34px}
.p31pr{display:inline-block;width:18px;height:18px;vertical-align:-3px}.p31pr svg,.opt[data-p31] .w90gem svg{width:100%;height:100%}
@media (prefers-reduced-motion:reduce){.p31row,.p31row i.in,.p31fly{transition:none;animation:none}}body.lite .p31row,body.lite .p31row i.in,body.lite .p31fly{transition:none;animation:none}`;document.head.appendChild(css);
window.__pig31={convertOld,parentPig31,takeOut31,oldBig,costOf};
}catch(e){console.log('n31c1',e);window.__pig31err=String(e&&e.stack||e)}}).toString()+')()')})();
