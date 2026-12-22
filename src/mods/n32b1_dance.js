/* ================= 3.2 王子舞會「換你編舞」（n32b1_dance.js）—— 2026-12-22 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 舞會答完第 3 題（patches/9zzf_a32.py 在 base 舞會迴圈裡接一個掛勾）：出現「換你編舞」——從 4～6 張舞步卡挑 3 張排成順序，按「跳舞」，王子和主角照她排的跳一遍
 *   （舞步用「我的小舞台」已有的動作 RIG：拍拍手、揮揮手、轉個圈（左右翻面，不會轉到後腦勺）、跳一下、舉高手、扭一扭、踏踏步、比愛心），配節拍、燈光。
 *   照她排的跳兩遍：第一遍王子和主角跳，第二遍彩色燈光亮起來、寵物或動物朋友進場一起跳（大約 10 秒）。舞步卡畫主角自己在做那個動作。
 *   「轉個圈」：手舉高、身體轉到側面再轉回來，臉一直看得到（不用 RIG 的 spin，那個會轉到後腦勺）。
 * 第二次以後，王子舞會的選單直接有「換你編舞」可以按（window.__DN32.go，9zzf 在舞會開始前接）。
 * 跳完：「再跳這支舞」「換一組」「繼續舞會」（不寫「再跳一次」，n29d 會以為舞會結束、提早送結束禮物）；第二次以後多一兩張新的舞步卡；每場舞會第一次跳完拿一張還沒有的「舞步卡」（KEEP29 分類 dance，收藏櫃「紀念品」）。
 * 小驚喜（每次隨機、不重複上一次）：寵物跑進來一起跳、動物朋友在前面拍手、愛心音符飄、彩色燈光。
 * 一定開心：沒有對錯，挑什麼都會跳；停 8 秒沒動，發光的卡片提示。動畫只用 RIG 的部位動作和亮光，不整體放大縮小；lite／reduced-motion 時只換姿勢。
 * 台詞：window.__s12data.DN32（lines/DN32_dance.tsv）；舞步名字照「我的小舞台」的念法。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s12data||{};const DN=X.DN32||{};const MVS=X.DN32MV||[];
const T=k=>DN[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sayR=p=>{try{return Promise.resolve(say((Array.isArray(p)?p:[p]).filter(x=>x!=null&&x!=='')))}catch(e){return Promise.resolve()}};
const SX=k=>{try{sfx(k)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const wait=ms=>new Promise(r=>setTimeout(r,RM()?Math.min(ms,200):ms));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const RG=m=>m[3]||m[0];
const okMv=()=>{let L=MVS;try{if(window.RIG&&RIG.MV)L=MVS.filter(m=>!!RIG.MV[RG(m)])}catch(e){}return L.length>=4?L:MVS};
/* ---------- 舞步卡的小圖（64×64，沒有黑描邊） ---------- */
const H=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.1}" fill="${c||'#FFD2BC'}"/>`;
// 一隻手（手心、四根手指、大拇指）：x,y 中心、a 轉幾度、k 大小、m 左右翻面
const HAND=(x,y,a,k,m)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${m?-k:k} ${k})"><g fill="#F5B08A"><rect x="-9" y="-19" width="4.6" height="18" rx="2.3"/><rect x="-4" y="-22" width="4.8" height="20" rx="2.4"/><rect x="1.2" y="-21" width="4.8" height="20" rx="2.4"/><rect x="6.2" y="-17" width="4.4" height="17" rx="2.2"/><rect x="-16" y="-6" width="12" height="5.4" rx="2.7" transform="rotate(38 -10 -3)"/><rect x="-9.4" y="-7" width="20" height="19" rx="8"/></g><path d="M-5 4 Q1 8 7 3" stroke="#E08C62" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="-6" y="11" width="13" height="8" rx="3" fill="#FF8FB8"/></g>`;
const PIC={
 clap:`${HAND(22,37,18,.92,1)}${HAND(43,37,-18,.92)}<path d="M32 6 V13 M20 8 L23 14 M44 8 L41 14" stroke="#FFB020" stroke-width="3.2" stroke-linecap="round"/>`,
 wave:`${HAND(32,35,10,1.2)}<path d="M10 18 Q5 28 10 38 M54 18 Q59 28 54 38" stroke="#5FB4F5" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
 spin:`<path d="M44 22 A14 14 0 1 0 46 38" stroke="#7A5CE0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 16 L47 22 L39 27" stroke="#7A5CE0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="32" r="5" fill="#FFB8D8"/>`,
 jump:`<path d="M32 46 V20 M22 28 L32 18 L42 28" stroke="#4CB86A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="32" cy="52" rx="14" ry="3" fill="#000" opacity=".12"/>`,
 up:`<path d="M14 56 V34 M50 56 V34" stroke="#FF8FB8" stroke-width="8" stroke-linecap="round"/>${HAND(14,25,-8,.72)}${HAND(50,25,8,.72,1)}<path d="M32 22 L35 31 L44 31 L37 37 L40 46 L32 40 L24 46 L27 37 L20 31 L29 31Z" fill="#FFC93C"/>`,
 wiggle:`<path d="M14 32 Q20 20 26 32 T38 32 T50 32" stroke="#B88AF0" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 march:`<ellipse cx="24" cy="40" rx="7" ry="10" fill="#FF8FA8"/><ellipse cx="40" cy="26" rx="7" ry="10" fill="#FF8FA8"/><circle cx="21" cy="30" r="2" fill="#FF8FA8"/><circle cx="37" cy="16" r="2" fill="#FF8FA8"/>`,
 bow:`${H(30,24,8)}<path d="M30 32 Q34 44 30 54" stroke="#7FB8FF" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M40 14 Q48 18 46 28" stroke="#FFB020" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M43 26 L46 29 L49 25" stroke="#FFB020" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
 heart:`<path d="M32 50 C18 40 12 32 14 24 C16 16 26 15 32 23 C38 15 48 16 50 24 C52 32 46 40 32 50Z" fill="#FF8FB8"/><path d="M22 24 Q24 20 28 21" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round"/>`};
/* ---------- 小小人的舞步圖：放在 uid 後面（下面） ---------- */
let uK=0;const uid=()=>'dn32'+(++uK).toString(36)+Math.random().toString(36).slice(2,4);
// 舞步小圖：一個完整的小小人（有臉、有身體、有手腳）在做那個動作（收藏櫃的舞步卡、畫不出主角時用）
const FIG=(k,boy)=>{const u=uid();const P0={h:[32,20,0],b:0,L:[22,39,21,46],R:[42,39,43,46],F:[28,57,36,57],y:0,x:''};
 const Q={clap:{L:[22,41,30,39],R:[42,41,34,39],x2:'<path d="M23.500 33.500 L19 30 M40.500 33.500 L45 30 M20 38 H14.500 M44 38 H49.500" stroke="#FFB020" stroke-width="2.4" stroke-linecap="round"/>'},
  wave:{R:[46,32,49,20],x:'<path d="M54 14 Q58 19 55 25 M45 12 Q42 14 42 17" stroke="#5FB4F5" stroke-width="2.4" fill="none" stroke-linecap="round"/>'},
  spin:{L:[18,28,16,15],R:[46,28,48,15],b:4,x:'<path d="M10 48 Q12 61 32 61 Q52 61 54 48" stroke="#7A5CE0" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M48.6 50.6 L54.6 46.6 L57.4 53" stroke="#7A5CE0" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  jump:{L:[19,30,14,22],R:[45,30,50,22],F:[24,52,40,52],y:-4,x:'<ellipse cx="32" cy="60.5" rx="13" ry="2" fill="#4A3A7A" opacity=".18"/><path d="M11 58 V46 M7 50 L11 45 L15 50 M53 58 V46 M49 50 L53 45 L57 50" stroke="#4CB86A" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  up:{L:[18,28,17,13],R:[46,28,47,13],x:'<path d="M54 26 l1.4 3 3.2 .3 -2.4 2.2 .7 3.2 -2.9 -1.6 -2.9 1.6 .7 -3.2 -2.4 -2.2 3.2 -.3Z M9 28 l1.4 3 3.2 .3 -2.4 2.2 .7 3.2 -2.9 -1.6 -2.9 1.6 .7 -3.2 -2.4 -2.2 3.2 -.3Z" fill="#FFC93C"/>'},
  wiggle:{h:[34,20,8],b:-9,L:[18,38,26,42],R:[46,38,38,42],x:'<path d="M8 36 Q4 41 8 46 M56 36 Q60 41 56 46" stroke="#B88AF0" stroke-width="2.6" fill="none" stroke-linecap="round"/>'},
  march:{L:[20,37,24,31],R:[44,40,46,47],F:[24,50,36,57],x:'<path d="M12 57 H20 M44 60 H54" stroke="#FF8FA8" stroke-width="2.6" stroke-linecap="round"/>'},
  bow:{h:[38,25,20],b:16,L:[25,42,33,44],R:[47,40,54,38],x:'<path d="M50 10 Q57 14 56 22 M52.6 19.6 L56 23 L59 19.4" stroke="#FFB020" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'},
  heart:{L:[21,42,27,42],R:[43,42,37,42],x2:'<path d="M32 49 C25 44 23 40.6 24 37.4 C25 34.4 29.4 34 32 37.4 C34.6 34 39 34.4 40 37.4 C41 40.6 39 44 32 49Z" fill="#FF6F9A"/><path d="M27 38.4 Q27.8 37 29.4 37.2" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round"/>'}}[k]||{};
 const p=Object.assign({},P0,Q),[hx,hy,hr]=p.h;const skin='#FFDCC8',hair=boy?'#8A5A3A':'#7A4A32',c1=boy?'#8FA8FF':'#D9BEFF',c2=boy?'#5F7AE0':'#A585EE';
 const arm=(s,q)=>`<path d="M${s} 34 Q${q[0]} ${q[1]} ${q[2]} ${q[3]}" stroke="${c1}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="${q[2]}" cy="${q[3]}" r="3" fill="${skin}"/>`;
 const leg=(x,fx,fy)=>`<path d="M${x} 47 L${fx} ${fy-2}" stroke="${boy?'#4A5AA8':skin}" stroke-width="4" stroke-linecap="round"/><ellipse cx="${fx+(fx<32?-1:1)}" cy="${fy}" rx="3.6" ry="2.2" fill="${boy?'#5A4A8A':'#FF9FC4'}"/>`;
 return `<defs><linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>${p.x||''}<g transform="translate(0 ${p.y})">${leg(28.6,p.F[0],p.F[1])}${leg(35.4,p.F[2],p.F[3])}${boy?'':`<path d="M22 20 Q20 34 24 38 H40 Q44 34 42 20Z" fill="${hair}" transform="rotate(${hr} ${hx} ${hy}) translate(${hx-32} ${hy-20})"/>`}<g transform="rotate(${p.b} 32 48)"><path d="${boy?'M26 31 H38 L39.5 48 H24.5Z':'M27.4 31 H36.6 L44 49 Q32 53 20 49Z'}" fill="url(#${u}d)" stroke="url(#${u}d)" stroke-width="1.6" stroke-linejoin="round"/></g>${arm(27.4,p.L)}${arm(36.6,p.R)}${p.x2||''}
 <g transform="rotate(${hr} ${hx} ${hy})"><circle cx="${hx}" cy="${hy}" r="11" fill="${skin}"/><path d="M${hx-11.4} ${hy+1} Q${hx-12} ${hy-12} ${hx} ${hy-12} Q${hx+12} ${hy-12} ${hx+11.4} ${hy+1} Q${hx+8} ${hy-5} ${hx+1} ${hy-6.4} Q${hx-7} ${hy-5} ${hx-11.4} ${hy+1}Z" fill="${hair}"/><path d="M${hx-5} ${hy-10.6} L${hx-5.6} ${hy-16} L${hx-2.4} ${hy-13.4} L${hx} ${hy-17} L${hx+2.4} ${hy-13.4} L${hx+5.6} ${hy-16} L${hx+5} ${hy-10.6}Z" fill="#FFD24D"/>
 <circle cx="${hx-4}" cy="${hy+1.6}" r="1.7" fill="#3A2A55"/><circle cx="${hx+4}" cy="${hy+1.6}" r="1.7" fill="#3A2A55"/><circle cx="${hx-3.4}" cy="${hy+1}" r=".6" fill="#fff"/><circle cx="${hx+4.6}" cy="${hy+1}" r=".6" fill="#fff"/><ellipse cx="${hx-6.8}" cy="${hy+4.6}" rx="1.9" ry="1.2" fill="#FF9AB0" opacity=".8"/><ellipse cx="${hx+6.8}" cy="${hy+4.6}" rx="1.9" ry="1.2" fill="#FF9AB0" opacity=".8"/><path d="M${hx-2.4} ${hy+5} Q${hx} ${hy+7.4} ${hx+2.4} ${hy+5}" stroke="#D8506A" stroke-width="1.3" fill="none" stroke-linecap="round"/></g></g>`};
// 芭蕾舞鞋：一雙鞋（沒有腿），舞會結束卡的獎品圖
const SHOES=()=>{const u=uid();const one=(t,z)=>`<g transform="${t}"><path d="M22 34 Q10 12 30 4 M30 34 Q46 16 34 2" stroke="${z?'#FF9CC6':'#FFB3D6'}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M10 40 Q8 56 20 62 Q48 70 84 64 Q100 60 96 50 Q90 42 76 44 Q64 46 56 40 Q48 32 34 32 Q14 30 10 40Z" fill="url(#${u}${z})"/><path d="M18 38 Q34 32 52 41 Q58 46 50 48 Q32 52 20 46 Q14 42 18 38Z" fill="#E86FA4"/><path d="M12 56 Q40 70 88 61" stroke="#E070A0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/><path d="M66 50 Q80 47 90 52" stroke="#FFFFFF" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".7"/><path d="M58 40 q-9 -9 -13 0 q5 6 13 0 q9 -9 13 0 q-5 6 -13 0Z" fill="#FF7FB4"/><circle cx="58" cy="40.6" r="3" fill="#FFD24D"/></g>`;
 return `<svg class="sh32" viewBox="0 0 150 110" width="150" height="110" aria-hidden="true"><defs><linearGradient id="${u}0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9EA"/><stop offset="1" stop-color="#FF9CC6"/></linearGradient><linearGradient id="${u}1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC8E0"/><stop offset="1" stop-color="#FF86B8"/></linearGradient></defs><ellipse cx="76" cy="101" rx="60" ry="6" fill="#1A1040" opacity=".22"/>${one('translate(42 6) rotate(-6 50 50)',1)}${one('translate(6 32)',0)}<path d="M132 18 Q133 26 141 27 Q133 28 132 36 Q131 28 123 27 Q131 26 132 18Z M18 14 Q18.700 20 25 21 Q18.700 22 18 28 Q17.300 22 11 21 Q17.300 20 18 14Z" fill="#FFE27A"/></svg>`};
const cardSVG=(k,c)=>{const g=uid();return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="${c||'#FFE6F2'}"/></radialGradient></defs><rect x="3" y="3" width="58" height="58" rx="14" fill="url(#${g})"/>${FIG(PIC[k]?k:'heart',window.HERO==='prince')}</svg>`};
// 舞步卡：主角自己在做這個動作（R99.still 的關鍵姿勢；畫不出來就用上面的小圖）。同一套衣服只畫一次
let stK='';const stC={};
const moveSVG=(k,c)=>{try{const key=(window.HERO||'')+JSON.stringify(S.look||{});if(key!==stK){stK=key;for(const x in stC)delete stC[x]}
  if(!stC[k]){const mm=MVS.find(x=>x[0]===k);const mv=k==='spin'?'up':mm?RG(mm):k;const full=k==='jump'||k==='march'||k==='bow';
   let h=window.R99&&R99.still?R99.still(mv,null,full?'-30 -10 180 186':'2 -18 116 116'):'';if(!h||h.length<400)return cardSVG(k,c);if(k==='spin')h=h.replace(/ rj-rm"/,' rj-rm rj-face"');
   stC[k]=`<span class="dn32fig" style="--c:${c||'#FFE6F2'}">${h}${k==='spin'?'<svg class="dn32tu" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 44 Q10 58 32 58 Q54 58 56 44" stroke="#7A5CE0" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 47 L57 42 L60 52" stroke="#7A5CE0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':k==='jump'?'<svg class="dn32tu" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 58 V44 M3 49 L8 43 L13 49 M56 58 V44 M51 49 L56 43 L61 49" stroke="#4CB86A" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</span>`}
  return stC[k]}catch(e){return cardSVG(k,c)}};
const kHas=id=>{try{return !!(window.KEEP29&&KEEP29.has('dance',id))}catch(e){return false}};
/* ---------- 跳一步：王子和主角一起（RIG）；沒有 RIG 時用原本的姿勢 class ---------- */
const FALL={bow:'dm-bow',clap:'dm-bow',wave:'dm-sway',spin:'dm-sway',jump:'dm-hop',up:'dm-hop',wiggle:'dm-side',march:'dm-hop',heart:'dm-sway'};
// 轉個圈：手舉高（RIG up）＋臉和身體轉到側面再回來（右邊、左邊各一次），兩個人繞著對方走一小圈；不會看到後腦勺
function twirl(el,ms){try{if(!el)return;el.classList.remove('dn32tw');void el.offsetWidth;el.classList.add('dn32tw');clearTimeout(el._tw);el._tw=setTimeout(()=>el.classList.remove('dn32tw'),ms||1700)}catch(e){}}
const rigOf=id=>{if(id==='spin')return 'up';const mm=MVS.find(x=>x[0]===id);return mm?RG(mm):id};
function step(pair,id){const mv=rigOf(id);if(id==='spin'&&!RM())twirl(pair);return new Promise(res=>{let left=0,done=false;const fin=()=>{if(done)return;done=true;res()};
 try{const a=pair.querySelector('.dpr svg'),c=pair.querySelector('.dpc svg');const hold=[pair,pair.querySelector('.dpr'),pair.querySelector('.dpc')].filter(Boolean);hold.forEach(e=>e.style.animation='none');
  const end=()=>{if(--left<=0){hold.forEach(e=>e.style.animation='');fin()}};
  if(window.RIG&&RIG.play&&!RM()){const lp=((RIG.MV[mv]||{}).dur||1.4)<1.2?2:1;if(a&&RIG.play(a,mv,{keep:true,nofit:true,loops:lp,nf:RIG.ballNoFilter,onEnd:end}))left++;if(c&&RIG.play(c,mv,{keep:true,nofit:true,loops:lp,lite:RIG.partnerLite,nf:RIG.ballNoFilter,onEnd:end}))left++}
  if(!left){hold.forEach(e=>e.style.animation='');pair.className='dpair '+(FALL[id]||'dm-sway');setTimeout(fin,RM()?300:1300)}}catch(e){fin()}
 setTimeout(fin,2600)})}
function beats(n,ms){try{if(!S.sound)return;const N=['C5','E5','G5','E5','F5','A5','G5','C6'];for(let i=0;i<n;i++)setTimeout(()=>{try{tone(i%2?147:98,0,.14,'sine',.18);tone(NOTEF(N[i%N.length]),0,.28,'triangle',.07)}catch(e){}},i*ms)}catch(e){}}
/* ---------- 跳完的小驚喜：每次隨機一種，不跟上一次一樣（寵物跑進來一起跳／動物朋友在前面拍手／愛心音符往上飄／彩色燈光） ---------- */
const FR=['elephant66','giraffe67','hippo68','beaver69'];   // 第十二季朋友，圓潤全身（遊戲的 animal() 有些只有頭，不能用）
function party(fl,ms){if(!fl)return '';try{const ks=['pet','friends','float','beam'].filter(k=>k!==V2.dn32ev);const k=window.__dn32ev||ks[Math.floor(Math.random()*ks.length)];V2.dn32ev=k;
 const old=fl.querySelector('.dn32pty');if(old)old.remove();const el=document.createElement('div');el.className='dn32pty dn32k-'+k+(RM()?' dn32calm':'');el.setAttribute('aria-hidden','true');let h='';
 const an=n=>{try{const a=__s12friend(n,'stand');return /<svg/.test(a)?a:(a?`<svg viewBox="0 0 100 100">${a}</svg>`:'')}catch(e){return ''}};
 if(k==='pet'){let p='';try{p=myPet()}catch(e){}h=`<span class="dn32pet">${p||an('beaver69')}</span>`}
 else if(k==='friends'){const L=shuf(FR).map(an).filter(Boolean).slice(0,3);h=L.map((x,i)=>`<span class="dn32fr" style="left:${[4,20,82][i]}%;--d:${(i*.18).toFixed(2)}s">${x}</span>`).join('')}
 else if(k==='float'){for(let i=0;i<12;i++)h+=`<i style="left:${(4+i*8).toFixed(0)}%;--d:${(Math.random()*1.4).toFixed(2)}s">${i%2?'<svg viewBox="0 0 32 32"><path d="M16 27 C6 20 4 14 6 9 C9 4 14 5 16 10 C18 5 23 4 26 9 C28 14 26 20 16 27Z" fill="#FF8FB8"/></svg>':'<svg viewBox="0 0 32 32"><path d="M12 24 V7 L25 4 V20" stroke="#FFE27A" stroke-width="3" fill="none" stroke-linejoin="round"/><circle cx="9" cy="24" r="4" fill="#FFE27A"/><circle cx="22" cy="20" r="4" fill="#FFE27A"/></svg>'}</i>`}
 else h=['#FF8FB8','#7FC8FF','#FFE27A','#9FE0A8'].map((c,i)=>`<b style="left:${8+i*24}%;--c:${c};--d:${(i*.2).toFixed(1)}s"></b>`).join('');
 el.innerHTML=h;fl.appendChild(el);[784,988,1175].forEach((f,i)=>{try{tone(f,i*.12,.18,'triangle',.06)}catch(e){}});const t=Math.max(5200,ms||0);el.style.animationDuration=t+'ms';setTimeout(()=>el.remove(),t);return k}catch(e){console.log('dn32 party',e);return ''}}
/* ---------- 換你編舞 ---------- */
async function run(ctx){try{if(window.__DN32)window.__DN32.n=(window.__DN32.n|0)+1}catch(e){}const {pair,dq,live}=ctx;if(!pair||!dq||!live())return;
 const n0=V2.dn32n|0;const all=okMv();const deckN=Math.min(all.length,4+Math.min(2,n0));let deck=shuf(all).slice(0,deckN);if(Array.isArray(window.__dn32deck))deck=all.filter(m=>window.__dn32deck.includes(m[0]));
 const fl=document.getElementById('dfloor');const lights=fl&&fl.querySelector('.dlights');
 let picks=[];let gave=false;let resolveAll=null;const allDone=new Promise(r=>{resolveAll=r});let idle=0;let dancing=false;
 const ball=pair.closest('.dball');if(ball)ball.classList.add('dn32wait');   // 編舞時先收起「快快跳／慢慢跳」小牌子（橫放手機會蓋到標題）
 const draw=()=>{dq.innerHTML=`<div class="dn32"><b class="dn32t">${esc(T('DN32_title'))}</b>
   <div class="dn32slots">${[0,1,2].map(i=>{const p=picks[i];const m=p&&all.find(x=>x[0]===p);return `<button class="dn32s${p?' on':''}" data-i="${i}" aria-label="第${i+1}步">${p?moveSVG(p,m[2]):`<i>${i+1}</i>`}</button>`}).join('<span class="dn32ar">›</span>')}</div>
   <div class="dn32deck">${deck.map(m=>`<button class="dn32c" data-k="${m[0]}" aria-label="${esc(m[1])}">${moveSVG(m[0],m[2])}<small>${esc(m[1])}</small></button>`).join('')}</div>
   <div class="dn32btns"><button class="btn dn32go"${picks.length<3?' disabled':''}>${esc(T('DN32_go'))}</button></div></div>`;
  $$('.dn32c',dq).forEach(b=>b.onclick=()=>{if(dancing||picks.length>=3)return;SX('pop');poke();const k=b.dataset.k;picks.push(k);const m=all.find(x=>x[0]===k);
   try{const a=pair.querySelector('.dpr svg');if(a&&window.RIG&&RIG.play&&!RM()){if(k==='spin')twirl(pair.querySelector('.dpr'));RIG.play(a,rigOf(k),{keep:true,nofit:true,nf:RIG.ballNoFilter})}}catch(e){}
   draw();try{hush()}catch(e){}sayR(picks.length>=3?[m[1],{pause:200},T('DN32_full')]:[m[1]])});
  $$('.dn32s.on',dq).forEach(b=>b.onclick=()=>{if(dancing)return;SX('pop');poke();picks.splice(+b.dataset.i,1);draw()});
  const go=$('.dn32go',dq);if(go)go.onclick=()=>{if(picks.length<3||dancing)return;SX('pop');dance()}};
 const poke=()=>{idle=Date.now()};
 const hintT=setInterval(()=>{if(!live()||!dq.isConnected){clearInterval(hintT);return}if(dancing||Date.now()-idle<8000)return;poke();
  const t=picks.length<3?$('.dn32c',dq):$('.dn32go',dq);if(t){t.classList.remove('glow');void t.offsetWidth;t.classList.add('glow')}try{hush()}catch(e){}sayR([picks.length<3?T('DN32_tap'):T('DN32_full')])},1000);
 async function dance(){dancing=true;try{hush()}catch(e){}const slots=$$('.dn32s',dq);$$('.dn32c',dq).forEach(b=>b.disabled=true);const g=$('.dn32go',dq);if(g)g.disabled=true;
  if(lights)lights.classList.add('dn32on');fl&&fl.classList.add('dn32dance');
  for(let lap=0;lap<2;lap++){if(lap){if(!live())return;fl&&fl.classList.add('dn32lap2');if(lights)lights.classList.add('dn32two');party(fl,picks.length*1900+900)}
  for(let i=0;i<picks.length;i++){if(!live())return;const k=picks[i];const m=all.find(x=>x[0]===k);slots.forEach((s,j)=>s.classList.toggle('now',j===i));beats(3,380);sayR([m[1]]);
   try{burstEl(slots[i],10)}catch(e){}await Promise.all([step(pair,k),wait(1600)]);await wait(80)}}
  slots.forEach(s=>s.classList.remove('now'));if(lights)lights.classList.remove('dn32on');fl&&fl.classList.remove('dn32dance','dn32lap2');if(lights)lights.classList.remove('dn32two');if(!live())return;
  try{if(!RM())confetti()}catch(e){}SX('gem');
  // 舞步卡：挑一張還沒有的（她剛剛跳的優先）
  const left=gave?[]:picks.filter(k=>!kHas('mv32_'+k)).concat(all.map(m=>m[0]).filter(k=>!kHas('mv32_'+k)));let got=null;gave=true;
  if(left.length){const k=left[0];const m=all.find(x=>x[0]===k);try{if(window.KEEP29&&KEEP29.add){KEEP29.add('dance','mv32_'+k,{name:m[1]+'舞步卡',svg:cardSVG(k,m[2])});got=m}}catch(e){}}
  if(!ctx.__n){ctx.__n=1;V2.dn32n=(V2.dn32n|0)+1;sv2()}
  dq.innerHTML=`<div class="dn32"><b class="dn32t">${esc(T('DN32_yay'))}</b>${got?`<div class="dn32got">${cardSVG(got[0],got[2])}<small>${esc(got[1])}舞步卡</small></div>`:''}
   <div class="dn32btns"><button class="btn2 dn32again">${esc(T('DN32_again'))}</button><button class="btn2 dn32new">${esc(T('DN32_new'))}</button><button class="btn dn32cont">${esc(T('DN32_cont'))}</button></div></div>`;
  sayR([T('DN32_yay'),...(got?[{pause:250},T('DN32_card')]:[])]);dancing=false;poke();
  $('.dn32again',dq).onclick=()=>{SX('pop');try{hush()}catch(e){}draw();dance()};
  $('.dn32new',dq).onclick=()=>{SX('pop');try{hush()}catch(e){}picks=[];const more=all.filter(m=>!deck.includes(m));deck=shuf(deck.slice(0,Math.max(3,deck.length-1)).concat(shuf(more).slice(0,Math.min(2,more.length)))).slice(0,6);draw();sayR([more.length?T('DN32_more'):T('DN32_tap')])};
  $('.dn32cont',dq).onclick=()=>{SX('pop');try{hush()}catch(e){}clearInterval(hintT);resolveAll()}}
 window.__dn32auto=()=>{try{if(dancing)return;const c=$('.dn32cont',dq);if(c){c.click();return}const cs=$$('.dn32c',dq);while(picks.length<3&&cs.length){cs[picks.length%cs.length].click()}const g=$('.dn32go',dq);if(g&&!g.disabled)g.click()}catch(e){}};
 draw();try{dq.style.minHeight=dq.offsetHeight+'px'}catch(e){}   // 三個畫面一樣高，舞台不會忽大忽小
 poke();try{hush()}catch(e){}sayR([T('DN32_hi'),...(n0>0&&deckN>4?[{pause:200},T('DN32_more')]:[])]);
 await allDone;clearInterval(hintT);dq.innerHTML='';dq.style.minHeight='';if(ball)ball.classList.remove('dn32wait')}
window.__shoe32=SHOES;
window.__DN32={FIG,run,cardSVG,moveSVG,PIC,party,go:0,n:0};
/* ---------- 王子舞會的選單：跳過一次以後，直接選「換你編舞」 ---------- */
{const _d=SCREENS.dance;if(_d&&!_d.__dn32){SCREENS.dance=function(){const r=_d.apply(this,arguments);try{const mc=document.querySelector('#screen .dball.gc9m .gc9mc');const go=mc&&mc.querySelector('.gc9go');
  if(go&&(V2.dn32n|0)>=1&&window.GC29&&!mc.querySelector('.dn32menu')){const b=document.createElement('button');b.className='btn2 dn32menu';b.innerHTML=`<span>${cardSVG('clap','#FFE6F2')}</span>${esc(T('DN32_title'))}`;
   const w=document.createElement('div');w.className='dn32mrow';go.parentNode.insertBefore(w,go);w.appendChild(go);w.appendChild(b);
   b.onclick=()=>{try{hush()}catch(e){}SX('pop');const sel=mc.querySelector('.gc9opt.sel');if(sel){GC29.v.dance=sel.dataset.v;GC29.last.dance=sel.dataset.v}window.__DN32.go=1;GC29.goDC=1;SCREENS.dance()}}}catch(e){console.log('dn32 menu',e)}return r};SCREENS.dance.__dn32=1}}
const st=document.createElement('style');st.id='n32b1-css';st.textContent=`
.dprize:has(.sh32){height:auto!important;min-height:min(78px,15vh);flex-shrink:0!important;overflow:visible}.dprize .sh32{width:auto!important;height:min(78px,15vh)!important}.card:has(.sh32) .face.big,.card:has(.sh32) .face.big svg{height:min(120px,20vh)!important;width:auto!important}.card:has(.sh32){gap:6px;padding-block:14px}.card:has(.sh32) p{margin:4px 0}.dn32fig{position:relative;display:block;width:60px;height:60px;border-radius:14px;overflow:hidden;background:radial-gradient(circle at 40% 35%,#FFFFFF,var(--c))}.dn32fig>svg{position:absolute!important;inset:0;left:0!important;width:100%!important;height:100%!important;max-width:none}.dn32fig .dn32tu{z-index:2}.dn32s .dn32fig{width:100%;height:100%;border-radius:11px}
.dn32tw .rj .rj-fc,.dn32tw.dpr .rj .rj-fc{animation:dn32fc 1.5s ease-in-out 1!important}@keyframes dn32fc{0%,100%{transform:none}22%{transform:translateX(6px) scaleX(.86)}48%{transform:none}74%{transform:translateX(-6px) scaleX(.86)}}
.dn32tw .rj .rj-skirt{animation:dn32sk 1.5s ease-in-out 1!important}@keyframes dn32sk{0%,100%{transform:none}25%{transform:rotate(-7deg)}50%{transform:none}75%{transform:rotate(7deg)}}
.dpair.dn32tw .dpr{animation:dn32ta 1.5s ease-in-out 1!important}.dpair.dn32tw .dpc{animation:dn32tb 1.5s ease-in-out 1!important}@keyframes dn32ta{0%,100%{translate:0 0}25%{translate:7% 2%}50%{translate:0 4%}75%{translate:-7% 2%}}@keyframes dn32tb{0%,100%{translate:0 0}25%{translate:-7% -2%}50%{translate:0 -3%}75%{translate:7% -2%}}
.dn32mrow{display:flex;gap:12px;justify-content:center;align-items:center;flex-wrap:wrap}.dn32mrow .gc9go{margin-left:0;margin-right:0}.dn32menu{display:inline-flex;align-items:center;gap:8px;min-height:52px;white-space:nowrap}.dn32menu span{width:34px;height:34px;display:block}.dn32menu span svg{width:100%;height:100%}
@media (max-height:500px) and (orientation:landscape){.dn32menu{min-height:44px;margin-top:6px}.dn32menu span{width:26px;height:26px}}
.dlights.dn32two{animation:dn32l2 1.1s linear infinite!important;opacity:1}@keyframes dn32l2{from{filter:hue-rotate(0deg) saturate(1.5)}to{filter:hue-rotate(360deg) saturate(1.5)}}
.dn32lap2::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:1;background:conic-gradient(from 200deg at 50% -10%,transparent 0 8%,rgba(255,143,184,.38) 10% 14%,transparent 16% 20%,rgba(127,200,255,.38) 22% 26%,transparent 28% 32%,rgba(255,226,122,.4) 34% 38%,transparent 40% 100%);animation:dn32cl 1.5s ease-in-out infinite alternate}@keyframes dn32cl{from{opacity:.55}to{opacity:1}}
body.lite .dlights.dn32two,body.lite .dn32lap2::after{animation:none!important}@media (prefers-reduced-motion:reduce){.dlights.dn32two,.dn32lap2::after{animation:none!important}.dn32tw *{animation:none!important}}
.dn32{display:flex;flex-direction:column;align-items:center;gap:8px;padding:4px}
.dn32pty{position:absolute;inset:0;pointer-events:none;z-index:4;animation:dn32fd 5.2s linear forwards}@keyframes dn32fd{0%,88%{opacity:1}100%{opacity:0}}
.dn32pet{position:absolute;bottom:4%;left:8%;width:clamp(64px,13%,130px);animation:dn32pin 1.1s ease-out,dn32hop .6s ease-in-out 1.1s 5}.dn32pet,.dn32fr{aspect-ratio:1}.dn32pty .dn32pet svg,.dn32pty .dn32fr svg{position:static;width:100%!important;height:100%!important;display:block;transform:none}
@keyframes dn32pin{from{transform:translateX(-260%)}to{transform:translateX(0)}}@keyframes dn32hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-22%)}}
.dn32fr{position:absolute;bottom:1%;width:clamp(56px,13%,120px);animation:dn32up .7s ease-out var(--d) both,dn32sw .7s ease-in-out calc(var(--d) + .7s) 5}@keyframes dn32up{from{transform:translateY(110%)}to{transform:translateY(0)}}@keyframes dn32sw{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.dn32pty i{position:absolute;bottom:-12%;width:clamp(22px,4%,38px);animation:dn32fl 3.4s ease-in var(--d) both}.dn32pty i svg{width:100%;display:block}@keyframes dn32fl{from{transform:translateY(0) rotate(-8deg)}to{transform:translateY(-560px) rotate(12deg)}}
.dn32pty b{position:absolute;top:-6%;width:18%;height:112%;background:linear-gradient(180deg,var(--c),transparent 92%);opacity:.42;clip-path:polygon(42% 0,58% 0,100% 100%,0 100%);transform-origin:50% 0;animation:dn32bm 1.3s ease-in-out var(--d) infinite alternate}@keyframes dn32bm{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.dn32pty.dn32calm *{animation:none}.dn32pty.dn32calm i{bottom:calc(10% + 40%)}
.dn32wait .dn30b{visibility:hidden}
.dn32t{font-size:clamp(18px,2.4vw,24px);color:#FFFFFF;text-shadow:0 2px 0 rgba(60,30,120,.5)}
.dn32slots{display:flex;align-items:center;gap:6px}.dn32ar{color:#FFE27A;font-size:26px}
.dn32s{width:clamp(64px,9vw,84px);aspect-ratio:1;border:3px dashed rgba(255,255,255,.75);border-radius:16px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;padding:2px;cursor:pointer}
.dn32s i{font:700 26px var(--latin);font-style:normal;color:#FFFFFF}.dn32s svg{width:100%;height:100%}.dn32s.on{border-style:solid;border-color:#FFE27A;background:rgba(255,255,255,.9)}.dn32s.now{box-shadow:0 0 0 5px #FFE27A,0 0 18px #FFE27A}
.dn32deck{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:min(94vw,640px)}
.dn32c{display:flex;flex-direction:column;align-items:center;gap:2px;border:none;border-radius:16px;background:rgba(255,255,255,.95);box-shadow:0 4px 0 #C8B8F0;padding:5px 6px;min-width:76px;min-height:84px;cursor:pointer;font-family:inherit}
.dn32c>svg{width:54px;height:54px}.dn32c small{font-size:15px;color:#5A3AB0}.dn32c:disabled{opacity:.55}.dn32c.glow,.dn32go.glow{box-shadow:0 0 0 4px #FFE27A,0 0 16px #FFE27A}
.dn32btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.dn32btns .btn,.dn32btns .btn2{min-height:52px;min-width:110px}.dn32go:disabled{opacity:.5}
.dn32got{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.92);border-radius:16px;padding:6px 10px}.dn32got svg{width:64px;height:64px}.dn32got small{font-size:15px;color:#5A3AB0}
.dlights.dn32on{animation:dn32lt .76s ease-in-out infinite alternate}@keyframes dn32lt{from{opacity:.45;filter:hue-rotate(0deg)}to{opacity:1;filter:hue-rotate(80deg)}}
@media (orientation:landscape) and (max-height:500px){.dn32{gap:4px}.dn32s{width:54px}.dn32c{min-height:64px;min-width:64px;padding:3px}.dn32c>svg{width:40px;height:40px}.dn32c .dn32fig{width:46px;height:46px}.dn32c small{font-size:14px}.dn32btns{max-width:290px;gap:6px}.dn32got svg{width:44px;height:44px}.dn32btns .btn,.dn32btns .btn2{min-height:44px}}
@media (prefers-reduced-motion:reduce){.dlights.dn32on{animation:none}}body.lite .dlights.dn32on{animation:none}`;document.head.appendChild(st);
}catch(e){console.log('n32b1',e);window.__dn32err=String(e&&e.stack||e)}}).toString()+')()')})();
