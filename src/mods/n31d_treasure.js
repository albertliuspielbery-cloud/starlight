/* ================= 3.1 重玩找寶物徽章（n31d_treasure.js）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 已經破過的章重玩，過任何一關時（那一章的徽章還沒拿到），過關卡多一個小寶箱，點開得到那一章的寶物徽章（第 1～70 章各 1 個；3.2 起上限跟著開放的季 TMAX），存 V2.tr31={章:日期}。
 * 重玩不另外加寶石（寶箱只給徽章）。徽章用程式產生：那一章大地圖圓章圖（WORLD[i].ic）放進圓形徽章框，外圈用那一季的顏色，下面寫章數。
 * 收集冊：圖鑑「寶物收藏」加一排「寶物徽章」（到開放的最後一章，沒拿到的是剪影，不寫還差幾個）；收集冊的徽章頁會自動帶進去。
 * 房間「徽章展示板」（slot tr31board）：拿到 10 個出現，每收滿 10 個升一級（最多 6 級）。圖之後 B31 畫：S61.tr31Board(level,badges) 有就用，沒有用簡單的退路。
 * 台詞：lines/TR31_treasure.tsv（TR31_）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const TR=X.TR31||{};
const T=k=>TR[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{hush()}catch(e){}try{return say(p.filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const inner=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=s=>(String(s||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
let gK=0;const gid=()=>'tr31'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const TMAX=()=>window.__s12on?70:65;const NB=()=>Math.min(TMAX(),CHAPTERS.length);
const tr=()=>{let o=V2.tr31;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.tr31={};return o};
const has=c=>!!tr()[c];const count=()=>Object.keys(tr()).filter(k=>+k>=1&&+k<=TMAX()).length;
const SEAS=['#FFB347','#7FD8FF','#FF8FB8','#9FDB8A','#B99CFF','#FF7A8A','#5FC8C0','#FFD24D','#7A9AF0','#F29A6A','#8FD4F0','#C9A8F5','#FFC46B','#9AD8A0','#F0A0C8'];
const arcOf=i=>{let k=0;try{ARCS.forEach((a,j)=>{if(i>=a.from)k=j})}catch(e){}return k};
// 徽章：外圈＝那一季的顏色，中間＝那一章的大地圖圓章，下面寫章數
function badge(c,a=''){const i=c-1;const col=SEAS[arcOf(i)%SEAS.length];const g=gid();let ic='';try{const W=WORLD.find(w=>w.i===i)||WORLD[i];ic=W&&W.ic?W.ic():''}catch(e){}
 return `<svg viewBox="0 0 100 110" ${a} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${col}"/></radialGradient></defs>
  <path d="M30 80 L22 106 L34 100 L40 108 L48 84Z M70 80 L78 106 L66 100 L60 108 L52 84Z" fill="${col}" opacity=".9"/><circle cx="50" cy="48" r="44" fill="${col}"/><circle cx="50" cy="48" r="38" fill="url(#${g})"/><circle cx="50" cy="48" r="31" fill="#FFFDF4"/>
  ${ic&&/<svg/.test(ic)?`<svg x="25" y="21" width="50" height="50" viewBox="${vbOf(ic)}">${inner(ic)}</svg>`:''}
  <rect x="30" y="78" width="40" height="17" rx="8.5" fill="#5A3AB0"/><text x="50" y="91" font-size="12" text-anchor="middle" fill="#FFFFFF" font-family="var(--latin)">${c}</text><circle cx="30" cy="26" r="5" fill="#FFFFFF" opacity=".5"/></svg>`}
const sil=(a='')=>`<svg viewBox="0 0 100 110" ${a} aria-hidden="true"><path d="M30 80 L22 106 L34 100 L40 108 L48 84Z M70 80 L78 106 L66 100 L60 108 L52 84Z" fill="#CFC6EE"/><circle cx="50" cy="48" r="44" fill="#C8BEE8"/><circle cx="50" cy="48" r="31" fill="#B6AADE"/><rect x="30" y="78" width="40" height="17" rx="8.5" fill="#B6AADE"/></svg>`;
const CHEST=()=>{const g=gid();return `<svg viewBox="0 0 100 90" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B870"/><stop offset="1" stop-color="#C8864A"/></linearGradient></defs><ellipse cx="50" cy="84" rx="38" ry="5" fill="#000" opacity=".12"/>
 <rect x="14" y="40" width="72" height="40" rx="8" fill="url(#${g})"/><g class="tr31lid"><path d="M14 42 Q14 16 50 16 Q86 16 86 42Z" fill="url(#${g})"/><rect x="14" y="36" width="72" height="8" rx="4" fill="#FFD24D"/></g><rect x="44" y="40" width="12" height="16" rx="3" fill="#FFD24D"/><circle cx="50" cy="48" r="2.4" fill="#8A5A2A"/><path d="M22 50 V74 M78 50 V74" stroke="#FFD24D" stroke-width="4"/><path d="M80 10 l2 4 4.6 .6 -3.3 3.2 .8 4.6 -4.1 -2.2 -4.1 2.2 .8 -4.6 -3.3 -3.2 4.6 -.6Z" fill="#FFF3B0"/></svg>`};
window.TR31={has,count,badge,sil,list:()=>Object.keys(tr()).map(Number).sort((a,b)=>a-b)};

/* ---------- 給徽章 ---------- */
const LVL=()=>Math.min(6,Math.floor(count()/10));
function give(c){if(has(c))return false;const before=LVL();const n=new Date();tr()[c]=`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`;
 const after=LVL();if(after>=1){try{S.roomOwned=S.roomOwned||[];if(!S.roomOwned.includes('tr31board:tr31b')){S.roomOwned.push('tr31board:tr31b');if(!S.room)S.room={};if(!S.room.tr31board)S.room.tr31board='tr31b'}}catch(e){}}
 try{save2();save()}catch(e){}return after>before?after:0}
function reveal(c,host,after){const ov=overlay(host||screen,`<div class="card tr31card" role="dialog" aria-label="寶物徽章"><div class="tr31open">${CHEST()}</div><div class="tr31b">${badge(c)}</div><h2>${esc(T('TR31_open'))}</h2><p class="tr31cn">${esc(wName(c-1))}</p><button class="btn" id="tr31ok">${esc(T('TR31_ok'))}</button></div>`);ov.classList.add('tr31ov');
 const up=give(c);try{sfx('gem');if(!RM())setTimeout(()=>burstEl($('.tr31b',ov),24),500)}catch(e){}
 sayR([T('TR31_open'),{pause:250},T('TR31_c'+c)].concat(up?[{pause:250},up===1?T('TR31_boardnew'):T('TR31_lvup')]:[]));
 $('#tr31ok',ov).onclick=e=>{e.stopPropagation();hush();ov.remove();if(after)after()}}
/* ---------- 過關卡加一個小寶箱（只在重玩破過的章；寶箱不給寶石） ---------- */
{const _ld=levelDone;levelDone=function(){const r=_ld.apply(this,arguments);try{const c=S.ch+1;
  if(!S.pmode&&(S.chDone|0)>S.ch&&c>=1&&c<=TMAX()&&!has(c)){setTimeout(()=>{try{const ov=$$('.stage .overlay').pop();const card=ov&&$('.card',ov);if(!card||$('.tr31chest',card))return;
    try{if(getComputedStyle(card).position==='static')card.style.position='relative'}catch(_){}const b=document.createElement('button');b.className='tr31chest';b.type='button';b.setAttribute('aria-label','小寶箱');b.innerHTML=CHEST();card.appendChild(b);
    ['pointerdown','pointerup','touchstart'].forEach(ev=>b.addEventListener(ev,e=>e.stopPropagation()));
    b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();if(b.dataset.on)return;b.dataset.on=1;try{sfx('pop')}catch(_){}b.classList.add('open');setTimeout(()=>{b.remove();reveal(c,ov)},RM()?50:450)});
    setTimeout(()=>{try{if(b.isConnected&&!b.dataset.on)say([T('TR31_chest')])}catch(_){}},2600)}catch(e){console.log('tr31 chest',e)}},350)}}catch(e){console.log('tr31',e)}return r}}

/* ---------- 圖鑑「寶物收藏」：一排「寶物徽章」（收集冊的徽章頁會自動帶進去） ---------- */
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.tr31r',body)||(S.chDone|0)<1)return r;
  const row=document.createElement('div');row.className='trow tr31r';
  row.innerHTML=`<h3>${badge(1,'class="tr31h"')}${esc(T('TR31_row'))}</h3><div class="titems">${Array.from({length:NB()},(_,k)=>{const c=k+1,ok=has(c);return `<button class="titem${ok?'':' unk'}" data-c="${c}"><span class="tpic"><span class="tr31m">${ok?badge(c):sil()}</span></span><small>${ok?esc(wName(c-1)):'？'}</small></button>`}).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([T('TR31_no')]);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');try{sfx('gem');burstEl(b,14)}catch(e){}say([T('TR31_c'+c)])})}catch(e){console.log('dex tr31',e)}return r}}

/* ---------- 房間「徽章展示板」（拿到 10 個出現，每 10 個升一級） ---------- */
const BSLOT=['tr31board','徽章展示板'];
if(!ROOMITEMS.tr31board)ROOMITEMS.tr31board=[['none','不放',0],['tr31b','徽章展示板',999]];
const FRAME=['#C8925A','#D89A6A','#C0C8D8','#FFD24D','#FF9FC0','#B99CFF'];
const boardFB=lv=>{const g=gid();const L=window.TR31.list().slice(-Math.min(12,lv*2+4));const fc=FRAME[Math.max(0,lv-1)%FRAME.length];
 return `<svg viewBox="0 0 100 70"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2D6A8"/><stop offset="1" stop-color="#E2BC88"/></linearGradient></defs><rect x="1" y="1" width="98" height="68" rx="6" fill="${fc}"/><rect x="5" y="5" width="90" height="60" rx="4" fill="url(#${g})"/>
  ${L.map((c,k)=>{const x=10+(k%6)*14,y=10+Math.floor(k/6)*24;return `<svg x="${x}" y="${y}" width="12" height="14" viewBox="0 0 100 110">${inner(badge(c))}</svg>`}).join('')}
  ${Array.from({length:lv},(_,k)=>`<path transform="translate(${50-(lv-1)*5+k*10} 62) scale(.5)" d="M0 -8 L2.4 -2.4 L8 -2.4 L3.6 1.2 L5 7 L0 3.6 L-5 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.4Z" fill="#FFF3B0"/>`).join('')}</svg>`};
const RPOS=[214,118,100];
const boardArt=()=>{const lv=Math.max(1,LVL());try{const A=window.S61;if(A&&typeof A.tr31Board==='function'){const s=A.tr31Board(lv,window.TR31.list());if(s)return s}}catch(e){}
 const p=(window.S61&&S61.ROOMPOS&&S61.ROOMPOS.tr31board)||RPOS;return boardFB(lv).replace('<svg ',`<svg class="tr31rm" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${Math.round(p[2]*.7)}" `)};
const bVal=()=>{try{if(S.screen==='room'&&document.querySelector('.tab[data-s="tr31board"][aria-selected="true"]')){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet('tr31board')};
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{if(LVL()>=1&&bVal()==='tr31b')R.bg=(R.bg||'')+boardArt()}catch(e){console.log('tr31 room',e)}return R}}
{const _rm=SCREENS.room;SCREENS.room=function(sel){try{const want=LVL()>=1;const k=ROOMSLOTS.findIndex(x=>x[0]==='tr31board');if(want&&k<0)ROOMSLOTS.push(BSLOT);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel==='tr31board')sel='bed'}catch(e){}
 const r=_rm.call(this,sel);try{const th=v=>v==='tr31b'?boardFB(Math.max(1,LVL())).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '):'';
  if(sel==='tr31board')document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const t=b.querySelector('.p88th');if(t&&b.dataset.v==='tr31b')t.innerHTML=`<span class="s11tn">${th('tr31b')}</span>`})}catch(e){}return r}}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n31d-css';css.textContent=`
.tr31chest{position:absolute;right:12px;bottom:12px;width:clamp(64px,10vw,86px);height:clamp(58px,9vw,78px);border:none;background:none;padding:0;cursor:pointer;z-index:3;animation:tr31bob 1.4s ease-in-out infinite;filter:drop-shadow(0 0 8px rgba(255,226,122,.9))}.tr31chest svg{width:100%;height:100%}
.tr31chest .tr31lid{transform-origin:50px 40px;transition:transform .4s}.tr31chest.open .tr31lid{transform:translateY(-8px) rotate(-14deg)}
@keyframes tr31bob{0%,100%{translate:0 0}50%{translate:0 -6px}}
.tr31card{max-width:min(92vw,460px);text-align:center;position:relative}.tr31open{width:96px;height:86px;margin:0 auto -20px}.tr31open svg{width:100%;height:100%}.tr31open .tr31lid{transform-origin:50px 40px;transform:translateY(-10px) rotate(-18deg)}
.tr31b{width:clamp(120px,30vw,170px);margin:0 auto;animation:tr31up .8s ease-out both}.tr31b svg{width:100%;height:auto;filter:drop-shadow(0 6px 10px rgba(40,20,90,.3))}@keyframes tr31up{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
.tr31cn{font-size:18px;margin:2px 0 10px}.tr31r h3 .tr31h{width:30px;height:33px;vertical-align:middle;margin-right:4px}.tr31m{display:block;width:100%;height:100%}.tr31m svg{width:100%;height:100%;display:block}.tr31rm{pointer-events:none}
@media (prefers-reduced-motion:reduce){.tr31chest,.tr31b{animation:none}}body.lite .tr31chest,body.lite .tr31b{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n31d_treasure',e);window.__tr31err=String(e&&e.stack||e)}}).toString()+')()')})();
