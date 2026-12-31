/* ================= 3.2 遊樂園新遊戲「小牙醫刷刷牙」（n32b_dentist.js，畫面 dent32）—— 2026-12-22 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 完成第六十九章打開；App 照第十二季的購買鎖 window.__appOpen(68)。卡片放在遊樂園「遊戲」區（跳格子後面）。
 * 開始選單 3 張大圖卡（GC29.menu）：刷刷牙（只刷）、找細菌（聽英文字母的音 ph|…，刷走帶著那個字母的細菌；字母照學過的章節出）、數牙齒（刷完數上面、下面幾顆；困難級二十以內）。
 * 每局 3 位病人，從有牙齒的圓潤全身動物抽（小狗、小貓、熊、兔子、河馬、河狸；海底牙醫站：海獺、海豚、海豹），每局不一樣。
 *   走進來 → 坐上牙醫椅 → 嘴巴特寫（卡通牙齒，不畫牙齦細節、不畫血）→ 手指來回刷 → 細菌「糖糖小黑點」變成泡泡飄走（不是被打死）→ 亮晶晶 → 照鏡子笑。
 * 每局 1 個隨機小事件：病人怕怕要先握握手、牙膏要「擠一顆豌豆就好」、刷完請大人檢查（國健署：6 歲以下大人協助刷牙）。
 * 會動的小生命：魚缸裡的小魚（點了會說話）、時鐘、盆栽；海底：海草搖、小魚游、泡泡往上飄。牆上的貼紙板貼著冒險裡得到的遊樂園禮物（hp32_*）。
 * 沒有輸、不扣分、不倒數；刷錯的細菌輕輕晃一下；停太久有發光的小手提示。結束卡：左「再玩一次」金色、右「回遊樂園」紫色。
 * 收集品：牙醫小貼紙 6 種 KEEP29.add('dent32',id,{name,svg})（收藏櫃分類「牙醫貼紙」）。寶石：每天第一次 3 顆、之後 1 顆（V2.dent32Day）。
 * 大寶石新場地「海底牙醫站」BIG31 'dent32_sea'（2 顆，n32c3_shop12.js 登記）。
 * 圖：B32 的 ART32.dental(animal,state)／germ(k)／dentBG(kind)／dentChair() 有就用；沒有用這裡畫的（圓潤全身動物＋簡單形狀，沒有黑描邊，漸層 id 唯一）。
 * 台詞：window.__s12data.DT32（lines/DT32_dentist.tsv）。動畫只用移動、淡入、亮光、旋轉（海草、時鐘）；角色不整體放大縮小。lite／reduced-motion 停。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const X=window.__s12data||{};const DT=X.DT32||{};const STL=X.DT32ST||[];const PAT=X.DT32PAT||{land:[],sea:[]};
const T=k=>DT[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icn=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const sayR=p=>{try{return say((Array.isArray(p)?p:[p]).filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const SAYR=sayR,HUSH0=()=>{try{hush()}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const SX=k=>{try{sfx(k)}catch(e){}};
let uK=0;const uid=()=>'dt32'+(++uK).toString(36)+Math.random().toString(36).slice(2,5);
const C0=69;   // 完成第六十九章打開
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(C0-1):true}catch(e){return false}};
const webOK=()=>{try{return typeof s3Ok==='function'?!!s3Ok():true}catch(e){return true}};
function gate(){if(!((S.chDone|0)>=C0))return 'ch';if(!appOK())return 'app';if(!webOK())return 'pw';return ''}
try{const XX=window.__gateExt=window.__gateExt||{};XX.zones=Object.assign(XX.zones||{},{dent32:'games'});XX.gemDay=Object.assign(XX.gemDay||{},{dent32:'dent32Day'});XX.newest=['dent32'].concat((XX.newest||[]).filter(k=>k!=='dent32'))}catch(e){}
try{if(typeof UXPD!=='undefined')UXPD.dent32='小牙醫：刷牙、字母的音、數數'}catch(e){}
const A32=()=>window.ART32||null;
const call=(f,...a)=>f==='dental'&&SEA2[a[0]]?sea2(a[0],a[1]):call0(f,...a);
const call0=(f,...a)=>{try{const A=A32();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>40)return String(s)}}catch(e){console.log('dt32 art',f,e)}return ''};
const seaOwned=()=>{try{return !!(window.BIG31&&BIG31.has('dent32_sea'))}catch(e){return false}};
const LOW=x=>{try{if(window.__LO32&&__LO32.has())return __LO32.word(x)}catch(e){}return esc(x)};
const PHS=l=>{try{const P=(window.__s11t||{}).PH31||window.PH31;if(P&&P.snd)return P.snd(l)}catch(e){}return {ph:'ph|'+l}};

/* ---------- 圖示：遊樂園卡片、選單 ---------- */
const TOOTH=(c1='#FFFFFF',c2='#E6F2FF',face=1)=>{const g=uid();return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
 <path d="M26 30 Q26 16 40 16 Q46 16 50 20 Q54 16 60 16 Q74 16 74 30 Q74 46 68 60 Q64 82 58 82 Q54 82 53 70 Q52 62 50 62 Q48 62 47 70 Q46 82 42 82 Q36 82 32 60 Q26 46 26 30Z" fill="url(#${g})"/>
 <path d="M34 24 Q38 20 44 22" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>${face?`<circle cx="42" cy="38" r="3" fill="#3A2A4A"/><circle cx="58" cy="38" r="3" fill="#3A2A4A"/><circle cx="43" cy="37" r="1" fill="#fff"/><circle cx="59" cy="37" r="1" fill="#fff"/><path d="M44 46 Q50 52 56 46" stroke="#E8607A" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="45" rx="4" ry="2.4" fill="#FFB8C8"/><ellipse cx="64" cy="45" rx="4" ry="2.4" fill="#FFB8C8"/>`:''}`};
const SPARK=(x,y,s=1,c='#FFE27A')=>`<path d="M${x} ${y-8*s} L${x+2*s} ${y-2*s} L${x+8*s} ${y} L${x+2*s} ${y+2*s} L${x} ${y+8*s} L${x-2*s} ${y+2*s} L${x-8*s} ${y} L${x-2*s} ${y-2*s}Z" fill="${c}"/>`;
const BRUSH=(a='')=>{const g=uid();return `<svg viewBox="0 0 120 50" ${a} aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FE8D8"/><stop offset="1" stop-color="#4FC0A8"/></linearGradient></defs><rect x="34" y="22" width="84" height="12" rx="6" fill="url(#${g})"/><rect x="40" y="24" width="60" height="3" rx="1.5" fill="#fff" opacity=".5"/>
 <rect x="4" y="20" width="36" height="16" rx="6" fill="#7FD0C0"/>${[0,1,2,3,4,5].map(i=>`<rect x="${7+i*5.4}" y="6" width="4" height="16" rx="2" fill="#FFFFFF"/>`).join('')}<path d="M8 6 Q20 -2 34 6 Q26 10 20 9 Q12 10 8 6Z" fill="#9FE0FF"/><circle cx="16" cy="4" r="1.6" fill="#fff"/></svg>`};
const cardIcon=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="52" r="44" fill="#DFF7F1"/>${TOOTH()}<g transform="translate(52 56) rotate(-28) scale(.42)">${BRUSH().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${SPARK(80,22,1.2)}${SPARK(20,30,.8,'#FFFFFF')}</svg>`;
try{if(!Object.prototype.hasOwnProperty.call(ICONART,'i:dent32'))Object.defineProperty(ICONART,'i:dent32',{configurable:true,enumerable:true,get(){return call('item','dent32')||cardIcon()}})}catch(e){}

/* ---------- 細菌「糖糖小黑點」（小小圓圓、毛茸茸、調皮不可怕）、泡泡 ---------- */
const GERMC=[['#8A6A9A','#5E3F72'],['#7A6AA8','#4E3E80'],['#9A6A8A','#6A3E5E'],['#6F7AA8','#46507E'],['#8A7A6A','#5E4E3E'],['#A0709A','#70406A']];
function germSVG(k,a=''){const b=call('germ',k);if(b)return b.replace('<svg ',`<svg ${a} `);const g=uid();const [c1,c2]=GERMC[k%GERMC.length];
 const pts=[];for(let i=0;i<28;i++){const an=i/28*Math.PI*2;const r=i%2?22:26;pts.push((50+Math.cos(an)*r).toFixed(1)+' '+(52+Math.sin(an)*r).toFixed(1))}
 const face=[`<path d="M40 60 Q50 68 60 60" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`,`<path d="M42 61 Q50 66 58 61" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 63 Q52 68 55 64" fill="#FF9AB8"/>`,
  `<ellipse cx="50" cy="62" rx="5" ry="4" fill="#FFFFFF"/>`,`<path d="M40 61 Q45 57 50 61 Q55 57 60 61" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  `<path d="M42 60 Q50 70 58 60Z" fill="#FFFFFF"/>`,`<path d="M41 62 Q50 64 59 60" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round"/>`][k%6];
 return `<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><defs><radialGradient id="${g}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>
  <path d="M50 26 Q46 16 40 14 M58 28 Q62 18 68 18" stroke="${c2}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="14" r="3.4" fill="#FFB8D8"/><circle cx="68" cy="18" r="3.4" fill="#FFE27A"/>
  <polygon points="${pts.join(' ')}" fill="url(#${g})"/><circle cx="41" cy="46" r="7" fill="#FFFFFF"/><circle cx="59" cy="46" r="7" fill="#FFFFFF"/><circle cx="${k%2?43:42}" cy="47" r="3.6" fill="#2A1A3A"/><circle cx="${k%2?61:60}" cy="47" r="3.6" fill="#2A1A3A"/><circle cx="43" cy="45.4" r="1.2" fill="#fff"/><circle cx="61" cy="45.4" r="1.2" fill="#fff"/>
  ${face}<ellipse cx="33" cy="58" rx="4" ry="2.6" fill="#FF9AB8" opacity=".7"/><ellipse cx="67" cy="58" rx="4" ry="2.6" fill="#FF9AB8" opacity=".7"/>${[[30,36,'#FFE27A'],[70,70,'#FFFFFF'],[34,72,'#FFB8D8']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${c}"/>`).join('')}</svg>`}
const BUBBLE=(a='')=>{const g=uid();return `<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".6" stop-color="#D8F2FF" stop-opacity=".5"/><stop offset="1" stop-color="#9AD8FF" stop-opacity=".75"/></radialGradient></defs><circle cx="50" cy="50" r="36" fill="url(#${g})"/><path d="M30 38 Q34 28 44 26" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="64" cy="66" r="4" fill="#FFFFFF" opacity=".7"/></svg>`};

/* ---------- 牙醫小貼紙 6 種 ---------- */
function stSVG(i,a=''){const id=(STL[i]||[])[0]||'ds_tooth';const g=uid();
 const inner={ds_tooth:`<g transform="translate(14 10) scale(.72)">${TOOTH()}</g>`,ds_brush:`<g transform="translate(16 30) rotate(-20 34 20) scale(.6)">${BRUSH().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>${SPARK(70,28,.9)}`,
  ds_bubble:`<g transform="translate(14 14) scale(.5)">${BUBBLE().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(44 40) scale(.36)">${BUBBLE().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(30 50) scale(.26)">${BUBBLE().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`,
  ds_mirror:`<ellipse cx="50" cy="40" rx="20" ry="22" fill="#FFD27A"/><ellipse cx="50" cy="40" rx="15" ry="17" fill="#CFEFFF"/><path d="M42 30 Q46 26 52 27" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="46" y="60" width="8" height="22" rx="4" fill="#FFB86B"/>`,
  ds_chair:`<path d="M26 66 H72 Q78 66 78 60 V54 H40 L34 30 Q32 24 26 26 Q22 28 24 34 L28 58 Q28 66 26 66Z" fill="#7FD8C8"/><rect x="44" y="66" width="8" height="12" fill="#B8C8D0"/><rect x="34" y="78" width="30" height="6" rx="3" fill="#9AB0BC"/><circle cx="72" cy="24" r="8" fill="#FFE27A"/><path d="M72 32 V44" stroke="#B8C8D0" stroke-width="3"/>`,
  ds_star:`<g transform="translate(18 16) scale(.62)">${TOOTH('#FFFFFF','#F2F8FF',1)}</g>${SPARK(76,24,1.3)}${SPARK(24,74,1,'#9FE0FF')}${SPARK(80,70,.8,'#FFB8D8')}`}[id]||'';
 return `<svg viewBox="0 0 100 100" ${a} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4F8F2"/></radialGradient></defs><circle cx="50" cy="52" r="44" fill="#000" opacity=".06"/><circle cx="50" cy="50" r="44" fill="#9FE3D4"/><circle cx="50" cy="50" r="39" fill="url(#${g})"/>${inner}</svg>`}
const kHas=id=>{try{return !!(window.KEEP29&&KEEP29.has('dent32',id))}catch(e){return false}};
window.__DT32ST={svg:stSVG,list:STL};
// 收藏櫃的分類「牙醫貼紙」：patches/9zzf_a32.py 加在 n29e 的收藏櫃裡（KEEP29 分類 dent32）

/* ---------- 遊樂園卡片 ---------- */
function mkCard(g){if(!g||g.querySelector('[data-k="dent32"]'))return;const st=gate(),lk=st==='ch'||st==='app';
 const after=g.querySelector('[data-k="hop31"]')||g.querySelector('[data-k="cashier"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='dent32';b.style.setProperty('--dl','.95s');
 b.innerHTML=`<span class="pic">${icn('i:dent32')}</span><b>小牙醫</b><span>${st==='ch'?'完成第六十九章就會打開':'幫動物朋友刷刷牙'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($('#screen>.park>.pgrid')||$('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park dent32',e)}return r}}
try{PARKS.push('dent32')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="dent32"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const st=gate();const shake=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
 if(st==='ch'){hush();sayR([T('DT32_lock')]);shake();return}
 if(st==='app'){hush();sayR([T('DT32_lockApp')]);shake();return}
 V2.parkSeen=V2.parkSeen||{};
 const enter=()=>{V2.parkSeen.dent32=(V2.parkSeen.dent32||0)+1;sv2();SX('pop');S.from='park';hush();go('dent32')};
 const tryEnter=()=>{if(st==='pw'&&typeof window.__s3Gate==='function')return window.__s3Gate(enter);enter()};
 if((V2.parkSeen.dent32||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return tryEnter();
 const g=c.parentNode;$$('.pcard.uxsel',g).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();SX('pop');hush();sayR([T('DT32_card'),{pause:250},T('DT32_again')])}catch(_){}},true);

/* ---------- 場景：牙醫診所、海底牙醫站 ---------- */
const FISH=(c,a='')=>`<svg viewBox="0 0 60 36" ${a} aria-hidden="true"><path d="M8 18 Q20 2 40 8 Q52 12 54 18 Q52 24 40 28 Q20 34 8 18Z" fill="${c}"/><path d="M8 18 L0 8 L2 18 L0 28Z" fill="${c}" opacity=".8"/><circle cx="44" cy="15" r="3" fill="#fff"/><circle cx="45" cy="15" r="1.6" fill="#2A1A3A"/><path d="M22 12 Q26 18 22 24" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></svg>`;
const TANK=()=>{const g=uid();return `<svg class="dt32tk" viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFF2FF"/><stop offset="1" stop-color="#7FCBEF"/></linearGradient></defs><rect x="4" y="8" width="112" height="76" rx="12" fill="#FFFFFF" opacity=".9"/><rect x="9" y="16" width="102" height="63" rx="8" fill="url(#${g})"/><path d="M9 70 Q40 62 70 68 T111 66 V79 H9Z" fill="#F2DCA8"/><path d="M24 70 Q20 54 26 40 M32 70 Q34 56 30 46" stroke="#5FB86A" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="90" cy="30" r="3" fill="#FFFFFF" opacity=".8"/><circle cx="96" cy="22" r="2" fill="#FFFFFF" opacity=".8"/><rect x="14" y="20" width="22" height="5" rx="2.5" fill="#FFFFFF" opacity=".55"/></svg>`};
function bgWH(){try{const st=document.querySelector('.dt32stage');const r=st.getBoundingClientRect();if(r.height>r.width)return [800,Math.round(800*r.height/r.width)]}catch(e){}return [800,450]}
function roomBG(){const b=call('dentBG','room',...bgWH());if(b)return `<span class="dt32bgw">${b}</span>`;const g=uid(),h=uid(),w=uid();
 return `<svg class="dt32bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4F8F2"/><stop offset="1" stop-color="#CDEFE6"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E8D6"/><stop offset="1" stop-color="#E8D2B8"/></linearGradient><linearGradient id="${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6FF"/><stop offset="1" stop-color="#E8F6FF"/></linearGradient></defs>
 <rect x="-2400" y="0" width="5600" height="330" fill="url(#${g})"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<rect x="${-400+i*120}" y="0" width="60" height="330" fill="#FFFFFF" opacity=".25"/>`).join('')}
 <rect x="-2400" y="322" width="5600" height="12" fill="#9FD8C8"/><rect x="-2400" y="334" width="5600" height="4000" fill="url(#${h})"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<path d="M${-200+i*130} 334 L${-300+i*130} 450" stroke="#E0C8A8" stroke-width="2"/>`).join('')}
 <g transform="translate(330 40)"><rect x="0" y="0" width="150" height="110" rx="14" fill="#FFFFFF"/><rect x="8" y="8" width="134" height="94" rx="10" fill="url(#${w})"/><path d="M75 8 V102 M8 55 H142" stroke="#FFFFFF" stroke-width="5"/><circle cx="118" cy="30" r="12" fill="#FFE27A"/><ellipse cx="44" cy="32" rx="20" ry="8" fill="#FFFFFF" opacity=".9"/></g>
 <g transform="translate(560 64)"><circle cx="0" cy="0" r="30" fill="#FFFFFF"/><circle cx="0" cy="0" r="24" fill="#FFF8E8"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<circle cx="${(Math.sin(i*Math.PI/6)*19).toFixed(1)}" cy="${(-Math.cos(i*Math.PI/6)*19).toFixed(1)}" r="1.6" fill="#9A8AC8"/>`).join('')}<path d="M0 0 V-14" stroke="#5A3AB0" stroke-width="3" stroke-linecap="round"/><path d="M0 0 H10" stroke="#5A3AB0" stroke-width="3" stroke-linecap="round"/><g class="dt32sec"><path d="M0 2 V-18" stroke="#FF8F6A" stroke-width="1.6" stroke-linecap="round"/></g><circle r="2.4" fill="#5A3AB0"/></g>
 <g transform="translate(640 250)"><rect x="0" y="0" width="110" height="84" rx="10" fill="#F2D8B8"/><rect x="6" y="6" width="98" height="10" rx="4" fill="#FFFFFF" opacity=".5"/><circle cx="55" cy="50" r="5" fill="#E0BC94"/></g>
 <g transform="translate(60 232)"><rect x="0" y="60" width="44" height="40" rx="8" fill="#FFB86B"/><path d="M22 60 Q6 30 12 6 M22 60 Q22 20 30 0 M22 60 Q38 30 40 10" stroke="#5FB86A" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="12" cy="6" rx="8" ry="5" fill="#8FD27A"/><ellipse cx="30" cy="0" rx="8" ry="5" fill="#8FD27A"/><ellipse cx="40" cy="10" rx="8" ry="5" fill="#8FD27A"/></g></svg>`}
function seaBG(){const b=call('dentBG','sea',...bgWH());if(b)return `<span class="dt32bgw">${b}</span>`;const g=uid(),h=uid(),r=uid();
 return `<svg class="dt32bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD4F0"/><stop offset=".7" stop-color="#3FA8D8"/><stop offset="1" stop-color="#2F8AC0"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E2B0"/><stop offset="1" stop-color="#E8C88A"/></linearGradient><linearGradient id="${r}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient></defs>
 <rect x="-2400" y="0" width="5600" height="460" fill="url(#${g})"/>${[[120,60],[300,90],[520,50],[700,80]].map(([x,w])=>`<path d="M${x} 0 L${x+w} 0 L${x+w*2.2} 360 L${x+w*.6} 360Z" fill="url(#${r})" opacity=".5"/>`).join('')}
 <path d="M-2400 360 Q-200 340 0 356 T400 352 T800 356 T1200 352 V4400 H-2400Z" fill="url(#${h})"/>
 ${[[60,360,'#5FC88A'],[110,370,'#3FB06A'],[690,362,'#5FC88A'],[740,372,'#3FB06A'],[400,368,'#7FD89A']].map(([x,y,c],i)=>`<g class="dt32sw" style="transform-origin:${x}px ${y}px;animation-delay:-${i*.7}s"><path d="M${x} ${y} Q${x-14} ${y-40} ${x} ${y-80} Q${x+14} ${y-120} ${x} ${y-150}" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/></g>`).join('')}
 <g transform="translate(560 330)"><path d="M0 30 Q-6 0 6 -14 M14 30 Q16 4 30 -6 M28 30 Q36 10 48 8" stroke="#FF8FA8" stroke-width="8" fill="none" stroke-linecap="round"/></g><g transform="translate(200 340)"><ellipse cx="0" cy="18" rx="26" ry="10" fill="#FFB8C8"/><path d="M-20 16 Q0 -16 20 16" fill="#FFD0DA"/></g></svg>`}
function chairSVG(sea){const b=call('dentChair',sea?'sea':'room');if(b)return b;const g=uid(),h=uid();const c=sea?['#FFC8D8','#F29AB8']:['#9FE8D8','#4FC0A8'];
 return `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8F0F4"/><stop offset="1" stop-color="#B8C8D0"/></linearGradient></defs>
 <ellipse cx="100" cy="190" rx="70" ry="8" fill="#000" opacity=".1"/><rect x="88" y="140" width="24" height="44" rx="6" fill="url(#${h})"/><rect x="58" y="178" width="84" height="12" rx="6" fill="#9AB0BC"/>
 ${sea?`<path d="M40 140 Q30 60 60 30 Q100 6 140 30 Q170 60 160 140Z" fill="url(#${g})"/>${[60,80,100,120,140].map(x=>`<path d="M100 140 L${x} ${40+Math.abs(100-x)*.5}" stroke="#FFFFFF" stroke-width="3" opacity=".5"/>`).join('')}`:`<path d="M48 118 L36 50 Q34 36 46 34 Q58 32 60 46 L70 112Z" fill="url(#${g})"/>`}
 <rect x="44" y="112" width="130" height="30" rx="14" fill="url(#${g})"/><rect x="52" y="116" width="110" height="7" rx="3.5" fill="#FFFFFF" opacity=".45"/>${sea?'':`<path d="M170 40 V90" stroke="#B8C8D0" stroke-width="5"/><circle cx="170" cy="34" r="14" fill="#FFE27A"/><circle cx="170" cy="34" r="22" fill="#FFF3B0" opacity=".35"/>`}</svg>`}
const MIRROR=()=>{const g=uid();return `<svg viewBox="0 0 80 120" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8F8FF"/><stop offset="1" stop-color="#A8D8F0"/></linearGradient></defs><ellipse cx="40" cy="44" rx="34" ry="40" fill="#FFC86B"/><ellipse cx="40" cy="44" rx="27" ry="33" fill="url(#${g})"/><path d="M24 26 Q30 18 40 18" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="33" y="82" width="14" height="34" rx="7" fill="#FFB347"/></svg>`};
const PAW=()=>`<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="50" rx="18" ry="15" fill="#FFB8C8"/>${[[22,30],[34,22],[46,22],[58,30]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="8" fill="#FFB8C8"/>`).join('')}<path d="M34 50 Q40 56 46 50" stroke="#FF8FA8" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const HEART=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 34 C8 26 4 20 6 13 C8 7 16 6 20 12 C24 6 32 7 34 13 C36 20 32 26 20 34Z" fill="#FF8FB8"/></svg>`;

/* ---------- 海底站多兩位有牙齒的朋友：小鯊魚、小虎鯨（B32 的 dental 沒有，照海豚的坐姿和半身圖換顏色，再加背鰭、白斑、鰓；出處 levels12.md／a32.txt） ---------- */
const mixH=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const P=p(a),Q=p(b);return '#'+P.map((v,i)=>Math.round(v+(Q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const SEA2={shark:{c:'#A9BED2',c2:'#7891AC',face:'#FFFFFF'},orca:{c:'#56627E',c2:'#343E58',face:'#FFFFFF'}};
const dolC=['#9CC8F0','#6EA2DC'];
function sea2(id,st){const A=SEA2[id];if(!A)return '';const n5=window.D5&&!window.C5off;let v='';if(n5)D5.as=id;try{v=call0('dental','dolphin',st)}finally{if(n5)D5.as=null}if(!v)return '';
 const map={[dolC[0].toLowerCase()]:A.c,[dolC[1].toLowerCase()]:A.c2,'#e8f4ff':A.face};[.2,.25,.3,.35,.4].forEach(t=>{map[mixH(dolC[0],'#FFFFFF',t)]=mixH(A.c,'#FFFFFF',id==='orca'?t*.6:t)});
 if(id==='orca')map[mixH(dolC[0],'#FFFFFF',.2)]='#F4F7FB';
 v=v.replace(/#[0-9A-Fa-f]{6}/g,m=>map[m.toLowerCase()]||m).replace(/a32xdent-dolphin/g,'a32xdent-'+id);if(n5)return v;
 const h=/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="url\(#[^)]*\)"[^>]*\/>/.exec(v);if(!h)return v;const x=+h[1],y=+h[2],r=+h[3],f=z=>z.toFixed(1);
 const fin=`<path d="M${f(x-r*.3)} ${f(y-r*.84)} Q${f(x-r*.02)} ${f(y-r*1.42)} ${f(x+r*.34)} ${f(y-r*(id==='orca'?1.56:1.4))} Q${f(x+r*.14)} ${f(y-r*1.16)} ${f(x+r*.34)} ${f(y-r*.84)}Z" fill="${A.c2}"/>`;
 const side=[-1,1].map(q=>id==='orca'?`<ellipse cx="${f(x+q*r*.42)}" cy="${f(y-r*.24)}" rx="${f(r*.25)}" ry="${f(r*.31)}" fill="#FFFFFF" transform="rotate(${q*18} ${f(x+q*r*.42)} ${f(y-r*.24)})"/>`
  :`<path d="${[0,1,2].map(k=>`M${f(x+q*r*(.74+k*.075))} ${f(y+r*(.3+k*.02))} q${f(q*r*.05)} ${f(r*.1)} 0 ${f(r*.2)}`).join(' ')}" stroke="${A.c2}" stroke-width="${f(r*.035)}" fill="none" stroke-linecap="round"/>`).join('');
 return v.replace(h[0],fin+h[0]+side)}
/* ---------- 病人（ART32.dental 有就用；沒有用遊戲現有的圓潤全身動物） ---------- */
function body(P,state){const b=call('dental',P[0],state);if(b)return b;const k=P[1];
 if(P[4]==='an'){try{if(typeof AN!=='undefined'&&AN[k])return animal(k)}catch(e){}}
 try{const R=window.roundBody;if(R&&(!R.has||R.has(k))){const s=R(k,state==='smile'?'happy':'stand');if(s&&s.length>80)return s}}catch(e){}
 try{if(typeof AN!=='undefined'&&AN[k])return animal(k)}catch(e){}
 try{const f=window.__s12friend;if(f)return `<svg viewBox="0 0 100 100" aria-hidden="true">${f(k,'stand')}</svg>`}catch(e){}return ''}

/* ---------- 嘴巴特寫（400×300；卡通牙齒，不畫牙齦細節、不畫血） ---------- */
function mouthSVG(P,nU,nD){const fur=P[2]||'#E8C08A',inC=P[3]||'#C8506A';const g=uid(),h=uid(),t=uid();
 const teeth=[];const row=(n,up)=>{const x0=up?92:104,x1=up?308:296;const W=(x1-x0)/n;let s='';
  for(let i=0;i<n;i++){const cx=x0+W*(i+.5);const q=Math.sin(Math.PI*(cx-90)/220);const w=W*.86,hh=up?46:38;const y=up?64-12*q:236+14*q-hh;const r=Math.min(10,w*.35);
   s+=up?`<path class="dt32tt" data-i="${teeth.length}" d="M${(cx-w/2).toFixed(1)} ${y.toFixed(1)} H${(cx+w/2).toFixed(1)} V${(y+hh-r).toFixed(1)} Q${(cx+w/2).toFixed(1)} ${(y+hh).toFixed(1)} ${(cx+w/2-r).toFixed(1)} ${(y+hh).toFixed(1)} H${(cx-w/2+r).toFixed(1)} Q${(cx-w/2).toFixed(1)} ${(y+hh).toFixed(1)} ${(cx-w/2).toFixed(1)} ${(y+hh-r).toFixed(1)}Z" fill="url(#${t})"/>`
         :`<path class="dt32tt" data-i="${teeth.length}" d="M${(cx-w/2).toFixed(1)} ${(y+hh).toFixed(1)} H${(cx+w/2).toFixed(1)} V${(y+r).toFixed(1)} Q${(cx+w/2).toFixed(1)} ${y.toFixed(1)} ${(cx+w/2-r).toFixed(1)} ${y.toFixed(1)} H${(cx-w/2+r).toFixed(1)} Q${(cx-w/2).toFixed(1)} ${y.toFixed(1)} ${(cx-w/2).toFixed(1)} ${(y+r).toFixed(1)}Z" fill="url(#${t})"/>`;
   s+=`<rect x="${(cx-w/2+w*.18).toFixed(1)}" y="${(y+(up?6:8)).toFixed(1)}" width="${(w*.16).toFixed(1)}" height="${(hh*.42).toFixed(1)}" rx="${(w*.08).toFixed(1)}" fill="#FFFFFF" opacity=".85" pointer-events="none"/>`;
   teeth.push({up,x:cx/4,y:(y+hh/2)/3,w:w/4})}return s};
 const up=row(nU,true),dn=row(nD,false);
 return {teeth,svg:`<svg class="dt32msv" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".35"/><stop offset="1" stop-color="${fur}" stop-opacity="0"/></radialGradient><radialGradient id="${h}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${inC}"/><stop offset="1" stop-color="#8A3050"/></radialGradient><linearGradient id="${t}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEF4FA"/></linearGradient></defs>
  <rect x="0" y="0" width="400" height="300" rx="26" fill="${fur}"/><rect x="0" y="0" width="400" height="300" rx="26" fill="url(#${g})"/><ellipse cx="200" cy="20" rx="26" ry="15" fill="#5A3A4A" opacity=".85"/><ellipse cx="192" cy="15" rx="7" ry="4" fill="#FFFFFF" opacity=".35"/>${[[70,40],[86,30],[314,30],[330,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#000" opacity=".12"/>`).join('')}<ellipse class="dt32ck" cx="42" cy="210" rx="26" ry="16" fill="#FF9AB8"/><ellipse class="dt32ck" cx="358" cy="210" rx="26" ry="16" fill="#FF9AB8"/>
  <path d="M60 64 Q200 26 340 64 Q366 160 300 246 Q200 300 100 246 Q34 160 60 64Z" fill="url(#${h})"/><ellipse cx="200" cy="214" rx="86" ry="34" fill="#FF8FA8"/><path d="M200 196 V226" stroke="#E8708A" stroke-width="3" stroke-linecap="round" opacity=".6"/>${up}${dn}</svg>`}}

/* ---------- 畫面 ---------- */
let tok=0;
SCREENS.dent32=function(){const g0=gate();if(g0==='ch'||g0==='app'){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const my=++tok;const live=()=>my===tok&&S.screen==='dent32';const calm=RM();
 const host=document.getElementById('screen');
 host.innerHTML=`<div class="dball dt32g${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="dt32back">回遊樂園</button><h2 class="gtitle">小牙醫</h2><button class="btn2 small" id="dt32book">${esc(T('DT32_book'))}</button></div><div class="dt32stage"></div></div>`;
 const stage=$('.dt32stage',host);$('#dt32back',host).onclick=()=>{tok++;hush();go('park')};$('#dt32book',host).onclick=()=>{SX('pop');book()};
 const W=ms=>new Promise(r=>setTimeout(r,calm?Math.min(ms,150):ms));
 // 說話排隊：sayR 馬上說；sayA 等前一句說完再接（最多等 3.6 秒）；孩子點了別的就取消還沒說的
 let vt=0,vp=Promise.resolve(),vb=false;
 const hush=()=>{vt++;vb=false;HUSH0()};
 const sayR=q=>{const t=++vt;vb=true;const p=Promise.resolve(SAYR(q));p.then(()=>{if(t===vt)vb=false});vp=p;return p};
 const sayA=(q,max=3600)=>{if(!vb)return sayR(q);const t=++vt;const pv=vp;const p=Promise.race([pv,new Promise(r=>setTimeout(r,max))]).then(()=>{if(t!==vt||!live())return;const x=Promise.resolve(SAYR(q));x.then(()=>{if(t===vt)vb=false});return x});vp=p;return p};
 let cur=null;   // 目前在等的那一步；測試用 window.__dt32auto() 幫忙做
 let adapt=0;     // 難度跟著她：刷得又快又沒提示就多一隻細菌（最多 +2），卡住就少一隻（最少 -1）
 window.__dt32auto=()=>{try{if(cur&&cur.auto)cur.auto()}catch(e){console.log('dt32 auto',e)}};
 window.__dt32state=()=>({cur:!!cur,live:live()});
 const venue=()=>V2.dt32v==='sea'&&seaOwned()?'sea':'land';
 menu();
 function scene(){const sea=venue()==='sea';const b32=!!call('dentBG',sea?'sea':'room');return `${sea?seaBG():roomBG()}<div class="dt32life${b32?' b32':''}">${sea?'':`<button class="dt32tank" aria-label="魚缸">${TANK()}<span class="dt32f a">${FISH('#FF9A5A')}</span><span class="dt32f b">${FISH('#7FC8FF')}</span></button>${wall()}`}${sea?[0,1,2].map(i=>`<button class="dt32sf s${i}" aria-label="小魚">${FISH(['#FFD24D','#FF8FB8','#9FE0FF'][i])}</button>`).join(''):''}</div>`}
 function wall(){let ids=[];try{const G=window.__S12GIFTS||(window.__s12data||{}).G32GIFT||[];ids=G.map(x=>x[0]).filter(id=>window.G22&&G22.has&&G22.has(id))}catch(e){}
  const art=id=>{try{const a=(window.G22&&G22.ART||{})[id];return typeof a==='function'?a():a||''}catch(e){return ''}};
  return `<button class="dt32wall" aria-label="貼紙板">${ids.length?ids.slice(0,15).map(id=>`<span>${art(id)}</span>`).join(''):[0,1,2].map(()=>'<i></i>').join('')}</button>`}
 function bindLife(){$$('.dt32tank,.dt32sf',stage).forEach(b=>b.onclick=e=>{e.stopPropagation();SX('pop');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');hush();sayR([T('DT32_fish')])});
  const w=$('.dt32wall',stage);if(w)w.onclick=e=>{e.stopPropagation();SX('pop');hush();sayR([T('DT32_wall')])};
  if(venue()==='sea'){try{const GC=window.GC29;if(GC&&GC.amb&&!calm)GC.amb($('.dt32life',stage),{bubble:8},{})}catch(e){}}}
 function menu(){if(!live())return;
  const cards=[{v:'brush',name:T('DT32_m_brush'),pic:`<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="20" fill="#BFEFE4"/><g transform="translate(14 30) scale(.6)">${BRUSH().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(52 44) scale(.34)">${BUBBLE().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><g transform="translate(66 22) scale(.24)">${BUBBLE().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></svg>`,line:T('DT32_ml_brush')},
   {v:'germ',name:T('DT32_m_germ'),pic:`<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="20" fill="#E4DCFF"/><g transform="translate(12 16) scale(.62)">${germSVG(0).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g><circle cx="70" cy="66" r="18" fill="#fff"/><text x="70" y="75" font-size="26" text-anchor="middle" fill="#5A3AB0" font-family="var(--latin)">b</text></svg>`,line:T('DT32_ml_germ')},
   {v:'count',name:T('DT32_m_count'),pic:`<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="20" fill="#FFF0C8"/><g transform="translate(8 14) scale(.5)">${TOOTH()}</g><g transform="translate(44 14) scale(.5)">${TOOTH()}</g><text x="50" y="88" font-size="24" text-anchor="middle" fill="#C86A1A" font-family="var(--latin)">1 2 3</text></svg>`,line:T('DT32_ml_count')}];
  stage.innerHTML=`<div class="dt32menu">${scene()}</div>`;bindLife();
  const GC=window.GC29;let wrap=null;
  if(GC&&typeof GC.menu==='function')wrap=GC.menu({game:'dent32',title:'小牙醫',icon:icn('i:dent32'),cards,into:$('.dt32menu',stage),ask:T('DT32_ask'),onPick:v=>play(v)});
  else{$('.dt32menu',stage).insertAdjacentHTML('beforeend',`<div class="dt32m">${cards.map(c=>`<button class="dt32mc" data-v="${c.v}">${c.pic}<b>${esc(c.name)}</b></button>`).join('')}</div>`);sayR([T('DT32_ask')]);$$('.dt32mc',stage).forEach(b=>b.onclick=()=>{SX('pop');hush();play(b.dataset.v)})}
  // 場地：牙醫站／海底牙醫站（大寶石 2 顆換）
  const box=wrap&&wrap.querySelector('.gc9mc');if(!box)return;const own=seaOwned();const v=venue();
  const vb=document.createElement('div');vb.className='dt32vb';
  vb.innerHTML=`<button class="dt32v${v==='land'?' on':''}" data-v="land">${esc(T('DT32_v_land'))}</button><button class="dt32v${v==='sea'?' on':''}${own?'':' lk'}" data-v="sea">${esc(T('DT32_v_sea'))}${own?'':`<i class="dt32bg2">${(()=>{try{return BIG31.art()}catch(e){return ''}})()}×2</i>`}</button>`;
  const row=box.querySelector('.gc9row');box.insertBefore(vb,row);
  $$('.dt32v',vb).forEach(b=>b.onclick=e=>{e.stopPropagation();SX('pop');hush();const want=b.dataset.v;
   if(want==='sea'&&!seaOwned()){try{window.SHOP12&&SHOP12.sync()}catch(_){}try{const B=window.BIG31;if(B&&B.SHOP&&B.SHOP.dent32_sea&&typeof B.buy==='function'){B.buy('dent32_sea',{onDone:()=>{if(seaOwned()){V2.dt32v='sea';sv2()}if(live())menu()}});setTimeout(()=>{const c=document.querySelector('.b31c');const o=c&&c.closest('.overlay');if(o)o.style.zIndex='80'},0);return}}catch(_){}
    sayR([((window.__s12data||{}).SH32||{}).SH32_need_dent32_sea||'']);return}
   V2.dt32v=want;sv2();menu();sayR([want==='sea'?T('DT32_sea_hi'):T('DT32_land_hi')])})}
 async function play(mode){if(!live())return;const sea=venue()==='sea';let L=(sea?PAT.sea:PAT.land)||[];{const dl=(()=>{try{const x=ART32.list().dental;return Array.isArray(x)?x:[]}catch(e){return []}})();if(dl.length){const L2=L.filter(p=>dl.includes(p[0]));if(L2.length)L=L2;if(sea&&dl.includes('dolphin'))L=L.concat([['shark','','#A9BED2','#D0607A','an'],['orca','','#56627E','#D0607A','an']])}}const pats=shuf(L).slice(0,3);while(pats.length<3&&L.length)pats.push(pk(L));if(Array.isArray(window.__dt32pats)){const w=window.__dt32pats.map(k=>L.find(p=>p[0]===k)).filter(Boolean);w.forEach((p,i)=>{pats[i]=p})}
  const ev=pk(['scared','paste','check'].filter(k=>k!==V2.dt32ev)),evAt=rnd(0,2);V2.dt32ev=ev;sv2();adapt=0;
  stage.innerHTML=`<div class="dt32play">${scene()}${bMode(['dog'])?'':`<span class="dt32chair">${chairSVG(sea)}</span>`}<span class="dt32pt"></span><span class="dt32mir"></span><div class="dt32bench"></div><div class="dt32dots">${pats.map((_,i)=>`<i data-i="${i}"></i>`).join('')}</div><button class="dt32spk" aria-label="再聽一次">${icn('🔊')}</button></div>`;
  bindLife();
  const pl=$('.dt32play',stage);let again=[];$('.dt32spk',pl).onclick=()=>{SX('pop');hush();sayR(again)};
  const bench=$('.dt32bench',pl);const left=pats.slice();
  const drawBench=on=>{bench.innerHTML=left.map((P,k)=>`<button class="dt32wp${on?' on':''}" data-k="${k}" aria-label="病人">${body(P,'sit')}</button>`).join('');bench.classList.toggle('on',!!on)};
  for(let i=0;i<pats.length;i++){if(!live())return;$$('.dt32dots i',pl).forEach((d,j)=>d.classList.toggle('on',j<=i));
   let P;
   if(left.length>1){drawBench(true);const q=[i?'':(sea?T('DT32_sea_hi'):T('DT32_land_hi')),T('DT32_pick')];again=q;if(!i){hush();sayR(q)}
    P=await new Promise(res=>{const bs=$$('.dt32wp',bench);const go2=b=>{SX('pop');hush();const k=+b.dataset.k;const x=left.splice(k,1)[0];b.classList.add('go');res(x)};bs.forEach(b=>b.onclick=()=>go2(b));cur={res:()=>{},auto:()=>go2(bs[0])}});cur=null}
   else P=left.splice(0,1)[0];
   drawBench(false);
   await patient(pl,P,mode,i===evAt?ev:null,i,a=>{again=a},i===pats.length-1);}
  bench.innerHTML='';if(live())end(pats[pats.length-1])}
 const bMode=P=>!!call('dental',P[0],'open');   // B32 的半身構圖（坐在牙醫椅上，看得到肩膀、圍兜、身體）
 const CROP=()=>{const S=innerWidth<520?62:66;return {S,x0:50-S/2,y0:54-S*.5}};
 // 靠近一點：眼睛、鼻子、嘴巴都在畫面裡（不會只剩一張嘴），牙齒和細菌比較大
 const NEAR=()=>({S:48,x0:26,y0:21.6});
 // 會變的牙齒疊在 B32 的嘴巴上（嘴巴位置照 art32_api 第 8 節：上排 x38～62、y≈45，下排 y≈55～60）
 function bTeeth(nU,nD,c){const teeth=[];let sv='';const g=uid();
  const row=(n,up)=>{const sp=24/n,w=sp*.86,h=n>6?5:5.5;for(let i=0;i<n;i++){const cx=38+sp*(i+.5);const t=(cx-50)/12;const y=up?44.7+1.08*t*t:59.5-6.2*t*t;const r=Math.min(1.3,w*.32);
    sv+=`<rect class="dt32tt" data-i="${teeth.length}" x="${(cx-w/2).toFixed(2)}" y="${y.toFixed(2)}" width="${w.toFixed(2)}" height="${h}" rx="${r.toFixed(2)}" fill="url(#${g})"/><rect x="${(cx-w/2+w*.2).toFixed(2)}" y="${(y+.7).toFixed(2)}" width="${(w*.18).toFixed(2)}" height="${(h*.4).toFixed(2)}" rx=".4" fill="#FFFFFF" opacity=".9" pointer-events="none"/>`;
    teeth.push({up,x:(cx-c.x0)/c.S*100,y:(y+h/2-c.y0)/c.S*100,w:w/c.S*100})}};
  row(nU,true);row(nD,false);
  return {teeth,svg:`<svg class="dt32tsv" viewBox="${c.x0.toFixed(1)} ${c.y0.toFixed(1)} ${c.S} ${c.S}" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E6EEF8"/></linearGradient></defs>${sv}</svg>`}}
 // 笑臉疊圖：彎彎的眼睛、紅紅的臉頰、往上的嘴角（位置照 B32 dental 的 open：眼睛 39.6／60.4,31.6）
 function faceSVG(c){return `<svg class="dt32fc" viewBox="${c.x0.toFixed(1)} ${c.y0.toFixed(1)} ${c.S} ${c.S}" aria-hidden="true"><g class="ey"><path d="M35.6 33 Q39.6 27.6 43.6 33 M56.4 33 Q60.4 27.6 64.4 33" stroke="#3A2A4A" stroke-width="2" fill="none" stroke-linecap="round"/></g><g class="ck"><ellipse cx="33.2" cy="41.6" rx="5" ry="3.1" fill="#FF8FA8" opacity=".8"/><ellipse cx="66.8" cy="41.6" rx="5" ry="3.1" fill="#FF8FA8" opacity=".8"/></g><g class="mc"><path d="M34.4 46.3 Q31.9 45.9 31.5 43.4 M65.6 46.3 Q68.1 45.9 68.5 43.4" stroke="#8A3A55" stroke-width="1.3" fill="none" stroke-linecap="round"/></g><g class="ha"><path d="M31.4 30.6 l-2.8 -1 M32.4 26.6 l-2.2 -2.2 M68.6 30.6 l2.8 -1 M67.6 26.6 l2.2 -2.2" stroke="#FFC23D" stroke-width="1.3" fill="none" stroke-linecap="round"/></g></svg>`}
 async function patient(pl,P,mode,ev,idx,setAgain,last){const pt=$('.dt32pt',pl),mir=$('.dt32mir',pl);mir.innerHTML='';mir.classList.remove('in');
  const BM=bMode(P);
  pt.className='dt32pt'+(BM?' b':'');pt.innerHTML=body(P,'sit');void pt.offsetWidth;pt.classList.add('in');
  await W(550);if(!live())return;
  // 小事件：怕怕，先握握手（沒有 B32 的圖時在牙醫椅旁邊；有的話在半身特寫裡，B32 畫了伸出來的手）
  if(ev==='scared'&&!BM){pt.classList.add('scared');
   const hb=document.createElement('button');hb.className='dt32hand';hb.innerHTML=`${PAW()}<b>${esc(T('DT32_hand_btn'))}</b>`;pl.appendChild(hb);setAgain([T('DT32_ev_scared')]);sayR([T('DT32_ev_scared')]);
   await new Promise(res=>{const go2=()=>{SX('ding22');pt.classList.remove('scared');hb.remove();hearts(pl);hush();res()};hb.onclick=go2;cur={res:()=>{},auto:go2}});cur=null;
   sayR([T('DT32_ev_hand')]);await W(700)}
  if(!live())return;
  if(!(ev==='scared'&&BM))sayA([T('DT32_sit')]);
  // 嘴巴特寫
  const nU=mode==='count'?byD(rnd(2,5),rnd(3,5),rnd(5,10)):(innerWidth<520?4:5),nD=mode==='count'?byD(rnd(2,5),rnd(2,5),rnd(5,10)):(innerWidth<520?4:5);
  const cu=document.createElement('div');cu.className='dt32cu'+(BM?' b':'');pl.appendChild(cu);
  const wide=BM?CROP():null;const near=BM&&(mode!=='brush'||Math.min(cu.clientWidth||999,cu.clientHeight||999)<470);const crop=near?NEAR():wide;const M=BM?bTeeth(nU,nD,crop):mouthSVG(P,nU,nD);
  cu.innerHTML=`<div class="dt32mbox${BM?' b':''}${near?' near':''}${mode==='germ'?' sl':''}">${BM?'<span class="dt32art"></span>':''}${M.svg}${BM?faceSVG(crop):''}<div class="dt32gl"></div><span class="dt32brush">${BRUSH()}</span></div><div class="dt32bar"></div>`;
  const mb=$('.dt32mbox',cu),gl=$('.dt32gl',cu),bar=$('.dt32bar',cu),br=$('.dt32brush',cu),art=$('.dt32art',cu),tsv=$('.dt32tsv',cu);
  const setArt=(st,c=crop)=>{if(!art)return;let a=call('dental',P[0],st)||call('dental',P[0],'open');a=a.replace(/viewBox="[^"]*"/,`viewBox="${c.x0.toFixed(1)} ${c.y0.toFixed(1)} ${c.S} ${c.S}"`);art.innerHTML=a;art.querySelectorAll('.a32xtooth').forEach(e=>e.remove())};
  const teethOn=v=>{if(tsv)tsv.style.visibility=v?'':'hidden'};
  const ratio=BM?1:.75;
  const fit=()=>{if(!cu.isConnected)return;const r=cu.getBoundingClientRect();const row=r.width>r.height*1.3;const bw=row?r.width-(bar.childElementCount?190:16):r.width,bh=row?r.height:r.height-(bar.childElementCount?112:16);
   let w=Math.min(bw,bh/ratio);w=Math.max(160,w);mb.style.width=w.toFixed(0)+'px';mb.style.height=(w*ratio).toFixed(0)+'px';cu.classList.toggle('row',row)};
  if(BM){if(ev==='scared'){setArt('scared',wide);teethOn(false)}else setArt('open')}
  fit();let ro=null;try{ro=new ResizeObserver(()=>fit());ro.observe(cu)}catch(e){}
  await W(150);
  if(ev==='scared'&&BM){bar.innerHTML=`<button class="dt32hand b">${PAW()}<b>${esc(T('DT32_hand_btn'))}</b></button>`;fit();setAgain([T('DT32_ev_scared')]);sayR([T('DT32_ev_scared')]);
   await new Promise(res=>{const hb=$('.dt32hand',bar);const go2=()=>{SX('ding22');hb.remove();hearts(cu);hush();res()};hb.onclick=go2;cur={res:()=>{},auto:go2}});cur=null;
   setArt('open');teethOn(true);bar.innerHTML='';fit();sayR([T('DT32_ev_hand')]);await W(500)}
  // 小事件：牙膏擠多少
  if(ev==='paste'){const ops=shuf([['pea',8],['long',42],['big',70]]);let miss=0;
   bar.innerHTML=`<div class="dt32ps">${ops.map(([k,w])=>`<button class="dt32pz" data-k="${k}" aria-label="${k==='pea'?'一顆豌豆':k==='long'?'長長一條':'一大坨'}"><svg viewBox="0 0 120 60" aria-hidden="true"><rect x="10" y="34" width="100" height="10" rx="5" fill="#7FD0C0"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${12+i*6}" y="22" width="4" height="13" rx="2" fill="#FFFFFF"/>`).join('')}${k==='big'?`<path d="M8 22 Q14 -4 36 4 Q52 -2 56 14 Q64 22 50 24 H12Z" fill="#9FE0FF"/><path d="M14 14 Q30 4 46 12" stroke="#FFFFFF" stroke-width="4" fill="none"/>`:k==='long'?`<rect x="10" y="12" width="${w}" height="11" rx="5.5" fill="#9FE0FF"/><path d="M14 15 H${w}" stroke="#FFFFFF" stroke-width="3"/>`:`<circle cx="22" cy="16" r="6" fill="#9FE0FF"/><circle cx="20" cy="14" r="2" fill="#FFFFFF"/>`}</svg></button>`).join('')}</div>`;fit();
   setAgain([T('DT32_ev_paste')]);sayA([T('DT32_ev_paste')]);
   await new Promise(res=>{const bs=$$('.dt32pz',bar);const ok=bs.find(b=>b.dataset.k==='pea');
    bs.forEach(b=>b.onclick=()=>{if(b!==ok){miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');hush();sayR([T('DT32_ev_pea_no')]);if(miss>=2)ok.classList.add('glow');return}
     SX('ding22');ok.classList.add('ok');hush();sayR([T('DT32_ev_pea')]);setTimeout(res,calm?150:900)});cur={res:()=>{},auto:()=>ok.onclick()}});cur=null;
   bar.innerHTML='';fit();await W(400)}
  if(!live())return;
  // 細菌
  const germs=[];let target=null;
  // 找細菌：六個分開的位置（上排、下排各三個），細菌和字母都不會疊在一起
  const SLOT=[];(BM?[49,81]:[34,68]).forEach(y=>[20,50,80].forEach(x=>SLOT.push({x,y,up:y<60,w:20})));const SP=mode==='germ'?SLOT:M.teeth;
  {const idx=shuf(M.teeth.map((_,i)=>i));const n=mode==='germ'?0:Math.max(2,Math.min(7,byD(3,4,5)+adapt));
   if(mode==='germ'){const L=lettersOK();target=pk(L);const others=shuf(L.filter(l=>l!==target&&!((target==='c'&&l==='k')||(target==='k'&&l==='c'))));
    const nt=byD(2,2,3),no=Math.min(others.length?Math.max(1,byD(1,2,3)+adapt):0,SLOT.length-nt);const sl=shuf(SLOT.map((_,i)=>i));for(let k=0;k<nt;k++)germs.push({t:sl[k],l:target,need:1});for(let k=0;k<no;k++)germs.push({t:sl[nt+k],l:others[k%others.length],need:0})}
   else for(let k=0;k<Math.min(n,idx.length);k++)germs.push({t:idx[k],need:1})}
  const hp0=byD(2,3,4);const t0=Date.now();let hints=0;
  {const cand=germs.filter(G=>G.need);if(cand.length&&Math.random()<.6+.15*adapt)pk(cand).jump=1}
  germs.forEach((G,k)=>{const th=SP[G.t];G.hp=hp0;G.x=th.x;G.y=th.y+(mode==='germ'?0:(th.up?2:-2)*(k%2?1:-1));const b=document.createElement('button');b.className='dt32gm';b.style.left=G.x+'%';b.style.top=G.y+'%';
   b.setAttribute('aria-label',G.l?('細菌 '+G.l):'細菌');b.innerHTML=`${germSVG(k)}${G.l?`<b>${LOW(G.l)}</b>`:''}`;gl.appendChild(b);G.el=b;b.onclick=e=>{e.stopPropagation();hit(G,true)}});
  const need=()=>germs.filter(G=>G.need&&!G.gone).length;
  let resB=null;const done=new Promise(r=>{resB=r});let lastNo=0,idleT=0,hintT=0;
  const poke=()=>{idleT=Date.now()};poke();
  function hit(G,tap){if(G.gone||!live())return;poke();
   if(mode==='germ'&&!G.need){G.el.classList.remove('wig');void G.el.offsetWidth;G.el.classList.add('wig');if(Date.now()-lastNo>2600){lastNo=Date.now();hush();sayR([T('DT32_germ_no'),{pause:200},PHS(target)])}return}
   if(G.jump){G.jump=0;const used=new Set(germs.filter(x=>!x.gone).map(x=>x.t));const fr=SP.map((_,i)=>i).filter(i=>!used.has(i));if(fr.length){const t2=pk(fr);const th=SP[t2];G.t=t2;G.x=th.x;G.y=th.y;G.el.classList.add('jmp');G.el.style.left=G.x+'%';G.el.style.top=G.y+'%';setTimeout(()=>G.el&&G.el.classList.remove('jmp'),500);try{tone(660,0,.08,'sine',.05);tone(990,.09,.1,'sine',.05)}catch(e){}return}}
   G.hp-=tap?Math.max(1,Math.ceil(hp0/2)):1;G.el.classList.remove('wig');void G.el.offsetWidth;G.el.classList.add('wig');try{tone(520+Math.random()*200,0,.05,'triangle',.04)}catch(e){}
   if(G.hp<=0)pop(G);else face('tk',620)}
  function pop(G){G.gone=1;G.el.classList.add('pop');G.el.innerHTML=BUBBLE();SX('pop');mb.classList.remove('blush');void mb.offsetWidth;mb.classList.add('blush');try{tone(880,.05,.06,'sine',.04);tone(1046,.13,.07,'sine',.04)}catch(e){}face('la',1150);giggle();setTimeout(()=>G.el.remove(),1500);if(!need()){resB()}}
  // 臉的反應：刷到就瞇眼睛、嘴角往上；變泡泡就笑出來、臉頰紅紅（只動眼睛、臉頰、嘴角）
  function face(c,ms){if(!BM)return;const box=mb;if(c==='tk'&&box.classList.contains('la'))return;box.classList.remove('tk','la');box.classList.add(c);clearTimeout(box._ft);box._ft=setTimeout(()=>box.classList.remove('tk','la'),ms)}
  let gT=0;function giggle(){if(Date.now()-gT<900)return;gT=Date.now();try{[740,880,784,932].forEach((f,i)=>tone(f,.2+i*.085,.06,'triangle',.035))}catch(e){}}
  // 手指來回刷（指標拖過細菌）
  let down=false,lx=0,ly=0,acc=0;const R=()=>mb.getBoundingClientRect();
  const move=(x,y)=>{const r=R();br.style.left=((x-r.left)/r.width*100)+'%';br.style.top=((y-r.top)/r.height*100)+'%'};
  mb.addEventListener('pointerdown',e=>{down=true;lx=e.clientX;ly=e.clientY;mb.classList.add('brushing');move(e.clientX,e.clientY);try{mb.setPointerCapture(e.pointerId)}catch(_){}});
  mb.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-lx,dy=e.clientY-ly;const d=Math.hypot(dx,dy);if(d<3)return;lx=e.clientX;ly=e.clientY;move(e.clientX,e.clientY);poke();
   const r=R();acc+=d;if(acc>34){acc=0;const f=document.createElement('span');f.className='dt32fm';f.style.left=((e.clientX-r.left)/r.width*100)+'%';f.style.top=((e.clientY-r.top)/r.height*100)+'%';gl.appendChild(f);setTimeout(()=>f.remove(),900)}
   germs.forEach(G=>{if(G.gone)return;const gx=r.left+G.x/100*r.width,gy=r.top+G.y/100*r.height;const rad=Math.max(30,r.width*(BM?.06:.07));if(Math.hypot(e.clientX-gx,e.clientY-gy)<rad){G.d=(G.d||0)+d;if(G.d>28){G.d=0;hit(G,false)}}})});
  const up=()=>{down=false;mb.classList.remove('brushing')};mb.addEventListener('pointerup',up);mb.addEventListener('pointercancel',up);mb.addEventListener('pointerleave',up);
  const q=mode==='germ'?[T('DT32_germ_q'),{pause:250},PHS(target)]:[T('DT32_brush')];setAgain(q);sayA(q);
  if(mode==='germ')bar.innerHTML=`<div class="dt32tg"><b>${LOW(target)}</b><button class="dt32spk2" aria-label="再聽一次">${icn('🔊')}</button></div>`,fit(),$('.dt32spk2',bar).onclick=()=>{SX('pop');hush();sayR([PHS(target)])};
  hintT=setInterval(()=>{if(!live()||!cu.isConnected){clearInterval(hintT);return}if(Date.now()-idleT>8000){poke();hints++;const G=germs.find(x=>x.need&&!x.gone);if(G){G.el.classList.add('glow');setTimeout(()=>G.el&&G.el.classList.remove('glow'),2400)}hush();sayR([mode==='germ'?T('DT32_germ_q'):T('DT32_brush_h')].concat(mode==='germ'?[{pause:200},PHS(target)]:[]))}},1000);
  cur={res:()=>{},auto:()=>{germs.filter(G=>G.need&&!G.gone).forEach(G=>{G.hp=0;pop(G)})}};
  await done;cur=null;clearInterval(hintT);if(!live())return;
  {const dt=Date.now()-t0;if(!hints&&dt<9000)adapt=Math.min(2,adapt+1);else if(hints||dt>25000)adapt=Math.max(-1,adapt-1)}
  if(mode==='germ'){germs.filter(G=>!G.gone).forEach(G=>pop(G))}
  bar.innerHTML='';fit();
  // 亮晶晶
  M.teeth.forEach((th,i)=>{if(i%2)return;const s=document.createElement('span');s.className='dt32sp';s.style.left=th.x+'%';s.style.top=(th.y-4)+'%';s.style.animationDelay=(i*.06)+'s';s.innerHTML=`<svg viewBox="-10 -10 20 20">${SPARK(0,0,1)}</svg>`;gl.appendChild(s);setTimeout(()=>s.remove(),2200)});
  SX('ding22');const bye=last?T('DT32_mirror'):idx%2?T('DT32_thanks'):mode==='germ'?T('DT32_germ_rest'):T('DT32_clean');
  if(mode==='count')await W(500);else{sayR([bye]);await W(700)}if(!live())return;
  // 數牙齒
  if(mode==='count'){const qs=[[T('DT32_cnt_up'),M.teeth.filter(t=>t.up).length,true],[T('DT32_cnt_dn'),M.teeth.filter(t=>!t.up).length,false]];if(S.diff==='hard')qs.push([T('DT32_cnt_all'),M.teeth.length,null]);
   for(const [qq,ans,row] of qs){if(!live())return;await countQ(cu,mb,gl,bar,M,qq,ans,row,setAgain,fit)}}
  // 小事件：請大人檢查
  if(ev==='check'){bar.innerHTML=`<button class="dt32chk"><span>${(()=>{try{const f=window.__s12friend;return f?`<svg viewBox="0 0 100 100">${f('sheep_nurse','happy')}</svg>`:''}catch(e){return ''}})()}</span><b>${esc(T('DT32_ev_btn'))}</b></button>`;fit();
   setAgain([T('DT32_ev_check')]);sayA([T('DT32_ev_check')]);
   await new Promise(res=>{const b=$('.dt32chk',bar);b.onclick=()=>{SX('ding22');b.classList.add('ok');hush();sayR([T('DT32_ev_ok')]);setTimeout(res,calm?100:600)};cur={res:()=>{},auto:()=>b.onclick()}});cur=null;bar.innerHTML=''}
  // 照鏡子笑：1 秒，話在後面繼續說，下一位馬上可以點
  if(BM){gl.innerHTML='';teethOn(false);bar.innerHTML='';mb.classList.remove('tk','la');mb.classList.add('nofc');setArt('smile',wide);fit();try{if(!calm)burstEl(mb,12)}catch(e){}
   if(mode==='count')sayA([bye],900);else if(!vb)sayR([last?T('DT32_mirror'):T('DT32_thanks')]);await W(1000);if(!live())return;try{if(ro)ro.disconnect()}catch(e){}cu.classList.add('out');pt.classList.add('out');await W(280);cu.remove();return}
  try{if(ro)ro.disconnect()}catch(e){}cu.classList.add('out');await W(300);cu.remove();if(!live())return;
  const sm=call('dental',P[0],'smile');pt.innerHTML=sm||body(P,'smile');pt.classList.add('happy');mir.innerHTML=MIRROR()+`<i class="dt32mst"><svg viewBox="-10 -10 20 20">${SPARK(0,0,1)}</svg></i>`;mir.classList.add('in');
  if(!vb)sayR([last?T('DT32_mirror'):T('DT32_thanks')]);await W(1200);if(!live())return;
  pt.classList.add('out');mir.classList.remove('in');await W(300)}
 function hearts(host){for(let k=0;k<3;k++){const h=document.createElement('span');h.className='dt32ht';h.style.left=(56+k*7)+'%';h.style.animationDelay=(k*.15)+'s';h.innerHTML=HEART;host.appendChild(h);setTimeout(()=>h.remove(),1800)}}
 function lettersOK(){let L=[];try{const PL=Object.assign({},(window.__s11data||{}).PH_LET||{},(window.__s12data||{}).PH_LET||{});L=Object.keys(PL).filter(l=>(PL[l]|0)<=Math.max(61,S.chDone|0))}catch(e){}if(L.length<3)L=['s','a','t','p','n','m'];return L}
 async function countQ(cu,mb,gl,bar,M,qq,ans,row,setAgain,fit){let miss=0,cnt=0;const tt=$$('.dt32tt',mb);tt.forEach(p=>p.classList.remove('cn'));
  // 點一顆、數一顆（幫忙數，不是答案）
  tt.forEach(p=>{const th=M.teeth[+p.dataset.i];const ok=row===null||th.up===row;p.classList.toggle('dim',!ok);p.onclick=ok?(()=>{if(p.classList.contains('cn'))return;p.classList.add('cn');cnt++;SX('pop');hush();sayR([String(cnt)])}):null});
  const ops=shuf([ans,ans+1,Math.max(1,ans-1)===ans?ans+2:ans-1]);bar.innerHTML=`<div class="dt32ns">${ops.map(v=>`<button class="dt32nb" data-n="${v}">${v}</button>`).join('')}</div>`;fit();
  setAgain([qq]);sayA([qq],1600);
  await new Promise(res=>{const bs=$$('.dt32nb',bar);bs.forEach(b=>b.onclick=()=>{if(+b.dataset.n!==ans){miss++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');hush();sayR([T('DT32_cnt_h')]);if(miss>=2)bs.find(x=>+x.dataset.n===ans).classList.add('glow');return}
   SX('ding22');b.classList.add('ok');hush();sayR([`${ans}顆！`]);setTimeout(res,calm?100:950)});cur={res:()=>{},auto:()=>bs.find(x=>+x.dataset.n===ans).onclick()}});cur=null;
  tt.forEach(p=>{p.onclick=null;p.classList.remove('dim','cn')});bar.innerHTML='';fit()}
 function gems(){const k='dent32Day';const d=today();const first=V2[k]!==d;V2[k]=d;const n=first?3:1;try{S.wallet+=n;save();renderBar&&renderBar()}catch(e){}sv2();return n}
 function end(P){if(!live())return;let n=0;try{n=gems()}catch(e){}
  const left=STL.map((b,i)=>i).filter(i=>!kHas(STL[i][0]));const gi=left.length?pk(left):-1;
  if(gi>=0){try{if(window.KEEP29&&KEEP29.add)KEEP29.add('dent32',STL[gi][0],{name:STL[gi][1],svg:stSVG(gi)})}catch(e){console.log('dt32 keep',e)}}
  stage.innerHTML=`<div class="dt32end">${venue()==='sea'?seaBG():roomBG()}${P?`<span class="dt32ep">${window.D5&&!window.C5off&&D5.full&&D5.full(P[0])||call('dental',P[0],'smile')||body(P,'smile')}</span>`:''}<div class="dt32ec"><h3>${esc(T('DT32_done'))}</h3>${gi>=0?`<div class="dt32nb1">${stSVG(gi)}<small>${esc(STL[gi][1])}</small></div><p>${esc(T('DT32_newst'))}</p>`:`<p>${esc(T('DT32_allst'))}</p>`}
   <p class="dt32gem">${typeof gem==='function'?gem('#7FD8FF'):''}<span>＋${n}</span></p><div class="dt32eb"><button class="btn dt32again">再玩一次</button><button class="btn2 dt32home">回遊樂園</button></div></div></div>`;
  try{if(!calm)confetti()}catch(e){}sayA([T('DT32_done'),{pause:250},gi>=0?T('DT32_newst'):T('DT32_allst'),{pause:250},T('DT32_tip')]);
  $('.dt32again',stage).onclick=()=>{SX('pop');hush();menu()};$('.dt32home',stage).onclick=()=>{tok++;hush();go('park')}}
 function book(){const ov=overlay(screen,`<div class="card dt32book"><h2>${esc(T('DT32_book'))}</h2><p class="dt32bkn">${(()=>{const n=STL.filter(b=>kHas(b[0])).length;return n>=STL.length?'六張都收集到了！':`收集了 ${n} 張，還有 ${STL.length-n} 張`})()}</p><div class="dt32bk">${STL.map((b,i)=>{const h=kHas(b[0]);return `<span class="dt32b1${h?'':' no'}">${h?stSVG(i):'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#B8E8DC" stroke-width="4" stroke-dasharray="6 6"/></svg>'}<small>${h?esc(b[1]):'？'}</small></span>`}).join('')}</div><button class="btn" id="dt32bkx">好</button></div>`);
  try{ov.style.zIndex='80'}catch(e){}sayR([T('DT32_bookSay')]);$('#dt32bkx',ov).onclick=()=>{hush();ov.remove()}}};
window.__DT32={gate,mouthSVG,germSVG,stSVG,sea2};

/* ---------- 樣式（魚游、海草搖、泡泡飄、細菌晃；病人走進走出；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n32b-css';st.textContent=`
.dt32g .dt32stage{position:relative;flex:1 1 auto;min-height:0;border-radius:24px;overflow:hidden}
.dt32menu,.dt32play,.dt32end{position:absolute;inset:0}.dt32bgw{position:absolute;inset:0;pointer-events:none}.dt32bgw>svg{width:100%;height:100%;display:block}
.dt32life.b32 .dt32tank{display:none}.dt32life.b32 .dt32wall{left:auto;right:7.5%;top:15%;width:min(15%,170px)}
.dt32pt.b{height:62%;bottom:2%;transform:translateX(-50%);left:-40%}.dt32pt.b.in{left:44%}.dt32pt.b.out{left:130%}
.dt32mbox.b{background:linear-gradient(180deg,#DDF1F9,#CFEFE4)}.dt32art{position:absolute;inset:0;border-radius:26px;overflow:hidden}.dt32art>svg{width:100%;height:100%;display:block}.dt32tsv{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.dt32tsv .dt32tt{pointer-events:auto}
.dt32mbox.b .dt32gm{width:11%}.dt32mbox.b .dt32gm b{width:60%}.dt32mbox.b .dt32brush{width:22%}.dt32hand.b{position:static;animation:dt32bob 1.2s ease-in-out infinite}.dt32cu .dt32ht{bottom:40%}.dt32bg{position:absolute;inset:0;width:100%;height:100%}
.dt32life{position:absolute;inset:0;pointer-events:none}.dt32life>*{pointer-events:auto}
.dt32tank{position:absolute;left:3%;top:8%;width:min(17%,150px);aspect-ratio:120/90;border:none;background:none;padding:0;cursor:pointer;min-width:44px;min-height:44px}
.dt32tk{position:absolute;inset:0;width:100%;height:100%}.dt32f{position:absolute;width:26%;aspect-ratio:60/36;top:30%;left:12%;animation:dt32fs 6s ease-in-out infinite alternate}.dt32f.b{top:50%;left:44%;animation-duration:8s;animation-direction:alternate-reverse}.dt32f svg{width:100%;height:100%}
@keyframes dt32fs{from{translate:0 0}to{translate:150% 0}}
.dt32sf{position:absolute;width:min(10%,80px);aspect-ratio:60/36;border:none;background:none;padding:0;cursor:pointer;min-width:44px;min-height:44px;animation:dt32sea 14s linear infinite}.dt32sf svg{width:100%;height:100%}
.dt32sf.s0{top:18%;left:-12%}.dt32sf.s1{top:34%;left:-12%;animation-delay:-5s;animation-duration:18s}.dt32sf.s2{top:12%;left:-12%;animation-delay:-10s;animation-duration:16s}
@keyframes dt32sea{from{translate:0 0}to{translate:1400% 12px}}
.dt32tank.hop,.dt32sf.hop{filter:drop-shadow(0 0 8px #FFF3B0)}
.dt32sw{animation:dt32sw 3.6s ease-in-out infinite}@keyframes dt32sw{0%,100%{rotate:-5deg}50%{rotate:5deg}}
.dt32sec{transform-origin:0 0;animation:dt32sec 60s steps(60) infinite}@keyframes dt32sec{to{rotate:360deg}}
.dt32stage:has(.dt32cu) .dt32pt{opacity:0}
.dt32wall{position:absolute;right:24%;top:8%;width:min(22%,190px);aspect-ratio:5/3;border:none;border-radius:12px;background:#E8C89A;box-shadow:inset 0 0 0 6px #C89A6A;display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:9px;cursor:pointer;min-height:44px}
.dt32wall{align-content:center;align-items:center}.dt32wall:has(i){grid-template-columns:repeat(3,1fr)}.dt32wall span{display:block;aspect-ratio:1;min-width:0}.dt32wall span svg{width:100%;height:100%}.dt32wall i{display:block;box-sizing:border-box;width:100%;aspect-ratio:1;border-radius:50%;border:3px dashed rgba(255,255,255,.7)}
.dt32vb{display:flex;gap:10px;justify-content:center;margin:2px 0 8px}.dt32v{min-height:48px;padding:6px 16px;border:none;border-radius:999px;background:#EEF6F4;color:#2F7A6A;font:inherit;font-size:18px;cursor:pointer;box-shadow:0 3px 0 #C8E4DC;display:inline-flex;align-items:center;gap:6px}
.dt32v.on{background:linear-gradient(180deg,#8FE0CC,#4FC0A8);color:#fff;box-shadow:0 3px 0 #2F9A84}.dt32v.lk{background:#F2EEFF;color:#7A5CC0}.dt32bg2{display:inline-flex;align-items:center;gap:2px;font:700 16px var(--latin);font-style:normal}.dt32bg2 svg{width:22px;height:22px}
.dt32m{position:absolute;inset:0;display:flex;gap:16px;align-items:center;justify-content:center}.dt32mc{width:min(26vw,200px);border:none;border-radius:22px;background:#fff;padding:10px;display:flex;flex-direction:column;align-items:center;font-size:20px;cursor:pointer}.dt32mc svg{width:80%;height:auto}
.dt32chair{position:absolute;left:14%;bottom:4%;width:min(34%,300px);aspect-ratio:1;pointer-events:none}.dt32chair svg{width:100%;height:100%}
.dt32pt{position:absolute;left:-30%;bottom:20%;height:46%;aspect-ratio:1;transition:left .9s ease-out,opacity .5s;pointer-events:none;z-index:2}.dt32pt.in{left:calc(14% + min(34%,300px)*.18)}.dt32pt.out{left:110%;transition:left 1.1s ease-in}.dt32pt svg{width:100%;height:100%}
.dt32pt.scared svg{animation:dt32tr .25s linear infinite}@keyframes dt32tr{0%,100%{translate:0 0}50%{translate:2px 0}}
.dt32pt.happy svg{animation:dt32hp 1.2s ease-in-out infinite}@keyframes dt32hp{0%,100%{translate:0 0}50%{translate:0 -4px}}
.dt32mir{position:absolute;left:calc(14% + min(34%,300px)*.95);bottom:30%;height:26%;aspect-ratio:80/120;opacity:0;transition:opacity .4s,translate .4s;translate:0 20px;pointer-events:none;z-index:2}.dt32mir.in{opacity:1;translate:0 0}.dt32mir svg{width:100%;height:100%}
.dt32mst{position:absolute;right:-10%;top:-6%;width:40%;aspect-ratio:1;animation:dt32tw 1.2s ease-in-out infinite}.dt32mst svg{width:100%;height:100%}@keyframes dt32tw{0%,100%{opacity:.3}50%{opacity:1}}
.dt32bench{position:absolute;right:3%;bottom:5%;display:flex;gap:6px;align-items:flex-end;z-index:3;padding:6px 10px 4px;border-radius:18px;background:rgba(255,255,255,.35)}.dt32bench:empty{display:none}
.dt32wp{width:clamp(64px,10vw,110px);aspect-ratio:1;border:none;background:none;padding:0;cursor:default;opacity:.85}.dt32wp svg{width:100%;height:100%}.dt32bench.on .dt32wp{cursor:pointer;opacity:1;animation:dt32bob 1.4s ease-in-out infinite}.dt32bench.on .dt32wp:nth-child(2){animation-delay:.3s}.dt32bench.on .dt32wp:nth-child(3){animation-delay:.6s}
.dt32bench.on{box-shadow:0 0 0 4px #FFE27A;background:rgba(255,255,255,.7)}.dt32wp.go{opacity:0;transition:opacity .3s}
.dt32gm.jmp{transition:left .45s ease-out,top .45s ease-out}.dt32ck{opacity:.5;transition:opacity .3s}.dt32mbox.blush .dt32ck{opacity:1}
.dt32ep{position:absolute;left:4%;bottom:6%;height:42%;aspect-ratio:1;animation:dt32hp 1.2s ease-in-out infinite}.dt32ep svg{width:100%;height:100%}.dt32bkn{margin:0 0 8px;font-size:18px;font-weight:700;color:#FFF3C8}
.dt32dots{position:absolute;left:2%;top:3%;display:flex;gap:6px;z-index:5}.dt32dots i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.7);box-shadow:inset 0 0 0 3px #9FD8C8}.dt32dots i.on{background:#4FC0A8}
.dt32spk{position:absolute;right:2%;top:3%;width:52px;height:52px;border-radius:50%;border:none;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:9px;cursor:pointer;z-index:6}.dt32spk svg{width:100%;height:100%}
.dt32hand{position:absolute;left:calc(14% + min(34%,300px)*.9);bottom:44%;z-index:4;display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:20px;background:#fff;box-shadow:0 0 0 4px #FFE27A,0 4px 0 #D8C8F8;padding:8px 12px;cursor:pointer;min-width:88px;min-height:88px;animation:dt32bob 1.2s ease-in-out infinite}
.dt32hand svg{width:56px;height:56px}.dt32hand b{font-size:18px;color:#C04A7A}@keyframes dt32bob{0%,100%{translate:0 0}50%{translate:0 -5px}}
.dt32ht{position:absolute;bottom:50%;width:36px;height:36px;z-index:5;animation:dt32up 1.6s ease-out both;pointer-events:none}.dt32ht svg{width:100%;height:100%}@keyframes dt32up{from{translate:0 0;opacity:1}to{translate:0 -110px;opacity:0}}
.dt32cu{position:absolute;inset:4% 3% 3%;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(40,90,90,.28);border-radius:22px;animation:dt32in .35s ease-out both}.dt32cu.row{flex-direction:row}.dt32cu.out{opacity:0;transition:opacity .3s}
@keyframes dt32in{from{opacity:0;translate:0 24px}to{opacity:1;translate:0 0}}
.dt32mbox{position:relative;flex:0 0 auto;border-radius:26px;box-shadow:0 0 0 6px #FFFFFF,0 8px 20px rgba(0,40,60,.25);touch-action:none;cursor:pointer}.dt32msv{position:absolute;inset:0;width:100%;height:100%;border-radius:26px}
.dt32gl{position:absolute;inset:0}.dt32tt.cn{fill:#FFF3B0}.dt32tt.dim{opacity:.55}.dt32mbox .dt32tt{cursor:pointer}
.dt32gm{position:absolute;width:12%;min-width:44px;aspect-ratio:1;transform:translate(-50%,-50%);border:none;background:none;padding:0;cursor:pointer;z-index:2}.dt32gm svg{width:100%;height:100%;pointer-events:none}
.dt32gm b{position:absolute;right:-8%;bottom:-6%;width:52%;aspect-ratio:1;border-radius:50%;background:#FFFFFF;color:#5A3AB0;font:700 clamp(15px,2.2vw,22px)/1 var(--latin);display:flex;align-items:center;justify-content:center;box-shadow:0 2px 0 #D8C8F8;pointer-events:none}
.dt32gm.wig svg{animation:dt32wg .35s ease-in-out}@keyframes dt32wg{0%,100%{translate:0 0}25%{translate:-4px 0}75%{translate:4px 0}}
.dt32gm.glow{filter:drop-shadow(0 0 10px #FFE27A) drop-shadow(0 0 4px #FFFFFF)}
.dt32gm.pop{pointer-events:none;animation:dt32pp 1.4s ease-out both}@keyframes dt32pp{from{translate:0 0;opacity:1}to{translate:0 -140px;opacity:0}}
.dt32brush{position:absolute;width:24%;aspect-ratio:120/50;transform:translate(-14%,-40%);pointer-events:none;opacity:0;z-index:3;transition:opacity .2s}.dt32mbox.brushing .dt32brush{opacity:1}.dt32brush svg{width:100%;height:100%}
.dt32fm{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFFFFF,#CFEFFF);transform:translate(-50%,-50%);pointer-events:none;animation:dt32fm .9s ease-out both}@keyframes dt32fm{from{opacity:.95;translate:0 0}to{opacity:0;translate:0 -24px}}
.dt32sp{position:absolute;width:5%;aspect-ratio:1;transform:translate(-50%,-50%);pointer-events:none;animation:dt32tw .7s ease-in-out 3}.dt32sp svg{width:100%;height:100%}
.dt32bar{display:flex;align-items:center;justify-content:center;min-height:0}
.dt32ns,.dt32ps{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.dt32cu.row .dt32ns,.dt32cu.row .dt32ps{flex-direction:column}
.dt32nb{min-width:84px;min-height:72px;border:none;border-radius:18px;background:#fff;box-shadow:0 4px 0 #C8E4DC;font:700 34px var(--latin);color:#2F7A6A;cursor:pointer}
.dt32pz{border:none;border-radius:18px;background:#fff;box-shadow:0 4px 0 #C8E4DC;padding:6px 8px;cursor:pointer;min-width:96px;min-height:64px}.dt32pz svg{width:110px;height:56px}
.dt32nb.no,.dt32pz.no{animation:dt32wg .4s}.dt32nb.ok,.dt32pz.ok,.dt32chk.ok{box-shadow:0 0 0 4px #6FE3A8,0 4px 0 #C8E4DC}.dt32nb.glow,.dt32pz.glow{box-shadow:0 0 0 4px #FFE27A,0 0 16px #FFE27A}
.dt32tg{display:flex;align-items:center;gap:10px;background:#fff;border-radius:18px;padding:6px 14px;box-shadow:0 4px 0 #D8C8F8}.dt32tg b{display:block;height:64px;font:700 44px var(--latin);color:#5A3AB0}.dt32tg b .lo32{height:100%;width:auto}.dt32gm b .lo32{width:84%;height:84%}
.dt32spk2{width:52px;height:52px;border-radius:50%;border:none;background:linear-gradient(180deg,#FFE27A,#FFC23D);box-shadow:0 4px 0 #D89A20;padding:9px;cursor:pointer}.dt32spk2 svg{width:100%;height:100%}
.dt32chk{display:flex;align-items:center;gap:8px;border:none;border-radius:20px;background:#fff;box-shadow:0 0 0 4px #FFE27A,0 4px 0 #C8E4DC;padding:6px 14px;cursor:pointer;min-height:72px}.dt32chk span{display:block;width:64px;height:64px}.dt32chk svg{width:100%;height:100%}.dt32chk b{font-size:20px;color:#2F7A6A}
.dt32ec{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(90%,520px);background:linear-gradient(180deg,#3FA890,#2F8A7A);color:#fff;border-radius:26px;padding:16px 20px;text-align:center;box-shadow:0 8px 24px rgba(10,60,60,.35)}
.dt32ec h3{margin:0 0 6px;font-size:clamp(22px,3.4vw,30px)}.dt32nb1{display:flex;flex-direction:column;align-items:center;width:min(30vw,140px);margin:0 auto}.dt32nb1 svg{width:100%;height:auto}.dt32ec p{margin:6px 0;font-size:18px}
.dt32gem{display:flex;align-items:center;justify-content:center;gap:6px}.dt32gem svg{width:28px;height:28px}.dt32eb{display:flex;gap:14px;justify-content:center;margin-top:8px}.dt32eb .btn,.dt32eb .btn2{min-height:52px;min-width:120px;white-space:nowrap}
.dt32book{max-width:min(94vw,560px);text-align:center}.dt32bk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dt32b1{display:flex;flex-direction:column;align-items:center;font-size:15px}.dt32b1 svg{width:80%;height:auto}.dt32b1.no{opacity:.6}
.dt32fc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:26px;overflow:hidden}.dt32fc g{opacity:0;transition:opacity .12s}.dt32mbox.tk .dt32fc .ey,.dt32mbox.la .dt32fc .ey,.dt32mbox.la .dt32fc .ck,.dt32mbox.la .dt32fc .ha{opacity:1}.dt32mbox.tk .dt32fc .mc,.dt32mbox.la .dt32fc .mc,.dt32mbox.tk .dt32fc .ck{opacity:.9}
.dt32mbox.tk .dt32art .blink,.dt32mbox.la .dt32art .blink{visibility:hidden}.dt32mbox.nofc .dt32fc{display:none}.dt32mbox.la .dt32fc .ha{animation:dt32ha .3s ease-in-out 3}@keyframes dt32ha{0%,100%{translate:0 0}50%{translate:0 -1.2px}}
.dt32gm::after{content:'';position:absolute;inset:-7px;border-radius:50%}.dt32mbox.near .dt32gm{width:15%}.dt32mbox.near .dt32brush{width:28%}
.dt32mbox.sl .dt32gm{width:19%;min-width:54px;max-width:104px}.dt32mbox.sl .dt32gm b{width:62%;min-width:36px;right:-12%;bottom:-12%;font-size:clamp(24px,3.4vw,38px)}.dt32mbox.sl .dt32gm b .lo32{width:86%;height:86%}
@media (orientation:portrait){.dt32pt.b{height:40%;bottom:4%}.dt32pt.b.in{left:40%}.dt32bench{right:2%;bottom:3%;flex-direction:column;padding:4px}.dt32wp{width:clamp(64px,19vw,100px)}.dt32ep{height:24%}.dt32chair{left:4%;width:min(56%,300px);bottom:6%}.dt32pt{height:30%;bottom:18%}.dt32pt.in{left:calc(4% + min(56%,300px)*.2)}.dt32mir{left:calc(4% + min(56%,300px)*.92);height:18%}.dt32hand{left:auto;right:6%;bottom:40%}.dt32wall{right:4%;width:34%}.dt32tank{left:3%;top:6%;width:24%}.dt32life.b32 .dt32wall{right:auto;left:30%;top:33.5%;width:27%;padding:6px}}
@media (max-height:500px) and (orientation:landscape){.dt32life.b32 .dt32wall{top:3%;right:10%;width:11%;padding:5px;box-shadow:inset 0 0 0 4px #C89A6A}.dt32vb{margin:-46px 0 6px;position:relative;z-index:1}.dt32v{min-height:44px;font-size:16px}.dt32bk{grid-template-columns:repeat(6,minmax(0,1fr))}.dt32book h2{margin:0}.dt32pt{height:52%;bottom:16%}.dt32chair{width:min(30%,240px)}.dt32cu{inset:2% 2%}.dt32nb{min-width:64px;min-height:56px;font-size:28px}.dt32ec{padding:10px 14px}.dt32ec h3{font-size:20px}.dt32nb1{width:90px}.dt32hand{min-width:76px;min-height:76px}.dt32hand svg{width:44px;height:44px}}
.dt32g.calm .dt32f,.dt32g.calm .dt32sf,.dt32g.calm .dt32sw,.dt32g.calm .dt32sec,.dt32g.calm .dt32hand,.dt32g.calm .dt32wp,.dt32g.calm .dt32ep,body.lite .dt32wp,body.lite .dt32ep,.dt32g.calm .dt32pt svg,.dt32g.calm .dt32mst,.dt32g.calm .dt32sp,body.lite .dt32f,body.lite .dt32sf,body.lite .dt32sw,body.lite .dt32sec,body.lite .dt32hand,body.lite .dt32pt svg,body.lite .dt32mst{animation:none}
body.lite .dt32fc .ha,.dt32g.calm .dt32fc .ha{animation:none!important}
@media (prefers-reduced-motion:reduce){.dt32fc .ha{animation:none!important}.dt32f,.dt32sf,.dt32sw,.dt32sec,.dt32hand,.dt32pt svg,.dt32mst,.dt32sp,.dt32gm.wig svg,.dt32cu{animation:none}.dt32pt{transition:none}.dt32gm.pop{animation-duration:.3s}}`;document.head.appendChild(st);
}catch(e){console.log('n32b',e);window.__dt32err=String(e&&e.stack||e)}}).toString()+')()')})();
