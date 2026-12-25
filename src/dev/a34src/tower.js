/* ================= 3.3 一起蓋積木塔（n34a3_tower.js，畫面 tower33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 完成第七十二章打開。先選夥伴（寵物或朋友），兩個人輪流放：她把積木拖到塔頂放開，夥伴放一塊積木或一樣好笑的東西。
 * 第一種玩法「蓋高高」：放歪了塔會搖，歪太多就嘩啦啦掉下來（好笑，不算輸），從最近的旗子再蓋；十塊一疊插一面旗子、念十、二十、三十；一百層最高。
 *   搖晃：上面全部積木的重心超出下面那塊的邊就倒（stab()），不用物理引擎。難度 assist／snap 照 S.diff 和剛剛玩得順不順（adapt）調。
 *   天空：C33 的 TOWERART33.mount／shape；沒有的時候用這裡的簡單版（介面一樣）。旗子：遊樂園禮物 tw33_*（G22）。
 * 好笑的東西 8 種（ITEMS）：下一塊壓上去各有反應；每十層一件小事（EVS）：小鳥、風、紙飛機（撿到藍圖）、夥伴打瞌睡、超大積木。
 * 存 V2.tw33＝{best 最高, cp 最近的旗子, bp 撿到的藍圖代號, n 玩幾次}；寶石每天第一次 3 顆、之後 1 顆（V2.tower33Day）。
 * 台詞 window.__s13data.TW33（dev/s13_tower.py → lines/TW33_tower.tsv）。測試：__tw33auto(偏多少)、__tw33state()、__tw33set({...})。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!window.__s13data||!window.__s13on)return;
const X=window.__s13data,T0=X.TW33||{},LB=X.TW33LABEL||{};const T=k=>T0[k]||'',B=k=>LB[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icn=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const sayR=p=>{try{return Promise.resolve(say((Array.isArray(p)?p:[p]).filter(x=>x!=null&&x!==''))).catch(()=>{})}catch(e){return Promise.resolve()}};
const sv2=()=>{try{save2()}catch(e){}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),rf=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const SX=k=>{try{sfx(k)}catch(e){}},tn=(f,at,l,ty,g)=>{try{tone(f,at||0,l||.1,ty||'triangle',g||.06)}catch(e){}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let uK=0;const uid=()=>'tw33'+(++uK).toString(36)+Math.random().toString(36).slice(2,5);
const st0=()=>{const o=V2.tw33&&typeof V2.tw33==='object'?V2.tw33:(V2.tw33={});if(!Array.isArray(o.bp))o.bp=[];return o};
const TA=()=>window.TOWERART33&&window.TOWERART33.ready?window.TOWERART33:null;
const C0=72;   // 完成第七十二章打開
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(C0-1):true}catch(e){return false}};
const webOK=()=>{try{return typeof s3Ok==='function'?!!s3Ok():true}catch(e){return true}};
function gate(){if(!((S.chDone|0)>=C0))return 'ch';if(!appOK())return 'app';if(!webOK())return 'pw';return ''}
try{const XX=window.__gateExt=window.__gateExt||{};XX.zones=Object.assign(XX.zones||{},{tower33:'games'});XX.gemDay=Object.assign(XX.gemDay||{},{tower33:'tower33Day'});XX.newest=['tower33'].concat((XX.newest||[]).filter(k=>k!=='tower33'))}catch(e){}
try{if(typeof UXPD!=='undefined')UXPD.tower33='一起蓋積木塔：輪流、對準、十個一疊數到一百'}catch(e){}

/* ---------- 圖：積木（TOWERART33.shape 有就用）、好笑的東西、卡片圖示 ---------- */
const COLS=['pink','yellow','blue','green','orange','purple','red'];const HEX={red:'#FF7E7E',orange:'#FFA95C',yellow:'#FFD24F',green:'#7BCB73',blue:'#62B0F2',purple:'#A892F2',pink:'#FF9CC0',white:'#F6F1FB',brown:'#C08A5E'};
const FACE=(w,h)=>{const k=Math.min(w,h)/60;return `<g transform="translate(${w/2} ${h/2}) scale(${k})"><circle cx="-13" cy="-3" r="4" fill="#4A2E3A"/><circle cx="13" cy="-3" r="4" fill="#4A2E3A"/><circle cx="-14.4" cy="-4.6" r="1.4" fill="#fff"/><circle cx="11.6" cy="-4.6" r="1.4" fill="#fff"/><path d="M-6 5 Q0 12 6 5" stroke="#4A2E3A" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="-22" cy="5" rx="4.6" ry="3" fill="#FF7E9C" opacity=".6"/><ellipse cx="22" cy="5" rx="4.6" ry="3" fill="#FF7E9C" opacity=".6"/></g>`};
function blockSVG(s,w,h,c,face){const A=TA();if(A&&A.shape){try{const r=A.shape(s,w,h,c,{face:face?1:0});if(r&&r.length>60)return r}catch(e){console.log('tw33 shape',e)}}
 const g=uid(),col=HEX[c]||c;const d=s==='arch'?`M4 0 H${w-4} Q${w} 0 ${w} 4 V${h} H${w*.68} Q${w*.68} ${h*.42} ${w/2} ${h*.42} Q${w*.32} ${h*.42} ${w*.32} ${h} H0 V4 Q0 0 4 0Z`:s==='trap'?`M${w*.1} 0 H${w*.9} Q${w*.94} 0 ${w*.95} 4 L${w} ${h} H0 L${w*.05} 4 Q${w*.06} 0 ${w*.1} 0Z`:`M8 0 H${w-8} Q${w} 0 ${w} 8 V${h-8} Q${w} ${h} ${w-8} ${h} H8 Q0 ${h} 0 ${h-8} V8 Q0 0 8 0Z`;
 return `<svg viewBox="-6 -6 ${w+12} ${h+12}" width="100%" height="100%" style="display:block;overflow:visible" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5A2A5A" stop-opacity=".2"/></linearGradient></defs><path d="${d}" fill="${col}"/><path d="${d}" fill="url(#${g})"/>${face?FACE(w,h):''}</svg>`}
// 好笑的東西：100×40 的格子裡，底是平的、上面可以再放；a＝0 平常、1 被壓到
const IT={
 cat:a=>`<path d="M8 40 Q2 20 22 16 Q50 6 78 16 Q98 22 92 40Z" fill="#FFB877"/><path d="M34 13 l3 10 M46 10.6 l2 10 M58 11 l1 10" stroke="#E08E48" stroke-width="3.4" stroke-linecap="round"/><path d="M90 38 Q102 34 97 22" stroke="#FFB877" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M6 12 L11 -1 L20 8Z M25 7 L34 -2 L38 11Z" fill="#FFB877"/><circle cx="22" cy="21" r="16.5" fill="#FFC48A"/>${a?'<circle cx="15.6" cy="20" r="3.6" fill="#fff"/><circle cx="15.6" cy="20.4" r="2.2" fill="#3A2A2A"/><path d="M25 21 h6.4" stroke="#7A4A2A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="22" cy="29" rx="3.4" ry="3" fill="#C8506A"/>':'<path d="M12 21 Q15.4 24.6 18.8 21 M25 21 Q28.4 24.6 31.8 21" stroke="#7A4A2A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M19 28 q3 2.4 6 0" stroke="#7A4A2A" stroke-width="2" fill="none" stroke-linecap="round"/>'}<ellipse cx="22" cy="25.4" rx="2.2" ry="1.6" fill="#FF8FA8"/><ellipse cx="9.4" cy="27" rx="3" ry="2" fill="#FF9AAE" opacity=".6"/><ellipse cx="34.6" cy="27" rx="3" ry="2" fill="#FF9AAE" opacity=".6"/>`,
 melon:a=>a?[4,28,52,76].map((x,i)=>`<path d="M${x-3} 40 H${x+25} Q${x+27} 40 ${x+26} 36 L${x+13} 6 Q${x+11} 2 ${x+9} 6 L${x-4} 36 Q${x-5} 40 ${x-3} 40Z" fill="#FF6472"/><path d="M${x-4} 35 H${x+26} V37 Q${x+26} 40 ${x+23} 40 H${x-1} Q${x-4} 40 ${x-4} 37Z" fill="#4FA85A"/><path d="M${x-3} 34 H${x+25}" stroke="#F4FFE4" stroke-width="2.6"/><ellipse cx="${x+8}" cy="22" rx="1.5" ry="2.4" fill="#4A2A2A"/><ellipse cx="${x+14}" cy="27" rx="1.5" ry="2.4" fill="#4A2A2A"/><ellipse cx="${x+11}" cy="15" rx="1.3" ry="2" fill="#4A2A2A"/>`).join('')
  :`<rect x="4" y="0" width="92" height="40" rx="20" fill="#5FBE62"/><path d="M20 1 Q12 20 20 39 M38 0 Q31 20 38 40 M62 0 Q69 20 62 40 M80 1 Q88 20 80 39" stroke="#3B8E4A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 9 Q30 3 48 4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/><circle cx="43" cy="19" r="2.8" fill="#2A3A2A"/><circle cx="57" cy="19" r="2.8" fill="#2A3A2A"/><path d="M46 25 Q50 29 54 25" stroke="#2A3A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
 cake:a=>`<rect x="6" y="${a?12:8}" width="88" height="${a?28:32}" rx="5" fill="#F7CF94"/><rect x="6" y="${a?24:22}" width="88" height="6" fill="#FF8FA8"/><path d="M4 ${a?16:12} Q4 ${a?6:2} 14 ${a?6:2} H86 Q96 ${a?6:2} 96 ${a?16:12} Q94 ${a?26:18} 88 ${a?18:13} Q82 ${a?32:22} 74 ${a?18:13} Q66 ${a?28:20} 58 ${a?18:13} Q50 ${a?34:23} 42 ${a?18:13} Q34 ${a?27:20} 26 ${a?18:13} Q18 ${a?32:22} 12 ${a?18:13} Q6 ${a?26:18} 4 ${a?16:12}Z" fill="#FFFDF6"/>${a?'<circle cx="0" cy="10" r="4" fill="#FFFDF6"/><circle cx="101" cy="14" r="5" fill="#FFFDF6"/><circle cx="-5" cy="22" r="2.6" fill="#FFFDF6"/>':[20,50,80].map(x=>`<circle cx="${x}" cy="1" r="5.6" fill="#FF5A72"/><path d="M${x-3} -4 L${x} -1 L${x+3} -4" stroke="#4FA85A" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('')}`,
 spring:a=>`<rect x="6" y="${a?12:0}" width="88" height="7" rx="3.5" fill="#FF8FA8"/><rect x="6" y="33" width="88" height="7" rx="3.5" fill="#6FB4F5"/>${[24,50,76].map(x=>`<path d="M${x-8} ${a?20:8} L${x+8} ${a?22:13} L${x-8} ${a?25:18} L${x+8} ${a?27:23} L${x-8} ${a?30:28} L${x+8} 33" stroke="#B8A0E8" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}`,
 snail:a=>`<rect x="4" y="12" width="92" height="28" rx="8" fill="#8FD88A"/><path d="M10 18 H60" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/><path d="M22 40 V30 M50 40 V28 M78 40 V31" stroke="#5FB868" stroke-width="4" stroke-linecap="round"/>${[14,36,62,86].map((x,i)=>`<circle cx="${x}" cy="${14+(i%2)*3}" r="4" fill="${['#FFD24D','#FF9AB8'][i%2]}"/>`).join('')}`,
 clock:a=>`<rect x="8" y="6" width="84" height="34" rx="15" fill="#FF8A6A"/><circle cx="28" cy="3" r="7" fill="#FFD24D"/><circle cx="72" cy="3" r="7" fill="#FFD24D"/><rect x="47" y="-4" width="6" height="10" rx="3" fill="#C8604A"/><rect x="18" y="11" width="64" height="24" rx="11" fill="#FFFDF4"/><circle cx="38" cy="22" r="${a?4:2.8}" fill="#4A2E3A"/><circle cx="62" cy="22" r="${a?4:2.8}" fill="#4A2E3A"/>${a?'<ellipse cx="50" cy="29" rx="5" ry="4" fill="#C8506A"/><path d="M0 0 l-8 -6 M-2 10 h-9 M100 0 l8 -6 M102 10 h9" stroke="#FFB020" stroke-width="4" stroke-linecap="round"/>':'<path d="M45 27 Q50 31 55 27" stroke="#4A2E3A" stroke-width="2.2" fill="none" stroke-linecap="round"/>'}`,
 jelly:a=>`<path d="M8 40 Q6 4 22 2 H78 Q94 4 92 40Z" fill="#B892F2" opacity=".86"/><path d="M18 34 Q16 10 28 8 H50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><circle cx="42" cy="22" r="3" fill="#4A2E5A"/><circle cx="60" cy="22" r="3" fill="#4A2E5A"/><path d="M46 28 Q51 ${a?36:32} 56 28" stroke="#4A2E5A" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="35" cy="28" rx="4" ry="2.4" fill="#FF8FC0"/><ellipse cx="67" cy="28" rx="4" ry="2.4" fill="#FF8FC0"/>`,
 toast:a=>`${a?'':'<path d="M26 4 Q26 -8 36 -8 H42 Q50 -8 50 4Z M52 4 Q52 -8 60 -8 H66 Q76 -8 76 4Z" fill="#F0BE7A"/>'}<rect x="6" y="2" width="88" height="38" rx="12" fill="#7FC8E8"/><rect x="20" y="1" width="60" height="6" rx="3" fill="#3A6A8A"/><path d="M14 12 Q16 7 24 7 H40" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><circle cx="42" cy="22" r="3" fill="#2A4A5A"/><circle cx="58" cy="22" r="3" fill="#2A4A5A"/><path d="M45 28 Q50 33 55 28" stroke="#2A4A5A" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="90" y="${a?14:22}" width="9" height="7" rx="3" fill="#FFD24D"/>`};
const itemSVG=(k,a)=>`<svg viewBox="0 0 100 40" width="100%" height="100%" preserveAspectRatio="none" style="display:block;overflow:visible" aria-hidden="true">${IT[k](a?1:0)}</svg>`;
const SNAIL='<svg viewBox="0 0 60 44" aria-hidden="true"><path d="M6 40 Q4 30 14 32 H44 Q56 32 56 40Z" fill="#FFD9A0"/><path d="M50 34 V18 M56 35 L60 20" stroke="#FFD9A0" stroke-width="3.4" stroke-linecap="round"/><circle cx="50" cy="17" r="3" fill="#4A2E3A"/><circle cx="60" cy="19" r="3" fill="#4A2E3A"/><circle cx="26" cy="21" r="17" fill="#FF9AB8"/><path d="M26 21 m0 -5 a5 5 0 1 1 -5 5 a10 10 0 1 1 10 10" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>';
const BIRD='<svg viewBox="0 0 60 50" aria-hidden="true"><path d="M24 44 V49 M33 44 V49" stroke="#F0953A" stroke-width="3" stroke-linecap="round"/><ellipse cx="29" cy="30" rx="19" ry="15" fill="#6FB4F5"/><path d="M12 28 L0 22 L6 34Z" fill="#4A8FD6"/><circle cx="42" cy="18" r="11" fill="#7FC0F8"/><circle cx="45" cy="16" r="2.6" fill="#2A2A4A"/><path d="M52 17 L60 20 L52 23Z" fill="#FFB02E"/><ellipse cx="40" cy="22" rx="3" ry="2" fill="#FF9AAE" opacity=".7"/><path class="tw33wg" d="M20 26 Q30 16 38 30 Q28 38 20 26Z" fill="#4A8FD6"/></svg>';
const PLANE='<svg viewBox="0 0 80 56" aria-hidden="true"><path d="M4 28 L76 4 L50 52 L36 36Z" fill="#fff"/><path d="M76 4 L36 36 L34 52 L46 42Z" fill="#CFE0FF"/><path d="M4 28 L76 4 L36 36Z" fill="#EAF2FF"/><path d="M22 24 l4 3 M32 21 l4 3" stroke="#7FB8F5" stroke-width="2.4" stroke-linecap="round"/></svg>';
const CLOUD='<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M18 40 Q2 40 4 28 Q6 18 20 20 Q24 4 44 6 Q56 -2 70 8 Q92 2 98 18 Q116 18 116 30 Q116 42 100 40Z" fill="#fff"/><path d="M20 38 Q60 46 100 38" stroke="#DCE8FF" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
const FLAGN=(n,c)=>`<svg viewBox="0 0 70 80" aria-hidden="true"><rect x="8" y="4" width="6" height="76" rx="3" fill="#C08A50"/><circle cx="11" cy="5" r="5" fill="#FFD24D"/><path d="M14 10 Q30 4 42 10 T68 10 V42 Q54 48 42 42 T14 43Z" fill="${c}"/><text x="41" y="35" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="25" fill="#fff">${n}</text></svg>`;
const FC=['#FF7A92','#F0A030','#4FA8E8','#5FB868','#A07CE8','#FF8A5A','#E86AA8','#4FB8B0','#7A8CF0','#F05A6A'];
const PLAIN=[['p1','紅色旗子','#FF7A92'],['p2','藍色旗子','#5FA8F0'],['p3','黃色旗子','#FFC23D']];
const plainSVG=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="13" y="6" width="5" height="54" rx="2.5" fill="#B98450"/><circle cx="15.5" cy="6" r="4.4" fill="#FFD24D"/><path d="M18 11 Q30 5 41 10 T60 10 V40 Q50 45 40 40 T18 41Z" fill="${c}"/></svg>`;
const cardIcon=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="44" fill="#DDF1FF"/><ellipse cx="50" cy="90" rx="30" ry="4" fill="#3A2A5A" opacity=".14"/>${[[24,70,52,18,'pink'],[30,52,44,18,'yellow'],[27,34,46,18,'blue']].map(([x,y,w,h,c])=>`<svg x="${x-3}" y="${y-3}" width="${w+6}" height="${h+6}" viewBox="0 0 ${w+6} ${h+6}"><rect x="3" y="3" width="${w}" height="${h}" rx="5" fill="${HEX[c]}"/><rect x="6" y="5" width="${w*.5}" height="4" rx="2" fill="#fff" opacity=".6"/></svg>`).join('')}<path d="M50 34 V8" stroke="#B98450" stroke-width="3.4" stroke-linecap="round"/><path d="M51 9 Q60 5 68 9 T80 9 V22 Q74 25 67 21 T51 22Z" fill="#FF7A92"/></svg>`;
try{if(!Object.prototype.hasOwnProperty.call(ICONART,'i:tower33'))Object.defineProperty(ICONART,'i:tower33',{configurable:true,enumerable:true,get(){try{const A=window.ART33;const s=A&&A.item?A.item('tower33'):'';if(s)return s}catch(e){}return cardIcon()}})}catch(e){}

/* ---------- 遊樂園卡片（做法同小牙醫） ---------- */
function mkCard(g){if(!g||g.querySelector('[data-k="tower33"]'))return;const s=gate(),lk=s==='ch'||s==='app';const after=g.querySelector('[data-k="dent32"]')||g.querySelector('[data-k="hop31"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='tower33';b.style.setProperty('--dl','.95s');
 b.innerHTML=`<span class="pic">${icn('i:tower33')}</span><b>${B('title')}</b><span>${s==='ch'?'完成第七十二章就會打開':'跟好朋友輪流放積木'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($('#screen>.park>.pgrid')||$('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park tower33',e)}return r}}
try{PARKS.push('tower33')}catch(e){}
let pickT=0;const L12=()=>(window.__s12data||{}).DT32||{};
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="tower33"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const s=gate();const shake=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
 if(s==='ch'||s==='app'){hush();sayR([T(s==='ch'?'lock':'lockApp')]);shake();return}
 V2.parkSeen=V2.parkSeen||{};const enter=()=>{V2.parkSeen.tower33=(V2.parkSeen.tower33||0)+1;sv2();SX('pop');S.from='park';hush();go('tower33')};
 const tryEnter=()=>{if(s==='pw'&&typeof window.__s3Gate==='function')return window.__s3Gate(enter);enter()};
 if((V2.parkSeen.tower33||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return tryEnter();
 const g=c.parentNode;$$('.pcard.uxsel',g).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();SX('pop');hush();sayR([T('card'),{pause:250},L12().DT32_again||''])}catch(_){}},true);

/* ---------- 夥伴：寵物＋認識的朋友 ---------- */
const PALS=[['rhino72',72,'墩墩'],['donkey71',71,'朵朵'],['cheetah73',73,'飛飛'],['parrot74',74,'巧巧'],['goat75',75,'山羊爺爺'],['fox64',64,'狐狸'],['zebra63',63,'斑馬'],['raccoon62',62,'浣熊'],['elephant66',66,'大象'],['beaver69',69,'河狸'],['bunny',2,'小兔子'],['bear',3,'小熊']];
const palSVG=(k,pose)=>{if(k==='pet'){try{return myPet()}catch(e){return ''}}try{const s=window.__s13friendSVG&&__s13friendSVG(k,{pose:pose||'stand',ear:'up',prop:'none'});if(s)return s}catch(e){}try{return `<svg viewBox="0 0 100 100">${String(animal(k)).replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,'')}</svg>`}catch(e){return ''}};
function palCards(){const ok=PALS.filter(p=>(S.chDone|0)>=p[1]&&palSVG(p[0]));const nw=ok.filter(p=>p[1]>=71),old=ok.filter(p=>p[1]<71);const out=[];try{if(S.look.pet&&myPet())out.push(['pet',0,'我的寵物'])}catch(e){}
 const a=shuf(nw).slice(0,2);if(!a.some(p=>p[0]==='rhino72')&&nw.length)a[0]=nw.find(p=>p[0]==='rhino72')||a[0];a.forEach(p=>out.push(p));shuf(old).slice(0,4-out.length).forEach(p=>out.push(p));return out.slice(0,4)}

/* ---------- 天空和地面：C33 的 TOWERART33.sky 切成一段一段（十層一段），每段畫成點陣圖再搬，用到才載入，舊 iPad 也順 ----------
 * world({W,H,lh,ground})：box 放進畫面；set(層數)、gy 地面、x 塔的中心、idle() 有空時多載一段、off() 收掉（把圖放掉）。
 * 地面：park 遊樂園草地（一開始就有）、garden 城堡花園（SHOP13 買到以後可以選，圖是 C33 的 C34KIT.garden）。 */
const SKC=[[3,'#8FD3F8','#CDEBFC','#F2FBFF'],[17,'#68BCF4','#A9DCFB','#E6F6FF'],[35,'#7AAEF2','#BBD6FB','#FFEFE0'],[52,'#A99BF0','#F5B4DC','#FFE3BE'],[70,'#37429A','#7C72CC','#E2A6D6'],[92,'#141A4C','#2C3182','#6A50AE']];
const mixT=v=>{let i=0;while(i<SKC.length-1&&v>SKC[i+1][0])i++;if(v<=SKC[0][0])return [0,0];if(i===SKC.length-1)return [i,0];const t=(v-SKC[i][0])/(SKC[i+1][0]-SKC[i][0]);return [i,t*t*(3-2*t)]};
const topEls=s=>{const re=/<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;let m,d=0,a=-1;const o=[];while((m=re.exec(s))){if(m[1]){d--;if(d===0)o.push(s.slice(a,re.lastIndex));continue}if(d===0)a=m.index;if(m[4]){if(d===0)o.push(s.slice(a,re.lastIndex))}else d++}return o};
const cleanA=s=>s.replace(/<([a-zA-Z][\w:-]*)((?:\s+[^\s=>\/]+="[^"]*")+)\s*(\/?)>/g,(m,t,at,sl)=>{const seen=new Set();return '<'+t+at.replace(/\s+([^\s=>\/]+)="[^"]*"/g,(x,n)=>{if(seen.has(n))return '';seen.add(n);return x})+(sl?'/':'')+'>'});
// 一段天空的圖：跟 TOWERART33.sky 要一張靜態圖，拿出那一段（用 y 位置認）
const skyParts=(v,w,h,lh)=>{const s=TA().sky(v,w,h,{lh});const a=s.indexOf('<g clip-path='),b=s.indexOf('>',a)+1;return topEls(s.slice(b,s.lastIndexOf('</g></svg>')))};
const GYof=(w,h)=>h*(h>w?.85:.87);
const chunkSVG=(j,w,h,lh)=>{const v=Math.max(14,j*10+4),y=GYof(w,h)-(j+1)*10*lh+v*lh;let best='',bd=2;for(const e of skyParts(v,w,h,lh)){const m=/^<g transform="translate\(0 (-?[\d.]+)\)">/.exec(e);if(m){const d=Math.abs(+m[1]-y);if(d<bd){bd=d;best=e.slice(m[0].length,-4)}}}return best};
const starSVG=(i,w,h,lh)=>skyParts(SKC[i][0],w,h,lh).filter(e=>!/^<g transform="translate\(0 /.test(e)&&!/^<defs/.test(e)&&!/^<rect/.test(e)).join('');
// 遊樂園草地：遠遠的摩天輪和小帳篷、花、木頭圓台（用 C33 的工具畫；沒有就用簡單草地）
const parkSVG=(w,h)=>{const k=window.C34KIT;const pf=`<rect x="0" y="${h*.6}" width="${w}" height="${h*.4}" fill="#98DA76"/><ellipse cx="${w/2}" cy="${GYof(w,h)}" rx="${w*.3}" ry="${h*.05}" fill="#F0C48A"/>`;if(!k||!k.run)return pf;try{return k.run(w,h,{lite:RM()},()=>{const {at,E,C,R,P,L,ridge,trow,tree,bed,grass,bushF,grad,bfly}=k,p=h>w,hz=p?214:212,cy=p?338:346,WH='#FFFFFF';
 const RBW=['#FF8A8A','#FFB36A','#FFD95A','#8ED27A','#7EC6F0','#B8A4F4','#FF9CC0','#7ED2C8'];
 const wheel=(x,y,q)=>at(x,y,q,P('M-46 0L-4 -96H4L46 0H36L0 -84L-36 0Z','#C8B8E8')+C(0,-96,74,'none',' stroke="#D8CCF2" stroke-width="7"')+C(0,-96,60,'none',' stroke="#EDE6FA" stroke-width="4"')+[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return L(`M0 -96L${(Math.cos(a)*74).toFixed(1)} ${(-96+Math.sin(a)*74).toFixed(1)}`,'#D8CCF2',3.4)}).join('')+C(0,-96,13,'#FFD95A')+C(0,-96,7,'#FFF2B8')+[...Array(8)].map((_,i)=>{const a=i*Math.PI/4+.39,X=Math.cos(a)*74,Y=-96+Math.sin(a)*74;return P(`M${(X-11).toFixed(1)} ${(Y-4).toFixed(1)}h22v10q-11 10 -22 0z`,RBW[i])+P(`M${(X-13).toFixed(1)} ${(Y-4).toFixed(1)}q13 -13 26 0z`,WH)}).join(''));
 const tent=(x,y,q,c)=>at(x,y,q,E(0,1,48,5,'#2A4A3A',' opacity=".14"')+R(-40,-46,80,46,'#FFF6EA',3)+[-3,-1,1].map(i=>R(i*13.3,-46,13.3,46,c,0,' opacity=".35"')).join('')+P('M-52 -44Q-26 -52 0 -84Q26 -52 52 -44Z',c)+P('M-18 -47Q-8 -58 0 -84Q8 -58 18 -47Z',WH,' opacity=".7"')+[-4,-3,-2,-1,0,1,2,3].map(i=>P(`M${i*13} -45h13v5a6.5 6 0 0 1 -13 0z`,i%2?c:WH)).join('')+P('M-12 0V-20A12 12 0 0 1 12 -20V0Z','#8A6AB8')+L('M0 -84V-97','#C08A50',2)+P('M0 -97h15l-4 5l4 5h-15z','#FFD24A'));
 let s=ridge(hz+6,44,531,'#C2E2F2',{soft:1,a:.9,w:190})+`<g opacity=".92">${wheel(p?318:250,hz+16,p?.8:1.05)}${tent(p?462:486,hz+18,p?.7:.95,'#FF8FB0')}${tent(p?520:600,hz+20,p?.52:.72,'#7EC6F0')}</g>`+ridge(hz+12,22,532,'#B4E0A6',{soft:1})+trow(hz+15,533,.58,'gygogpg',{st:44});
 s+=at(400,hz+22,1,P('M-1400 4Q-700 -6 0 0T1400 4V420H-1400Z',grad('pk',[[0,'#B6E88E'],[.35,'#9ADC78'],[1,'#7CC860']])))+[[120,hz+46,150],[440,hz+42,220],[700,hz+52,150]].map(([a,b,q])=>at(a,b,1,E(0,0,q,7,'#CEF4A4',' opacity=".55"'))).join('');
 const rx=p?150:226,ry=p?32:38;s+=at(400,cy,1,E(0,8,rx+4,ry,'#A8703E',' opacity=".75"')+E(0,0,rx,ry,'#F2C98E')+E(0,0,rx*.86,ry*.84,'#FADDAE')+E(0,0,rx*.5,ry*.48,'#F4CE96')+[-.62,-.3,0,.3,.62].map(f=>L(`M${(f*rx).toFixed(1)} ${(-ry*Math.sqrt(1-f*f)*.98).toFixed(1)}V${(ry*Math.sqrt(1-f*f)*.98).toFixed(1)}`,'#DDAA6C',1.6)).join('')+[...Array(18)].map((_,i)=>{const a=i/18*6.283;return C(Math.cos(a)*rx*.93,Math.sin(a)*ry*.92,3.4,['#FF9AB8','#FFD95A','#8ED2F4'][i%3])}).join(''));
 s+=grass(hz+30,392,RM()?14:46,535,{fl:.45,no:[[400-rx-20,400+rx+20,cy-60,cy+50]]})+(p?bed(140,384,1.1,84)+bed(670,384,1.1,84):bed(104,374,1.2,104)+bed(700,374,1.2,104)+bushF(6,402,.9)+bushF(792,402,1));
 return s+bfly(p?540:520,p?262:258,1,'#FFB0CC','#FFE0EC')+bfly(p?290:276,p?292:300,.9,'#FFD95A','#FFF0B0')})}catch(e){console.log('tw33 park',e);return pf}};
const groundSVG=(k,w,h)=>{if(k==='garden')try{const q=window.C34KIT;if(q&&q.garden)return q.garden(w,h,{lite:RM()})}catch(e){}return parkSVG(w,h)};
// 畫成點陣圖：一次一張，張跟張中間讓畫面喘口氣；失敗就直接放 svg
const RQ={q:[],on:0};const pump=()=>{if(RQ.on||!RQ.q.length)return;RQ.on=1;const f=RQ.q.shift();const nx=()=>{setTimeout(()=>{RQ.on=0;pump()},30)};try{Promise.resolve(f()).then(nx,nx)}catch(e){nx()}};
const raster=(mk,w,h,pad,q,alive)=>new Promise(res=>{RQ.q.push(()=>new Promise(done=>{if(!alive()){done();return res(null)}let body='';try{body=mk()}catch(e){console.log('tw33 raster',e)}if(!body){done();return res(null)}const H1=h+pad*2,cw=Math.round(w*q),ch=Math.round(H1*q);const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 ${-pad} ${w} ${H1}" width="${cw}" height="${ch}">${cleanA(body)}</svg>`;
 const raw=()=>{const d=document.createElement('div');d.innerHTML=svg.replace(/ width="\d+" height="\d+">/,' width="100%" height="100%" style="display:block">');return d};const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const im=new Image();im.onload=()=>{requestAnimationFrame(()=>{let c=null;try{c=document.createElement('canvas');c.width=cw;c.height=ch;c.getContext('2d').drawImage(im,0,0,cw,ch)}catch(e){c=raw()}URL.revokeObjectURL(url);done();res(c)})};im.onerror=()=>{console.log('tw33 raster err');URL.revokeObjectURL(url);done();res(raw())};im.src=url}));pump()});
const world=o=>{const w=o.W,h=o.H,lh=o.lh||h*.085,m=10*lh;let on=1,last=0;const box=document.createElement('div');box.className='tw33sky';const alive=()=>on;const dp=Math.min(window.devicePixelRatio||1,RM()?1:1.5);const Q=ph=>Math.min(dp,Math.sqrt((RM()?9e5:1.5e6)/(w*ph)));
 const lay=c=>{const d=document.createElement('div');d.className=c;box.appendChild(d);return d};const free=d=>{const c=d&&d.querySelector('canvas');if(c)c.width=c.height=1};
 const put=(d,c)=>{if(!c||!on)return;c.classList.add('tw33im');d.appendChild(c);d.classList.add('in')};
 const SK=SKC.map(c=>{const d=lay('s');d.style.background=`linear-gradient(180deg,${c[1]},${c[2]} 55%,${c[3]})`;return d}),ST={};const GR=lay('g');const CH=new Map();const has=()=>!!(TA()&&TA().sky);
 const star=i=>{if(i<4||ST[i]||!has())return;ST[i]=1;raster(()=>starSVG(i,w,h,lh),w,h,0,Math.min(1,Q(h)),alive).then(c=>put(SK[i],c))};
 const PDM=Math.round(m*.5),pdOf=j=>j===4||j===10?PDM:Math.round(m*.32);const near=j=>{if(j<0||j>10||CH.has(j)||!has())return;const d=lay('c');d.style.visibility='hidden';const PD=pdOf(j);d.style.top=-PD+'px';d.style.height=(m+PD*2)+'px';CH.set(j,d);raster(()=>chunkSVG(j,w,h,lh),w,m,PD,Q(m+PD*2),()=>on&&CH.has(j)).then(c=>{if(CH.has(j))put(d,c)});if(CH.size>5){const f=[...CH.keys()].sort((a,b)=>Math.abs(b-j)-Math.abs(a-j))[0];free(CH.get(f));CH.get(f).remove();CH.delete(f)}};
 const show=(d,v)=>{const q=v?'visible':'hidden';if(d.style.visibility!==q)d.style.visibility=q};
 raster(()=>groundSVG(o.ground,w,h),w,h,0,Q(h),alive).then(c=>put(GR,c));
 const V={box,w,h,lh,gy:GYof(w,h),x:w/2,ground:o.ground,off(){on=0;free(GR);SK.forEach(free);CH.forEach(free);box.remove();CH.clear()},idle(){near(Math.floor((last*lh+V.gy)/m)+1);star(mixT(last+8)[0]);star(mixT(last+8)[0]+(mixT(last+8)[1]>0?1:0));V.set(last)},
  set(v){if(!on)return;last=v=Math.max(0,+v||0);const dy=v*lh,[i,t]=mixT(v);SK.forEach((d,q)=>{const a=q===i?1:q===i+1?t:0;show(d,a>.004);if(a>0&&d._a!==a){d._a=a;d.style.opacity=a.toFixed(3)}});if(i>3)star(i);if(t>0&&i>2)star(i+1);show(GR,dy<h*.62);GR.style.transform=`translate3d(0,${dy.toFixed(1)}px,0)`;
   const j0=Math.max(0,Math.floor((dy-(h-V.gy)-m*.32)/m)),j1=Math.floor((dy+V.gy)/m);if(j0===5)near(4);for(let j=j0;j<=j1;j++)near(j);CH.forEach((d,j)=>{const y=V.gy-(j+1)*m+dy,PD=pdOf(j);show(d,y<h+PD&&y+m+PD>0);d.style.transform=`translate3d(0,${y.toFixed(1)}px,0)`})}};V.set(0);return V};
const owns=()=>{try{return !!(window.SHOP13&&SHOP13.has&&SHOP13.has('tower33_garden'))}catch(e){return false}};

@@SCN@@
/* ---------- 畫面 ---------- */
let tok=0;
// 收藏櫃「積木模型」：存檔只存代號和名字，圖要看的時候才跟 TOWERART33 拿
try{const K=window.KEEP29;if(K&&K.list&&!K.__m33){K.__m33=1;const _l=K.list;K.list=function(c){const r=_l.apply(this,arguments);r.forEach(x=>{if(x.cat==='model33'&&!x.svg)Object.defineProperty(x,'svg',{configurable:true,enumerable:true,get(){try{return TA().blueprint(x.id).icon||''}catch(e){return ''}}})});return r}}}catch(e){console.log('tw33 keep',e)}
SCREENS.tower33=function(){const g0=gate();if(g0==='ch'||g0==='app'){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const my=++tok;const live=()=>my===tok&&S.screen==='tower33';const calm=RM();const host=document.getElementById('screen');
 host.innerHTML=`<div class="dball tw33g${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="tw33back">${B('home')}</button><h2 class="gtitle">${B('title')}</h2><button class="btn2 small tw33fin" id="tw33fin" hidden>${B('fin')}</button></div><div class="tw33stage m34s"></div></div>`;
 const stage=$('.tw33stage',host);let G=null,sky=null,raf=0,TW=[],tl=0,MODE='';
 // 天空：這一次玩都用同一個（大小或場地變了才重做）
 const lhOf=(w,h)=>{const port=h>w,short=h<380;return Math.round(short?Math.max(30,h*.115):port?Math.min(62,h*.082):Math.min(62,h*.088))};
 const useSky=(el,v)=>{const w=el.clientWidth||800,h=el.clientHeight||500,g=o.gd==='garden'&&owns()?'garden':'park';if(!sky||sky.w!==w||sky.h!==h||sky.ground!==g){if(sky)sky.off();sky=world({W:w,H:h,lh:lhOf(w,h),ground:g})}el.insertBefore(sky.box,el.firstChild);sky.set(v||0);return sky};
 const leave=()=>{tok++;try{cancelAnimationFrame(raf)}catch(e){}try{if(sky)sky.off()}catch(e){}sky=null;hush()};$('#tw33back',host).onclick=()=>{leave();go('park')};
 {const iv=setInterval(()=>{if(!live()){clearInterval(iv);if(sky){sky.off();sky=null}}},1200)}
 const W8=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,260):ms));
 // 說話：重要的馬上說；不重要的隔兩秒以上才說，同一句不連說兩次
 // holdT：一句重要的話要念完（破紀錄），這段時間夥伴只做動作不說話；要小朋友動手的話等念完再說
 let tB=0,tL='',holdT=0,hT=0;const tell=(p,pri)=>{if(Date.now()<holdT){if(!pri)return false;clearTimeout(hT);hT=setTimeout(()=>{if(live())tell(p,1)},holdT-Date.now()+60);return true}const q=(Array.isArray(p)?p:[p]).filter(Boolean);const key=JSON.stringify(q);const now=Date.now();if(!pri&&(now<tB||key===tL))return false;const len=q.reduce((a,x)=>a+(typeof x==='string'?x.length:1),0);tB=now+len*190+(pri?1600:2200);tL=key;sayR(q);return true};
 const quiet=()=>{tB=0;holdT=0;clearTimeout(hT);hush()};
 const o=st0();
@@MENU@@
 // 夥伴的四種搗蛋：四種都輪過才重新洗牌（換一張藍圖也接著輪），新的一輪第一個不跟上一個一樣
 let GAGS=[],gagL='';const nextGag=()=>{if(!GAGS.length){do{GAGS=shuf(['cat','melon','hat','spin'])}while(GAGS[0]===gagL)}return gagL=GAGS.shift()};window.__tw33gag=nextGag;
@@BP@@
@@ABC@@
 menu();
 /* ---- 選夥伴（沒有 MENU34 的時候才用） ---- */
 window.__tw33pick=(i,f)=>{const L=palCards();start(L[i||0]||L[0],f||0)};
 function choose(){if(!live())return;MODE='pick';$('#tw33fin',host).hidden=true;const L=palCards();let from=o.cp>=10?o.cp:0;
  stage.innerHTML=`<div class="tw33pick"><div class="tw33pc"><h3>${esc(T('who'))}</h3><div class="tw33ps n${L.length}">${L.map((p,i)=>`<button class="tw33pl" data-i="${i}"><span>${palSVG(p[0],'wave')}</span><b>${esc(p[2])}</b></button>`).join('')}</div>${o.best?`<p class="tw33rec"><i>${FLAGN(o.best,'#FF7A92')}</i></p>`:''}</div></div>`;
  useSky($('.tw33pick',stage),0);setTimeout(()=>{if(live()&&sky)sky.idle()},900);sayR([T('who')]);
  $$('.tw33pl',stage).forEach(b=>b.onclick=()=>{SX('pop');hush();const p=L[+b.dataset.i];if(from)askFrom(p,from);else start(p,0)});}
 function askFrom(p,from){let c=$('.tw33pc',stage);if(!c){const v=document.createElement('div');v.className='tw33pick ov';v.innerHTML='<div class="tw33pc"></div>';stage.appendChild(v);v.onclick=e=>{if(e.target===v){SX('pop');quiet();v.remove()}};c=v.firstChild}quiet();c.innerHTML=`<h3>${esc(T('cont'))}</h3><div class="tw33fr"><button class="tw33fb a"><i>${FLAGN(from,'#FF7A92')}</i><b>${B('from')}</b></button><button class="tw33fb b"><i>${cardIcon()}</i><b>${B('zero')}</b></button></div>`;sayR([T('cont')]);$('.tw33fb.a',c).onclick=()=>{SX('pop');hush();start(p,from)};$('.tw33fb.b',c).onclick=()=>{SX('pop');hush();start(p,0)}}
 /* ---- 開始蓋 ---- */
 function start(pal,from){if(!live())return;MODE='high';onFit=null;o.n=(o.n|0)+1;sv2();
  stage.innerHTML=`<div class="tw33play"><div class="tw33rl" hidden><span>${CLOUD}<i>${FLAGN(o.best|0,'#FF7A92')}</i><b>${B('record')}</b></span></div><div class="tw33tw"></div><div class="tw33gh" hidden></div><div class="tw33who h"><span class="c">${CLOUD}</span><span class="f">${princess(S.look)}</span></div><div class="tw33who p"><span class="c">${CLOUD}</span><span class="f">${palSVG(pal[0],'stand')}</span><span class="z" hidden><i>z</i><i>z</i><i>z</i></span></div><div class="tw33fx"></div><div class="tw33hud"><b class="n">0</b><small>層</small><span class="d">${'<i></i>'.repeat(10)}</span></div></div>`;
  finB.textContent=B('fin');const pl=$('.tw33play',stage),tw=$('.tw33tw',pl),gh=$('.tw33gh',pl),fx=$('.tw33fx',pl),hud=$('.tw33hud',pl),wh=$('.tw33who.h',pl),wp=$('.tw33who.p',pl),rl=$('.tw33rl',pl),fin=$('#tw33fin',host);fin.hidden=false;
  G={pal,N:from,base:from,s0:from,secs:[],vis:[],cam:0,A:.1,wind:0,t:0,hold:null,state:'',adapt:0,perf:0,combo:0,log:[],items:shuf(X.TW33ITEM||Object.keys(IT)),evs:[],ev:null,best0:o.best|0,passed:false,fin:0,placed:0,falls:0,bird:null,snail:null};
  const nextEvs=()=>shuf(['bird','wind','plane','sleep','big']);
  const geo=()=>{const w=pl.clientWidth||800,h=pl.clientHeight||500;const port=h>w,short=h<380;G.W=w;G.H=h;G.lh=lhOf(w,h);G.bw=Math.round(Math.min(G.lh*2.6,w*(port?.36:.26)));
   useSky(pl,G.cam);G.camL=null;
   G.gy=sky.gy;G.cx=sky.x||w/2;G.yT=h*(short?.52:port?.5:.5);const hh=Math.round(short?h*.36:port?Math.min(h*.2,150):Math.min(h*.33,240));G.hh=hh;const hx=port?w*.14:Math.max(w*.13,G.cx-G.bw*2.3),px=port?w*.86:Math.min(w*.87,G.cx+G.bw*2.3);G.hx=hx;G.px=px;
   [[wh,hx,1],[wp,px,pal[0]==='goat75'?1:.82]].forEach(([e,x,k])=>{e.style.height=Math.round(hh*k)+'px';e.style.left=x+'px';e.style.top=(G.gy-Math.round(hh*k)+2)+'px'});
   G.hom=[clamp(hx,G.bw*.56+4,w),Math.max(short?34:84,G.gy-hh-G.lh*1.05)];G.pom=[clamp(px,0,w-G.bw*.56-4),Math.max(short?34:84,G.gy-hh-G.lh*1.05)];gh.style.width=G.bw+'px';gh.style.height=G.lh+'px'};
  geo();
  const ro=()=>{if(!live()||!pl.isConnected){removeEventListener('resize',ro);return}G.drag=null;const h=G.hold;geo();G.vis.forEach(sz);if(h){sz(h);if(G.state==='mine')Object.assign(h,{px:G.hom[0],py:G.hom[1]})}draw(0)};addEventListener('resize',ro);
  const blur=()=>{if(!live()){document.removeEventListener('visibilitychange',blur);return}if(document.hidden&&G.drag){G.drag=null;back()}};document.addEventListener('visibilitychange',blur);
  // 已經蓋好的下面幾層（接著蓋的時候看得到）
  const topS=()=>G.secs.length?G.secs[G.secs.length-1]:{x:0,w:G.base?2:4};
  const topY=n=>G.gy-n*G.lh+G.cam*G.lh;                       // 第 n 層的上緣（畫面 y）
  const swayX=n=>{const k=Math.max(0,n-G.base)/10;return Math.sin(G.t*2.3)*G.A*G.lh*1.1*Math.pow(k,1.5)};
  const swayR=n=>{const k=Math.max(0,n-G.base)/10;return Math.sin(G.t*2.3)*G.A*4.2*Math.pow(k,.7)};
  function el(p){const d=document.createElement('div');d.className='tw33b'+(p.item?' it '+p.item:'');d.innerHTML='<span></span>';p.el=d;sz(p);return d}
  function sz(p){if(!p.el)return;const w=p.w*G.bw,h=G.lh;p.el.style.width=w+'px';p.el.style.height=h+'px';p.el.firstChild.innerHTML=p.item?itemSVG(p.item,p.hit):blockSVG(p.s,Math.round(w),h,p.c,p.face)}
  const mk=(own)=>{const r=Math.random();const k=byD(1.12,1,.92)-G.adapt*.06;return {s:r<.6?'sq':r<.82?'arch':'trap',c:(()=>{const L=COLS.filter(c=>c!==G.lc);return G.lc=pk(L)})(),w:clamp(rf(.86,1.14)*k,.68,1.3),x:0}};
  for(let i=Math.max(1,from-7);i<=from;i++){const p=mk();p.n=i;p.x=0;p.w=1;tw.appendChild(el(p));G.vis.push(p)}
  if(from){board(from);G.cam=camT()}
  function camT(){return G.N>=100?98.6:Math.max(0,G.N-(G.gy-G.yT)/G.lh)}
  function board(n){const b={n,bd:1,x:0,w:2};const d=document.createElement('div');d.className='tw33bd';d.innerHTML=`<i></i><span>${FLAGN(n,FC[(n/10-1)%10])}</span>`;b.el=d;tw.appendChild(d);G.vis.push(b)}
  /* ---- 每一格 ---- */
  function draw(dt){const T1=camT();G.cam+=(T1-G.cam)*(calm?1:Math.min(1,dt*4.5));if(Math.abs(T1-G.cam)<.004)G.cam=T1;if(G.camL!==G.cam){G.camL=G.cam;if(sky)sky.set(G.cam);const up=G.cam>.35;pl.classList.toggle('up',up)}
   const tA=calm?0:.1+Math.max(0,1-G.m)*.85+G.wind;G.A+=(tA-G.A)*Math.min(1,dt*3);G.wind*=Math.pow(.35,dt);
   G.vis.forEach(p=>{const y=topY(p.n);if(!p.el)return;const on=y<G.H+30&&y>-G.lh*3;if(p.on!==on){p.on=on;p.el.style.visibility=on?'visible':'hidden'}if(!on)return;const sx=calm?0:swayX(p.n),sr=calm?0:swayR(p.n);
    if(p.bd){const bb=G.H>G.W?.76:1;p.el.style.width=(G.bw*bb*2)+'px';p.el.style.height=Math.round(G.lh*.24)+'px';p.el.style.transform=`translate3d(${(G.cx-G.bw*bb).toFixed(1)}px,${(y-G.lh*.1).toFixed(1)}px,0)`;return}
    const by=p.by||0;p.el.style.transform=`translate3d(${(G.cx+p.x*G.bw+sx-p.w*G.bw/2).toFixed(1)}px,${(y-by).toFixed(1)}px,0) rotate(${sr.toFixed(2)}deg)`});
   const h=G.hold;if(h&&h.el){let {px,py}=h;if(G.state==='mine'&&!G.drag&&!h.fly)py+=calm?0:Math.sin(G.t*3)*4;h.el.style.transform=`translate3d(${(px-h.w*G.bw/2).toFixed(1)}px,${(py-G.lh/2).toFixed(1)}px,0) rotate(${(h.r||0).toFixed(1)}deg)`}
   const top=topY(G.N);if(G.bird){const b=G.bird;const tx=G.cx+topS().x*G.bw*(G.secs.length?1:0)+swayX(G.N)-G.lh*.35,ty=top-G.lh*.78;b.x+=(tx-b.x)*Math.min(1,dt*5);b.y+=(ty-b.y)*Math.min(1,dt*5);b.el.style.transform=`translate3d(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px,0)`;b.el.classList.toggle('fl',Math.abs(ty-b.y)>5||Math.abs(tx-b.x)>8)}
   if(G.snail){const b=G.snail;const p=topS();const tx=G.cx+(p.x+p.w/2)*G.bw+swayX(G.N)-G.lh*.3,ty=top+G.lh*.26;b.x+=(tx-b.x)*Math.min(1,dt*1.6);b.y+=(ty-b.y)*Math.min(1,dt*1.6);b.el.style.transform=`translate3d(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px,0)`}
   if(G.best0>=5&&!G.passed){const y=topY(G.best0);rl.hidden=!(y>70&&y<G.H-20);rl.style.top=y.toFixed(1)+'px';rl.firstChild.style.left=(G.cx-G.bw*(G.H>G.W?.62:.72)-62).toFixed(0)+'px'}else rl.hidden=true;
   if(G.state==='mine')ghost();else gh.hidden=true}
  function loop(ts){if(!live()){if(sky){sky.off();sky=null}return}if(!pl.isConnected)return;const dt=Math.min(.05,(ts-(tl||ts))/1000);tl=ts;G.t+=dt;for(const a of TW.slice()){a.t+=dt*1000;const k=Math.min(1,a.t/a.ms);try{a.f(k)}catch(e){console.log('tw33 tween',e);a.t=a.ms}if(k>=1){TW.splice(TW.indexOf(a),1);a.r()}}draw(dt);raf=requestAnimationFrame(loop)}
  const tween=(ms,f)=>new Promise(r=>{TW.push({t:0,ms:Math.max(1,calm?ms*.45:ms),f,r})});
  G.m=1;TW=[];tl=0;raf=requestAnimationFrame(loop);
  /* ---- 平衡：上面全部的重心有沒有超出下面那塊的邊。回傳 0～1，小於 0 就倒；side＝往哪邊 ---- */
  function stab(L){const kk=byD(1.26,1.06,.98)-G.adapt*.05;let m=1,sd=0;for(let j=0;j<L.length;j++){if(L[j].glue)continue;const s=j?L[j-1]:{x:0,w:G.base?2:4};let a=0,b=0;for(let i=j;i<L.length;i++){a+=L[i].x*L[i].w;b+=L[i].w}const c=a/b,lo=Math.max(s.x-s.w/2,L[j].x-L[j].w/2),hi=Math.min(s.x+s.w/2,L[j].x+L[j].w/2),mid=(lo+hi)/2,hf=Math.max(.05,(hi-lo)/2*kk);const v=(hf-Math.abs(c-mid))/Math.max(.22,hf);if(v<m){m=v;sd=Math.sign(c-mid)||1}}G.sd=sd;return m}
  const hop=(w)=>{if(calm)return;w.classList.remove('hop');void w.offsetWidth;w.classList.add('hop')};
  const pose=(k,ms)=>{const f=$('.f',wp);if(pal[0]==='pet'){hop(wp);return}f.innerHTML=palSVG(pal[0],k);clearTimeout(G.pt);if(ms)G.pt=setTimeout(()=>{if(live()&&f.isConnected)f.innerHTML=palSVG(pal[0],'stand')},ms)};
  const spark=(x,y,n,c)=>{if(calm)return;for(let i=0;i<n;i++){const d=document.createElement('i');d.className='tw33sp';const a=i/n*6.283+rf(-.2,.2),r=rf(26,60);d.style.cssText=`left:${x}px;top:${y}px;--dx:${(Math.cos(a)*r).toFixed(0)}px;--dy:${(Math.sin(a)*r-14).toFixed(0)}px;background:${c||pk(['#FFE27A','#FF9AB8','#9FE0FF','#B8F0A8'])}`;fx.appendChild(d);setTimeout(()=>d.remove(),800)}};
  const SC=[262,294,330,349,392,440,494,523,587,659];
  const hudU=()=>{$('.n',hud).textContent=G.N;const k=G.N-G.base;$$('.d i',hud).forEach((d,i)=>d.classList.toggle('on',i<k))};hudU();
  function ghost(){const h=G.hold;if(!h||!G.drag){gh.hidden=true;return}const t=topS();const c=G.cx+(G.secs.length?t.x:0)*G.bw+swayX(G.N);const dx=(h.px-c)/G.bw;const near=byD(1.3,1.1,.6);if(Math.abs(dx)>near){gh.hidden=true;return}const sn=snap();const x=(Math.abs(dx)<sn?0:dx)*G.bw+c;gh.hidden=false;gh.classList.toggle('good',Math.abs(dx)<sn);gh.style.width=(h.w*G.bw)+'px';gh.style.transform=`translate3d(${(x-h.w*G.bw/2).toFixed(1)}px,${(topY(G.N+1)).toFixed(1)}px,0)`}
  const snap=()=>byD(.24,.15,.09)-G.adapt*.02;
  /* ---- 放上去 ---- */
  async function land(p,x,who){// x：相對塔中心（幾個積木寬）；p.px／p.py 是放開的位置
   const t=topS(),N0=G.N;G.state='fall';gh.hidden=true;const fromY=p.py,sx=G.cx+x*G.bw;const moon=G.N>=60;const toY=()=>topY(G.N+1)+G.lh/2;const x0=p.px;const up=fromY>toY()-6;
   if(up)await tween(180,k=>{p.py=fromY+(toY()-G.lh*.9-fromY)*k;p.px=x0+(sx-x0)*k});const y1=p.py,x1=p.px;
   await tween(moon?430:clamp(140+Math.abs(toY()-y1)*.55,150,300),k=>{const e=moon?k*k*(3-2*k):k*k;p.py=y1+(toY()-y1)*e;p.px=x1+(sx+swayX(G.N)-x1)*Math.min(1,k*1.6);p.r=(p.r||0)*(1-k)});
   if(!live())return 'x';
   const prev=G.secs.length?G.secs[G.secs.length-1]:null;p.x=x;p.n=N0+1;p.r=0;G.secs.push(p);G.vis.push(p);tw.appendChild(p.el);G.hold=null;G.N++;G.placed++;if(prev&&prev.item==='cake')p.glue=1;
   while(G.vis.length>34){const q=G.vis.shift();if(q.el)q.el.remove()}
   const k=(G.N-1)%10;tn(SC[k],0,.16,'triangle',.09);tn(SC[k]*2,.03,.1,'sine',.03);tn(110,0,.07,'sine',.12);
   if(!calm)tween(170,k2=>{p.by=-Math.sin(k2*3.14)*G.lh*.07}).then(()=>{p.by=0});hudU();G.log.push([p.item||p.c,p.w]);
   if(prev&&prev.item&&!prev.hit)react(prev,p);
   G.m=stab(G.secs);
   if(G.N>(o.best|0)){o.best=G.N;sv2();if(!G.passed&&G.best0>=5){G.passed=true;tell(T('best'),1);holdT=Date.now()+2300;try{if(!calm)confetti()}catch(e){}}}
   if(G.m<0){await tumble();return 'fall'}
   return 'ok'}
  /* ---- 好笑的反應 ---- */
  function react(it,p){it.hit=1;sz(it);const c=[G.cx+it.x*G.bw,topY(it.n)+G.lh/2];const L=T('r_'+it.item);
   ({cat(){tn(700,0,.12,'sine',.08);tn(520,.12,.22,'sine',.08);setTimeout(()=>{if(it.el&&live()){it.hit=0;sz(it);it.hit=1}},1800)},melon(){tn(160,0,.18,'sawtooth',.05);spark(c[0],c[1],12,'#FF6472')},cake(){tn(240,0,.12,'sine',.1);spark(c[0],c[1],10,'#FFFDF6')},
     spring(){[300,480,700].forEach((f,i)=>tn(f,i*.07,.1,'sine',.08));if(!calm)tween(900,k=>{p.by=Math.abs(Math.sin(k*9.42))*(1-k)*G.lh*1.5}).then(()=>{p.by=0;it.hit=0;sz(it);it.hit=1})},
     snail(){if(!G.snail){const d=document.createElement('div');d.className='tw33sn';d.innerHTML=SNAIL;d.style.width=G.lh*.95+'px';fx.appendChild(d);G.snail={el:d,x:c[0]+G.bw*.3,y:c[1]-G.lh*.6}}},
     clock(){for(let i=0;i<8;i++)tn(i%2?1180:980,i*.07,.06,'square',.035);hop(wh);hop(wp);G.wind=Math.max(G.wind,.25)},jelly(){[392,330,392,330].forEach((f,i)=>tn(f,i*.09,.09,'sine',.07));G.wind=Math.max(G.wind,.35)},
     toast(){tn(1320,0,.3,'sine',.08);if(!calm)[-1,1].forEach(s=>{const d=document.createElement('div');d.className='tw33to';d.innerHTML='<svg viewBox="0 0 50 50"><path d="M6 16 Q4 4 18 5 H32 Q46 4 44 16 Q42 20 42 24 V42 Q42 46 38 46 H12 Q8 46 8 42 V24 Q8 20 6 16Z" fill="#E8A860"/><path d="M11 17 Q10 9 19 10 H31 Q40 9 39 17 Q37 21 37 25 V38 Q37 41 34 41 H16 Q13 41 13 38 V25 Q13 21 11 17Z" fill="#FFE2B0"/><circle cx="20" cy="22" r="2.2" fill="#7A4A2A"/><circle cx="30" cy="22" r="2.2" fill="#7A4A2A"/><path d="M21 29 Q25 33 29 29" stroke="#7A4A2A" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';d.style.width=G.lh*.8+'px';fx.appendChild(d);const tx=s<0?G.hx:G.px,ty=G.gy-G.hh-G.lh*.35;const x0=c[0],y0=c[1]-G.lh*.6;tween(950,k=>{const x=x0+(tx-x0)*k,y=y0+(ty-y0)*k-Math.sin(k*3.14)*G.H*.24;d.style.transform=`translate3d(${x-G.lh*.4}px,${y-G.lh*.4}px,0) rotate(${s*k*360}deg)`}).then(()=>{hop(s<0?wh:wp);d.classList.add('out');setTimeout(()=>d.remove(),900)})})}}[it.item]||(()=>{}))();if(L)setTimeout(()=>{if(live())tell(L,1)},260)}
  /* ---- 倒下來：掉在頭上咚咚咚、小貓撐傘飄下來；從最近的旗子再蓋 ---- */
  async function tumble(){G.state='tumble';G.falls++;G.adapt=Math.max(-2,G.adapt-1);G.perf=0;const L=G.secs.slice(),sd=G.sd||1;tn(300,0,.2,'sine',.08);tn(240,.12,.2,'sine',.08);
   if(!calm)await tween(520,k=>{G.t+=.0;L.forEach((p,i)=>{const q=(i+1)/L.length;p.el.style.transform+=` rotate(${(sd*k*k*13*q).toFixed(1)}deg)`})});
   if(!live())return;tell(T('fall'+rnd(1,3)),1);if(G.bird){G.bird.el.classList.add('away');const b=G.bird;G.bird=null;setTimeout(()=>b.el.remove(),900)}if(G.snail){const s=G.snail;G.snail=null;s.el.classList.add('away');setTimeout(()=>s.el.remove(),900)}
   const heads=[[G.px,G.gy-G.hh*.86,wp],[G.hx,G.gy-G.hh-4,wh]];let hd=0;const fl=G.cam<.4?G.gy:G.H+G.lh*2;
   const P=L.map((p,i)=>{const x=G.cx+p.x*G.bw,y=topY(p.n)+G.lh/2;fx.appendChild(p.el);const tgt=p.item!=='cat'&&hd<2&&i>=L.length-3?heads[hd++]:null;return {p,x,y,vx:sd*(40+i*34)+rf(-60,60),vy:-rf(60,220)-i*12,r:0,vr:rf(-260,260),tgt,bn:0,cat:p.item==='cat'}});G.vis=G.vis.filter(p=>!L.includes(p));G.secs=[];G.N=G.base;G.m=1;hudU();
   P.forEach(q=>{if(q.cat){q.p.el.insertAdjacentHTML('beforeend','<svg class="tw33um" viewBox="0 0 100 70" aria-hidden="true"><path d="M6 44 Q8 4 50 4 Q92 4 94 44 Q84 34 72 44 Q62 34 50 44 Q38 34 28 44 Q16 34 6 44Z" fill="#FF8FB8"/><path d="M50 6 V68" stroke="#B98450" stroke-width="4"/></svg>')}if(q.tgt){const d=q.tgt[0]-q.x;q.vy=-rf(200,260);q.vx=d/.86}});
   let last=0;const dur=calm?500:2100;await tween(dur,k=>{const t=k*dur/1000/(calm?.45:1),dt=Math.min(.05,t-last);last=t;P.forEach(q=>{if(q.cat&&!calm){q.vy+=(60-q.vy)*dt*3;q.x+=Math.sin(t*3)*40*dt+sd*22*dt;q.y+=q.vy*dt;q.r=Math.sin(t*3)*9}else{q.vy+=980*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.r+=q.vr*dt;if(q.tgt&&!q.bn&&q.vy>0&&q.y>q.tgt[1]-G.lh*.3){q.bn=1;q.vy=-260;q.vx=(q.tgt[0]<G.cx?-1:1)*110;tn(520+rnd(0,3)*90,0,.09,'triangle',.1);tn(190,0,.08,'sine',.12);hop(q.tgt[2]);spark(q.tgt[0],q.tgt[1],7,'#FFE27A')}
      if(q.y>fl-G.lh/2&&q.vy>0&&G.cam<.4){q.y=fl-G.lh/2;q.vy*=-.42;q.vx*=.6;q.vr*=.4;if(Math.abs(q.vy)>70)tn(150+rnd(0,80),0,.05,'sine',.07)}}
     q.p.el.style.transform=`translate3d(${(q.x-q.p.w*G.bw/2).toFixed(1)}px,${(q.y-G.lh/2).toFixed(1)}px,0) rotate(${q.r.toFixed(1)}deg)`;if(k>.86)q.p.el.style.opacity=((1-k)/.14).toFixed(2)})});
   P.forEach(q=>q.p.el.remove());if(!live())return;pose('happy',1600);hop(wh);[660,784,660,880].forEach((f,i)=>tn(f,i*.09,.07,'sine',.05));await W8(500);tell(G.base?T('fall_go'):T('fall_go0'),1);await W8(500)}
  /* ---- 換她 ---- */
  let res=null;const back=()=>{const h=G.hold;if(!h||h.fly)return;h.fly=1;const x0=h.px,y0=h.py;tween(260,k=>{const e=1-(1-k)*(1-k);h.px=x0+(G.hom[0]-x0)*e;h.py=y0+(G.hom[1]-y0)*e;h.r=0}).then(()=>{h.fly=0})};
  function mine(){return new Promise(r=>{res=r;const p=mk(1);if(G.ev==='big'){G.ev=null;p.w=1.5;p.s='sq';p.face=1;tell(T('e_big'))}el(p);fx.appendChild(p.el);p.px=G.hom[0];p.py=G.hom[1];G.hold=p;G.state='mine';G.idle=G.t;wh.classList.add('go');wp.classList.remove('go');if(!G.placed)hand()})}
  let hd=null;function hand(){if(hd)return;hd=document.createElement('div');hd.className='tw33hd';hd.innerHTML=(typeof CHAND!=='undefined'?CHAND:'')||icn('👆');fx.appendChild(hd);const run=()=>{if(!hd||!live())return;const a=G.hom,bx=G.cx,by=topY(G.N+1)-G.lh*.2;tween(1500,k=>{if(!hd)return;const e=k<.15?0:k>.8?1:(k-.15)/.65;hd.style.transform=`translate3d(${a[0]+(bx-a[0])*e}px,${a[1]+(by-a[1])*e}px,0)`;hd.style.opacity=k>.92?(1-k)/.08:k<.08?k/.08:1}).then(()=>setTimeout(run,500))};run()}
  const noHand=()=>{if(hd){hd.remove();hd=null}};
  async function drop(){const h=G.hold;if(!h||G.state!=='mine')return;const t=topS(),first=!G.secs.length;const c=G.cx+(first?0:t.x)*G.bw+swayX(G.N);const dx=(h.px-c)/G.bw;const reach=(t.w+h.w)/2;const lim=first&&!G.base?1.1:reach;
   if(Math.abs(dx)>lim+.25){back();if(++G.miss>1)tell(T('how_h'));return}
   if(!first&&Math.abs(dx)>t.w/2+.02||first&&G.base&&Math.abs(dx)>1.02){// 只碰到一點點邊：咕溜滑下來，再放一次
    G.state='slip';const sd=Math.sign(dx),y1=topY(G.N+1)+G.lh/2,x0=h.px,y0=h.py;await tween(200,k=>{h.py=y0+(y1-y0)*k*k});tn(420,0,.1,'sine',.08);tn(300,.1,.16,'sine',.08);await tween(620,k=>{h.px=x0+sd*G.bw*.9*k;h.py=y1+G.H*.5*k*k;h.r=sd*200*k});if(!live())return;h.px=G.hom[0];h.py=-G.lh;h.r=0;G.state='mine';h.fly=1;tell(T('slip'),1);tween(420,k=>{const b=k<.7?k/.7:1-Math.sin((k-.7)/.3*3.14)*.08;h.py=-G.lh+(G.hom[1]+G.lh)*b}).then(()=>{h.fly=0});G.perf=0;return}
   const sn=first&&!G.base?.6:snap();let x=(first?0:t.x)+dx;const good=Math.abs(dx)<sn;if(good)x=first?0:t.x;if(first&&!G.base)x=clamp(x,-.3,.3);
   if(good){h.face=1;sz(h);G.perf++;G.combo++}else G.perf=0;noHand();G.miss=0;const r=res;res=null;wh.classList.remove('go');const q=await land(h,x,'me');if(!live())return;
   if(q==='ok'){if(good){const y=topY(G.N)+G.lh/2;spark(G.cx+x*G.bw,y,G.perf>2?16:9);tn(784,.08,.14,'sine',.06);tn(1047,.16,.2,'sine',.06);if(G.perf===1||G.perf%3===0)tell(T('ok'+rnd(1,3)));if(G.perf>=4){G.adapt=Math.min(2,G.adapt+1);G.perf=1}}else if(G.m<.42)tell(T('wob'))}
   r(q)}
  pl.addEventListener('pointerdown',e=>{if(G.state!=='mine'||!G.hold||G.hold.fly||G.drag)return;if(e.target.closest&&e.target.closest('button'))return;const R=pl.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top;const h=G.hold;const on=Math.abs(x-h.px)<h.w*G.bw/2+26&&Math.abs(y-h.py)<G.lh/2+34;G.drag={id:e.pointerId,x,y,mv:0,on,t:Date.now(),R};noHand();G.idle=G.t;try{pl.setPointerCapture(e.pointerId)}catch(_){}tn(520,0,.05,'sine',.05);if(!on){h.px=x;h.py=y-G.lh*.7}});
  pl.addEventListener('pointermove',e=>{const d=G.drag;if(!d||d.id!==e.pointerId||!G.hold)return;const R=d.R=pl.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top;d.mv=Math.max(d.mv,Math.hypot(x-d.x,y-d.y));if(d.mv<5&&d.on)return;const h=G.hold;const vx=x-h.px;h.px=clamp(x,0,G.W);h.py=clamp(y-G.lh*.7,G.lh*.5,G.H-G.lh*.5);h.r=clamp((h.r||0)*.7+vx*.12,-10,10);G.idle=G.t});
  const upP=e=>{const d=G.drag;if(!d||(e.pointerId!=null&&d.id!==e.pointerId))return;G.drag=null;const h=G.hold;if(!h)return;h.r=0;if(e.type==='pointercancel'){back();return}if(d.on&&d.mv<8){h.r=0;tn(620,0,.06,'sine',.05);tell(T('how'),1);hand();return}drop()};
  pl.addEventListener('pointerup',upP);pl.addEventListener('pointercancel',upP);
  /* ---- 換夥伴：積木或好笑的東西；會幫忙把塔放正一點 ---- */
  async function pals(){G.state='pal';wp.classList.add('go');let slept=0;
   if(G.ev==='sleep'){G.ev=null;const z=$('.z',wp);z.hidden=false;wp.classList.add('zz');tell(T('e_sleep'),1);await new Promise(r=>{let dn=0;const go2=()=>{if(dn)return;dn=1;clearTimeout(t);wp.onclick=null;r()};wp.onclick=e=>{e.stopPropagation();go2()};G.wake=go2;const t=setTimeout(go2,9000)});G.wake=null;z.hidden=true;wp.classList.remove('zz');if(!live())return 'x';tn(880,0,.08);tn(1175,.09,.12);hop(wp);tell(T('e_wake'),1);slept=1;await W8(700)}
   const p=mk();const tI=G.palN=(G.palN|0)+1;const it=tI===1||Math.random()<.5&&!G.lastIt;if(it){if(!G.items.length)G.items=shuf(X.TW33ITEM||Object.keys(IT));p.item=G.items.shift();p.w=p.item==='clock'?.9:1;G.lastIt=1}else{G.lastIt=0;p.face=Math.random()<.4}
   el(p);fx.appendChild(p.el);p.px=G.pom[0];p.py=G.pom[1]+30;G.hold=p;pose('hold');if(p.item&&Date.now()>=holdT)tell(T('i_'+p.item),1);
   const t=topS();let c=0,wt=0;G.secs.forEach(q=>{c+=q.x*q.w;wt+=q.w});c=wt?c/wt:0;const tx=G.secs.length?clamp(t.x-c*.4+rf(-.07,.07),t.x-t.w*.32,t.x+t.w*.32):rf(-.06,.06);
   await tween(260,k=>{p.py=G.pom[1]+30*(1-k)});if(!live())return 'x';await W8(p.item?520:160);const x0=p.px,y0=p.py;
   await tween(620,k=>{const e=k*k*(3-2*k);p.px=x0+(G.cx+tx*G.bw+swayX(G.N)-x0)*e;p.py=y0+(topY(G.N+1)-G.lh*.9-y0)*e-Math.sin(k*3.14)*G.lh*.9;p.r=Math.sin(k*3.14)*-6});if(!live())return 'x';pose('stand');wp.classList.remove('go');
   return land(p,tx,'pal')}
  /* ---- 每十層一件小事 ---- */
  function event(){const k=G.N-G.base;if(k!==G.evAt||!G.evs.length)return;const e=G.evs.shift();
   if(e==='bird'){const d=document.createElement('button');d.className='tw33bi';d.setAttribute('aria-label','小鳥');d.innerHTML=BIRD;d.style.width=G.lh*1.05+'px';fx.appendChild(d);G.bird={el:d,x:G.W+40,y:G.H*.2};d.onclick=ev=>{ev.stopPropagation();[1400,1700,1500].forEach((f,i)=>tn(f,i*.08,.07,'sine',.06));spark(G.bird?G.bird.x+20:0,G.bird?G.bird.y:0,6)};tell(T('e_bird'))}
   else if(e==='wind'){G.wind=calm?0:.7;[200,260,220].forEach((f,i)=>tn(f,i*.14,.3,'sine',.03));if(!calm)for(let i=0;i<7;i++){const d=document.createElement('i');d.className='tw33lf';d.style.cssText=`top:${rnd(8,62)}%;animation-delay:${(i*.13).toFixed(2)}s;background:${pk(['#8FD88A','#FFD24D','#FF9AB8'])}`;fx.appendChild(d);setTimeout(()=>d.remove(),2800)}tell(T('e_wind'))}
   else if(e==='plane'){const d=document.createElement('button');d.className='tw33pn';d.setAttribute('aria-label','紙飛機');d.innerHTML=PLANE;fx.appendChild(d);let got=0;d.onclick=ev=>{ev.stopPropagation();if(got)return;got=1;catchBP(d)};G.catch=()=>d.isConnected&&d.onclick({stopPropagation(){}});tell(T('e_plane'),1);const run=n=>tween(calm?9000:5200,k=>{if(got)return;d.style.transform=`translate3d(${(G.W*1.1-(G.W*1.3)*k).toFixed(1)}px,${(G.H*.17+Math.sin(k*9)*G.H*.05).toFixed(1)}px,0) rotate(${(Math.cos(k*9)*8).toFixed(1)}deg)`}).then(()=>{if(!got&&n&&live())run(n-1);else if(!got)d.remove()});run(1)}
   else G.ev=e}
  function catchBP(d){const ids=(TA()&&TA().ids)||[];const left=ids.filter(i=>!o.bp.includes(i));tn(988,0,.1);tn(1319,.1,.24);spark(G.W/2,G.H*.2,14);let pic=PLANE;if(left.length){const id=pk(left);o.bp.push(id);sv2();try{pic=TA().blueprint(id).icon||PLANE}catch(e){}tell(T('e_got'),1)}else tell(T('e_plane2'),1);d.style.transform='';d.className='tw33gb';d.innerHTML=`<span>${pic}</span>`;setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),500)},1900)}
  /* ---- 十層：插旗子、數十、二十、三十；到新的地方說一句 ---- */
  let zk=zone(from);function zone(n){try{const A=TA();if(A)return A.zone(n).k}catch(e){}return n>=80?'star':n>=60?'moon':n>=45?'rainbow':n>=25?'cloud':n>=10?'bird':'tree'}
  async function ten(){if(G.N<=G.base||G.N%10)return false;G.state='ten';if(G.bird){const b=G.bird;G.bird=null;b.el.classList.add('away');setTimeout(()=>b.el.remove(),900)}if(G.snail){G.snail.el.remove();G.snail=null}
   G.base=G.N;G.secs=[];G.m=1;board(G.N);if(G.N>(o.cp|0)||G.s0<G.N){o.cp=G.N>=100?0:G.N;sv2()}[523,659,784,1047].forEach((f,i)=>tn(f,i*.1,.2,'triangle',.08));pose('happy',1700);hop(wh);const bx=G.vis[G.vis.length-1].el;bx.classList.add('in');try{if(!calm)confetti()}catch(e){}spark(G.cx,topY(G.N),14);
   const z=zone(G.N),nz=z!==zk;zk=z;hudU();tell(G.N>=100?[T('z_top')]:[`${G.N}層！`].concat(nz&&T('z_'+z)?[{pause:250},T('z_'+z)]:[]),1);await W8(G.N>=100?3400:nz?2300:1300);if(!live())return true;newSec();
   if(G.N>=100)return true;
   if((G.N-G.s0)%30===0){const a=await ask();return a==='fin'}return false}
  function newSec(){if(!G.evs.length)G.evs=nextEvs();G.evAt=rnd(2,6)}newSec();
  function ask(){return new Promise(r=>{const d=document.createElement('div');d.className='tw33ask';d.innerHTML=`<button class="btn a">${B('more')}</button><button class="btn2 b">${B('fin')}</button>`;pl.appendChild(d);tell(T('rest'),1);const go2=v=>{SX('pop');quiet();d.remove();r(v)};$('.a',d).onclick=()=>go2('more');$('.b',d).onclick=()=>go2('fin');G.ask=go2})}
  fin.onclick=()=>{if(!live()||G.fin)return;SX('pop');G.fin=1;if(G.ask)try{G.ask('fin')}catch(e){}const r=res;if(r&&G.state==='mine'){res=null;if(G.hold&&G.hold.el)G.hold.el.remove();G.hold=null;G.state='';r('fin')}};
  setInterval0();function setInterval0(){const iv=setInterval(()=>{if(!live()||!pl.isConnected){clearInterval(iv);return}if(sky&&!G.drag)sky.idle();if(G.state==='mine'&&!G.drag&&G.t-G.idle>7){G.idle=G.t;tell(G.placed?T('you'):T('how'));hand()}},900)}
  window.__tw33state=()=>({N:G.N,base:G.base,state:G.state,m:+(G.m||0).toFixed(2),falls:G.falls,cam:+G.cam.toFixed(2),A:+G.A.toFixed(2),ev:G.ev,evs:G.evs,W:G.W,H:G.H,lh:G.lh,bw:G.bw,bp:o.bp.length,best:o.best,live:live(),hom:G.hom,ask:!!$('.tw33ask',pl)});
  window.__tw33auto=dx=>{if(G.wake)G.wake();if(G.state!=='mine'||!G.hold||G.hold.fly)return false;const t=topS();G.hold.px=G.cx+((G.secs.length?t.x:0)+(dx||0))*G.bw+swayX(G.N);G.hold.py=topY(G.N+1)-G.lh;drop();return true};
  window.__tw33set=p=>{if(p.ev){G.evs=[p.ev];G.evAt=G.N-G.base+(p.at||1)}if(p.item)G.items.unshift(p.item);if('forceItem' in p)G.lastIt=0;if(p.adapt!=null)G.adapt=p.adapt};window.__tw33G=()=>G;
  (async()=>{await W8(350);if(!live())return;tell(T('how'),1);G.miss=0;
   while(live()&&!G.fin){let r=await mine();if(!live())return;if(r==='fin'||G.fin)break;if(r==='ok'){event();if(await ten())break}else if(r==='fall'){newSec();continue}if(!live())return;if(G.fin)break;await W8(180);r=await pals();if(!live())return;if(r==='ok'){event();if(await ten())break}else if(r==='fall')newSec();await W8(120)}
   if(live())await end()})();
  /* ---- 蓋好了：選旗子插在塔頂 → 從下面看到最上面 → 結算 ---- */
  async function end(){G.state='end';fin.hidden=true;gh.hidden=true;noHand();if(G.N<1){M34()?menu():choose();return}
   const own=(()=>{try{return ((window.__S13GIFT||{}).GIFTS||[]).filter(g=>window.G22&&G22.has&&G22.has(g[0]))}catch(e){return []}})();const fl=shuf(own).slice(0,3).map(g=>[g[0],g[3],window.__S13GIFT.svg(g[0])]).concat(PLAIN.map(p=>[p[0],p[1],plainSVG(p[2])])).slice(0,4);
   const d=document.createElement('div');d.className='tw33ask fl';d.innerHTML=fl.map((f,i)=>`<button class="tw33fg" data-i="${i}" aria-label="${esc(f[1])}">${f[2]}</button>`).join('');pl.appendChild(d);tell(T('flag'),1);
   const f=await new Promise(r=>{const go2=i=>{SX('ding22');d.remove();r(fl[i])};$$('.tw33fg',d).forEach(b=>b.onclick=()=>go2(+b.dataset.i));window.__tw33flag=go2});if(!live())return;
   const e=document.createElement('div');e.className='tw33tf';e.innerHTML=f[2];e.style.width=G.lh*1.5+'px';fx.appendChild(e);const x=G.cx+topS().x*G.bw*(G.secs.length?1:0)-G.lh*.35;await tween(700,k=>{const b=k<.75?(k/.75)*(k/.75):1-Math.sin((k-.75)/.25*3.14)*.05;e.style.transform=`translate3d(${x}px,${-G.lh*2+(topY(G.N)-G.lh*1.4+G.lh*2)*b}px,0)`});spark(x+20,topY(G.N)-G.lh,14);tn(1047,0,.2);tn(1319,.12,.3);pose('happy');hop(wh);await W8(600);if(!live())return;
   let n=0;try{n=gems()}catch(_){}const N=G.N,rec=N>G.best0;try{cancelAnimationFrame(raf)}catch(_){}
   const ph=Math.min(stage.clientHeight-30,560),u=N<=10?20:N<=20?16:N<=40?12:9,tH=N*u+70,pw=G.H<380?130:170;const cols=G.log.slice(-N);const lay=i=>{const g=cols[cols.length-(N-i)];return g||[COLS[i%7],1]};
   const tower=`<svg viewBox="0 0 ${pw} ${tH}" width="${pw}" height="${tH}" aria-hidden="true">${Array.from({length:N},(_,i)=>{const [c,w]=lay(i);const W1=60*w,y=tH-(i+1)*u-6;return `<rect x="${(pw/2-W1/2).toFixed(1)}" y="${y}" width="${W1.toFixed(1)}" height="${u-1}" rx="2.4" fill="${HEX[c]||'#FFE27A'}"/>${(i+1)%10===0?`<rect x="${pw/2-(pw<150?38:44)}" y="${y-2}" width="${pw<150?76:88}" height="3" rx="1.5" fill="#C08A50"/><text x="${pw-8}" y="${y+6}" text-anchor="end" font-size="15" font-weight="800" font-family="Baloo 2,sans-serif" fill="#fff">${i+1}</text>`:''}`}).join('')}<svg x="${pw/2-10}" y="${tH-N*u-6-46}" width="46" height="46" viewBox="0 0 64 64">${f[2].replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg></svg>`;
   stage.innerHTML=`<div class="tw33end"><div class="tw33pan" style="width:${pw}px"><div class="in">${tower}</div></div><span class="tw33e h">${princess(S.look)}</span><span class="tw33e p">${palSVG(pal[0],'happy')}</span><div class="tw33ec"><h3>你們一起蓋了<b>${N}</b>層！</h3>${rec&&G.best0?`<p>${esc(T('best'))}</p>`:`<p>${esc(T('done'))}</p>`}<p class="tw33gem">${typeof gem==='function'?gem('#7FD8FF'):''}<span>＋${n}</span></p><div class="tw33eb"><button class="btn again">${B('again')}</button><button class="btn2 home">${B('tomenu')}</button></div></div></div>`;
   useSky($('.tw33end',stage),Math.max(0,G.cam));const pan=$('.tw33pan .in',stage),box=$('.tw33pan',stage);box.style.height=Math.min(box.clientHeight,tH)+'px';const over=Math.max(0,tH-box.clientHeight);if(over&&!calm){pan.style.transform=`translateY(${-over}px)`;void pan.offsetWidth;pan.style.transition=`transform ${Math.min(3.2,1+over/420).toFixed(1)}s ease-in-out .5s`;pan.style.transform='translateY(0)'}else if(over)pan.style.transform='translateY(0)';
   try{if(!calm)confetti()}catch(_){}tB=0;holdT=0;clearTimeout(hT);tell([`你們一起蓋了${N}層！`,{pause:250},rec&&G.best0?T('best'):T('done')],1);
   $('.again',stage).onclick=()=>{SX('pop');quiet();if(o.cp>=10)askFrom(pal,o.cp);else start(pal,0)};$('.home',stage).onclick=()=>{SX('pop');quiet();M34()?menu():choose()}}
 }
 function gems(){const k='tower33Day',d=today(),first=V2[k]!==d;V2[k]=d;const n=first?3:1;S.wallet+=n;save();try{renderBar&&renderBar()}catch(e){}sv2();return n}};
window.__TW33={abcSVG,regScn,gate,itemSVG,blockSVG,IT,palCards,palSVG,chunkSVG,groundSVG,starSVG,cleanA,world};

/* ---------- 樣式（移動、淡入、亮光；人物沒有整體放大縮小） ---------- */
const st=document.createElement('style');st.id='n34a3-css';st.textContent=`
@@TCSS@@`;document.head.appendChild(st);
}catch(e){console.log('n34a3',e);window.__tw33err=String(e&&e.stack||e)}}).toString()+')()')})();
