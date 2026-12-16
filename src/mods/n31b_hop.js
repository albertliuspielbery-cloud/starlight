/* ================= 3.1 遊樂園新遊戲「跳格子」（n31b_hop.js，畫面 hop31）—— 2026-12-15 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 完成第六十三章打開；App 照第十一季的購買鎖 window.__appOpen(62)。卡片放在遊樂園「遊戲」區（小超市收銀台後面）。
 * 開始選單 3 張大圖卡（GC29.menu）：照數字跳（聽「跳到 6！」一格一格跳）、丟沙包（沙包落在哪格念哪格，跳過有沙包的格子，回程撿起來；中等以上兩次丟到的數字加起來）、
 *   拼音格子（聽一個字，照注音和聲調的順序跳；困難級是兩個字的詞）。
 * 每局隨機：粉筆顏色、地上的粉筆塗鴉（有遊樂園禮物「粉筆畫」就畫上去）、天氣（晴天／陰天／下過雨有小水窪）、旁邊玩的朋友。
 * 會動的小生命：雲、跳來跳去的小麻雀（點了會說話）、飄落的葉子、遠處盪鞦韆的小朋友。主角上下彈、左右輕晃（不整體放大縮小）。lite／reduced-motion 停。
 * 沒有輸、不扣分、不倒數；點錯格子輕輕彈回，第二次錯發光。結束卡：左「再玩一次」金色、右「回遊樂園」紫色。
 * 收集品：彩色沙包 10 種（玩完送一個還沒有的）KEEP29.add('bag31',id,{name,svg})。寶石：每天第一次 3 顆、之後 1 顆（V2.hop31Day）。
 * 台詞：window.__s11data.HS31（lines/HS31_hop.tsv）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s11data||{};const H=X.HS31||{};const ZYD=X.ZY||{};const BAGS=X.HS31BAGS||[];
const T=k=>H[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icn=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const sayR=p=>{try{return say(p.filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv2=()=>{try{save2()}catch(e){}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:vh('z|'+w)?w:vh('z2|'+w)?{zh:w,slow:2}:w;
const ZR=t=>({zh:(typeof ZREAD!=='undefined'&&ZREAD[t])||t,slow:1});
let uK=0;const uid=()=>'hs31'+(++uK).toString(36)+Math.random().toString(36).slice(2,5);
const C0=63;   // 完成第六十三章打開
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(C0-1):true}catch(e){return false}};
const webOK=()=>{try{return typeof s3Ok==='function'?!!s3Ok():true}catch(e){return true}};
function gate(){if(!((S.chDone|0)>=C0))return 'ch';if(!appOK())return 'app';if(!webOK())return 'pw';return ''}
try{const XX=window.__gateExt=window.__gateExt||{};XX.zones=Object.assign(XX.zones||{},{hop31:'games'});XX.gemDay=Object.assign(XX.gemDay||{},{hop31:'hop31Day'});XX.newest=['hop31'].concat((XX.newest||[]).filter(k=>k!=='hop31'))}catch(e){}
try{if(typeof UXPD!=='undefined')UXPD.hop31='跳格子：數數、拼音'}catch(e){}
window.__HOP31G={gate};

/* ---------- 沙包（10 種花色） ---------- */
const BAGC=[['#FF7A8A','#FFD0D8'],['#7A5CE0','#FFE27A'],['#4AA8E8','#FFFFFF'],['#FFB347','#FFFFFF'],['#FF8FB8','#FFFFFF'],['#9FDB8A','#FFB3D9'],['#FFD24D','#FF7A8A'],['#E8505A','#FFF3B0'],['#3A5AB0','#FFE27A'],['#C89060','#FFE8C8']];
function bagSVG(i,a=''){const c=BAGC[i%BAGC.length];const g=uid();const p=c[1];const k=BAGS[i]?BAGS[i][0]:'bg_dot';
 const pat=k==='bg_straw'?[[38,40],[60,36],[50,58],[70,56],[32,62]].map(([x,y])=>`<path d="M${x} ${y} q4 -6 8 0 q-4 7 -4 9 q0 -2 -4 -9Z" fill="${p}"/>`).join(''):
  k==='bg_star'?`<path d="M50 30 L55 44 L70 44 L58 53 L62 67 L50 58 L38 67 L42 53 L30 44 L45 44Z" fill="${p}"/>`:
  k==='bg_stripe'?[34,46,58,70].map(y=>`<rect x="22" y="${y}" width="56" height="5" rx="2.5" fill="${p}" opacity=".85"/>`).join(''):
  k==='bg_dot'?[[34,40],[52,38],[68,46],[40,58],[58,60],[72,64]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${p}"/>`).join(''):
  k==='bg_heart'?`<path d="M50 66 Q30 52 34 42 Q40 32 50 42 Q60 32 66 42 Q70 52 50 66Z" fill="${p}"/>`:
  k==='bg_flower'?`${[0,72,144,216,288].map(r=>`<ellipse cx="50" cy="40" rx="6" ry="9" fill="${p}" transform="rotate(${r} 50 50)"/>`).join('')}<circle cx="50" cy="50" r="5" fill="#FFE27A"/>`:
  k==='bg_rainbow'?['#FF7A8A','#FFB347','#9FDB8A','#7FC8FF'].map((cc,j)=>`<path d="M${28+j*4} 64 Q50 ${30+j*5} ${72-j*4} 64" stroke="${cc}" stroke-width="4" fill="none"/>`).join(''):
  k==='bg_check'?[0,1,2].map(r=>[0,1,2].map(q=>(r+q)%2?'':`<rect x="${30+q*14}" y="${36+r*12}" width="14" height="12" fill="${p}" opacity=".9"/>`).join('')).join(''):
  k==='bg_moon'?`<path d="M58 34 A16 16 0 1 0 62 64 A12 12 0 1 1 58 34Z" fill="${p}"/>`:
  `<circle cx="50" cy="52" r="12" fill="${p}"/><circle cx="40" cy="40" r="6" fill="${p}"/><circle cx="60" cy="40" r="6" fill="${p}"/><circle cx="46" cy="50" r="1.6" fill="#3A2A1A"/><circle cx="54" cy="50" r="1.6" fill="#3A2A1A"/>`;
 return `<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".6"/><stop offset=".5" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[0]}"/></radialGradient></defs>
  <ellipse cx="50" cy="86" rx="32" ry="5" fill="#000" opacity=".12"/><path d="M22 30 Q20 20 30 22 Q50 18 70 22 Q80 20 78 30 Q84 52 78 72 Q80 82 70 80 Q50 84 30 80 Q20 82 22 72 Q16 52 22 30Z" fill="url(#${g})"/>${pat}
  <path d="M30 22 Q32 16 36 22 M64 22 Q68 16 70 22" stroke="${c[0]}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="34" cy="34" rx="7" ry="4" fill="#fff" opacity=".45"/></svg>`}
window.__HOP31BAG={svg:bagSVG,BAGS};
const kHas=id=>{try{return !!(window.KEEP29&&KEEP29.has('bag31',id))}catch(e){return false}};

/* ---------- 遊樂園卡片 ---------- */
function mkCard(g){if(!g||g.querySelector('[data-k="hop31"]'))return;const st=gate(),lk=st==='ch'||st==='app';
 const after=g.querySelector('[data-k="cashier"]')||g.querySelector('[data-k="pass30"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='hop31';b.style.setProperty('--dl','.9s');
 b.innerHTML=`<span class="pic">${art('i:hop31')}</span><b>跳格子</b><span>${st==='ch'?'完成第六十三章就會打開':'數一數、拼一拼，跳格子'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($('#screen>.park>.pgrid')||$('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park hop31',e)}return r}}
try{PARKS.push('hop31')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="hop31"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const st=gate();const shake=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
 if(st==='ch'){hush();sayR([T('HS31_lock')]);shake();return}
 if(st==='app'){hush();sayR([T('HS31_lockApp')]);shake();return}
 V2.parkSeen=V2.parkSeen||{};
 const enter=()=>{V2.parkSeen.hop31=(V2.parkSeen.hop31||0)+1;sv2();try{sfx('pop')}catch(_){}S.from='park';hush();go('hop31')};
 const tryEnter=()=>{if(st==='pw'&&typeof window.__s3Gate==='function')return window.__s3Gate(enter);enter()};
 if((V2.parkSeen.hop31||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return tryEnter();
 const g=c.parentNode;$$('.pcard.uxsel',g).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();try{sfx('pop')}catch(_){}hush();sayR([T('HS31_card'),{pause:250},T('HS31_again')])}catch(_){}},true);

/* ---------- 操場場景（天氣、樹、溜滑梯、鞦韆、雲、葉子） ---------- */
const WEATHER=['sun','sun','cloud','rain'];
function yard(w){const g=uid(),h=uid();const sky=w==='sun'?['#8FD0FF','#DFF4FF']:w==='cloud'?['#B8C8DC','#E8EEF6']:['#A8C4E0','#E4EEF8'];
 return `<svg class="hs31bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8D2B0"/><stop offset="1" stop-color="#D8BC94"/></linearGradient></defs>
 <rect x="-2400" y="0" width="5600" height="450" fill="url(#${g})"/>${w==='sun'?`<circle cx="690" cy="70" r="34" fill="#FFE27A"/><circle cx="690" cy="70" r="46" fill="#FFE27A" opacity=".3"/>`:''}
 <g class="hs31cl"><ellipse cx="140" cy="70" rx="46" ry="16" fill="#fff" opacity=".9"/><ellipse cx="170" cy="60" rx="30" ry="14" fill="#fff" opacity=".9"/></g><g class="hs31cl b"><ellipse cx="520" cy="50" rx="40" ry="13" fill="#fff" opacity=".85"/></g>
 <rect x="-2400" y="210" width="5600" height="40" fill="#BFE3A8"/><path d="M-400 214 Q-200 200 0 214 T400 212 T800 214 T1200 212 V250 H-400Z" fill="#A8D890"/>
 <rect x="-2400" y="246" width="5600" height="210" fill="url(#${h})"/><rect x="-2400" y="455" width="5600" height="4000" fill="#D8BC94"/>
 <g transform="translate(40 96)"><rect x="34" y="60" width="16" height="96" rx="6" fill="#B8865A"/><circle cx="42" cy="50" r="46" fill="#7FC86A"/><circle cx="14" cy="70" r="30" fill="#8FD27A"/><circle cx="70" cy="66" r="32" fill="#8FD27A"/><circle cx="30" cy="34" r="12" fill="#fff" opacity=".18"/></g>
 <g transform="translate(640 120)"><path d="M10 120 V30 H40 L100 120" fill="none" stroke="#FF8FB8" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/><path d="M14 60 H36 M14 90 H36" stroke="#FFB8D0" stroke-width="5"/><path d="M40 30 L100 120" stroke="#FFD24D" stroke-width="12" stroke-linecap="round"/></g>
 <g transform="translate(470 120)" opacity=".85"><path d="M0 90 L20 0 H100 L120 90" fill="none" stroke="#9AA8C8" stroke-width="5"/><g class="hs31sw"><path d="M50 0 V58 M70 0 V58" stroke="#B8C0D8" stroke-width="2"/><rect x="44" y="56" width="32" height="6" rx="3" fill="#E8A860"/><circle cx="60" cy="40" r="8" fill="#FFE4D4"/><path d="M52 52 Q60 44 68 52 V60 H52Z" fill="#7FC8FF"/><path d="M53 34 Q60 28 67 34" stroke="#5A3A2A" stroke-width="3" fill="none"/></g></g>
 ${w==='rain'?[[150,330,46],[600,380,60],[300,420,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.28}" fill="#BFE0FF" opacity=".75"/><ellipse class="hs31pd" cx="${x-r*.3}" cy="${y-2}" rx="${r*.3}" ry="${r*.06}" fill="#FFFFFF" opacity=".8"/>`).join(''):''}
 ${[0,1,2,3].map(i=>`<path class="hs31lf" style="--d:${i*1.7}s;--x:${rnd(-20,30)}px" d="M${70+i*18} ${110+i*6} q6 -8 12 0 q-6 8 -12 0Z" fill="${['#9FDB8A','#FFC85A','#8FD27A','#F2A65A'][i]}"/>`).join('')}</svg>`}
const sparrow=()=>`<svg viewBox="0 0 60 50" aria-hidden="true"><ellipse cx="30" cy="30" rx="18" ry="13" fill="#B88A5A"/><ellipse cx="32" cy="34" rx="11" ry="8" fill="#F2E2C8"/><circle cx="44" cy="20" r="10" fill="#A87A4A"/><circle cx="47" cy="18" r="2.2" fill="#2A1A14"/><circle cx="47.6" cy="17.4" r=".7" fill="#fff"/><path d="M54 20 L60 22 L54 24Z" fill="#FFB33A"/><path d="M14 26 L2 20 L10 32Z" fill="#8A6A4A"/><path d="M26 42 V48 M34 42 V48" stroke="#E8A060" stroke-width="2"/><ellipse cx="42" cy="24" rx="3" ry="1.8" fill="#FF9AAE" opacity=".6"/></svg>`;
const friendArt=k=>{try{const A=window.ART31;if(A&&typeof A.friend==='function'){const s=A.friend(k,'happy');if(s&&s.length>40)return s}}catch(e){}try{return animal(k)}catch(e){return ''}};

/* ---------- 格子（1～10：1 2 3 單格、4|5 雙格、6 單格、7|8 雙格、9、10） ---------- */
const CELLS={1:[0,'m'],2:[1,'m'],3:[2,'m'],4:[3,'l'],5:[3,'r'],6:[4,'m'],7:[5,'l'],8:[5,'r'],9:[6,'m'],10:[7,'m']};
const cx=s=>s==='m'?110:s==='l'?70:150;const ry=r=>560-r*70;
const CHALK=[['#FFFFFF','#FFF3B0'],['#FFE27A','#FFFFFF'],['#9FD8FF','#FFFFFF'],['#FFB3D9','#FFFFFF']];
function board(lab,col,doodles,hz){const [a,b]=col;return `<svg class="hs31bd" viewBox="${hz?'40 40 220 620':'0 0 300 700'}" aria-hidden="false">
 <rect x="60" y="632" width="180" height="8" rx="4" fill="${a}" opacity=".85"/>
 ${Object.entries(CELLS).map(([n,[r,s]])=>{const x=cx(s),y=ry(r);const t=lab(+n);return `<g class="hs31c" data-n="${n}" role="button" aria-label="${esc(t.aria||n)}"><rect x="${x+3}" y="${y+3}" width="74" height="64" rx="${+n===10?28:6}" fill="#FFF8EA" fill-opacity=".78" stroke="#9A7650" stroke-width="7"/><rect class="hs31ck" x="${x+3}" y="${y+3}" width="74" height="64" rx="${+n===10?28:6}" fill="none" stroke="${a==='#FFFFFF'?'#FFFDF6':a}" stroke-width="3.6" stroke-dasharray="${+n%2?'0':'10 3'}"/><text x="${x+40}" y="${y+48}"${hz?` transform="rotate(-90 ${x+40} ${y+35})"`:''} font-size="${t.fs||36}" font-weight="700" text-anchor="middle" fill="${t.c||'#4A2E1A'}" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round" paint-order="stroke" font-family="${t.zy?'inherit':'var(--latin)'}">${esc(t.t)}</text></g>`}).join('')}
 ${doodles||''}</svg>`}
const sunD=(x,y,c)=>`<g transform="translate(${x} ${y})" opacity=".85"><circle r="12" fill="none" stroke="${c}" stroke-width="3"/>${[0,45,90,135,180,225,270,315].map(r=>`<path d="M0 -17 V-23" stroke="${c}" stroke-width="3" stroke-linecap="round" transform="rotate(${r})"/>`).join('')}</g>`;
const flowerD=(x,y,c)=>`<g transform="translate(${x} ${y})" opacity=".85">${[0,72,144,216,288].map(r=>`<ellipse cx="0" cy="-9" rx="5" ry="8" fill="none" stroke="${c}" stroke-width="2.6" transform="rotate(${r})"/>`).join('')}<circle r="3.5" fill="${c}"/></g>`;
const starD=(x,y,c)=>`<path transform="translate(${x} ${y})" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4Z" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" opacity=".85"/>`;

/* ---------- 畫面 ---------- */
let tok=0;
SCREENS.hop31=function(){const g0=gate();if(g0==='ch'||g0==='app'){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const my=++tok;const live=()=>my===tok&&S.screen==='hop31';const calm=RM();
 const host=document.getElementById('screen');
 host.innerHTML=`<div class="dball hs31g${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="hs31back">回遊樂園</button><h2 class="gtitle">跳格子</h2><button class="btn2 small" id="hs31book">${esc(T('HS31_book'))}</button></div><div class="hs31stage"></div></div>`;
 const stage=$('.hs31stage',host);$('#hs31back',host).onclick=()=>{tok++;hush();go('park')};$('#hs31book',host).onclick=()=>{sfx('pop');book()};
 const W=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,150):ms));
 menu();
 function menu(){const cards=[{v:'num',name:T('HS31_m_num'),pic:`<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="18" fill="#9AD8A0"/><text x="50" y="66" font-size="44" text-anchor="middle" fill="#fff" font-family="var(--latin)">6</text></svg>`,line:T('HS31_ml_num')},
   {v:'bag',name:T('HS31_m_bag'),pic:bagSVG(0),line:T('HS31_ml_bag')},
   {v:'pin',name:T('HS31_m_pin'),pic:`<svg viewBox="0 0 100 100"><rect x="10" y="10" width="80" height="80" rx="18" fill="#C9A8F5"/><text x="50" y="64" font-size="40" text-anchor="middle" fill="#fff">ㄒ</text></svg>`,line:T('HS31_ml_pin')}];
  stage.innerHTML=`<div class="hs31menu">${yard('sun')}</div>`;
  const GC=window.GC29;if(GC&&typeof GC.menu==='function'){GC.menu({game:'hop31',title:'跳格子',icon:art('i:hop31'),cards,into:$('.hs31menu',stage),ask:T('HS31_ask'),onPick:v=>play(v)});return}
  // 沒有 GC29 時的簡單選單
  $('.hs31menu',stage).insertAdjacentHTML('beforeend',`<div class="hs31m">${cards.map(c=>`<button class="hs31mc" data-v="${c.v}">${c.pic}<b>${esc(c.name)}</b></button>`).join('')}</div>`);
  sayR([T('HS31_ask')]);$$('.hs31mc',stage).forEach(b=>b.onclick=()=>{sfx('pop');hush();play(b.dataset.v)})}
 function play(mode){if(!live())return;const w=pick(WEATHER);const col=pick(CHALK);const fr=pick(['zebra63','alpaca61','fox64','raccoon62']);
  let gifts=[];try{const G=window.__S11GIFT;if(G)gifts=G.GIFTS.filter(x=>window.G22&&G22.has&&G22.has(x[0])).map(x=>x[0])}catch(e){}
  const dd=[sunD(250,90,col[1]),flowerD(30,300,'#FFB3D9'),starD(262,420,'#FFE27A'),flowerD(268,600,'#9FD8FF'),starD(34,520,'#FFFFFF')].filter(()=>Math.random()<.75).join('');
  stage.innerHTML=`<div class="hs31play">${yard(w)}<div class="hs31life"><span class="hs31sp a">${sparrow()}</span><span class="hs31sp b">${sparrow()}</span></div>
   <div class="hs31gw">${gifts.length?`<div class="hs31gd">${gifts.slice(0,4).map(id=>`<span>${(()=>{try{return window.__S11GIFT.svg(id)}catch(e){return ''}})()}</span>`).join('')}</div>`:''}<div class="hs31bw"></div><span class="hs31hero">${princess(S.look)}</span><span class="hs31bag0" hidden></span></div>
   <button class="hs31fr" aria-label="朋友">${friendArt(fr)}</button><div class="hs31ui"></div></div>`;
  const bw=$('.hs31bw',stage),hero=$('.hs31hero',stage),ui=$('.hs31ui',stage),bag0=$('.hs31bag0',stage),gw=$('.hs31gw',stage);
  $$('.hs31sp',stage).forEach(b=>b.onclick=()=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');try{tone(1400,0,.06,'sine',.05);tone(1700,.08,.06,'sine',.05)}catch(e){}sayR([T('HS31_bird')])});
  $('.hs31fr',stage).onclick=e=>{const b=e.currentTarget;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');sayR([T('HS31_friend')])};
  sayR([T('HS31_w_'+w)].concat(gifts.length?[{pause:250},T('HS31_doodle')]:[]));
  let lab=n=>({t:String(n)});let onTap=null;
  let hz=false,hzW=0,hzH=0;const sizeSv=()=>{const sv=$('.hs31bd',bw);if(!sv)return;sv.style.cssText=hz&&hzW?`position:absolute;left:50%;top:50%;width:${hzH}px;height:${hzW}px;transform:translate(-50%,-50%) rotate(90deg)`:''};
  const draw=()=>{bw.innerHTML=board(lab,col,dd,hz);sizeSv();$$('.hs31c',bw).forEach(c=>c.addEventListener('click',()=>{if(onTap)onTap(+c.dataset.n,c)}))};draw();
  // iPhone 橫放：格子改成橫的一排（整張轉 90 度：起跳線和 1 在左、10 在右；字反轉回來是正的），每格至少 44px
  const layout=()=>{try{const want=innerHeight<=500&&innerWidth>innerHeight;const root=stage.closest('.hs31g');if(want!==hz){hz=want;if(root)root.classList.toggle('hz',hz);draw()}
   if(hz){const R0=stage.getBoundingClientRect();if(!R0.width||!R0.height)return;const k=Math.min(R0.width*.7/620,R0.height*.62/220);hzW=Math.round(620*k);hzH=Math.round(220*k);gw.style.cssText=`width:${hzW}px;height:${hzH}px;top:auto;bottom:${Math.round(R0.height*.04)}px;max-width:none;aspect-ratio:auto`}else{hzW=hzH=0;gw.style.cssText=''}sizeSv()}catch(e){}};layout();
  const cellEl=n=>$(`.hs31c[data-n="${n}"]`,bw);
  const at=(n)=>{const g=n?cellEl(n):null;const wr=gw.getBoundingClientRect();let x,y;if(g){const r=g.getBoundingClientRect();x=r.left+r.width/2-wr.left;y=r.top+r.height*.8-wr.top}else{const r=bw.getBoundingClientRect();x=hz?r.left-wr.left-34:r.left-wr.left-r.width*.22;y=r.bottom-wr.top}
   // 主角整個留在畫面裡（iPhone 直放起跳時原本會被左邊裁掉一點）
   try{const sr=stage.getBoundingClientRect(),hw=(hero.getBoundingClientRect().width||0)/2+4;const lo=sr.left-wr.left+hw,hi=sr.right-wr.left-hw;if(hi>lo)x=Math.max(lo,Math.min(hi,x))}catch(e){}
   hero.style.left=x+'px';hero.style.top=y+'px'};
  const hop=n=>{at(n);hero.classList.remove('hop','l','r');void hero.offsetWidth;hero.classList.add('hop',Math.random()<.5?'l':'r');try{tone(520+(n||0)*30,0,.08,'triangle',.06)}catch(e){}};
  const fitYard=()=>{try{const sv=$('.hs31play>.hs31bg',stage);if(!sv)return;const R0=stage.getBoundingClientRect(),G=gw.getBoundingClientRect();const W=R0.width,H=R0.height;if(!W||!H||!G.height)return;let h=hz?(G.top-R0.top)-8:(G.top-R0.top)+G.height*.1-6;h=Math.max(H*.1,Math.min(H*.5,h));const k=h/250;sv.setAttribute('viewBox',`${(400-W/k/2).toFixed(1)} 0 ${(W/k).toFixed(1)} ${(H/k).toFixed(1)}`);sv.setAttribute('preserveAspectRatio','xMidYMin meet')}catch(e){}};fitYard();
  setTimeout(()=>{fitYard();at(0)},30);const onRz=()=>{if(!stage.isConnected){removeEventListener('resize',onRz);return}layout();fitYard();at(cur)};addEventListener('resize',onRz);
  let cur=0,miss=0;
  const bump=c=>{if(!c)return;c.classList.remove('hs31no');void c.getBBox;c.getBoundingClientRect();c.classList.add('hs31no');setTimeout(()=>c.classList.remove('hs31no'),500)};
  const glowC=n=>{const c=cellEl(n);if(c){c.classList.add('hs31gl');setTimeout(()=>c.classList.remove('hs31gl'),2400)}};
  const flyBag=async(n,i)=>{const c=cellEl(n);if(!c)return;const r=c.getBoundingClientRect(),wr=gw.getBoundingClientRect();bag0.hidden=false;bag0.innerHTML=bagSVG(i);bag0.style.left=(r.left+r.width/2-wr.left)+'px';bag0.style.top=(r.top+r.height/2-wr.top)+'px';bag0.classList.remove('land');void bag0.offsetWidth;bag0.classList.add('land');try{sfx('pop')}catch(e){}await W(500)};
  const bi=Math.floor(Math.random()*10);let sums=[];let rounds=0;
  const finish=()=>{onTap=null;end(mode)};
  // 1. 照數字跳
  if(mode==='num'){const targets=shuffle([3,4,5,6,7,8,9,10]).slice(0,3);
   const round=async()=>{if(!live())return;if(rounds>=targets.length)return finish();const N=targets[rounds];cur=0;at(0);bag0.hidden=true;
    ui.innerHTML=`<div class="hs31q"><b>${N}</b></div>`;sayR([`跳到${N}！`,{pause:200},T('HS31_next')]);miss=0;
    onTap=async(n,c)=>{if(n===cur+1){cur=n;hop(n);miss=0;sayR([String(n)]);if(n===N){onTap=null;await W(400);await flyBag(N,bi);sayR([T('HS31_arrive')]);try{burstEl(c,10)}catch(e){}rounds++;await W(1800);round()}}
     else{bump(c);miss++;if(miss===1)sayR([T('HS31_wrong')]);if(miss>=2)glowC(cur+1)}}};
   round();window.__hop31auto=async()=>{for(let g=0;g<40&&live()&&onTap;g++){onTap(cur+1,cellEl(cur+1));await new Promise(r=>setTimeout(r,120))}};return}
  // 2. 丟沙包
  if(mode==='bag'){const hard=S.diff!=='easy';const NT=2;
   const throwR=async()=>{if(!live())return;if(rounds>=NT){if(hard)return askSum();return finish()}cur=0;at(0);bag0.hidden=true;let k=rnd(2,8);if(rounds===1&&sums[0]+k>20)k=2;
    ui.innerHTML=`<button class="hs31thr" aria-label="丟沙包">${bagSVG(bi)}</button>`;sayR([T('HS31_throw')]);
    const tb=$('.hs31thr',ui);let thrown=false;onTap=null;
    tb.onclick=async()=>{if(thrown)return;thrown=true;tb.remove();await flyBag(k,bi);sums.push(k);sayR([`沙包落在${k}號！`,{pause:200},T('HS31_skip')]);await W(1200);go2(k)};
    window.__hop31auto=async()=>{tb.click();await new Promise(r=>setTimeout(r,calm?400:2000));for(let g=0;g<40&&live()&&onTap;g++){const n=want()===-1?K:want();onTap(n,cellEl(n));await new Promise(r=>setTimeout(r,160))}}};
   let back=false,picked=false,K=0;
   const want=()=>{if(!back){let n=cur+1;if(n===K)n++;return n}if(!picked&&cur===K+1)return -1;let n=cur-1;if(n===K)n--;return Math.max(n,0)};
   const go2=k=>{K=k;back=false;picked=false;miss=0;
    onTap=async(n,c)=>{const wnt=want();if(wnt===-1){if(n===K){picked=true;bag0.hidden=true;sayR([T('HS31_picked')]);try{sfx('gem')}catch(e){}return}bump(c);sayR([T('HS31_pick')]);return}
     if(n===K&&!picked){bump(c);sayR([T('HS31_skip')]);miss++;if(miss>=2)glowC(wnt);return}
     if(n!==wnt){bump(c);miss++;if(miss===1)sayR([T('HS31_wrong')]);if(miss>=2)glowC(wnt);return}
     cur=n;hop(n);miss=0;
     if(!back&&n===10){back=true;await W(300);sayR([T('HS31_turn')]);return}
     if(back&&!picked&&cur===K+1){sayR([T('HS31_pick')]);bag0.classList.add('hs31pk');return}
     if(back&&(n===1||(K===1&&n===2))){onTap=null;await W(500);cur=0;at(0);rounds++;await W(900);throwR()}}};
   const askSum=()=>{const s=sums[0]+sums[1];const ops=shuffle([s,...shuffle([s+1,s-1,s+2].filter(v=>v>0&&v!==s)).slice(0,2)]);
    ui.innerHTML=`<div class="hs31q sm"><span>${sums[0]}＋${sums[1]}＝？</span><div class="hs31ns">${ops.map(v=>`<button class="hs31nb" data-n="${v}">${v}</button>`).join('')}</div></div>`;sayR([T('HS31_sum')]);
    $$('.hs31nb',ui).forEach(b=>b.onclick=()=>{if(+b.dataset.n!==s){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');try{sfx('wrong')}catch(e){}return}try{sfx('ding22')}catch(e){}b.classList.add('ok');sayR([`${sums[0]}加${sums[1]}，等於${s}！`]);setTimeout(finish,1600)});
    window.__hop31auto=()=>$(`.hs31nb[data-n="${s}"]`,ui).click()};
   throwR();return}
  // 3. 拼音格子
  const hard=S.diff==='hard';
  const pool=Object.keys(ZYD).filter(w=>hard?(w.length===2&&!ZYD[w].z.includes('˙')):(w.length===1&&ZYD[w].ch<=63&&ZYD[w].z.length>=2));
  const words=shuffle(pool.slice()).slice(0,2);const PATH=[[1],[2],[3],[4,5],[6],[7,8],[9],[10]];
  const roundP=async()=>{if(!live())return;if(rounds>=words.length)return finish();const w=words[rounds];const z=ZYD[w].z;
   const seq=[];z.split(' ').forEach(s=>{let t='',b=s;if('ˊˇˋ'.includes(b.slice(-1))){t=b.slice(-1);b=b.slice(0,-1)}seq.push(...b);if(t)seq.push(t)});
   const L=Math.min(seq.length,PATH.length);const map={};const right={};
   PATH.forEach((cells,s)=>{if(s<L){const ok=cells.length>1?pick(cells):cells[0];cells.forEach(n=>{map[n]=n===ok?seq[s]:pick(['ㄅ','ㄇ','ㄉ','ㄊ','ㄚ','ㄛ','ㄜ','ㄞ','ㄡ','ˊ','ˋ'].filter(x=>x!==seq[s]))});right[s]=ok}else cells.forEach(n=>{map[n]='★'})});
   lab=n=>({t:map[n],zy:map[n]!=='★',fs:map[n]==='★'?26:40,c:map[n]==='★'?'#E89A10':undefined,aria:map[n]});draw();cur=0;at(0);bag0.hidden=true;let s=0;miss=0;
   ui.innerHTML=`<div class="hs31q zy"><span>${esc(z)}</span><button class="hs31spk" aria-label="再聽一次">${icn('🔊')}</button></div>`;$('.hs31spk',ui).onclick=()=>{sfx('pop');sayR([ZW(w)])};
   sayR([T('HS31_pin_q'),{pause:250},ZW(w)]);
   onTap=async(n,c)=>{if(s>=L)return;const ok=right[s];if(n!==ok){bump(c);miss++;if(miss===1)sayR([T('HS31_pin_w')]);if(miss>=2)glowC(ok);return}
    cur=n;hop(n);miss=0;const sym=seq[s];sayR('ˊˇˋ'.includes(sym)?[]:[ZR(sym)]);s++;if(s===L-1&&'ˊˇˋ'.includes(seq[L-1]))setTimeout(()=>sayR([T('HS31_pin_t')]),600);
    if(s>=L){onTap=null;await W(500);ui.innerHTML=`<div class="hs31q zy"><span>${esc(z)}</span><span class="hs31pp">${icn(ZYD[w].p)}</span></div>`;try{sfx('ding22')}catch(e){}sayR([ZW(w),{pause:150},(X.ZYL||{})[w]||w+'！']);rounds++;await W(2600);roundP()}};
   window.__hop31auto=async()=>{for(let g=0;g<20&&live()&&onTap&&s<L;g++){onTap(right[s],cellEl(right[s]));await new Promise(r=>setTimeout(r,120))}}};
  roundP()}
 function gems(){const k='hop31Day';const d=new Date().toDateString();const first=V2[k]!==d;V2[k]=d;const n=first?3:1;try{S.wallet+=n;save();renderBar&&renderBar()}catch(e){}sv2();return n}
 function end(mode){if(!live())return;let n=0;try{n=gems()}catch(e){}
  const left=BAGS.map((b,i)=>i).filter(i=>!kHas(BAGS[i][0]));const gi=left.length?pick(left):-1;let nw=false;
  if(gi>=0){try{if(window.KEEP29&&KEEP29.add){KEEP29.add('bag31',BAGS[gi][0],{name:BAGS[gi][1],svg:bagSVG(gi)});nw=true}}catch(e){console.log('hop31 keep',e)}}
  stage.innerHTML=`<div class="hs31end">${yard('sun')}<div class="hs31ec"><h3>${esc(T('HS31_done'))}</h3>${gi>=0?`<div class="hs31nb1">${bagSVG(gi)}<small>${esc(BAGS[gi][1])}</small></div><p>${esc(T('HS31_newbag'))}</p>`:`<p>${esc(T('HS31_allbag'))}</p>`}
   <p class="hs31gem">${typeof gem==='function'?gem('#7FD8FF'):''}<span>＋${n}</span></p><div class="hs31eb"><button class="btn hs31again">再玩一次</button><button class="btn2 hs31home">回遊樂園</button></div></div></div>`;
  try{if(!calm)confetti()}catch(e){}sayR([T('HS31_done'),{pause:250},gi>=0?T('HS31_newbag'):T('HS31_allbag')]);
  $('.hs31again',stage).onclick=()=>{sfx('pop');hush();menu()};$('.hs31home',stage).onclick=()=>{tok++;hush();go('park')}}
 function book(){const ov=overlay(screen,`<div class="card hs31book"><h2>${esc(T('HS31_book'))}</h2><div class="hs31bk">${BAGS.map((b,i)=>{const h=kHas(b[0]);return `<span class="hs31b1${h?'':' no'}">${h?bagSVG(i):'<svg viewBox="0 0 100 100"><rect x="18" y="20" width="64" height="62" rx="18" fill="none" stroke="#D8C8F0" stroke-width="4" stroke-dasharray="6 6"/></svg>'}<small>${h?esc(b[1]):'？'}</small></span>`}).join('')}</div><button class="btn" id="hs31bkx">好</button></div>`);
  sayR([T('HS31_bookSay')]);$('#hs31bkx',ov).onclick=()=>{hush();ov.remove()}}};

/* ---------- 樣式（雲飄、葉子落、小麻雀跳、鞦韆盪；主角上下彈、左右輕晃；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n31b-css';st.textContent=`
.hs31g .hs31stage{position:relative;flex:1 1 auto;min-height:0;border-radius:24px;overflow:hidden}
.hs31menu,.hs31play,.hs31end{position:absolute;inset:0}.hs31bg{position:absolute;inset:0;width:100%;height:100%}
.hs31cl{animation:hs31cl 40s linear infinite}.hs31cl.b{animation-duration:55s}@keyframes hs31cl{from{transform:translateX(-60px)}to{transform:translateX(160px)}}
.hs31lf{animation:hs31lf 7s ease-in infinite;animation-delay:var(--d)}@keyframes hs31lf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translate(var(--x),150px) rotate(200deg);opacity:0}}
.hs31sw{transform-origin:60px 0;animation:hs31sw 2.6s ease-in-out infinite}@keyframes hs31sw{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
.hs31pd{animation:hs31pd 2.4s ease-in-out infinite}@keyframes hs31pd{0%,100%{opacity:.3}50%{opacity:.95}}
.hs31life{position:absolute;inset:0;pointer-events:none}.hs31sp{position:absolute;width:54px;height:46px;pointer-events:auto;cursor:pointer;animation:hs31bob 1.4s ease-in-out infinite}.hs31sp.a{left:12%;bottom:30%}.hs31sp.b{right:10%;bottom:20%;animation-delay:.5s;transform:scaleX(-1)}.hs31sp svg{width:100%;height:100%}
.hs31sp.hop{animation:hs31jump .5s ease-out}@keyframes hs31bob{0%,100%{translate:0 0}50%{translate:0 -4px}}@keyframes hs31jump{0%{translate:0 0}40%{translate:0 -26px}100%{translate:0 0}}
.hs31gw{position:absolute;left:50%;top:20%;bottom:2%;transform:translateX(-50%);aspect-ratio:300/700;max-width:46%}.hs31bw{position:absolute;inset:0}.hs31bd{width:100%;height:100%;display:block;overflow:visible}
.hs31c{cursor:pointer}.hs31c text{pointer-events:none}.hs31c.hs31no rect{animation:hs31no .45s}.hs31c.hs31gl rect{fill:#C8F5DC}.hs31c.hs31gl rect.hs31ck{stroke:#2FB878;fill:none}@keyframes hs31no{0%,100%{transform:translateX(0)}30%{transform:translateX(-4px)}70%{transform:translateX(4px)}}
.hs31hero{position:absolute;left:-20%;top:100%;width:auto;height:25%;transform:translate(-50%,-92%);transition:left .38s ease-out,top .38s ease-out;pointer-events:none;z-index:3}.hs31hero svg{height:100%;width:auto}
.hs31hero.hop svg{animation:hs31hp .38s ease-out}.hs31hero.l svg{transform-origin:50% 100%}.hs31hero.r svg{transform-origin:50% 100%}
@keyframes hs31hp{0%{transform:translateY(0)}45%{transform:translateY(-22%) rotate(var(--tilt,3deg))}100%{transform:translateY(0)}}.hs31hero.l{--tilt:-4deg}.hs31hero.r{--tilt:4deg}
.hs31bag0{position:absolute;width:11%;aspect-ratio:1;transform:translate(-50%,-50%);z-index:2;pointer-events:none}.hs31bag0 svg{width:100%;height:100%}.hs31bag0.land{animation:hs31land .5s ease-out}.hs31bag0.hs31pk{filter:drop-shadow(0 0 8px #FFE27A)}
@keyframes hs31land{0%{transform:translate(-50%,-220%);opacity:.2}70%{transform:translate(-50%,-40%)}100%{transform:translate(-50%,-50%);opacity:1}}
.hs31gd{position:absolute;left:-34%;top:30%;display:flex;flex-direction:column;gap:8px;width:26%}.hs31gd span{display:block;opacity:.9}.hs31gd svg{width:100%;height:auto}
.hs31fr{position:absolute;right:6%;bottom:6%;width:min(16vw,140px);aspect-ratio:1;border:none;background:none;padding:0;cursor:pointer}.hs31fr svg{width:100%;height:100%}.hs31fr.hop{animation:hs31jump .5s ease-out}
.hs31ui{position:absolute;left:3%;top:4%;z-index:4;display:flex;flex-direction:column;gap:10px}
.hs31q{background:rgba(255,255,255,.95);border-radius:20px;padding:6px 20px;box-shadow:0 4px 0 #D8C8F8;display:flex;align-items:center;gap:10px}.hs31q b{font:700 clamp(40px,6vw,60px) var(--latin);color:#3A7AE0}.hs31q.zy span{font-size:clamp(30px,4.6vw,44px);color:#3A2A6A}
.hs31q.sm{flex-direction:column}.hs31q.sm span{font:700 clamp(30px,4.4vw,42px) var(--latin);color:#5A3AB0}.hs31ns{display:flex;gap:10px}.hs31nb{min-width:72px;min-height:60px;border:none;border-radius:16px;background:#fff;box-shadow:0 4px 0 #D8C8F8;font:700 28px var(--latin);color:#5A3AB0;cursor:pointer}.hs31nb.ok{box-shadow:0 0 0 4px #6FE3A8}
.hs31pp{width:64px;height:64px}.hs31pp svg{width:100%;height:100%}.hs31spk{width:52px;height:52px;border-radius:50%;border:none;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:8px;cursor:pointer}.hs31spk svg{width:100%;height:100%}
.hs31thr{width:clamp(96px,14vw,130px);aspect-ratio:1;border:none;border-radius:24px;background:rgba(255,255,255,.92);box-shadow:0 0 0 4px #FFE27A,0 4px 0 #D8C8F8;padding:10px;cursor:pointer;animation:hs31bob 1.2s ease-in-out infinite}.hs31thr svg{width:100%;height:100%}
.hs31m{position:absolute;inset:0;display:flex;gap:16px;align-items:center;justify-content:center}.hs31mc{width:min(26vw,200px);border:none;border-radius:22px;background:#fff;padding:10px;display:flex;flex-direction:column;align-items:center;font-size:20px;cursor:pointer}.hs31mc svg{width:80%;height:auto}
.hs31ec{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(90%,520px);background:linear-gradient(180deg,#5A3EC0,#4A2EA8);color:#fff;border-radius:26px;padding:16px 20px;text-align:center;box-shadow:0 8px 24px rgba(30,10,80,.35)}
.hs31ec h3{margin:0 0 6px;font-size:clamp(24px,3.6vw,32px)}.hs31nb1{display:flex;flex-direction:column;align-items:center;width:min(30vw,150px);margin:0 auto}.hs31nb1 svg{width:100%;height:auto}.hs31ec p{margin:6px 0;font-size:18px}
.hs31gem{display:flex;align-items:center;justify-content:center;gap:6px}.hs31gem svg{width:28px;height:28px}.hs31eb{display:flex;gap:14px;justify-content:center;margin-top:8px}.hs31eb .btn,.hs31eb .btn2{min-height:52px;min-width:140px}
.hs31book{max-width:min(94vw,640px);text-align:center}.hs31bk{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.hs31b1{display:flex;flex-direction:column;align-items:center;font-size:15px}.hs31b1 svg{width:100%;height:auto}.hs31b1.no{opacity:.6}
@media (orientation:portrait){.hs31gw{max-width:62%;top:18%}.hs31fr{width:22vw;bottom:2%}.hs31gd{display:none}.hs31ui{left:3%;top:2%}.hs31hero{height:26%}}
@media (max-height:500px){.hs31gw{max-width:32%;top:6%;bottom:1%}.hs31hero{height:34%}.hs31fr{width:12vw}}
.hs31g.hz .hs31gd{display:none}.hs31g.hz .hs31bag0{width:9%}.hs31g.hz .hs31hero{height:44%}.hs31g.hz .hs31ui{top:3%}
.hs31g.calm .hs31cl,.hs31g.calm .hs31lf,.hs31g.calm .hs31sw,.hs31g.calm .hs31pd,.hs31g.calm .hs31sp,.hs31g.calm .hs31thr,body.lite .hs31cl,body.lite .hs31lf,body.lite .hs31sw,body.lite .hs31pd,body.lite .hs31sp,body.lite .hs31thr{animation:none}
@media (prefers-reduced-motion:reduce){.hs31cl,.hs31lf,.hs31sw,.hs31pd,.hs31sp,.hs31thr,.hs31hero.hop svg,.hs31bag0.land{animation:none}.hs31hero{transition:none}}`;document.head.appendChild(st);
}catch(e){console.log('n31b',e);window.__hop31err=String(e&&e.stack||e)}}).toString()+')()')})();
