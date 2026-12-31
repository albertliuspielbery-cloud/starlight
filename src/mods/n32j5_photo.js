/* ================= 3.2 小小攝影師「去旅行拍照」（n32j5_photo.js，D32）—— 2026-12-22 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 規格：dev/brief_v32/features32.md 第四節＋主對話 12/22 補充（躲起來的朋友、快門白閃、拍到會開心跳、相框貼紙）。說明見 dev/d32.txt 第十節。
 * 1. 小小攝影師開始選單多一張「去旅行拍照」→ 旅行地圖（畫面 cam32，一季一頁，一章一個圓章；只放她破過的章節）。
 *    第一個地方免費（她最近破的那章）；之後每開一個新地方 1 顆大寶石（BIG31.buy 共用確認流程，不用家長鎖）。
 * 2. 到了那個地方：背景＝那一章主場景（第 1～11 章升級後的白天版），3 位那一章的朋友各做一個動作（揮手、跳、吃東西、睡覺、跳舞、吹泡泡），
 *    再一位躲在草叢／箱子後面探頭。拍三張「朋友在做什麼」→ 最後大家和她一起合照 → 幫照片挑相框、貼貼紙 → 放進原本的相簿、蓋旅行小章。
 *    每次去：朋友、動作、位置、突然出現的小驚喜都重抽（避開上一次那幾位）。拍錯不算錯、沒有倒數；兩次沒拍到或等太久就發光提示。
 *    難度跟著她 V2.cam32.lv：0 看動作；1 多了「兩個朋友一起」「躲起來的朋友」；2 朋友做一下停一下，要等到動作才拍。
 * 3. 照片存進原本的相簿（裝置裡，pp4photo8），k＝c32_章；旅行照片另外最多 24 張，動物園原本 40 張一張都不會被擠掉。
 *    相簿顯示名字：patches/9zzh_d32.py 讓 m8_photo 的 LI() 和 n25e_home 的 photos() 認得 c32_（問 window.__cam32LI）。
 * 朋友一律用圓潤全身（roundBody）；沒有全身圖的不放。動畫只有移動、換姿勢、輕輕搖、淡入淡出，沒有放大縮小。
 * 存檔 V2.cam32={o:{章:1 開了},v:{章:去過幾次},s:{章:1 蓋過章},l:{章:{f:上次的朋友,a:上次的動作}},lv}。寶石和小小攝影師共用每日規則 photo8Day。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!SCREENS.room)return;
/*CAM32LINES*/
const CL={
CAM32_card:'去旅行拍照！',
CAM32_map:'想去哪裡拍照呢？',
CAM32_free:'第一個地方送給你，出發吧！',
CAM32_ask:'要用一顆大寶石，打開這個新地方嗎？',
CAM32_need:'再存一顆大寶石，就可以去這裡囉！',
CAM32_yay:'新的地方打開了！',
CAM32_q_wave:'拍一張朋友在揮手的照片！',
CAM32_q_jump:'拍一張朋友跳起來的照片！',
CAM32_q_eat:'拍一張朋友在吃東西的照片！',
CAM32_q_sleep:'拍一張朋友在睡覺的照片！',
CAM32_q_dance:'拍一張朋友在跳舞的照片！',
CAM32_q_bub:'拍一張朋友在吹泡泡的照片！',
CAM32_q_two:'拍一張兩個朋友一起的照片！',
CAM32_q_peek:'有朋友躲起來了！等朋友探出頭，再按快門！',
CAM32_aim:'把相機移到朋友身上，再按快門！',
CAM32_other:'這張也好可愛！再拍一張任務照片吧！',
CAM32_wait:'等一下，朋友動起來再拍！',
CAM32_wow:'哇！拍到驚喜照了！',
CAM32_all:'大家站好了！按快門，一起合照！',
CAM32_deco:'幫照片挑一個相框，再貼上喜歡的貼紙吧！',
CAM32_end:'照片放進相簿了！下次來，會遇到不一樣的朋友喔！',
CAM32_stamp:'蓋上旅行小章！',
CAM32_n36:'熱帶雨林',
CAM32_n37:'昆蟲小世界',
CAM32_n38:'山上的小溪',
CAM32_n39:'防災小教室',
CAM32_n40:'森林露營大會',
CAM32_n65:'藝術節大舞台',
CAM32_n66:'健康檢查站',
CAM32_n67:'律動教室',
CAM32_n68:'點心教室',
CAM32_n69:'亮晶晶浴室',
CAM32_n70:'晚安小房間'
};
// ↑ CAM32_n…＝相簿、我的畫冊點照片時念的地名裡還沒錄過的（其他章早就錄過；第 66、67、69 章的地名已經在 S12_keys：S12_0743、0744、0746，不重複列）
/*CAM32END*/
// 小小攝影師原本錄好的句子（m8_photo 的 T 表）
const OLD={got:'拍到了！',got2:'拍得好清楚！',glow:'看！發光的就是了！',great:'你是很棒的小小攝影師！',gem3:'送你三顆寶石！',gem1:'送你一顆寶石！'};
const RMQ=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
let UQ=0;const uid=p=>(p||'cm')+(++UQ).toString(36)+Math.random().toString(36).slice(2,6);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const snd=k=>{try{sfx(k)}catch(e){}};const ton=(f,d,l,t,v)=>{try{tone(f,d,l,t||'triangle',v||.06)}catch(e){}};
function sayL(list){const a=(Array.isArray(list)?list:[list]).filter(x=>typeof x==='string'&&x);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:300});q.push(t)});
 try{hush()}catch(e){}if(!q.length)return Promise.resolve();try{return Promise.resolve(say(q)).catch(()=>{})}catch(e){return Promise.resolve()}}
const wt=ms=>new Promise(r=>setTimeout(r,ms));const race=(p,ms)=>Promise.race([p,wt(ms)]);
const sv=()=>{try{save2()}catch(e){}};
const rnd=n=>Math.floor(Math.random()*n);const pick=a=>a[rnd(a.length)];const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ST=()=>{let s=V2.cam32;if(!s||typeof s!=='object')s=V2.cam32={};['o','v','s','l'].forEach(k=>{if(!s[k]||typeof s[k]!=='object')s[k]={}});s.lv=clamp(s.lv|0,0,2);return s};

/* ---------- 地方：她破過的章節 ---------- */
const doneCh=i=>{try{return window.__WIN9?__WIN9.doneCh(i):i<(S.chDone||0)}catch(e){return i<(S.chDone||0)}};
const chs=()=>CHAPTERS.map((c,i)=>i).filter(i=>doneCh(i)&&sceneFn(i));
const PN32={38:'防災小教室',65:'健康檢查站',66:'律動教室',67:'點心教室',68:'亮晶晶浴室',69:'晚安小房間'};   // 章名不像地名的，換成地方的名字
const pname=i=>{if(PN32[i])return PN32[i];try{const p=window.__WIN9&&__WIN9.places().find(p=>p.c===i);if(p)return p.n}catch(e){}return String((CHAPTERS[i]||{}).name||'')};
const CN=['','一','二','三','四','五','六','七','八','九','十','十一','十二','十三','十四','十五','十六','十七','十八','十九','二十'];
const seaOf=c=>c<15?1:Math.floor((c-15)/5)+2;
const medal=i=>{try{const w=WORLD[i];return w&&w.ic?w.ic():''}catch(e){return ''}};
const wcol=i=>{try{const c=WORLD[i].c;return [c[0]||'#8AB8F0',c[1]||'#4A6AB0']}catch(e){return ['#8AB8F0','#4A6AB0']}};
// 場景：第 1～11 章 RD40BG['d27_章']（n32j3 的 __hm32scene 決定），其他 CHBG[key]（C32 已升級）
function sceneFn(i){try{const k=(CHAPTERS[i]||{}).bg;const f=window.__hm32scene&&window.__hm32scene(k,i);if(typeof f==='function')return f;return typeof CHBG[k]==='function'?CHBG[k]:null}catch(e){return null}}
// 相簿、我的家看到這些照片時的名字（patches/9zzh_d32.py）
window.__cam32LI=k=>{const m=/^c32_(\d+)$/.exec(String(k||''));if(!m)return null;const n=pname(+m[1]-1)||'旅行照片';return {k,zh:n,en:'',zhV:[n,n+'。',n+'！'],enV:[]}};

/* ---------- 朋友：那一章關卡裡的角色＋小客人，圓潤全身 ---------- */
const hasB=k=>{try{return !!k&&!!window.roundBody&&roundBody.has(k)}catch(e){return false}};
const guestOf=ch=>{try{const d=__v25.D(ch);return d&&d.who}catch(e){return ''}};
// 同一張圖的朋友只出一位（例：護理師綿羊和小客人綿羊長得一樣）
const SIG={};const sig=k=>SIG[k]||(SIG[k]=inner(k,'stand').replace(/(id="|url\(#|class=")[^")]*/g,'')||k);
const uniq=L=>{const m=new Set();return L.filter(k=>{const q=sig(k);if(m.has(q))return false;m.add(q);return true})};
function pool(i){return uniq(pool0(i))}
function pool0(i){const s=new Set();((CHAPTERS[i]||{}).levels||[]).forEach(l=>{if(l&&l.helper)s.add(l.helper)});s.add(guestOf(i+1));const L=uniq([...s].filter(hasB));
 if(L.length<7){const sea=seaOf(i);const ex=CHAPTERS.map((c,j)=>j).filter(j=>j!==i&&seaOf(j)===sea&&doneCh(j)).map(j=>guestOf(j+1)).filter(k=>hasB(k)&&!s.has(k));shuf([...new Set(ex)]).slice(0,Math.min(3,7-L.length)).forEach(k=>L.push(k))}
 if(L.length<4)['bunny','bear','kitten','duck'].filter(k=>hasB(k)&&!L.includes(k)).slice(0,4-L.length).forEach(k=>L.push(k));return L}
const SHD=/<ellipse\b[^>]*fill="#3A2A5A"[^>]*opacity="0?\.1\d*"[^>]*\/>/;
function inner(k,pose){let s='';try{s=roundBody(k,pose||'stand')}catch(e){}const m=String(s||'').match(/^\s*<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/);return m?m[1].replace(SHD,''):''}
// 眼睛在哪裡（用來畫閉眼、嘴巴前面的食物）：先找眨眼那一組，沒有就找一對深色圓點
const FACE={};let PB=null;
function face(k){if(k in FACE)return FACE[k];let r=null;try{if(!PB){PB=document.createElement('div');PB.style.cssText='position:absolute;left:-9999px;top:0;width:100px;height:100px;visibility:hidden';document.body.appendChild(PB)}
  PB.innerHTML=`<svg viewBox="0 0 100 100" width="100" height="100">${inner(k,'stand')}</svg>`;const sv0=PB.firstChild;const R0=sv0.getBoundingClientRect();
  const rr=e=>+(e.getAttribute('rx')||e.getAttribute('r')||0);const fl=e=>(e.getAttribute('fill')||'').toLowerCase();
  let c=[...sv0.querySelectorAll('.blink ellipse,.blink circle')].filter(e=>!/^#fff(fff)?$|^white$/.test(fl(e)));
  if(c.length<2)c=[...sv0.querySelectorAll('ellipse,circle')].filter(e=>/^#(3a2a5c|2a1e36|3a2a5a|2a2a3a|2b2140)$/.test(fl(e))&&!e.getAttribute('opacity')&&rr(e)>=1.2&&rr(e)<=6);
  const mx=Math.max(0,...c.map(rr));c=c.filter(e=>rr(e)>=mx*.6).map(e=>{const b=e.getBoundingClientRect();return {e,x:b.left+b.width/2-R0.left,y:b.top+b.height/2-R0.top,r:b.width/2}});
  let L=null;for(let a=0;a<c.length&&!L;a++)for(let b=a+1;b<c.length;b++){const p=c[a],q=c[b];if(Math.abs(p.y-q.y)<2.5&&Math.abs(p.x-q.x)>5&&Math.abs(p.x-q.x)<34){L=[p,q];break}}
  if(L){const d=Math.abs(L[0].x-L[1].x);
   // 閉眼版：把眼睛（整組眨眼）換成彎彎的線
   const box=L[0].e.closest('.blink')||null;const gs=[...sv0.querySelectorAll('.blink')];const arc=(x,y,w)=>`<path d="M${(x-w).toFixed(1)} ${y.toFixed(1)} q${w.toFixed(1)} ${(w*.95).toFixed(1)} ${(w*2).toFixed(1)} 0" stroke="#4A3A5C" stroke-width="${Math.max(1.1,w*.42).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
   if(box)gs.forEach(g=>g.remove());else L.forEach(p=>p.e.remove());
   const nx=sv0.innerHTML+L.map(p=>arc(p.x,p.y,Math.max(2.2,p.r*1.15))).join('');
   r={ex:(L[0].x+L[1].x)/2,ey:(L[0].y+L[1].y)/2,d,my:(L[0].y+L[1].y)/2+d*.46,shut:nx}}
  PB.innerHTML=''}catch(e){console.log('cam32 face',k,e)}FACE[k]=r;return r}
const ACTS=['wave','jump','dance','eat','sleep','bub'];
// 大人不跳（大人比較高，跳起來頭會跑出相機框）
const caps=k=>(face(k)?ACTS:['wave','jump','dance']).filter(a=>a!=='jump'||!isA(k));

/* ---------- 小圖 ---------- */
const FOOD={
 melon:()=>`<path d="M-12 -3 A12.5 12.5 0 0 0 12 -3 Z" fill="#4FB86A"/><path d="M-10.4 -3 A10.8 10.8 0 0 0 10.4 -3 Z" fill="#F4FBE4"/><path d="M-9.2 -3 A9.4 9.4 0 0 0 9.2 -3 Z" fill="#FF6F7E"/><circle cx="-4" cy="0" r=".9" fill="#5A2E3A"/><circle cx="1" cy="2.4" r=".9" fill="#5A2E3A"/><circle cx="5" cy="-.4" r=".9" fill="#5A2E3A"/>`,
 berry:()=>`<path d="M0 10 Q-10 4 -9 -3 Q-7 -8 0 -6 Q7 -8 9 -3 Q10 4 0 10Z" fill="#FF5F78"/><path d="M-8 -5 Q-4 -10 0 -7 Q4 -10 8 -5 Q4 -4 0 -5.6 Q-4 -4 -8 -5Z" fill="#6CC27A"/><path d="M0 -7 V-10" stroke="#5FA86A" stroke-width="1.6" stroke-linecap="round"/><circle cx="-4" cy="0" r=".8" fill="#FFE9A0"/><circle cx="1" cy="-1" r=".8" fill="#FFE9A0"/><circle cx="4.6" cy="1.6" r=".8" fill="#FFE9A0"/><circle cx="-1.4" cy="4" r=".8" fill="#FFE9A0"/>`,
 cookie:()=>`<circle r="9" fill="#E8B06A"/><circle cx="-2" cy="-2" r="7.4" fill="#F2C283" opacity=".7"/><circle cx="-3.6" cy="-2.6" r="1.6" fill="#7A4A2E"/><circle cx="3.4" cy="-3.4" r="1.5" fill="#7A4A2E"/><circle cx="1.4" cy="3" r="1.7" fill="#7A4A2E"/><circle cx="-4.4" cy="3.4" r="1.2" fill="#FF8FAB"/>`,
 apple:()=>`<path d="M0 -5 Q4 -9 8 -5 Q11 0 7 6 Q3 10 0 7.6 Q-3 10 -7 6 Q-11 0 -8 -5 Q-4 -9 0 -5Z" fill="#FF6B6B"/><path d="M-5 -4 Q-7 -1 -6 2" stroke="#FFC4C4" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M0 -5 Q0 -9 2 -11" stroke="#8A5A3A" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M2 -9 Q6 -13 9 -9 Q5 -6 2 -9Z" fill="#6CC27A"/>`,
 donut:()=>`<circle r="9.5" fill="#E8B06A"/><path d="M-8.6 0 Q-9 -8.6 0 -8.8 Q9 -8.6 8.6 0 Q8 3 5 1.6 Q3 5 0 3 Q-3 5.4 -5 2 Q-8 3.4 -8.6 0Z" fill="#FF9FC8"/><circle r="3" fill="#FFF3E4"/><path d="M-5 -4 l2 -1 M3 -6 l2 1 M5.4 -1.6 l1.6 1 M-1 -6.4 l1 1.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`};
const note=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0 V-11 L7 -13 V-2" stroke="${c}" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-2" cy="0" rx="2.8" ry="2.2" fill="${c}"/><ellipse cx="5" cy="-2" rx="2.8" ry="2.2" fill="${c}"/></g>`;
const zz=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-3 -4 H3 L-3 4 H3" stroke="#8A7AE0" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const heart=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 5 Q-8 0 -5 -4.4 Q-2 -7 0 -3 Q2 -7 5 -4.4 Q8 0 0 5Z" fill="${c||'#FF7FA6'}"/>`;
const starP=(x,y,r,c)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return `<path d="${d}Z" fill="${c||'#FFD24D'}" stroke="${c||'#FFD24D'}" stroke-width="${(r*.22).toFixed(1)}" stroke-linejoin="round"/>`};
const flower=(x,y,r,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cx="0" cy="${(-r*.62).toFixed(1)}" rx="${(r*.42).toFixed(1)}" ry="${(r*.5).toFixed(1)}" fill="${c}"/>`).join('')}<circle r="${(r*.34).toFixed(1)}" fill="#FFE27A"/></g>`;
const butter=(c1,c2)=>`<g><path d="M0 0 Q-14 -14 -16 -3 Q-16 5 0 2Z" fill="${c1}"/><path d="M0 0 Q14 -14 16 -3 Q16 5 0 2Z" fill="${c1}"/><path d="M0 2 Q-11 4 -9 10 Q-5 13 0 4Z" fill="${c2}"/><path d="M0 2 Q11 4 9 10 Q5 13 0 4Z" fill="${c2}"/><rect x="-1.2" y="-5" width="2.4" height="14" rx="1.2" fill="#7A5A8A"/></g>`;
const cloudS=(x,y,s,o)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M14 44 Q2 44 4 34 Q6 24 18 26 Q20 10 38 12 Q48 2 62 10 Q78 4 86 18 Q104 14 108 30 Q118 34 112 44Z" fill="#FFFFFF" opacity="${o}"/>`;
// 躲的地方（底＝地面 y 0，寬約 130，高約 56；朋友單位）
const HIDE={
 bush:()=>{const g=uid('hb');return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FDB7E"/><stop offset="1" stop-color="#4FA85C"/></linearGradient></defs><path d="M-64 2 Q-74 -20 -52 -28 Q-52 -50 -28 -46 Q-16 -62 2 -52 Q22 -62 32 -44 Q54 -46 54 -26 Q74 -18 64 2Z" fill="url(#${g})"/><path d="M-40 -30 Q-30 -40 -18 -34 M10 -42 Q22 -46 28 -34" stroke="#C6F2B4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>${flower(-30,-18,7,'#FF9FC0')}${flower(18,-24,7,'#FFFFFF')}${flower(42,-10,6,'#FFB84D')}`},
 box:()=>{const g=uid('hx');return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC98A"/><stop offset="1" stop-color="#F09A52"/></linearGradient></defs><rect x="-52" y="-52" width="104" height="54" rx="8" fill="url(#${g})"/><rect x="-57" y="-56" width="114" height="13" rx="6.5" fill="#FFDDAE"/><rect x="-42" y="-37" width="38" height="31" rx="5" fill="#FFE6C2"/><rect x="4" y="-37" width="38" height="31" rx="5" fill="#FFE6C2"/>${starP(-23,-21,8,'#7FC8FF')}${heart(23,-21,1.5,'#FF8FB0')}<circle cx="-8" cy="-22" r="2" fill="#C97A3A"/><circle cx="8" cy="-22" r="2" fill="#C97A3A"/>`},
 coral:()=>`<path d="M-58 2 Q-66 -26 -46 -30 Q-44 -52 -28 -44 Q-20 -58 -4 -48 Q10 -60 22 -44 Q42 -52 46 -30 Q66 -24 58 2Z" fill="#FF9FB0"/><path d="M-44 -8 Q-44 -26 -34 -30 M-10 -8 Q-12 -32 -2 -38 M26 -8 Q24 -28 34 -32" stroke="#FFD0D8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-60 2 Q-70 -22 -62 -40 M60 2 Q72 -20 62 -44" stroke="#4FC0A0" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="8" cy="-16" r="4" fill="#FFE27A"/>`,
 snow:()=>`<path d="M-66 2 Q-70 -20 -48 -26 Q-40 -54 -10 -50 Q16 -62 34 -38 Q62 -36 66 2Z" fill="#FFFFFF"/><path d="M-66 2 Q-50 -12 -20 -8 Q10 -18 34 -8 Q54 -14 66 2Z" fill="#D8ECFF"/><path d="M-34 -30 Q-24 -40 -10 -38" stroke="#E8F4FF" stroke-width="4" fill="none" stroke-linecap="round"/>${starP(26,-24,6,'#A8D8FF')}`,
 rock:()=>`<path d="M-62 2 Q-66 -24 -44 -32 Q-34 -54 -6 -50 Q22 -58 38 -36 Q62 -30 62 2Z" fill="#B8A8E0"/><ellipse cx="-24" cy="-22" rx="12" ry="8" fill="#9C8ACB"/><ellipse cx="20" cy="-30" rx="9" ry="6" fill="#9C8ACB"/><ellipse cx="28" cy="-10" rx="7" ry="4.6" fill="#9C8ACB"/><path d="M-40 -34 Q-30 -46 -14 -44" stroke="#DCD0F6" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 cloud:()=>`<path d="M-62 2 Q-78 -6 -66 -22 Q-60 -36 -42 -32 Q-34 -56 -8 -48 Q12 -60 30 -42 Q54 -46 56 -24 Q76 -16 62 2Z" fill="#FFFFFF"/><path d="M-62 2 Q-40 -10 -14 -4 Q12 -14 36 -4 Q52 -10 62 2Z" fill="#DDE8FF"/>${heart(-16,-24,1,'#FFC4D8')}`};
// 場景是哪一種（決定躲的地方、背景會動的小東西）
const KIND=[['sea',/^(sea|coral)/],['ice',/^(ice|polar30)/],['space',/^(space$|spacebase|moon|observatory)/],['sky',/^(cloud|sky51|rainbow)/],
 ['in',/^(hall|museum|school15|market$|lab|home31|stationery32|kitchen33|party34|market35|library42|clinic43|metro41|home50|music61|rehearsal62|theater64|stage65|check66|gym67|snack68|bath69|night70|fire46|police47|digsite)/]];
const kindOf=i=>{const k=String((CHAPTERS[i]||{}).bg||'');const r=KIND.find(([,re])=>re.test(k));return r?r[0]:'out'};
const HK={sea:'coral',ice:'snow',space:'rock',sky:'cloud',in:'box',out:'bush'};

/* ---------- 站的位置（主對話 12/22：遊戲在教交通安全）：不站在馬路、斑馬線、鐵軌、水邊、火堆旁邊 ----------
 * 場景固定畫成 1480×700（每種螢幕座標都一樣，才量得準）。這裡沒列的章，整片地面都可以站。
 * f：在場景最前面加一段安全的地方（人行道＋矮樹籬 walk、草坡＋木柵欄 hill、池邊平台＋欄杆 rail），朋友都站在柵欄這一邊。
 * x：可以站的 4 個位置（一定有兩個相鄰的，給「兩個朋友一起」）；y：腳的高度範圍；g：合照中心；nw：不讓小鴨子、路過的朋友走過去（那一排會穿過水邊、馬路或坑洞）。 */
const SAFE={
 2:{f:'hill'},                                  // 湖邊：站在有柵欄的草坡
 10:{x:[350,555,820,1040],y:[630,656],g:700,nw:1}, // 星空平台：不站在兩邊的缺口
 11:{f:'walk'},12:{f:'hill'},                      // 商店街馬路、鐵軌
 13:{y:[650,664]},                                 // 湖邊草地：離水遠一點
 16:{x:[130,480,685,900],y:[640,660],g:640,nw:1},  // 不站在挖掘的坑裡
 17:{f:'walk'},25:{f:'walk'},                      // 十字路口、社區馬路
 26:{x:[830,1035,1220,1390],y:[634,660],g:1110,nw:1}, // 火箭：站在安全線外面
 29:{x:[125,330,640,1330],y:[668,676],g:335,nw:1}, // 礦車軌道
 30:{y:[640,664]},
 38:{x:[120,325,1130,1340],y:[640,662],g:1240,nw:1}, // 小溪
 40:{x:[120,325,1150,1355],y:[636,662],g:1200,nw:1}, // 營火
 41:{y:[640,664]},                                 // 月台：黃線以內
 46:{f:'walk'},                                    // 消防車出來的地方
 48:{f:'rail'},                                    // 游泳池：池邊欄杆外
 49:{x:[110,300,1060,1265],y:[640,662],g:1200,nw:1}, // 不站在腳踏車道
 53:{x:[820,1025,1215,1395],y:[632,660],g:1120,nw:1}, // 小河和湖
 55:{x:[500,705,960,1330],y:[640,662],g:760,nw:1}, // 溫泉
 58:{y:[650,664]},60:{y:[640,664]}};
function frontSVG(k){const W=1480;if(!k)return '';const u=uid('fr');let h='';
 if(k==='walk'){ // 人行道＋矮樹籬（樹籬後面才是馬路）
  h=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E3C8"/><stop offset="1" stop-color="#EBCDA8"/></linearGradient><linearGradient id="${u}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ED67E"/><stop offset="1" stop-color="#4FA862"/></linearGradient></defs><rect x="0" y="628" width="${W}" height="72" fill="url(#${u})"/>`;
  for(let x=-20;x<W;x+=74)h+=`<path d="M${x+20} 640 L${x-6} 700" stroke="#DDB98E" stroke-width="2" opacity=".75"/>`;h+=`<path d="M0 666 H${W}" stroke="#DDB98E" stroke-width="2" opacity=".75"/>`;
  let d='M0 632 V592';for(let x=0;x<W;x+=74)d+=` Q${x+37} ${572+(x/74%2)*6} ${x+74} 592`;h+=`<path d="${d} V632Z" fill="url(#${u}h)"/>`;
  for(let x=24;x<W;x+=74)h+=`<path d="M${x-6} 594 q10 -9 22 -4" stroke="#C6F2B4" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>`+flower(x+26,606+(x%3)*4,7,['#FF9FC0','#FFFFFF','#FFC24D','#C8A8FF'][Math.round((x-24)/74)%4]);
  h+=`<rect x="0" y="622" width="${W}" height="18" rx="4" fill="#FFF6E6"/><rect x="0" y="635" width="${W}" height="5" fill="#E2C8A4"/>`}
 else if(k==='hill'){ // 草坡＋木柵欄（柵欄後面才是鐵軌、湖）
  h=`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A2DE82"/><stop offset="1" stop-color="#5CB565"/></linearGradient></defs><path d="M0 604 Q220 590 470 600 T960 596 T${W} 602 V700 H0Z" fill="url(#${u})"/><path d="M0 610 Q220 596 470 606 T960 602 T${W} 608" stroke="#D2F4B4" stroke-width="4" fill="none" opacity=".8"/>`;
  h+=`<rect x="0" y="578" width="${W}" height="9" rx="4.5" fill="#E0AE78"/><rect x="0" y="600" width="${W}" height="9" rx="4.5" fill="#D09A62"/>`;for(let x=16;x<W;x+=80)h+=`<path d="M${x} 624 V570 Q${x+8} 560 ${x+16} 570 V624Z" fill="#EBC08E"/><path d="M${x+4} 620 V572" stroke="#FFE2BC" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
  for(let i=0;i<17;i++){const x=30+i*88,y=644+(i*37%46);h+=i%2?flower(x,y,7,['#FF9FC0','#FFFFFF','#FFD24D'][i%3]):`<path d="M${x} ${y} q-3 -10 -8 -13 M${x} ${y} q0 -12 1 -16 M${x} ${y} q4 -9 9 -11" stroke="#3F9A55" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}}
 else if(k==='rail'){ // 池邊平台＋白色欄杆
  h=`<rect x="0" y="606" width="${W}" height="94" fill="#F6E8D2"/>`;for(let x=-20;x<W;x+=92)h+=`<path d="M${x+26} 632 L${x-4} 700" stroke="#E2CBA8" stroke-width="2"/>`;h+=`<path d="M0 664 H${W}" stroke="#E2CBA8" stroke-width="2"/><rect x="0" y="560" width="${W}" height="10" rx="5" fill="#FFFFFF"/><rect x="0" y="606" width="${W}" height="8" rx="4" fill="#FFFFFF"/>`;
  for(let x=10;x<W;x+=34)h+=`<rect x="${x}" y="566" width="6" height="44" rx="3" fill="#F4FBFF"/>`;for(let x=10,i=0;x<W;x+=204,i++)h+=`<rect x="${x-3}" y="552" width="13" height="80" rx="6" fill="${['#FF9F7A','#7AC8FF','#FFD24D'][i%3]}"/>`}
 return `<g class="cmfront">${h}</g>`}
// 大人比例：比小朋友高（場景裡約 1.28 倍；合照站後排，也比主角高）
const ADULT=new Set(['sheep_nurse','sheep70','keeper44','owl_teacher','owl65','owl42','pigeon41','hippo43','croc43','peacock45','firedog46','bearcop47','otter48','squirrel31','turtle','snowman','hen','cow','owl','sheep','dogcorgi','camel54','tree55','mom29']);
const isA=k=>ADULT.has(k);

/* ---------- 朋友畫法（單位：身體 100×100，腳底中間＝0,0） ---------- */
const FH=230;const FS=FH/100;       // 朋友在場景裡的高度
function figure(f,calm){const F=face(f.k),a=f.act;const st=inner(f.k,'stand');
 const two=(x,y)=>`<g class="cman cmPA">${x}</g><g class="cman cmPB">${y}</g>`;
 let b='',over='',out='',cls='';
 if(a==='wave'||a==='all'||a==='idle'){b=a==='idle'?st:two(st,inner(f.k,'wave'))}
 else if(a==='jump'){cls='cmJ';b=inner(f.k,'wave');out=`<g class="cman cmTw">${starP(-40,-78,5,'#FFD24D')}${starP(42,-66,4,'#FF9FC0')}${starP(38,-96,3.4,'#7FC8FF')}</g>`}
 else if(a==='dance'){cls='cmD';b=two(st,inner(f.k,'wave'));out=`<g class="cman cmN1">${note(-44,-70,'#FF7FA6')}</g><g class="cman cmN2">${note(42,-84,'#5A9AE8')}</g>`}
 else if(a==='eat'&&F){b=st;const y=Math.min(84,F.my+6.5);const fd=FOOD[f.food]||FOOD.cookie;over=`<g transform="translate(${F.ex.toFixed(1)} ${y.toFixed(1)})"><g class="cman cmEa">${fd()}</g></g>`;out=`<g class="cman cmTw">${heart(-36,-78,1.1,'#FF9FC0')}${heart(38,-88,.9,'#FF7FA6')}</g>`}
 else if(a==='sleep'&&F){cls='cmS';const t=Math.max(62,Math.min(82,F.my+6));const g=uid('sb');b=F.shut;const col=f.bag||['#A9C8FF','#6F9BE8'];
  const py=(F.ey-15).toFixed(1);b=`<path transform="translate(0 ${py})" d="M4 6 Q2 0 9 2 Q50 -4 91 2 Q98 0 96 6 Q100 18 96 32 Q98 38 91 36 Q50 41 9 36 Q2 38 4 32 Q0 18 4 6Z" fill="#FFFDF4"/><path transform="translate(0 ${py})" d="M12 8 Q50 3 88 8 M12 30 Q50 35 88 30" stroke="${col[0]}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>`+b;
  over=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${col[0]}"/><stop offset="1" stop-color="${col[1]}"/></linearGradient></defs><path d="M27 ${t+4} Q27 ${t} 33 ${t} H67 Q73 ${t} 73 ${t+4} Q78 ${t+16} 74 88 Q71 98 50 98 Q29 98 26 88 Q22 ${t+16} 27 ${t+4}Z" fill="url(#${g})"/><path d="M50 ${t+7} V97" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 3" opacity=".7"/><path d="M24 ${t+1} Q50 ${t-7} 76 ${t+1} Q78 ${t+7} 73 ${t+7} Q50 ${t+1} 27 ${t+7} Q22 ${t+7} 24 ${t+1}Z" fill="#FFFDF4"/>${starP(37,Math.min(91,t+16),3.4,'#FFF3B0')}${heart(62,Math.min(91,t+17),.8,'#FFFFFF')}`;
  out=`<g class="cman cmZ1">${zz(34,-74,1.5)}</g><g class="cman cmZ2">${zz(44,-88,1.9)}</g>`}
 else if(a==='bub'&&F){b=st;const mx=F.ex+Math.max(6,F.d*.4),my=F.my;over=`<path d="M${(mx+5).toFixed(1)} ${(my+4).toFixed(1)} L74 77" stroke="#FFB84D" stroke-width="2.6" stroke-linecap="round"/><circle cx="${(mx+3).toFixed(1)}" cy="${(my+.6).toFixed(1)}" r="4.6" fill="#E8FAFF" fill-opacity=".6" stroke="#FF8FB0" stroke-width="2.2"/>`;
  const bb=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#D8F4FF" fill-opacity=".55" stroke="#9FDCFF" stroke-width="1.6"/><path d="M${x-r*.5} ${y-r*.2} q${r*.1} -${r*.4} ${r*.5} -${r*.5}" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  out=`<g class="cman cmB1">${bb(30,-60,7)}${bb(44,-44,5)}</g><g class="cman cmB2">${bb(40,-76,9)}${bb(22,-92,5.6)}</g><g class="cman cmB3">${bb(52,-66,6)}${bb(34,-104,8)}</g>`}
 else b=st;
 return `<g class="cman cmHop"><g class="cman ${cls}"><g transform="translate(-50 -96)">${b}${over}</g></g>${out}</g>`}
function friendG(f,i,calm){const s=(FS*(f.z||1)).toFixed(3);const glow=`<g class="cmgl"><ellipse cx="0" cy="-46" rx="54" ry="62" fill="#FFE98A" opacity=".5"/><ellipse cx="0" cy="-46" rx="66" ry="74" fill="none" stroke="#FFF6C8" stroke-width="4" opacity=".9"/></g>`;
 if(f.act==='peek'){const id=uid('cl');const F=face(f.k)||{ey:50};const up=clamp(26-F.ey,-42,10);
  return `<g class="cmf cmpk" data-i="${i}" transform="translate(${f.x.toFixed(0)} ${f.y.toFixed(0)}) scale(${s})" style="--up:${up.toFixed(0)}px;--dn:54px">${glow}<ellipse cx="0" cy="1" rx="60" ry="5" fill="#3A2A5A" opacity=".13"/><defs><clipPath id="${id}"><rect x="-90" y="-170" width="180" height="168"/></clipPath></defs><g clip-path="url(#${id})"><g class="cman cmPk"><g transform="translate(-50 -96)"><g class="cman cmPA">${inner(f.k,'stand')}</g><g class="cman cmPB">${inner(f.k,'wave')}</g></g></g></g><g class="cman cmRu">${HIDE[f.hide||'bush']()}</g></g>`}
 return `<g class="cmf" data-i="${i}" transform="translate(${f.x.toFixed(0)} ${f.y.toFixed(0)}) scale(${s})"><g class="cman cmIn" style="--ix:${f.x<700?-460:460}px;--id:${(i*.12).toFixed(2)}s">${glow}<ellipse cx="0" cy="0" rx="22" ry="3.4" fill="#3A2A5A" opacity=".15"/>${figure(f,calm)}</g></g>`}

/* ---------- 背景的小生命（慢慢動） ---------- */
function lifeSVG(kind,W){const D=()=>(-Math.random()*30).toFixed(1)+'s';let h='';
 const drift=(inn,y,d,dir)=>`<g transform="translate(0 ${y})"><g class="cman cmDr" style="--a:${dir>0?-200:W+60}px;--b:${dir>0?W+60:-200}px;--d:${d}s;--dl:${D()}">${inn}</g></g>`;
 const bird=c=>`<g class="cman cmWg"><path d="M-16 0 Q-8 -11 0 0 Q8 -11 16 0 Q8 -4 0 5 Q-8 -4 -16 0Z" fill="${c}"/></g>`;
 if(kind==='out'||kind==='sky')h+=drift(cloudS(0,0,1.7,.92),20,70,1)+drift(cloudS(0,0,1.2,.8),96,94,1)+drift(bird('#6A7AB8'),150,30,1)+drift(bird('#FF9F7A'),110,38,-1);
 if(kind==='out')for(let i=0;i<8;i++)h+=`<g transform="translate(${rnd(W)} -30)"><g class="cman cmLf" style="--d:${12+rnd(9)}s;--dl:${D()};--w:${40+rnd(80)}px"><path d="M0 0 Q8 -8 14 0 Q8 8 0 0Z" fill="${pick(['#8FDB7E','#FFC24D','#FF9FC0','#FFE27A'])}"/></g></g>`;
 if(kind==='sea')for(let i=0;i<11;i++)h+=`<g transform="translate(${rnd(W)} 720)"><g class="cman cmBu" style="--d:${8+rnd(8)}s;--dl:${D()}"><circle r="${6+rnd(9)}" fill="#FFFFFF" fill-opacity=".28" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="2"/></g></g>`;
 if(kind==='ice')for(let i=0;i<14;i++)h+=`<g transform="translate(${rnd(W)} -20)"><g class="cman cmLf" style="--d:${10+rnd(9)}s;--dl:${D()};--w:${20+rnd(50)}px"><circle r="${4+rnd(4)}" fill="#FFFFFF" opacity=".9"/></g></g>`;
 if(kind==='space'||kind==='in')for(let i=0;i<(kind==='in'?9:14);i++)h+=`<g transform="translate(${rnd(W)} ${30+rnd(kind==='in'?300:240)})"><g class="cman cmTk" style="--d:${(1.8+Math.random()*2).toFixed(1)}s;--dl:${D()}">${starP(0,0,kind==='in'?5:6,pick(['#FFF3B0','#FFFFFF','#FFD9EC']))}</g></g>`;
 if(kind==='in'||kind==='out')h+=drift(`<g class="cman cmFl">${butter('#FFB0D0','#FFE27A')}</g>`,300,40,1);
 return h}

/* ---------- 突然出現的小驚喜（每次抽不同的） ---------- */
const EV={
 balloon:W=>({d:13,h:[0,1,2,3,4].map(i=>`<g transform="translate(${(W*.2+i*W*.14+rnd(60)).toFixed(0)} 760)"><g class="cman cmBa" style="--d:${10+rnd(3)}s;--dl:${(i*.5).toFixed(1)}s"><g class="cmhit"><path d="M0 26 q-8 26 2 56" stroke="#fff" stroke-width="2.6" fill="none"/><ellipse rx="25" ry="31" fill="${['#FF7A9A','#FFD24D','#7AD0FF','#9AD884','#C8A8FF'][i]}"/><circle cx="-8" cy="-10" r="6" fill="#fff" opacity=".6"/></g></g></g>`).join('')}),
 rainbow:W=>({d:14,h:`<g class="cman cmFd"><g class="cmhit">${['#FF8FAB','#FFC24D','#FFF07A','#9AD884','#7AC8FF','#B8A0FF'].map((c,i)=>`<path d="M${W*.24+i*15} 430 A${W*.26-i*15} ${290-i*15} 0 0 1 ${W*.76-i*15} 430" stroke="${c}" stroke-width="16" fill="none" opacity=".8"/>`).join('')}</g></g>`}),
 ducks:(W,k,y)=>({d:13,h:`<g transform="translate(0 ${y||684})"><g class="cman cmWk" style="--a:${-330}px;--b:${W+60}px;--d:13s">${[0,1,2,3].map(i=>`<g transform="translate(${i*86} 0)"><g class="cman cmWd" style="--dl:${(-i*.18).toFixed(2)}s"><g class="cmhit"><g transform="translate(-40 -80) scale(.84)">${inner('duck','stand')}</g></g></g></g>`).join('')}</g></g>`}),
 butter:W=>({d:13,h:[0,1,2,3,4,5].map(i=>`<g transform="translate(${(W*.12+i*W*.14).toFixed(0)} ${260+rnd(170)})"><g class="cman cmFy" style="--d:${5+rnd(3)}s;--dl:${(-i*.7).toFixed(1)}s"><g class="cman cmFl"><g class="cmhit" transform="scale(1.7)">${butter(...pick([['#FFB0D0','#FFE27A'],['#9AD0FF','#D8C0FF'],['#FFC98A','#FF9FB0'],['#A8E6A0','#FFF07A']]))}</g></g></g></g>`).join('')}),
 plane:W=>({d:11,h:[0,1,2].map(i=>`<g transform="translate(0 ${170+i*90})"><g class="cman cmWk" style="--a:${-160-i*150}px;--b:${W+100}px;--d:${10-i}s"><g class="cmhit"><path d="M-34 6 L40 -14 L-12 16Z" fill="#FFFFFF"/><path d="M-12 16 L40 -14 L-2 26Z" fill="${['#BFE0FF','#FFD0E0','#D8F0C0'][i]}"/><path d="M-60 12 q-20 4 -40 0" stroke="#fff" stroke-width="3" stroke-dasharray="7 8" fill="none" stroke-linecap="round" opacity=".8"/></g></g></g>`).join('')}),
 pass:(W,k,y)=>({d:12,h:`<g transform="translate(0 ${y||690})"><g class="cman cmWk" style="--a:-200px;--b:${W+120}px;--d:12s"><g class="cman cmWd"><g class="cmhit"><path d="M46 -120 Q52 -170 46 -196" stroke="#fff" stroke-width="3" fill="none"/>${heart(46,-222,6,'#FF7FA6')}<g transform="translate(${isA(k)?-128:-100} ${isA(k)?-250:-196}) scale(${isA(k)?2.56:2})">${inner(k,'wave')}</g></g></g></g></g>`})};

/* ---------- 相框、貼紙（單位 240×200） ---------- */
const ring=(n,fn)=>{let h='';const W=240,H=200,m=11;const L=2*(W-2*m)+2*(H-2*m);for(let i=0;i<n;i++){let t=i/n*L,x,y;if(t<W-2*m){x=m+t;y=m}else if((t-=W-2*m)<H-2*m){x=W-m;y=m+t}else if((t-=H-2*m)<W-2*m){x=W-m-t;y=H-m}else{t-=W-2*m;x=m;y=H-m-t}h+=fn(+x.toFixed(1),+y.toFixed(1),i)}return h};
const bord=(c,w)=>`<rect x="${w/2}" y="${w/2}" width="${240-w}" height="${200-w}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const FR=[
 ['white',()=>bord('#FFFFFF',16)],
 ['heart',()=>bord('#FFD3E2',21)+ring(20,(x,y,i)=>heart(x,y,1.15,i%2?'#FF7FA6':'#FFFFFF'))],
 ['star',()=>bord('#5A6AD0',21)+ring(22,(x,y,i)=>starP(x,y,i%2?5:7,i%2?'#FFFFFF':'#FFD24D'))],
 ['flower',()=>bord('#C9EFC2',21)+ring(18,(x,y,i)=>flower(x,y,9,['#FF9FC0','#FFFFFF','#FFB84D'][i%3]))],
 ['rain',()=>bord('#FF8FAB',6)+['#FF8FAB','#FFC24D','#FFF07A','#9AD884','#7AC8FF','#B8A0FF'].map((c,i)=>`<rect x="${2+i*3.6}" y="${2+i*3.6}" width="${236-i*7.2}" height="${196-i*7.2}" rx="${12-i}" fill="none" stroke="${c}" stroke-width="3.8"/>`).join('')],
 ['cloud',()=>bord('#BFE2FF',21)+ring(14,(x,y)=>cloudS(x-13,y-8,.23,1))],
 ['cookie',()=>bord('#F2C283',21)+ring(20,(x,y,i)=>`<circle cx="${x}" cy="${y}" r="${i%2?3:5}" fill="${['#7A4A2E','#FF8FAB','#FFF3D0','#7FC8FF'][i%4]}"/>`)],
 ['sea',()=>bord('#8FD8F0',21)+ring(16,(x,y,i)=>i%2?`<circle cx="${x}" cy="${y}" r="5" fill="#FFFFFF" fill-opacity=".5" stroke="#fff" stroke-width="1.6"/>`:`<path transform="translate(${x} ${y})" d="M-8 0 Q0 -8 7 0 L12 -5 V5 L7 0 Q0 8 -8 0Z" fill="${i%4?'#FF9F7A':'#FFD24D'}"/>`)]];
const SK=[
 ['heart',()=>heart(0,1,3.1,'#FF6F9C')+heart(-3,-1.5,1,'#FFC4D8')],['star',()=>starP(0,0,17,'#FFCF3A')+`<circle cx="-5" cy="0" r="1.8" fill="#5A3A2A"/><circle cx="5" cy="0" r="1.8" fill="#5A3A2A"/><path d="M-3 4 q3 3 6 0" stroke="#5A3A2A" stroke-width="1.6" fill="none" stroke-linecap="round"/>`],
 ['flower',()=>flower(0,0,19,'#FF9FC0')],['crown',()=>`<path d="M-17 10 L-19 -9 L-9 0 L0 -14 L9 0 L19 -9 L17 10Z" fill="#FFC93C"/><rect x="-17" y="8" width="34" height="6" rx="3" fill="#FFB02E"/><circle cy="-13" r="3.4" fill="#FF7FA6"/><circle cx="-18.6" cy="-9" r="2.8" fill="#7FC8FF"/><circle cx="18.6" cy="-9" r="2.8" fill="#7FC8FF"/>`],
 ['butter',()=>`<g transform="scale(1.15)">${butter('#A9C8FF','#FFD0E6')}</g>`],['rain',()=>['#FF8FAB','#FFC24D','#9AD884','#7AC8FF'].map((c,i)=>`<path d="M${-18+i*3.4} 9 A${18-i*3.4} ${18-i*3.4} 0 0 1 ${18-i*3.4} 9" stroke="${c}" stroke-width="3.6" fill="none"/>`).join('')+cloudS(-25,3,.17,1)+cloudS(6,3,.17,1)],
 ['note',()=>`<g transform="translate(-3 9) scale(1.7)">${note(0,0,'#8A6AE0')}</g>`],['balloon',()=>`<path d="M0 8 q-4 7 1 14" stroke="#fff" stroke-width="2" fill="none"/><ellipse cy="-6" rx="12" ry="15" fill="#FF7A9A"/><circle cx="-4" cy="-11" r="3" fill="#fff" opacity=".7"/>`],
 ['melon',()=>`<g transform="scale(1.5)">${FOOD.melon()}</g>`],['cloud',()=>cloudS(-19,-9,.33,1)+`<circle cx="-4" cy="0" r="1.5" fill="#5A5A8A"/><circle cx="4" cy="0" r="1.5" fill="#5A5A8A"/><path d="M-2 2.6 q2 2 4 0" stroke="#5A5A8A" stroke-width="1.3" fill="none" stroke-linecap="round"/>`]];
const frSVG=k=>{const f=FR.find(x=>x[0]===k)||FR[0];return f[1]()};const skSVG=k=>{const f=SK.find(x=>x[0]===k);return f?f[1]():''};
// 那一章的小章（照片右下角；圓章圖放進 SVG）
function badgeG(i,x,y,r){let ic=medal(i);try{const d=document.createElement('div');d.innerHTML=ic;const s=d.querySelector('svg');if(s){['class','style'].forEach(a=>s.removeAttribute(a));s.setAttribute('x',(-r*.72).toFixed(1));s.setAttribute('y',(-r*.72).toFixed(1));s.setAttribute('width',(r*1.44).toFixed(1));s.setAttribute('height',(r*1.44).toFixed(1));ic=new XMLSerializer().serializeToString(s)}else ic=''}catch(e){ic=''}
 return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#FFFDF4"/><circle r="${(r*.86).toFixed(1)}" fill="${wcol(i)[0]}" opacity=".45"/><circle r="${(r*.86).toFixed(1)}" fill="none" stroke="#FFC24D" stroke-width="${(r*.1).toFixed(1)}"/>${ic}</g>`}

/* ---------- 圖片工具 ---------- */
const imgOf=svg=>new Promise((res,rej)=>{const u=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const im=new Image();im.onload=()=>{res(im);setTimeout(()=>URL.revokeObjectURL(u),1500)};im.onerror=e=>{URL.revokeObjectURL(u);rej(e)};im.src=u});
const PW=480,PH=400;     // 剛拍好的照片（畫面上看）；存進相簿是 300×250

/* ---------- 相簿（m8_photo 的同一本） ---------- */
const akey=()=>{let id='c1';try{id=(window.KID&&KID.id)||'c1'}catch(e){}try{return __PH8.photoKeyOf(id)}catch(e){return 'pp4photo8'+(id==='c1'?'':'@'+id)}};
const isTrip=x=>/^c32_/.test(x.k);
/* 主對話 12/22：舊照片一張都不能因為旅行照片消失。動物園照片照原本最多 40 張，旅行照片另外最多 24 張，各換各的最舊的；
 * 同一本相簿、同一個存檔（刪小朋友時一起刪）。m8_photo 存照片時也走 window.__cam32cap／__cam32drop（patches/9zzh_d32.py）。
 * 裝置空間不夠時：先拿掉最舊的旅行照片；旅行照片都沒有了才照原本的做法。 */
const ZMAX=40,TMAX=24;
window.__cam32cap=a=>{let z=a.filter(x=>!isTrip(x)).length-ZMAX,t=a.filter(isTrip).length-TMAX;return a.filter(x=>isTrip(x)?t--<=0:z--<=0)};
window.__cam32drop=a=>{let n=a.filter(isTrip).length?5:0;if(!n)return a.slice(Math.min(5,a.length-1));return a.filter(x=>!(isTrip(x)&&n-->0))};
window.__cam32cnt=a=>{const t=a.filter(isTrip).length,z=a.length-t;return t?`動物園 ${z}／${ZMAX}　旅行 ${t}／${TMAX}`:`${z}／${ZMAX}`};
window.__cam32note=`動物園最多 ${ZMAX} 張，旅行最多 ${TMAX} 張，滿了各自換掉最舊的。`;
function albumAdd(list){let a=[];try{a=window.__PH8?__PH8.albumGet():[]}catch(e){}a=__cam32cap(a.concat(list));
 for(let q=0;q<9;q++){try{const v=JSON.stringify(a);window.__rawLS?__rawLS.set(akey(),v):localStorage.setItem(akey(),v);return true}catch(e){if(!a.some(isTrip))return false;a=__cam32drop(a)}}return false}
window.__cam32A={add:albumAdd,akey};

/* ====================================================================== 小小攝影師開始選單的卡片 ====================================================================== */
const CARD=()=>`<svg viewBox="0 0 150 84" aria-hidden="true"><rect x="2" y="4" width="146" height="76" rx="16" fill="#8FD8F0"/><path d="M14 58 Q10 30 40 28 Q58 12 84 24 Q118 18 128 44 Q140 66 108 70 Q60 78 14 58Z" fill="#A8E08A"/><path d="M14 58 Q10 30 40 28 Q58 12 84 24 Q118 18 128 44 Q140 66 108 70 Q60 78 14 58Z" fill="none" stroke="#FFF0C0" stroke-width="4"/><path d="M34 54 Q52 34 70 48 T112 42" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/><circle cx="34" cy="52" r="10" fill="#FFD24D"/><circle cx="112" cy="42" r="10" fill="#FF9FC0"/>${starP(34,52,5.4,'#FFFFFF')}${heart(112,42,1,'#FFFFFF')}<g transform="translate(74 44)"><rect x="-19" y="-13" width="38" height="28" rx="7" fill="#7A5CE0"/><rect x="-8" y="-19" width="16" height="9" rx="4" fill="#7A5CE0"/><circle cy="1" r="9.6" fill="#FFFFFF"/><circle cy="1" r="6.4" fill="#7FC8FF"/><circle cx="-2" cy="-1.4" r="2.2" fill="#fff"/><circle cx="14" cy="-7" r="2" fill="#FFE27A"/></g></svg>`;
let FR0='park';
function addCard(){try{if(S.screen!=='photo8'||!chs().length)return;const mc=document.querySelector('#ph8menu .ph8mc');if(!mc||mc.querySelector('.cam32card'))return;const c=mc.querySelector('.ph9cards')||mc.querySelector('#ph8diffs');if(!c)return;
 const b=document.createElement('button');b.type='button';b.className='cam32card';const n=chs().length,g=Object.keys(ST().s).length;b.innerHTML=`${CARD()}<span><b>去旅行拍照</b><small>旅行小章 ${g}／${n}</small></span>`;c.after(b);mc.classList.add('cm32h');
 b.onclick=()=>{snd('pop');S.from=S.from||'park';FR0=S.from;go('cam32')}}catch(e){console.log('cam32 card',e)}}
(function wrap(){let n=0;const tr=()=>{if(typeof SCREENS.photo8!=='function')return false;if(SCREENS.photo8.__cam32)return true;const _p=SCREENS.photo8;const f=function(){const r=_p.apply(this,arguments);setTimeout(addCard,0);setTimeout(addCard,350);return r};Object.keys(_p).forEach(k=>{f[k]=_p[k]});f.__cam32=1;SCREENS.photo8=f;return true};
 if(!tr()){const iv=setInterval(()=>{if(tr()||++n>80)clearInterval(iv)},250)}})();
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{cam32:'games'});X.gemDay=Object.assign(X.gemDay||{},{cam32:'photo8Day'})}catch(e){}

/* ====================================================================== 旅行地圖 ====================================================================== */
let tok=0,G=null;
const P5w=n=>n===5?[[11,58],[31,33],[50,60],[69,32],[89,57]]:Array.from({length:n},(_,j)=>{const r=Math.floor(j/5),c=j%5;const x=r%2?4-c:c;return [11+x*19.5,20.5+r*28.5+(x%2?-2.5:2.5)]});
const P5p=n=>n===5?[[27,20],[72,34],[28,50],[73,66],[32,82]]:Array.from({length:n},(_,j)=>{const r=Math.floor(j/3),c=j%3;const x=r%2?2-c:c;return [19+x*31,16+r*17+(x===1?2:-1)]});
const LAND=['#A8E08A','#FFD98A','#B8E8C0','#D8C8FF','#FFC4D0','#FFE29A','#A8E6C8','#C8E89A','#FFCFA0','#BFE0A0','#E6C8F4','#F8D0B8'];
// 島上的顏色：小湖、花田、草地（橢圓用 100×100 的格子，會跟著畫面拉寬）
const isle=s=>{const P=[['#8FD8F4','#FFC4DC','#C8EE9A'],['#B8E8A0','#FFE27A','#9ADCF4'],['#FFB8D0','#A8E4C8','#FFE9A0'],['#C8B8FF','#9ADCF4','#FFD0A8']][s%4];const q=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity=".75"/><ellipse cx="${x-rx*.2}" cy="${y-ry*.25}" rx="${rx*.55}" ry="${ry*.45}" fill="#fff" opacity=".28"/>`;
 const o=s%2?[[27,72,13,9],[73,74,15,10],[50,28,12,8],[14,34,6,6]]:[[30,78,16,8],[70,24,12,7],[80,76,10,8],[16,30,8,8]];return o.map(([x,y,rx,ry],j)=>q(x,y,rx,ry,P[j%3])).join('')};
// 每一季的小東西（樹、花、蘑菇、帳篷、小屋、風車）
const DECO=[`<rect x="17" y="30" width="6" height="18" rx="3" fill="#B8865A"/><circle cx="20" cy="19" r="16" fill="#6CC27A"/><circle cx="14" cy="13" r="5" fill="#fff" opacity=".3"/>`,`<rect x="17" y="30" width="6" height="18" rx="3" fill="#B8865A"/><circle cx="20" cy="19" r="16" fill="#FFA8C4"/><circle cx="14" cy="13" r="5" fill="#fff" opacity=".35"/>`,
 `<path d="M4 46 L20 14 L36 46Z" fill="#FF9F6A"/><path d="M14 46 L20 26 L26 46Z" fill="#FFF3D0"/><path d="M20 14 V6 l9 3.5 -9 3.5" fill="#7A5CE0"/>`,`<path d="M4 26 Q4 8 20 8 Q36 8 36 26Z" fill="#FF7A7A"/><circle cx="13" cy="18" r="3.4" fill="#fff"/><circle cx="26" cy="16" r="4" fill="#fff"/><path d="M13 26 H27 L25 46 H15Z" fill="#FFF3DC"/>`,
 `<rect x="8" y="24" width="24" height="22" rx="3" fill="#FFF3DC"/><path d="M3 26 L20 8 L37 26Z" fill="#6FA8F0"/><rect x="16" y="33" width="8" height="13" rx="3" fill="#FF9F6A"/>`,`<path d="M20 48 V24" stroke="#5FB86A" stroke-width="4" stroke-linecap="round"/><path d="M20 38 Q8 36 8 28 Q18 28 20 38Z" fill="#6CC27A"/>`+[0,72,144,216,288].map(a=>`<ellipse cx="20" cy="8" rx="6" ry="8" fill="#FFB02E" transform="rotate(${a} 20 17)"/>`).join('')+`<circle cx="20" cy="17" r="5" fill="#FFF3B0"/>`,
 `<path d="M2 46 L14 18 L22 32 L28 24 L38 46Z" fill="#9AA8E8"/><path d="M14 18 L9.5 28 L14 26 L18 28Z" fill="#fff"/>`];
SCREENS.cam32=function(){const my=++tok;const live=()=>my===tok&&S.screen==='cam32';const L=chs();const calm=RMQ();G=null;
 if(!L.length||!window.BIG31||!window.roundBody){setTimeout(()=>{try{go('photo8')}catch(e){}},0);return}
 const st=ST();const last=L[L.length-1];let first=false;if(!Object.keys(st.o).length){st.o[last+1]=1;first=true;sv()}
 const seas=[...new Set(L.map(seaOf))];let pg=seas.length-1;const opened=i=>!!st.o[i+1];
 if(SCREENS.cam32.at!=null&&seas.includes(SCREENS.cam32.at))pg=seas.indexOf(SCREENS.cam32.at);
 screen.innerHTML=`<div class="cm32${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="cm32b" type="button">回小小攝影師</button><h2 class="gtitle">旅行地圖</h2><span class="phsp"></span></div>
  <div class="cm32map" id="cm32m"></div></div>`;
 const back=()=>{tok++;try{hush()}catch(e){}SCREENS.cam32.at=null;S.from=FR0;go('photo8')};$('#cm32b').onclick=back;
 const box=$('#cm32m');
 function draw(){const s=seas[pg];SCREENS.cam32.at=s;const A=CHAPTERS.map((c,i)=>i).filter(i=>seaOf(i)===s);const R=box.getBoundingClientRect();const port=R.width<R.height*1.05;const P=(port?P5p:P5w)(A.length);
  const nS=L.filter(i=>st.s[i+1]).length;const col=LAND[(s-1)%LAND.length];
  const line=P.map((p,j)=>{if(!j)return `M${p[0]} ${p[1]}`;const q=P[j-1];const mx=(p[0]+q[0])/2;return port&&A.length===5?`C${q[0]} ${(p[1]+q[1])/2} ${p[0]} ${(p[1]+q[1])/2} ${p[0]} ${p[1]}`:`C${mx} ${q[1]} ${mx} ${p[1]} ${p[0]} ${p[1]}`}).join('');
  box.className='cm32map'+(port?' port':'')+(A.length>5?' many':'');
  const m5=window.MINI5&&MINI5.on()?(()=>{try{return MINI5.isle(Math.round(R.width)||900,Math.round(R.height)||500,s,col,P,line)}catch(e){console.log('isle5',e);return ''}})():'';
  box.innerHTML=`${m5||`<svg class="cm32sea" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cm32sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A8E4F8"/><stop offset="1" stop-color="#6FC4EC"/></linearGradient></defs><rect width="100" height="100" fill="url(#cm32sg)"/>
    <path d="M4 30 Q2 12 18 12 Q30 3 46 9 Q62 2 78 9 Q97 10 96 30 Q101 52 95 72 Q94 92 76 91 Q60 98 44 92 Q26 98 14 90 Q0 84 4 62 Q0 46 4 30Z" fill="#FFF3CF"/><path d="M6.5 32 Q5 15 19 15 Q31 6.5 46 12 Q62 5.5 77 12 Q94 13 93.5 31 Q98 52 92.5 71 Q91.5 88.5 75 88 Q60 94.5 44 89 Q27 94.5 15.5 87 Q3.5 81 6.5 62 Q3 46 6.5 32Z" fill="${col}"/>
    ${isle(s)}<path d="${line}" class="cm32ln"/></svg>`}
   <div class="cm32dec" aria-hidden="true"><i class="cm32cl a">${m5?MINI5.cloudP():`<svg viewBox="0 0 120 50">${cloudS(0,0,1,.95)}</svg>`}</i><i class="cm32cl b">${m5?MINI5.cloudP():`<svg viewBox="0 0 120 50">${cloudS(0,0,1,.85)}</svg>`}</i><i class="cm32bt">${m5?MINI5.boatP():`<svg viewBox="0 0 60 50"><path d="M6 32 H54 Q50 46 40 46 H20 Q10 46 6 32Z" fill="#FF8F6A"/><path d="M30 4 V30 H12 Q16 12 30 4Z" fill="#FFFFFF"/><path d="M33 8 V30 H48 Q46 16 33 8Z" fill="#FFE27A"/></svg>`}</i>${m5?'':(port?[[8,24],[88,46],[10,66],[52,82],[50,37],[90,12]]:[[6,22],[45,80],[53,87],[63,80],[86,18],[94,30],[50,15],[31,58],[90,86]]).map(([x,y],j)=>`<i class="cm32tr" style="left:${x}%;top:${y}%"><svg viewBox="0 0 40 50">${DECO[(j*3+s*2)%DECO.length]}</svg></i>`).join('')}</div>
   <div class="cm32top"><button class="cm32ar" id="cm32l" type="button" aria-label="上一頁"${pg?'':' disabled'}><svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b>第${CN[s]||s}季</b><button class="cm32ar" id="cm32r" type="button" aria-label="下一頁"${pg<seas.length-1?'':' disabled'}><svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
   <span class="cm32cnt"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#FFF3D0"/><circle cx="20" cy="20" r="14" fill="none" stroke="#FF8F6A" stroke-width="3" stroke-dasharray="5 3"/>${starP(20,20,8,'#FF8F6A')}</svg>旅行小章 ${nS}／${L.length}</span><span class="cm32big"><i>${BIG31.art()}</i>${BIG31.n()}</span>
   ${A.map((i,j)=>{const ok=doneCh(i)&&!!sceneFn(i),op=ok&&opened(i),c=wcol(i);const pos=`left:${P[j][0]}%;top:${P[j][1]}%;--c1:${c[0]};--c2:${c[1]}`;
     if(!ok)return `<span class="cm32sl" style="${pos}"><span class="cm32st no"><span class="cm32md"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M8 30 Q14 18 20 24 Q26 12 34 30Z" fill="#fff" opacity=".7"/></svg></span></span></span>`;
     return `<span class="cm32sl" style="${pos}"><button type="button" class="cm32st${op?' op':' lk'}${st.s[i+1]?' got':''}${op&&!st.v[i+1]?' nw':''}" data-c="${i}" aria-label="${esc(pname(i))}"><span class="cm32pc" data-k="${esc((CHAPTERS[i]||{}).bg)}"><img alt="" decoding="async"><span class="cm32md">${medal(i)}</span></span>${op?(st.s[i+1]?`<i class="cm32ink"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#FFF6E0"/><circle cx="20" cy="20" r="14.5" fill="none" stroke="#FF7A5A" stroke-width="3" stroke-dasharray="5 3"/>${starP(20,20,8.5,'#FF7A5A')}</svg></i>`:''):`<i class="cm32pr">${BIG31.art()}<em>×1</em></i>`}<b>${esc(pname(i))}</b></button></span>`}).join('')}`;
  // 風景小圖：跟窗外的縮圖同一份（__WIN9.ensure，畫過的存在裝置裡），一張一張換上；還沒好之前是大大的圓章
  (async()=>{const pp=pg;for(const b of $$('.cm32pc',box)){if(box.dataset.go)return;try{const u=await __WIN9.ensure('t',b.dataset.k);if(!live()||pg!==pp||!b.isConnected)return;if(u){const im=b.querySelector('img');im.src=u;try{await im.decode()}catch(e){}b.classList.add('on')}}catch(e){}await wt(10)}})();
  $('#cm32l').onclick=()=>{if(pg>0){pg--;snd('pop');draw()}};$('#cm32r').onclick=()=>{if(pg<seas.length-1){pg++;snd('pop');draw()}};
  $$('.cm32st[data-c]',box).forEach(b=>b.onclick=()=>{const i=+b.dataset.c;snd('pop');if(opened(i)){travel(i);return}
   const id='cam32_go';BIG31.SHOP[id]={id,cost:1,grp:'cam32',name:pname(i),hide:()=>true,need:CL.CAM32_need,ask:CL.CAM32_ask,yay:CL.CAM32_yay,
     art:()=>{const im=b.querySelector('.cm32pc.on img');const c=`--c1:${wcol(i)[0]};--c2:${wcol(i)[1]}`;return im?`<span class="cm32pc on cm32bp" style="${c}"><img src="${im.src}" alt=""><span class="cm32md">${medal(i)}</span></span>`:`<span class="cm32md cm32bp" style="${c}">${medal(i)}</span>`},owned:()=>!!st.o[i+1],give:()=>{st.o[i+1]=1;sv()}};
   BIG31.buy(id,{host:screen,onDone:()=>{if(!live())return;if(opened(i))travel(i);else draw()}})})}
 // 坐熱氣球出發（雲從兩邊蓋過來，場景在後面畫好）
 async function travel(i){if(!live()||box.dataset.go)return;box.dataset.go=1;try{hush()}catch(e){}ton(440,0,.12);ton(554,.12,.12);ton(660,.24,.2);
  const c=wcol(i);const f=document.createElement('div');f.className='cm32fly'+(calm?' calm':'');f.innerHTML=`<i class="l"><svg viewBox="0 0 300 600" preserveAspectRatio="none"><path d="M0 0 H200 Q260 40 220 90 Q290 130 230 190 Q300 240 236 300 Q300 350 226 410 Q290 470 220 520 Q250 580 190 600 H0Z" fill="#FFFFFF"/></svg></i><i class="r"><svg viewBox="0 0 300 600" preserveAspectRatio="none"><path d="M300 0 H100 Q40 40 80 90 Q10 130 70 190 Q0 240 64 300 Q0 350 74 410 Q10 470 80 520 Q50 580 110 600 H300Z" fill="#FFFFFF"/></svg></i>
   <div class="cm32bal"><svg viewBox="0 0 120 170" aria-hidden="true"><path d="M60 4 Q112 6 112 56 Q112 88 76 116 H44 Q8 88 8 56 Q8 6 60 4Z" fill="${c[0]}"/><path d="M60 4 Q82 20 82 60 Q82 92 68 116 H52 Q38 92 38 60 Q38 20 60 4Z" fill="#fff" opacity=".35"/><path d="M46 116 L50 134 M74 116 L70 134" stroke="#B8865A" stroke-width="3"/><rect x="44" y="132" width="32" height="24" rx="7" fill="#D89A5A"/><path d="M44 140 H76 M44 148 H76" stroke="#B8763A" stroke-width="2"/></svg><span class="cm32md" style="--c1:${c[0]};--c2:${c[1]}">${medal(i)}</span></div><b>${esc(pname(i))}</b>`;
  screen.appendChild(f);await wt(calm?200:760);if(!live()){f.remove();return}
  shoot(i,my,live,f)}
 window.__cam32={SAFE,isA,go:travel,G:()=>G,draw,CL,pool,face,caps,FR,SK,kindOf};
 draw();const rs=()=>{if(!live()){removeEventListener('resize',rs);return}if(!G&&box.isConnected){clearTimeout(rs.t);rs.t=setTimeout(()=>{if(live()&&!G&&box.isConnected)draw()},150)}};addEventListener('resize',rs);
 sayL(first?[CL.CAM32_free]:[CL.CAM32_map])};

/* ====================================================================== 拍照 ====================================================================== */
function plan(i){const st=ST(),lv=st.lv,la=st.l[i+1]||{};const P=pool(i);const old=la.f||[],oa=la.a||[];
 // 朋友：先挑上次沒出現的
 const L=shuf(P.filter(k=>!old.includes(k))).concat(shuf(P.filter(k=>old.includes(k))));if(L.length>4&&rnd(4)){const q=L.indexOf('star');if(q>=0)L.push(L.splice(q,1)[0])}const who=L.slice(0,4);
 // 躲起來的那位要有臉（看得到眼睛）
 let pk=who.findIndex(k=>face(k)&&!isA(k));if(pk<0)pk=who.findIndex(k=>face(k));const pkr=who.length>3&&pk>=0?who.splice(pk,1)[0]:null;
 const used=new Set();const F=who.slice(0,3).map(k=>{const c=shuf(caps(k).filter(a=>!used.has(a)));c.sort((a,b)=>oa.includes(a)-oa.includes(b));const a=c[0]||'wave';used.add(a);return {k,act:a}});
 // 任務三張
 const acts=shuf(F.map(f=>f.act));let Q=lv===0?acts.slice(0,3):lv===1?acts.slice(0,2).concat(pick(pkr?['two','peek']:['two'])):[acts[0]].concat(pkr?['peek']:[acts[1]],['two']);Q=Q.slice(0,3);if(lv>0)Q=[Q[0]].concat(shuf(Q.slice(1)));
 return {lv,F,pkr,Q}}
function spots(W,n){const p=pick([[.13,'p',.60,.86],[.13,.42,'p',.87],[.12,.36,.66,'p']]);const x=[];p.forEach((v,j)=>x.push(v==='p'?x[j-1]+205:W*v+rnd(40)-20));return x.slice(0,n+1)}
const BAGS=[['#A9C8FF','#6F9BE8'],['#FFC4D8','#FF8FB0'],['#C9EFC2','#7CC88A'],['#DCCBFF','#A98AE8']];
function shoot(i,my,live,fly){const calm=RMQ();const PL=plan(i);const kind=kindOf(i);const st=ST();
 try{const g=screen.querySelector('.cm32');if(g)g.remove()}catch(e){}
 const root=document.createElement('div');root.className='ph8 cm32p'+(calm?' calm':'');
 root.innerHTML=`<div class="phead"><button class="btn2 small p88back" id="cmb" type="button">回旅行地圖</button><h2 class="gtitle">${esc(pname(i))}</h2><span class="phsp"></span></div>
  <div class="ph8stage cm32sg" id="cmst"><div class="cmw" id="cmw"><div class="cmbg" id="cmbg"></div></div>
   <div class="ph8q" id="cmq"><span class="ph8kp cmqi" id="cmqi"></span><p id="cmqt"></p><button class="ph8rep" id="cmrep" type="button" aria-label="再聽一次"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9 H8 L13 5 V19 L8 15 H4Z" fill="currentColor"/><path d="M16 9 Q18.5 12 16 15 M18.5 6.5 Q22.5 12 18.5 17.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>
   <div class="ph8vf" id="cmvf"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><b class="ph8x"></b><span class="cmfl"></span><span class="ph8dev"></span></div>
   <button class="ph8arr l" id="cml" type="button" aria-label="往左看"><svg viewBox="0 0 24 24"><path d="M15 5 L8 12 L15 19" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="ph8arr r" id="cmr" type="button" aria-label="往右看"><svg viewBox="0 0 24 24"><path d="M9 5 L16 12 L9 19" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <p class="ph8tip" id="cmtip"></p></div>
  <div class="ph8bar"><div class="ph8strip" id="cmstrip">${'<i class="ph8slot"></i>'.repeat(3)}<i class="ph8slot cmall"><svg viewBox="0 0 60 50" aria-hidden="true"><circle cx="17" cy="22" r="8" fill="#FFC4D8"/><circle cx="43" cy="22" r="8" fill="#BFE0FF"/><circle cx="30" cy="18" r="9" fill="#FFE27A"/><path d="M4 46 Q6 32 17 32 Q24 32 26 38 Q30 28 36 36 Q40 32 44 32 Q54 33 56 46Z" fill="#fff" opacity=".7"/></svg></i><i class="ph8slot cmwow"><svg viewBox="0 0 60 50" aria-hidden="true">${starP(30,25,16,'#FFE27A')}</svg></i></div>
   <button class="ph8shut" id="cmshut" type="button" aria-label="按快門"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="14" width="36" height="25" rx="6" fill="#fff"/><rect x="16" y="8" width="16" height="9" rx="4" fill="#fff"/><circle cx="24" cy="26" r="9" fill="#E8508F"/><circle cx="24" cy="26" r="5.6" fill="#FFD0E2"/><circle cx="37" cy="19" r="2" fill="#FFB84D"/></svg></button></div>`;
 screen.insertBefore(root,fly||null);
 const stg=$('#cmst'),wEl=$('#cmw'),bgEl=$('#cmbg'),vf=$('#cmvf'),tip=$('#cmtip'),strip=$('#cmstrip'),shut=$('#cmshut');
 const VH=700,W=1480;const Z=SAFE[i+1]||{};
 let bgs='';try{bgs=sceneFn(i)(W,VH)}catch(e){console.log('cam32 scene',i,e)}
 bgEl.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${VH}" width="${W}" height="${VH}" preserveAspectRatio="xMidYMax slice"><rect width="${W}" height="${VH}" fill="#BFE6FF"/>${bgs}${frontSVG(Z.f)}</svg>`;
 // 朋友
 const xs=Z.x?Z.x.map(v=>v+rnd(17)-8):spots(W,PL.F.length);const yr=Z.y||(Z.f?[670,690]:null);const yOf=j=>yr?Math.round(j%2?yr[0]+rnd(5):yr[1]-rnd(5)):(j%2?614+rnd(14):644+rnd(18));const ord=shuf(xs.map((_,j)=>j));const FD=Object.keys(FOOD);
 const mk=(o,j)=>Object.assign({x:clamp(xs[ord[j]],130,W-130),y:yOf(j),z:(j%2?.94:1)*(isA(o.k)?1.28:1),food:pick(FD),bag:pick(BAGS),on:true},o);
 const F=PL.F.map((f,j)=>mk(f,j));if(PL.pkr)F.push(Object.assign(mk({k:PL.pkr,act:'peek',hide:HK[kind]},F.length),{y:yr?yr[1]:652,z:1}));
 const SVN='http://www.w3.org/2000/svg';
 const fr=document.createElementNS(SVN,'svg');fr.setAttribute('class','cmfr');fr.setAttribute('viewBox',`0 0 ${W} ${VH}`);fr.setAttribute('width',W);fr.setAttribute('height',VH);
 fr.innerHTML=`<g class="cmlife">${lifeSVG(kind,W)}</g><g class="cmev0"></g><g class="cmfs"></g><g class="cmev"></g>`;wEl.appendChild(fr);
 const fs=fr.querySelector('.cmfs'),ev0=fr.querySelector('.cmev0'),ev1=fr.querySelector('.cmev');
 const order=()=>F.map((f,j)=>j).sort((a,b)=>F[a].y-F[b].y);
 const paint=()=>{fs.innerHTML=order().map(j=>friendG(F[j],j,calm)).join('')};paint();
 const elF=j=>fs.querySelector(`.cmf[data-i="${j}"]`);
 const repaint=j=>{const e=elF(j);if(!e)return;const t=document.createElementNS(SVN,'g');t.innerHTML=friendG(F[j],j,calm);const n=t.firstElementChild;const q=n.querySelector('.cmIn');if(q)q.classList.remove('cmIn');e.replaceWith(n)};
 G={i,PL,F,W,qi:-1,q:null,miss:0,missT:0,hints:0,busy:true,shots:[],wow:null,ev:null,bg:null,done:false};
 /* --- 鏡頭 --- */
 const FW=360,FHH=300;let k=1,pan=0,vfx=0,vfy=0,fw=FW,fh=FHH,tipT=0;
 const later=(f,ms)=>setTimeout(()=>{if(live()&&root.isConnected)f()},ms);
 const maxPan=()=>Math.max(0,W*k-stg.clientWidth);
 const place=()=>{wEl.style.transform=`translateX(${(-pan).toFixed(1)}px) scale(${k.toFixed(4)})`;root.classList.toggle('cmnp',maxPan()<30);$('#cml').disabled=pan<4;$('#cmr').disabled=pan>maxPan()-4};
 const setPan=(p,sm)=>{pan=clamp(p,0,maxPan());wEl.style.transition=sm&&!calm?'transform .45s ease':'none';place()};
 const setVF=(x,y)=>{vfx=clamp(x,0,Math.max(0,stg.clientWidth-fw*k));vfy=clamp(y,0,Math.max(0,stg.clientHeight-fh*k));vf.style.left=vfx.toFixed(1)+'px';vf.style.top=vfy.toFixed(1)+'px'};
 const size=()=>{k=Math.max(stg.clientHeight/VH,stg.clientWidth/W);if(!G||G.q!=='all'){fw=Math.min(FW,stg.clientWidth/k*.9);fh=fw/1.2}vf.style.width=(fw*k).toFixed(1)+'px';vf.style.height=(fh*k).toFixed(1)+'px'};
 const offY=()=>stg.clientHeight-VH*k;   // 場景比畫面高的時候貼著地面
 const frame=()=>({x:(vfx+pan)/k,y:(vfy-offY())/k,w:fw,h:fh});
 const fit=()=>{const c=(pan+stg.clientWidth/2)/k,fx=(vfx+pan)/k,fy=(vfy-offY())/k;size();wEl.style.top=offY().toFixed(1)+'px';setPan(c*k-stg.clientWidth/2);setVF(fx*k-pan,fy*k+offY())};
 size();wEl.style.top=offY().toFixed(1)+'px';wEl.style.width=W+'px';wEl.style.height=VH+'px';
 setPan(F[0].x*k-stg.clientWidth/2);setVF(stg.clientWidth/2-fw*k/2,stg.clientHeight*.34);
 const onRs=()=>{if(!live()||!root.isConnected){removeEventListener('resize',onRs);return}clearTimeout(onRs.t);onRs.t=setTimeout(()=>{if(live()&&root.isConnected)fit()},120)};addEventListener('resize',onRs);
 const showTip=(t,ms)=>{tip.textContent=t;tip.classList.add('on');clearTimeout(tipT);tipT=setTimeout(()=>tip.classList.remove('on'),ms||2600)};
 const goTo=(wx,wy,sm)=>{const c=wx*k;if(c<pan+fw*k*.5||c>pan+stg.clientWidth-fw*k*.5)setPan(c-stg.clientWidth/2,1);if(sm){vf.classList.add('glide');later(()=>vf.classList.remove('glide'),360)}setVF(c-pan-fw*k/2,wy*k+offY()-fh*k/2)};
 const leave=()=>{clearInterval(T1);try{hush()}catch(e){}G=null;tok++;go('cam32')};$('#cmb').onclick=leave;
 $('#cml').onclick=()=>{snd('pop');setPan(pan-stg.clientWidth*.6,1)};$('#cmr').onclick=()=>{snd('pop');setPan(pan+stg.clientWidth*.6,1)};
 $('#cmrep').onclick=()=>{if(G&&G.qt){sayL([G.qt])}};
 /* --- 拖相機、拖背景、點朋友 --- */
 let drag=null,raf=0;const HDR=()=>stg.getBoundingClientRect();
 const edge=()=>{cancelAnimationFrame(raf);if(!drag||drag.kind!=='vf')return;const w=stg.clientWidth;let d=0;if(drag.mv&&vfx<=4&&drag.dx<0)d=-1;else if(drag.mv&&vfx>=w-fw*k-4&&drag.dx>0)d=1;if(d)setPan(pan+d*Math.max(5,w*.011));raf=requestAnimationFrame(edge)};
 stg.addEventListener('pointerdown',e=>{if(!G||G.busy===true||e.button>0||e.target.closest('button,.ph8q'))return;const r=HDR(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(e.target.closest('#cmvf')){drag={kind:'vf',id:e.pointerId,ox:x-vfx,oy:y-vfy,x0:x,y0:y,dx:0,lx:x,mv:0};vf.classList.add('drag');raf=requestAnimationFrame(edge)}else drag={kind:'bg',id:e.pointerId,p0:pan,x0:x,y0:y,mv:0};
  try{stg.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 stg.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const r=HDR(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-drag.x0,y-drag.y0)>8)drag.mv=1;
  if(drag.kind==='vf'){if(Math.abs(x-drag.lx)>1)drag.dx=x-drag.lx;drag.lx=x;if(drag.mv)setVF(x-drag.ox,y-drag.oy)}else if(drag.mv)setPan(drag.p0-(x-drag.x0))});
 // 點朋友一下，相機移到剛好看得到整個人的高度（跳跳跳的高一點，跳到最高也看得到頭）
 const aimY=j=>{const f=F[j];return f.y-(f.act==='peek'?122:(f.act==='jump'?136:108)*f.z)};
 const near=(cx,cy)=>{const r=HDR();const wx=(cx-r.left+pan)/k,wy=(cy-r.top-offY())/k;let b=-1,bd=120;F.forEach((f,j)=>{const d=Math.hypot(wx-f.x,(wy-(f.y-95))*.8);if(d<bd){bd=d;b=j}});return b};
 const poke=j=>{const f=F[j],e=elF(j);if(!e)return;e.classList.remove('cmhp');void e.getBoundingClientRect();e.classList.add('cmhp');[660,880,990].forEach((v,q)=>ton(v,q*.07,.09,'triangle',.06));later(()=>e.classList.remove('cmhp'),900);
  try{const s=document.createElement('i');s.className='cmhe';s.innerHTML=`<svg viewBox="-12 -12 24 24">${heart(0,0,1.6)}</svg>`;s.style.left=(f.x*k-pan)+'px';s.style.top=((f.y-190*(f.z||1))*k+offY())+'px';stg.appendChild(s);setTimeout(()=>s.remove(),1000)}catch(e){}};
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;cancelAnimationFrame(raf);vf.classList.remove('drag');if(d.mv||!G||G.q==='all')return;const j=near(e.clientX,e.clientY);
  if(j>=0){poke(j);goTo(F[j].x,aimY(j),1)}else{snd('pop');const r=HDR();const x=(e.clientX-r.left+pan)/k,y=(e.clientY-r.top-offY())/k;goTo(x,y,1)}};
 stg.addEventListener('pointerup',up);stg.addEventListener('pointercancel',()=>{drag=null;vf.classList.remove('drag')});
 /* --- 判斷相機裡有誰 --- */
 // 頭（頭頂到下巴）在畫面上的高度：跟著跳起來、探頭的動作算
 const headOf=j=>{const f=F[j],e=elF(j),k0=FS*(f.z||1),c=face(f.k);const ey=c?c.ey:38,my=c?c.my:50;const m=e&&e.querySelector(f.act==='peek'?'.cmPk':'.cmJ'),off=m?ty(m):0;return [f.y+(Math.max(3,ey-22)-96+off)*k0,f.y+(my+3-96+off)*k0]};
 // 算拍到：身體中間和整個頭都要在框裡（只拍到身體、沒有頭不算；帽子尖尖、耳朵尖可以超出一點點）
 const inF=(f,q)=>{const x=f.x,y=f.y-(f.act==='peek'?125:104)*(f.z||1);if(!(x>=q.x+24&&x<=q.x+q.w-24&&y>=q.y+14&&y<=q.y+q.h-14))return false;const h=headOf(F.indexOf(f));return h[0]>=q.y-12&&h[1]<=q.y+q.h-4};
 const ty=e=>{try{const t=getComputedStyle(e).transform;if(!t||t==='none')return 0;return new DOMMatrix(t).f}catch(x){return 0}};
 const peekUp=j=>{const e=elF(j),p=e&&e.querySelector('.cmPk');return !!p&&ty(p)<24};
 const doing=j=>{const f=F[j];return f.act==='peek'?peekUp(j):f.on};
 function look(q){const R={who:[],q:false,late:false,wow:false,spot:false};F.forEach((f,j)=>{if(f.act==='peek'&&G.q==='peek'&&!peekUp(j)&&f.x>=q.x+10&&f.x<=q.x+q.w-10&&f.y-60>=q.y&&f.y-60<=q.y+q.h)R.spot=true;if(!inF(f,q))return;if(f.act==='peek'){if(peekUp(j)){R.who.push(j);R.wow=true}return}R.who.push(j)});
  if(G.q==='all')R.q=true;else if(G.q==='two')R.q=R.who.length>=2;else if(G.q==='peek')R.q=R.who.some(j=>F[j].act==='peek');else{const m=R.who.filter(j=>F[j].act===G.q);R.q=m.some(doing);R.late=!R.q&&m.length>0}
  if(G.ev){const V=vf.getBoundingClientRect();if([...fr.querySelectorAll('.cmhit')].some(h=>{const b=h.getBoundingClientRect();const x=b.left+b.width/2,y=b.top+b.height/2;if(b.width>V.width*1.6)return b.left<V.right&&b.right>V.left&&b.top<V.bottom-V.height*.3&&b.bottom>V.top;return x>V.left&&x<V.right&&y>V.top&&y<V.bottom}))R.wow=true}
  return R}
 /* --- 拍下來：背景先畫成一張圖，再把朋友那層照現在的樣子疊上去 --- */
 const Q0=PW/FW;
 const mkBg=async()=>{if(!G||G.bg)return;const me=G;try{const s=new XMLSerializer().serializeToString(bgEl.firstElementChild);const im=await imgOf(s);const c=document.createElement('canvas');c.width=Math.round(W*Q0);c.height=Math.round(VH*Q0);c.getContext('2d').drawImage(im,0,0,c.width,c.height);me.bg=c}catch(e){console.log('cam32 bg',e)}};
 G.bgp=wt(500).then(()=>live()?mkBg():0);
 function layer(q){const c=fr.cloneNode(true);const A=fr.querySelectorAll('.cman'),B=c.querySelectorAll('.cman');A.forEach((a,j)=>{const b=B[j];if(!b)return;const s=getComputedStyle(a);if(s.transform&&s.transform!=='none')b.setAttribute('transform',s.transform);if(+s.opacity<1)b.setAttribute('opacity',s.opacity);b.removeAttribute('style')});
  // 揮手的朋友一定拍到揮手那一格；主角的眼皮這類用 CSS 藏起來的東西，照現在的樣子
  c.querySelectorAll('.cmPA').forEach(x=>x.setAttribute('opacity','0'));c.querySelectorAll('.cmPB').forEach(x=>x.setAttribute('opacity','1'));
  {const a=fr.querySelectorAll('.cmhero [class]'),d=c.querySelectorAll('.cmhero [class]');a.forEach((x,j)=>{const s=getComputedStyle(x),y=d[j];if(!y)return;if(s.display==='none'||s.visibility==='hidden')y.setAttribute('display','none');else if(+s.opacity<1&&!x.closest('.blink'))y.setAttribute('opacity',s.opacity)})}
  c.querySelectorAll('.cmgl').forEach(x=>x.remove());c.querySelectorAll('.blink').forEach(x=>{x.removeAttribute('class');x.removeAttribute('style')});
  c.setAttribute('viewBox',`${q.x.toFixed(1)} ${q.y.toFixed(1)} ${q.w} ${q.h}`);c.setAttribute('width',PW);c.setAttribute('height',PH);c.setAttribute('preserveAspectRatio','xMidYMid slice');return new XMLSerializer().serializeToString(c)}
 async function photo(q){const s=layer(q);await race(G.bgp||Promise.resolve(),2500);const c=document.createElement('canvas');c.width=PW;c.height=PH;const x=c.getContext('2d');x.fillStyle='#BFE6FF';x.fillRect(0,0,PW,PH);
  if(G&&G.bg)x.drawImage(G.bg,q.x*Q0,q.y*Q0,q.w*Q0,q.h*Q0,0,0,PW,PH);const im=await imgOf(s);x.drawImage(im,0,0,PW,PH);return c.toDataURL('image/jpeg',.8)}
 // 旅行小章蓋在哪一個角落（照片單位 240×200）：按快門那一刻看朋友、主角站在哪裡，挑沒有人的角落（先看上面兩個角）
 function corner(q){const u=240/q.w*.86,B=[];const add=(x,y,hw,h)=>B.push([16.8+(x-hw-q.x)*u,14+(y-h-q.y)*u,16.8+(x+hw-q.x)*u,14+(y+8-q.y)*u]);   // 照片在相框裡面縮成 0.86
  F.forEach(f=>{const k0=FS*(f.z||1);add(f.x,f.y,(f.act==='peek'?64:f.act==='all'?46:42)*k0,(f.act==='jump'?142:f.act==='sleep'?104:106)*k0)});
  if(G.hero)add(G.hero.x,G.hero.y,62*G.hero.k,292*G.hero.k);let b=null,bs=1e9;[[215,25],[25,25],[25,175],[215,175]].forEach(c=>{const a=B.reduce((t,r)=>t+Math.max(0,Math.min(c[0]+23,r[2])-Math.max(c[0]-23,r[0]))*Math.max(0,Math.min(c[1]+23,r[3])-Math.max(c[1]-23,r[1])),0);if(a<bs-1){bs=a;b=c}});return b}
 /* --- 任務 --- */
 const QI={wave:()=>`<path d="M20 34 V16 M20 22 L13 18 M20 22 L28 14" stroke="#FF9F5A" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M33 10 q5 4 4 10 M8 10 q-4 5 -3 10" stroke="#7AC8FF" stroke-width="3" fill="none" stroke-linecap="round"/>`,jump:()=>`<path d="M20 34 V12 M11 20 L20 10 L29 20" stroke="#5AB86A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 37 H32" stroke="#C8B8E8" stroke-width="3" stroke-linecap="round"/>`,eat:()=>`<g transform="translate(20 20) scale(1.3)">${FOOD.apple()}</g>`,sleep:()=>zz(14,26,2.2)+zz(28,14,1.5),dance:()=>`<g transform="translate(16 31) scale(1.7)">${note(0,0,'#E070B8')}</g>`,bub:()=>`<circle cx="15" cy="24" r="10" fill="#D8F4FF" stroke="#7AC8FF" stroke-width="3"/><circle cx="30" cy="12" r="6" fill="#D8F4FF" stroke="#7AC8FF" stroke-width="3"/>`,
  two:()=>`<circle cx="13" cy="21" r="10" fill="#FFB0D0"/><circle cx="28" cy="21" r="10" fill="#9AD0FF"/>${[10,16,25,31].map(x=>`<circle cx="${x}" cy="20" r="1.7" fill="#4A3A5C"/>`).join('')}`,peek:()=>`<circle cx="20" cy="16" r="10" fill="#FFD9A0"/><circle cx="16.5" cy="14" r="1.7" fill="#4A3A5C"/><circle cx="23.5" cy="14" r="1.7" fill="#4A3A5C"/><path d="M2 37 Q2 22 12 24 Q20 16 28 24 Q38 22 38 37Z" fill="#6CC27A"/>`,all:()=>starP(20,20,14,'#FFC93C')};
 const ensureAct=q=>{if(['two','peek','all'].includes(q))return;if(F.some(f=>f.act===q))return;const c=F.map((f,j)=>j).filter(j=>F[j].act!=='peek'&&caps(F[j].k).includes(q)&&j!==G.lastJ);const j=c.length?pick(c):0;F[j].act=q;F[j].on=true;repaint(j)};
 function next(){if(!live()||!G)return;G.qi++;G.miss=0;fs.querySelectorAll('.glow').forEach(x=>x.classList.remove('glow'));vf.classList.remove('dev');
  if(G.qi>=PL.Q.length){group();return}
  G.q=PL.Q[G.qi];ensureAct(G.q);G.qt=CL['CAM32_q_'+G.q];$('#cmqt').textContent=G.qt;$('#cmqi').innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">${QI[G.q]()}</svg>`;const q=$('#cmq');q.classList.remove('in');void q.offsetWidth;q.classList.add('in');
  [...strip.children].forEach((c,j)=>c.classList.toggle('now',j===G.qi));G.busy=false;G.t0=Date.now();sayL(G.qi===0?[pname(i),G.qt]:[G.qt])}
 // 「兩個朋友一起」要提示的是站得最近的那一對
 const targets=()=>{if(!G||G.q==='all')return [];if(G.q!=='two')return F.map((f,j)=>j).filter(j=>F[j].act===G.q);const a=F.map((f,j)=>j).sort((p,q)=>F[p].x-F[q].x);let b=null,d=1e9;for(let j=1;j<a.length;j++){const g=F[a[j]].x-F[a[j-1]].x;if(g<d){d=g;b=[a[j-1],a[j]]}}return b||[]};
 function hint(spk){const t=targets();if(!t.length)return;G.hints++;t.forEach(j=>{const e=elF(j);if(e)e.classList.add('glow')});const x=t.reduce((a,j)=>a+F[j].x,0)/t.length;if(x*k<pan+60||x*k>pan+stg.clientWidth-60)setPan(x*k-stg.clientWidth/2,1);if(spk)sayL([OLD.glow])}
 // 每 0.5 秒：動一下停一下（難度 2）、久沒拍到就發光、突然的小驚喜
 let tk=0;const evs=shuf(['balloon','rainbow','ducks','butter','plane','pass']).filter(e=>!(e==='rainbow'&&kind==='in')&&!(e==='ducks'&&!hasB('duck'))&&!(Z.nw&&(e==='ducks'||e==='pass')));let evN=0,evAt=4+rnd(4);
 function startEv(force){const e=force||evs[evN++%evs.length];let kk='';if(e==='pass'){const o=pool(i).filter(k2=>!F.some(f=>f.k===k2));if(!o.length)return;kk=pick(o)}const r=EV[e](W,kk,Z.f?696:0);const h=e==='rainbow'?ev0:ev1;h.innerHTML=r.h;G.ev=e;[784,988,1175].forEach((v,q)=>ton(v,q*.09,.14,'sine',.05));const me=G;later(()=>{if(G!==me)return;h.innerHTML='';G.ev=null},r.d*1000)}
 const T1=setInterval(()=>{if(!live()||!root.isConnected||!G){clearInterval(T1);return}if(document.hidden)return;tk+=.5;if(G.done)return;
  if(PL.lv>=2)F.forEach((f,j)=>{if(f.act==='peek'||f.act==='all'||G.busy===true)return;const on=((tk+j*2.3)%7)<4.6;if(on!==f.on){f.on=on;const e=elF(j);if(e){const a=f.act;if(!on){f.act='idle';repaint(j);f.act=a}else repaint(j)}}});
  if(tk>=evAt&&!G.ev&&G.q!=='all'){evAt=tk+22+rnd(8);if(!calm||evN<1)startEv()}
  if(!G.busy&&G.q&&G.q!=='all'&&Date.now()-G.t0>(PL.lv?15000:11000)){G.t0=Date.now()+6000;hint(false)}},500);
 /* --- 快門 --- */
 shut.onclick=()=>snap();
 async function snap(){if(!G||G.busy||!G.q)return;const me=G;G.busy=true;try{hush()}catch(e){}
  if(G.q==='all'&&!calm){const w=(G.ga||0)+950-Date.now();if(w>0){await wt(w);if(!live()||G!==me)return}}
  ton(1800,0,.03,'square',.05);ton(900,.06,.05,'square',.05);
  const q=frame(),R=look(q),bc=corner(q);vf.classList.remove('snap');void vf.offsetWidth;vf.classList.add('snap');const pr=photo(q).catch(e=>{console.log('cam32 snap',e);return ''});
  if(G.q==='all'){const u=await Promise.all([pr,wt(300)]).then(r=>r[0]);if(!live()||G!==me)return;return groupDone(u,bc)}
  await wt(calm?60:160);if(!live()||G!==me)return;
  if(R.q){const j=G.q==='two'?R.who[0]:(R.who.find(x=>F[x].act===me.q)??R.who[0]);const u=await race(pr,2600);if(!live()||G!==me)return;
   G.shots.push({d:u||'',q:G.q,wow:R.wow&&G.q!=='peek',bc});if(u){vf.querySelector('.ph8dev').style.backgroundImage=`url("${u}")`;vf.classList.add('dev')}
   snd('right');const sl=strip.children[G.qi];if(sl){sl.innerHTML=u?`<img src="${u}" alt="">`:'';sl.classList.add('on')}try{if(!calm)burstEl(sl||vf,14)}catch(e){}
   R.who.slice(0,2).forEach(x=>{if(F[x].act!=='peek')poke(x)});G.lastJ=j;const bonus=R.wow;
   const line=G.q==='peek'||bonus?CL.CAM32_wow:pick([OLD.got,OLD.got2]);showTip(line);
   await Promise.all([race(sayL([line]),1900),wt(calm?900:1000)]);if(!live()||G!==me)return;
   // 拍好的朋友換一個動作
   if(PL.lv<2&&F[j]&&F[j].act!=='peek'){const rest=PL.Q.slice(G.qi+1);const c=caps(F[j].k).filter(a=>a!==F[j].act&&!F.some(f=>f.act===a));if(c.length&&!rest.includes(F[j].act)){F[j].act=pick(c);repaint(j)}}
   next();return}
  // 不是任務的照片：沒有錯，說一句可愛的話；有驚喜就另外收一張
  let line='';if(R.wow&&!G.wow){const u=await race(pr,2200);if(!live()||G!==me)return;if(u){wowSlot(u,bc);line=CL.CAM32_wow;snd('gem')}}
  const bon=!!line;if(!line&&R.spot){line=CL.CAM32_q_peek}else if(!line){G.miss++;G.missT++;line=R.late?CL.CAM32_wait:R.who.length?CL.CAM32_other:CL.CAM32_aim;if(R.who.length)poke(R.who[0])}
  showTip(line,3000);G.busy=false;G.t0=Date.now();if(!bon&&G.miss>=2){hint(false);sayL([line,OLD.glow])}else sayL([line])}
 function wowSlot(u,bc){if(!u||!G)return;G.wow={d:u,q:'wow',bc};const s=strip.querySelector('.cmwow');if(s){s.innerHTML=`<img src="${u}" alt="">`;s.classList.add('on');try{if(!RMQ())burstEl(s,12)}catch(e){}}}
 /* --- 最後一張：大家和她一起合照 --- */
 function group(){G.q='all';G.ga=Date.now();fs.classList.add('cmgrp');G.qt=CL.CAM32_all;ev0.innerHTML='';ev1.innerHTML='';G.ev=null;$('#cmqt').textContent=G.qt;$('#cmqi').innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">${QI.all()}</svg>`;[...strip.children].forEach((c,j)=>c.classList.toggle('now',j===3));
  fw=Math.min(640,(stg.clientWidth/k)*.94,(stg.clientHeight/k)*.92*1.2);fh=fw/1.2;const cx=clamp(Z.g||(pan+stg.clientWidth/2)/k,fw/2+10,W-fw/2-10);const GY=Z.f?680:Math.max(654,yr?yr[1]:0);
  const gz=Math.min(1,fw/620);const od=F.map((f,j)=>j).sort((p,q)=>isA(F[q].k)-isA(F[p].k));const bkS=od.slice(0,Math.max(0,F.length-2)),ftS=od.slice(-2);
  bkS.forEach((j,n)=>{const f=F[j],A=isA(f.k);f.x=cx+(n%2?1:-1)*(A?118:102)*gz;f.y=GY-(Z.f?(A?24:30):(A?44:58))*gz;f.z=(A?1.5:.88)*gz});ftS.forEach((j,n)=>{const f=F[j],A=isA(f.k);f.x=cx+(n%2?1:-1)*(A?204:188)*gz;f.y=GY;f.z=(A?1.42:.92)*gz});F.forEach(f=>{f.act='all';f.on=true});
  let hero='';try{hero=princess(Object.assign({},S.look,{pet:''}))}catch(e){}const m=String(hero).match(/^\s*<svg\b[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/);
  const H=m?`<g class="cmhero"><ellipse cx="${cx.toFixed(0)}" cy="${GY+8}" rx="${(62*gz).toFixed(0)}" ry="${(9*gz).toFixed(0)}" fill="#3A2A5A" opacity=".15"/><svg x="${(cx-104*gz).toFixed(0)}" y="${(GY+10-298*gz).toFixed(0)}" width="${(208*gz).toFixed(0)}" height="${(298*gz).toFixed(0)}" viewBox="${m[1]}">${m[2]}</svg></g>`:'';
  G.hero=m?{x:cx,y:GY+10,k:gz}:null;const bk=bkS.map(j=>friendG(F[j],j,calm)),ft=ftS.map(j=>friendG(F[j],j,calm));fs.innerHTML=bk.join('')+H+ft.join('');
  size();setPan(cx*k-stg.clientWidth/2,1);vf.classList.add('glide');setVF(cx*k-pan-fw*k/2,(Math.min(700,GY+20)-fh)*k+offY());later(()=>vf.classList.remove('glide'),400);shut.classList.add('cmgo');[523,659,784].forEach((v,q)=>ton(v,q*.1,.16));
  G.busy=false;G.t0=Date.now();sayL([G.qt])}
 async function groupDone(u,bc){const me=G;G.done=true;shut.classList.remove('cmgo');G.shots.push({d:u||'',q:'all',bc});if(G.wow)G.shots.push(G.wow);if(u){vf.querySelector('.ph8dev').style.backgroundImage=`url("${u}")`;vf.classList.add('dev')}const s=strip.children[3];if(s&&u){s.innerHTML=`<img src="${u}" alt="">`;s.classList.add('on')}
  snd('right');try{if(!calm)confetti()}catch(e){}F.forEach((f,j)=>later(()=>poke(j),j*110));showTip(OLD.great);await Promise.all([race(sayL([OLD.great]),2400),wt(1200)]);if(!live()||G!==me)return;clearInterval(T1);
  decorate(i,me,live,{leave,again:()=>{G=null;root.remove();shoot(i,my,live,null)}})}
 G.dbg={Z,headOf,F,aim:t=>{const x=t.reduce((a,j)=>a+F[j].x,0)/t.length;goTo(x,Math.min(...t.map(aimY)))},goTo,snap,frame,look,hint,targets,elF,startEv,next,PL};
 // 出場：雲打開、朋友走進來，馬上出第一題
 st.v[i+1]=(st.v[i+1]||0)+1;st.l[i+1]={f:F.map(f=>f.k),a:PL.F.map(f=>f.act)};sv();
 if(fly){fly.classList.add('open');setTimeout(()=>fly.remove(),calm?60:700)}
 later(next,fly&&!calm?260:60)}

/* ====================================================================== 打扮照片 → 放進相簿 → 蓋章 ====================================================================== */
function decorate(i,g,live,nav){const SH=g.shots.filter(s=>s.d);if(!SH.length){nav.leave();return}const rf=shuf(FR.map(f=>f[0]));SH.forEach((s,j)=>{s.fr=rf[j%rf.length];s.st=[]});let cur=SH.findIndex(s=>s.q==='all');if(cur<0)cur=0;
 const ov=overlay(screen,`<div class="card cm32deco" role="dialog" aria-label="打扮照片"><div class="cmdl"><div class="cmbig" id="cmbig"><img alt=""><svg viewBox="0 0 240 200" class="cmov"><g class="cmofr"></g><g class="cmobd"></g><g class="cmost"></g></svg></div><div class="cmths">${SH.map((s,j)=>`<button type="button" class="cmth" data-j="${j}"><img src="${s.d}" alt=""><svg viewBox="0 0 240 200"></svg></button>`).join('')}</div></div>
  <div class="cmdr"><h3>相框</h3><div class="cmpl f">${FR.map(f=>`<button type="button" class="cmfrb" data-k="${f[0]}" aria-label="相框"><svg viewBox="0 0 240 200" aria-hidden="true"><rect width="240" height="200" rx="9" fill="#DFF3FF"/><path d="M0 150 Q60 110 120 146 Q180 108 240 150 V200 H0Z" fill="#B6E39A"/>${f[1]()}</svg></button>`).join('')}</div>
  <h3>貼紙</h3><div class="cmpl s">${SK.map(f=>`<button type="button" class="cmskb" data-k="${f[0]}" aria-label="貼紙"><svg viewBox="-24 -24 48 48" aria-hidden="true">${f[1]()}</svg></button>`).join('')}</div>
  <button class="btn cmok" type="button">放進相簿</button></div></div>`);ov.classList.add('cm32ov');
 const big=$('#cmbig',ov),im=big.querySelector('img'),sv0=big.querySelector('.cmov');const bdOf=s=>{const c=s.bc||[215,25];return badgeG(i,c[0],c[1],19)};
 const stk=s=>s.st.map((t,j)=>`<g class="cmsk" data-j="${j}" transform="translate(${t.x.toFixed(1)} ${t.y.toFixed(1)}) rotate(${t.r})"><circle r="24" fill="#fff" opacity="0"/>${skSVG(t.k)}</g>`).join('');
 const th=j=>{const b=ov.querySelector(`.cmth[data-j="${j}"] svg`);if(b)b.innerHTML=frSVG(SH[j].fr)+bdOf(SH[j])+stk(SH[j])};
 const show=()=>{const s=SH[cur];im.src=s.d;sv0.querySelector('.cmofr').innerHTML=frSVG(s.fr);sv0.querySelector('.cmobd').innerHTML=bdOf(s);sv0.querySelector('.cmost').innerHTML=stk(s);$$('.cmth',ov).forEach((b,j)=>b.classList.toggle('sel',j===cur));$$('.cmfrb',ov).forEach(b=>b.classList.toggle('sel',b.dataset.k===s.fr));th(cur)};
 SH.forEach((s,j)=>th(j));show();
 $$('.cmth',ov).forEach(b=>b.onclick=()=>{cur=+b.dataset.j;snd('pop');show()});
 $$('.cmfrb',ov).forEach(b=>b.onclick=()=>{SH[cur].fr=b.dataset.k;ton(700,0,.08);ton(930,.07,.1);show()});
 const SP=[[42,42],[198,44],[42,158],[120,34],[150,166],[88,164]];
 $$('.cmskb',ov).forEach(b=>b.onclick=()=>{const s=SH[cur];if(s.st.length>=6)s.st.shift();const c=s.bc||[215,25],Q=SP.filter(p=>Math.hypot(p[0]-c[0],p[1]-c[1])>46);const p=Q[(s.sn=(s.sn||0)+1)%Q.length];s.st.push({k:b.dataset.k,x:p[0]+rnd(14)-7,y:p[1]+rnd(12)-6,r:rnd(25)-12});ton(520+s.st.length*70,0,.07);ton(1040,.06,.09);show();const n=sv0.querySelector('.cmsk:last-child');if(n)n.classList.add('new')});
 // 貼紙可以拖；點一下拿掉
 let dr=null;const pt=e=>{const r=sv0.getBoundingClientRect();return [(e.clientX-r.left)/r.width*240,(e.clientY-r.top)/r.height*200]};
 sv0.addEventListener('pointerdown',e=>{const g0=e.target.closest('.cmsk');if(!g0)return;const [x,y]=pt(e);const t=SH[cur].st[+g0.dataset.j];if(!t)return;dr={t,g:g0,ox:x-t.x,oy:y-t.y,x,y,mv:0,id:e.pointerId};try{sv0.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 sv0.addEventListener('pointermove',e=>{if(!dr||e.pointerId!==dr.id)return;const [x,y]=pt(e);if(Math.hypot(x-dr.x,y-dr.y)>3)dr.mv=1;if(!dr.mv)return;dr.t.x=clamp(x-dr.ox,14,226);dr.t.y=clamp(y-dr.oy,14,186);dr.g.setAttribute('transform',`translate(${dr.t.x.toFixed(1)} ${dr.t.y.toFixed(1)}) rotate(${dr.t.r})`)});
 const de=()=>{if(!dr)return;const d=dr;dr=null;if(!d.mv){const a=SH[cur].st;a.splice(a.indexOf(d.t),1);snd('pop');show()}else{ton(620,0,.08);th(cur)}};sv0.addEventListener('pointerup',de);sv0.addEventListener('pointercancel',de);
 sayL([CL.CAM32_deco]);let busy=false;
 $('.cmok',ov).onclick=async()=>{if(busy)return;busy=true;snd('pop');$('.cmok',ov).disabled=true;const out=[];
  for(const s of SH){try{const c=document.createElement('canvas');c.width=300;c.height=250;const x=c.getContext('2d');const p=new Image();await new Promise((r,e)=>{p.onload=r;p.onerror=e;p.src=s.d});x.fillStyle='#FFFFFF';x.fillRect(0,0,300,250);x.drawImage(p,21,17.5,258,215);const f=await imgOf(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 240 200" width="600" height="500">${frSVG(s.fr)}${bdOf(s)}${stk(s)}</svg>`);x.drawImage(f,0,0,300,250);s.b=c.toDataURL('image/jpeg',.72);out.push({t:Date.now()+out.length,k:'c32_'+(i+1),q:'trip_'+s.q,d:s.b})}catch(e){console.log('cam32 bake',e)}}
  albumAdd(out);if(!live())return;ov.remove();finish(i,g,SH,live,nav)}}
function finish(i,g,SH,live,nav){const st=ST();const nw=!st.s[i+1];st.s[i+1]=1;if(!g.missT&&!g.hints)st.lv=Math.min(2,st.lv+1);else if(g.missT>=5)st.lv=Math.max(0,st.lv-1);sv();
 try{if(window.KEEP29)KEEP29.add('cam32','c'+(i+1),{name:pname(i)+'的旅行小章',svg:`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${badgeG(i,50,50,44)}<circle cx="50" cy="50" r="47" fill="none" stroke="#FF8F6A" stroke-width="3.5" stroke-dasharray="8 5"/></svg>`})}catch(e){}
 let gm=0;try{gm=(window.__P5&&__P5.gems)?__P5.gems('photo8Day'):0}catch(e){}const calm=RMQ();const nS=chs().filter(c=>st.s[c+1]).length,nA=chs().length;
 const who=g.F.slice(0,3).map(f=>f.k);const fig=(k,j)=>`<span class="cmwv" style="--dl:${(-j*.35).toFixed(2)}s"><svg viewBox="0 0 100 100"><g class="cmPA">${inner(k,'stand')}</g><g class="cmPB">${inner(k,'wave')}</g></svg></span>`;
 const ov=overlay(screen,`<div class="card ph8end cm32end${calm?' calm':''}" role="dialog" aria-label="旅行照片"><div class="ph8book"><h2>${esc(pname(i))}</h2><div class="ph8pics">${SH.map((s,j)=>`<span class="ph8pol" style="--dl:${(j*.12).toFixed(2)}s;--rt:${[-4,3,-2,4,-3][j%5]}deg"><img src="${s.b||s.d}" alt=""></span>`).join('')}</div>
   <p class="ph8gem">${gm&&typeof gem==='function'?gem('#7FD8FF')+`<span>＋${gm}</span>　`:''}旅行小章 ${nS}／${nA}</p><i class="cmstp${nw?' go':''}"><svg viewBox="0 0 100 100">${badgeG(i,50,50,44)}<circle cx="50" cy="50" r="47" fill="none" stroke="#FF8F6A" stroke-width="3.5" stroke-dasharray="8 5"/></svg></i></div>
  <div class="cmwvs">${who.map(fig).join('')}</div><div class="row"><button class="btn2" id="cmmap" type="button">去別的地方</button><button class="btn2" id="cmalb" type="button">看相簿</button><button class="btn" id="cmagain" type="button">再玩一次</button></div></div>`);ov.classList.add('ph8ov');
 $('#cmmap',ov).onclick=()=>{snd('pop');ov.remove();nav.leave()};
 $('#cmagain',ov).onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();nav.again()};
 $('#cmalb',ov).onclick=()=>{snd('pop');try{hush()}catch(e){}ov.remove();G=null;tok++;S.from=FR0;go('photo8');setTimeout(()=>{const b=document.getElementById('ph8alb');if(b&&S.screen==='photo8')b.click()},450)};
 if(nw)setTimeout(()=>{if(live()){ton(240,0,.12,'square',.05);snd('gem')}},700);
 sayL([nw?CL.CAM32_stamp:'',CL.CAM32_end,gm>=3?OLD.gem3:gm?OLD.gem1:''])}

/* ---------- 樣式 ---------- */
const css=document.createElement('style');css.id='n32j5-photo';css.textContent=`
.ph8ov .card.ph8all .ph8grid{width:100%}
.ph8ov .card.ph8all h2,.ph8ov .card.ph8big h2{color:#4A2F8A!important;text-shadow:none!important;background:none;-webkit-text-fill-color:currentColor}
.cam32card{display:flex;align-items:center;justify-content:center;gap:14px;width:100%;box-sizing:border-box;min-height:84px;margin:4px 0 6px;padding:6px 14px;border:3px solid #BFE8C8;border-radius:18px;background:linear-gradient(90deg,#EAF8FF,#F4FFE8);color:#3A2A55;font:inherit;cursor:pointer;text-align:left}
.cam32card svg{width:132px;height:auto;flex:none}.cam32card b{display:block;font-size:22px}.cam32card small{font-size:16px;color:#5A7A5A}
.cm32{display:flex;flex-direction:column;height:100%;gap:6px;box-sizing:border-box;min-height:0}
.cm32map{position:relative;flex:1;min-height:240px;margin:0 6px 8px;border-radius:24px;overflow:hidden;background:#8FD8F0;box-shadow:0 4px 0 rgba(40,30,80,.18);color:#3A2A55}
.cm32sea,.cm32dec{pointer-events:none}.cm32st>*{pointer-events:none}.cm32sea{position:absolute;inset:0;width:100%;height:100%}.cm32ln{fill:none;stroke:#FFFFFF;stroke-width:7;stroke-dasharray:3 17;stroke-linecap:round;vector-effect:non-scaling-stroke}
.cm32dec i{position:absolute;display:block}.cm32dec svg{width:100%;height:auto;display:block}
.cm32cl{width:120px;top:5%;left:0;animation:cm32cl 60s linear infinite}.cm32cl.b{width:90px;top:66%;animation-duration:84s;animation-delay:-40s}
@keyframes cm32cl{from{transform:translateX(-140px)}to{transform:translateX(110vw)}}
.cm32bt{width:52px;right:3%;bottom:12%;animation:cm32bt 5s ease-in-out infinite alternate}@keyframes cm32bt{from{transform:translate(0,0) rotate(-3deg)}to{transform:translate(-26px,-4px) rotate(3deg)}}
.cm32tr{width:40px;transform:translate(-50%,-50%)}
.cm32top{position:absolute;left:0;right:0;top:8px;margin:0 auto;width:fit-content;display:flex;align-items:center;gap:10px;z-index:4;background:rgba(255,255,255,.92);border-radius:999px;padding:3px 6px}.cm32top b{font-size:22px;min-width:5em;text-align:center}
.cm32ar{width:46px;height:46px;border:0;border-radius:50%;background:#7A5CE0;color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}.cm32ar svg{width:26px;height:26px}.cm32ar:disabled{opacity:.28}
.cm32cnt,.cm32big{position:absolute;bottom:8px;z-index:4;display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 14px 4px 6px;font-size:17px}.cm32cnt{left:10px}.cm32cnt svg{width:32px;height:32px}.cm32big{right:10px}.cm32big i{width:30px;height:30px;display:block}.cm32big svg{width:100%;height:100%}
/* 外層定位用 transform，按鈕本身不用：全站的按鈕按下時會改 transform，會把按鈕移走 */
.cm32sl{position:absolute;transform:translate(-50%,-50%);z-index:2;display:block}
.cm32st{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;padding:0;font:inherit;color:#3A2A55;cursor:pointer;width:var(--pw);-webkit-tap-highlight-color:transparent}
.cm32map{--pw:clamp(120px,18.4vw,212px)}.cm32map.many{--pw:clamp(84px,13.4vw,158px)}
.cm32md{width:clamp(64px,10.5vw,112px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 32%,rgba(255,255,255,.55),rgba(255,255,255,0) 60%),linear-gradient(160deg,var(--c1),var(--c2));border:5px solid #FFFFFF;box-sizing:border-box;box-shadow:0 5px 0 rgba(60,40,90,.22);display:grid;place-items:center;flex:none}
.cm32md svg{width:68%;height:68%;object-fit:contain}
/* 風景小圖：明信片一樣的圓角方塊；還沒畫好＝大大的圓章，畫好＝風景＋左下角圓章 */
.cm32pc{position:relative;display:block;width:100%;aspect-ratio:9/7;border-radius:20px;border:5px solid #FFFFFF;box-sizing:border-box;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 5px 0 rgba(60,40,90,.22);flex:none}
.cm32pc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:15px;opacity:0;transition:opacity .25s}.cm32pc.on img{opacity:1}
.cm32pc .cm32md{position:absolute;left:0;right:0;top:0;bottom:0;margin:auto;width:auto;height:84%;border:0;background:none;box-shadow:none}.cm32pc .cm32md svg{width:86%;height:86%}
.cm32pc.on .cm32md{left:-10px;right:auto;top:auto;bottom:-10px;margin:0;width:36%;height:auto;border:3px solid #FFFFFF;background:linear-gradient(160deg,#FFFFFF,var(--c1));box-shadow:0 2px 4px rgba(60,40,90,.3)}.cm32pc.on .cm32md svg{width:78%;height:78%}
.cm32st b{font-weight:400;font-size:17px;line-height:1.2;background:rgba(255,255,255,.92);border-radius:12px;padding:2px 9px;max-width:118%;box-sizing:border-box}
.cm32st.lk .cm32pc img{filter:saturate(.8)}.cm32st.lk .cm32pc.on::after{content:'';position:absolute;inset:0;border-radius:15px;background:rgba(255,255,255,.2)}
.cm32st.no .cm32md{width:56%;background:#E4E0EE;border-color:#F4F2FA;box-shadow:none}.cm32st.no{cursor:default;opacity:.75}
.cm32st.op .cm32pc{border-color:#FFD86A}.cm32st.nw .cm32pc{box-shadow:0 5px 0 rgba(60,40,90,.22),0 0 0 6px rgba(255,240,150,.8),0 0 22px #FFF3A0;animation:cm32nw 1.6s ease-in-out infinite}@keyframes cm32nw{50%{transform:translateY(-7px)}}
.cm32pr{position:absolute;right:-8px;top:-10px;display:flex;align-items:center;gap:1px;background:#fff;border-radius:999px;padding:2px 9px 2px 4px;font-style:normal;box-shadow:0 2px 5px rgba(60,40,90,.25)}.cm32pr svg{width:25px;height:25px}.cm32pr em{font-style:normal;font-size:16px}
.cm32ink{position:absolute;right:-8px;top:-12px;width:44px;height:44px;transform:rotate(-12deg)}.cm32ink svg{width:100%;height:100%}
.cm32map.many .cm32st b{font-size:16px;padding:1px 7px}.cm32map.many .cm32pc{border-width:4px;border-radius:16px}.cm32map.many .cm32pc img{border-radius:12px}
.b31pic .cm32bp{width:130px;margin:0 auto}.b31pic .cm32pc.cm32bp{width:min(250px,60vw);margin-bottom:16px}
@media (max-width:600px){.cm32map.port{--pw:148px}.cm32map.port.many{--pw:100px}.cm32st b{font-size:15px}.cm32map.many .cm32st b{font-size:14px}.cm32cnt,.cm32big{font-size:15px}.cm32pr{padding:1px 6px 1px 3px;right:-6px;top:-8px}.cm32pr svg{width:20px;height:20px}.cm32map.many .cm32ink{width:34px;height:34px}}
@media (max-height:500px){.cm32map{--pw:116px}.cm32map:not(.many) .cm32pr{top:60px;right:-9px}.cm32map.many{--pw:74px}.cm32map.many .cm32st{gap:1px}.cm32map.many .cm32st b{font-size:14px;padding:0 5px;max-width:150%;white-space:nowrap}.cm32map.many .cm32pr em{display:none}.cm32map.many .cm32pr{padding:1px;right:-7px;top:-7px}.cm32map.many .cm32pr svg{width:18px;height:18px}.cm32map.many .cm32ink{width:26px;height:26px}.cm32pc{border-width:3px!important}.cm32top{top:3px;padding:1px 4px}.cm32top b{font-size:17px}.cm32ar{width:44px;height:44px}.cm32st b{font-size:15px}.cm32dec .cm32tr{display:none}
 .cam32card{min-height:52px;padding:2px 12px;margin:2px 0}.cam32card svg{width:76px}.cam32card span{display:flex;align-items:baseline;gap:10px}.ph8mc.cm32h .ph9cards{margin:4px 0 2px}.ph8mc.cm32h .ph9card{min-height:0!important;padding:4px 4px 5px!important}.ph8mc.cm32h .ph9card svg{max-width:92px}.ph8mc.cm32h .ph8row2{margin-top:4px}.ph8mc.cm32h .ph8zoo{display:none}
 .cm32p .ph8tip{bottom:auto;top:50px}}
.cm32fly{position:fixed;inset:0;z-index:60;overflow:hidden;pointer-events:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px}
.cm32fly>i{position:absolute;top:-4%;bottom:-4%;width:72%;transition:transform .55s ease}.cm32fly>i svg{width:100%;height:100%;display:block}.cm32fly>i.l{left:0;animation:cm32fl .55s ease both}.cm32fly>i.r{right:0;animation:cm32fr .55s ease both}
@keyframes cm32fl{from{transform:translateX(-105%)}}@keyframes cm32fr{from{transform:translateX(105%)}}
.cm32bal{position:relative;width:150px;z-index:2;animation:cm32bl .9s ease-out both}@keyframes cm32bl{from{transform:translateY(60vh)}}.cm32bal>svg{width:100%;display:block}.cm32bal .cm32md{position:absolute;left:29px;top:26px;width:92px!important}
.cm32fly>b{position:relative;z-index:2;font-size:28px;color:#5A3E9A;font-weight:400;animation:cm32fb .3s ease .45s both}@keyframes cm32fb{from{opacity:0}}
.cm32fly.open>i{animation:none}.cm32fly.open>i.l{transform:translateX(-105%)}.cm32fly.open>i.r{transform:translateX(105%)}.cm32fly.open{pointer-events:none}.cm32fly.open .cm32bal{animation:none;transform:translateY(-90vh);transition:transform .6s ease-in}.cm32fly.open>b{animation:none;opacity:0;transition:opacity .2s}
.cm32fly.calm>i,.cm32fly.calm>b,.cm32fly.calm .cm32bal{animation:none;transition:none}
.cmw{position:absolute;left:0;top:0;transform-origin:0 0}.cmbg,.cmbg>svg,.cmfr{position:absolute;left:0;top:0;display:block}.cmfr{overflow:visible;pointer-events:none}
.cm32sg .ph8vf{box-shadow:0 0 0 3px rgba(255,255,255,.7)}
.cm32p .cmqi{background:#FFF3D6;display:grid;place-items:center}.cm32p .cmqi svg{width:36px;height:34px}
.cm32p .ph8q{z-index:5}.cm32p .ph8arr:disabled{opacity:.25}.cm32p.cmnp .ph8arr{display:none}
.cmfl{position:absolute;inset:0;border-radius:12px;background:#fff;opacity:0;pointer-events:none}.ph8vf.snap .cmfl{animation:cmfl .42s ease-out}@keyframes cmfl{12%{opacity:.92}100%{opacity:0}}.calm .ph8vf.snap .cmfl{animation-duration:.2s}
.cm32p .cmall:not(.on) svg,.cm32p .cmwow:not(.on) svg{width:72%;height:auto;opacity:.75}.cm32p .cmwow:not(.on){border-color:#FFE27A}
.cm32p .ph8shut.cmgo{animation:cmgo 1s ease-in-out infinite}@keyframes cmgo{50%{box-shadow:0 5px 0 #A8306A,0 0 0 9px rgba(255,226,122,.75)}}
.cmhe{position:absolute;width:44px;height:44px;margin:-22px;z-index:4;pointer-events:none;animation:cmhe 1s ease-out both}.cmhe svg{width:100%;height:100%}@keyframes cmhe{from{opacity:1;transform:none}to{opacity:0;transform:translateY(-54px)}}
.cmgl{opacity:0}.cmf.glow .cmgl{animation:cmgl .9s ease-in-out infinite alternate}@keyframes cmgl{from{opacity:.35}to{opacity:1}}
.cmPB{opacity:0}.cmPA{animation:cmpa 1.1s steps(1) infinite}.cmPB{animation:cmpb 1.1s steps(1) infinite}@keyframes cmpa{0%,49.9%{opacity:1}50%,100%{opacity:0}}@keyframes cmpb{0%,49.9%{opacity:0}50%,100%{opacity:1}}
.cmIn{animation:cmin .9s cubic-bezier(.3,.7,.4,1) both var(--id)}@keyframes cmin{from{transform:translateX(var(--ix))}}
.cmgrp .cmIn{animation-duration:.6s;animation-delay:0s}.cmJ{animation:cmj .9s ease-in-out infinite}@keyframes cmj{0%,12%,100%{transform:none}50%{transform:translateY(-28px)}}
.cmD{animation:cmd 1.1s ease-in-out infinite}@keyframes cmd{0%,100%{transform:translateX(-7px) rotate(-9deg)}50%{transform:translateX(7px) rotate(9deg)}}
.cmS{animation:cms 3.2s ease-in-out infinite}@keyframes cms{0%,100%{transform:none}50%{transform:translateY(1.6px) rotate(1.5deg)}}
.cmEa{animation:cmea 1.2s ease-in-out infinite}@keyframes cmea{0%,100%{transform:none}50%{transform:translateY(-4px)}}
.cmTw{animation:cmtw 1.2s ease-in-out infinite}@keyframes cmtw{0%,100%{opacity:.25}50%{opacity:1}}
.cmN1{animation:cmn 1.8s ease-in-out infinite}.cmN2{animation:cmn 1.8s ease-in-out infinite -.9s}@keyframes cmn{0%{opacity:0;transform:translateY(8px)}35%{opacity:1}100%{opacity:0;transform:translateY(-16px)}}
.cmZ1{animation:cmn 2.8s ease-in-out infinite}.cmZ2{animation:cmn 2.8s ease-in-out infinite -1.4s}
.cmB1{animation:cmb 3s linear infinite}.cmB2{animation:cmb 3s linear infinite -1s}.cmB3{animation:cmb 3s linear infinite -2s}@keyframes cmb{0%{opacity:0;transform:translateY(16px)}25%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateY(-34px)}}
.cmhp .cmHop{animation:cmhop .42s ease-in-out 2}@keyframes cmhop{50%{transform:translateY(-22px)}}
.cmPk{transform:translateY(var(--dn));animation:cmpk 6s ease-in-out infinite}@keyframes cmpk{0%,26%{transform:translateY(var(--dn))}36%,91%{transform:translateY(var(--up))}98%,100%{transform:translateY(var(--dn))}}
.cmRu{animation:cmru 6s ease-in-out infinite}@keyframes cmru{0%,24%,46%,100%{transform:none}27%,33%,39%{transform:rotate(-1.6deg)}30%,36%,42%{transform:rotate(1.6deg)}}
.cmDr{animation:cmdr var(--d) linear infinite var(--dl)}@keyframes cmdr{from{transform:translateX(var(--a))}to{transform:translateX(var(--b))}}
.cmWg{animation:cmwg .7s ease-in-out infinite alternate}@keyframes cmwg{to{transform:translateY(-7px)}}.cmFl{animation:cmfl2 .5s ease-in-out infinite alternate}@keyframes cmfl2{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
.cmLf{animation:cmlf var(--d) linear infinite var(--dl)}@keyframes cmlf{0%{transform:translate(0,0) rotate(0)}50%{transform:translate(var(--w),370px) rotate(120deg)}100%{transform:translate(0,760px) rotate(260deg)}}
.cmBu{animation:cmbu var(--d) linear infinite var(--dl)}@keyframes cmbu{0%{transform:none;opacity:0}15%{opacity:1}100%{transform:translate(18px,-740px);opacity:0}}
.cmTk{animation:cmtk var(--d) ease-in-out infinite var(--dl)}@keyframes cmtk{0%,100%{opacity:.1}50%{opacity:.95}}
.cmBa{animation:cmba var(--d) linear both var(--dl)}@keyframes cmba{0%{transform:none}50%{transform:translate(26px,-430px)}100%{transform:translate(-10px,-880px)}}
.cmFd{animation:cmfd 14s ease both}@keyframes cmfd{0%,100%{opacity:0}12%,88%{opacity:1}}
.cmWk{animation:cmwk var(--d) linear both}@keyframes cmwk{from{transform:translateX(var(--a))}to{transform:translateX(var(--b))}}.cmWd{animation:cmwd .5s ease-in-out infinite alternate var(--dl,0s)}@keyframes cmwd{from{transform:rotate(-4deg)}to{transform:translateY(-7px) rotate(4deg)}}
.cmFy{animation:cmfy var(--d) ease-in-out infinite alternate var(--dl)}@keyframes cmfy{from{transform:translate(-40px,30px)}to{transform:translate(50px,-40px)}}
.calm .cman,.calm .cmf.glow .cmgl,.calm .cm32dec i,.calm .cm32st .cm32pc,.calm .ph8shut.cmgo,.calm.cm32end .cmPA,.calm.cm32end .cmPB{animation:none!important}
.calm .cmPA{opacity:0}.calm .cmPB{opacity:1}.calm .cmJ{transform:translateY(-24px)}.calm .cmD{transform:rotate(-8deg)}.calm .cmPk{transform:translateY(var(--up))}.calm .cmf.glow .cmgl{opacity:.9}.calm .cmWk{transform:translateX(45vw)}.calm .cmBa{transform:translateY(-420px)}.calm .cmDr{transform:translateX(30vw)}.calm .cmLf{transform:translateY(300px)}.calm .cmBu{transform:translateY(-300px)}
.overlay.cm32ov{padding:8px;box-sizing:border-box}.cm32ov .card.cm32deco{width:100%;max-width:1060px;margin:0 auto;max-height:94vh;padding:14px;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;background:linear-gradient(180deg,#FFFDF6,#FFEFE0);color:#3D2C5E;overflow:auto;text-align:center}
.cmbig{position:relative;width:100%;aspect-ratio:6/5;border-radius:12px;overflow:hidden;box-shadow:0 5px 14px rgba(60,40,90,.3);background:#fff}.cmbig img{position:absolute;left:7%;top:7%;width:86%;height:86%;display:block;object-fit:cover}.cmov{position:absolute;inset:0;width:100%;height:100%;touch-action:none}
.cmsk{cursor:grab}.cmsk.new{animation:cmsn .35s ease-out}@keyframes cmsn{from{opacity:0}}
.cmths{display:flex;gap:8px;justify-content:center;margin-top:10px}.cmth{position:relative;flex:0 1 92px;min-width:48px;aspect-ratio:6/5;padding:0;border:4px solid transparent;border-radius:10px;overflow:hidden;background:#fff;cursor:pointer}.cmth.sel{border-color:#FF9F43}.cmth img{position:absolute;left:7%;top:7%;width:86%;height:86%;object-fit:cover;display:block}.cmth svg{position:absolute;inset:0;width:100%;height:100%}
.cmdr{display:flex;flex-direction:column;min-width:0}.cmdr h3{margin:2px 0 6px;font-weight:400;font-size:19px;color:#6A4A8A}
.cmpl{display:grid;gap:8px;margin-bottom:8px}.cmpl.f{grid-template-columns:repeat(4,1fr)}.cmpl.s{grid-template-columns:repeat(5,1fr)}
.cmfrb,.cmskb{padding:3px;border:3px solid #EEE2F4;border-radius:12px;background:#fff;cursor:pointer;min-height:48px;min-width:0;display:grid;place-items:center}.cmfrb svg{width:100%;height:auto;display:block;border-radius:6px}.cmskb{background:#8FB8EC;border-color:#C9DCF8}.cmskb svg{width:100%;max-width:58px;height:auto;display:block}.cmfrb.sel{border-color:#FF9F43}
.cmok{margin-top:auto;min-height:58px;width:100%;font-size:22px}
@media (max-width:700px){.cm32ov .card.cm32deco{grid-template-columns:1fr;gap:8px;padding:10px}.cmbig{width:min(100%,46vh);margin:0 auto}.cmths{margin-top:7px}.cmth{flex-basis:62px}.cmdr h3{font-size:16px;margin:0 0 3px}.cmpl{gap:6px;margin-bottom:6px}.cmfrb,.cmskb{min-height:44px}.cmskb svg{max-width:40px}}
@media (max-height:500px){.cm32ov .card.cm32deco{padding:8px;gap:10px;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}.cmbig{width:min(100%,72vh);margin:0 auto}.cmth{flex-basis:54px}.cmths{margin-top:5px}.cmpl{gap:4px;margin-bottom:4px}.cmpl.f{grid-template-columns:repeat(8,1fr)}.cmpl.s{grid-template-columns:repeat(5,1fr)}.cmskb svg{max-width:38px}.cmfrb,.cmskb{min-height:44px;padding:1px}.cmdr h3{font-size:16px;margin:0 0 2px}.cmok{min-height:48px}}
.cm32end{position:relative}.cm32end .ph8book{position:relative}.cm32end .ph8gem{min-height:clamp(52px,7vw,72px)}.cmstp{position:absolute;right:12px;bottom:6px;width:clamp(52px,7vw,72px);transform:rotate(12deg)}.cmstp svg{width:100%;display:block}.cmstp.go{animation:cmstp .8s cubic-bezier(.4,0,.6,1) .3s both}@keyframes cmstp{0%{transform:translateY(-140px) rotate(12deg);opacity:0}70%{transform:translateY(6px) rotate(12deg);opacity:1}100%{transform:rotate(12deg)}}.calm .cmstp.go{animation:none}
.cmwvs{display:flex;justify-content:center;gap:clamp(10px,4vw,40px);margin:6px 0 0}.cmwv{width:clamp(72px,12vw,116px)}.cmwv svg{width:100%;display:block}.cm32end .cmPA,.cm32end .cmPB{animation-delay:var(--dl)}
@media (max-height:500px){.cmwvs{display:none}.cm32end .ph8pol{width:96px}
 .cm32p{display:grid!important;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr)}.cm32p .phead{grid-column:1/-1}.cm32p .ph8stage{min-height:0;margin:0 0 6px 6px}.cm32p .ph8bar{flex-direction:column;padding:0 8px 6px 2px;justify-content:center}.cm32p .ph8strip{flex-direction:column;flex:0 1 auto;gap:4px}.cm32p .ph8slot{flex:0 1 38px;width:46px;height:38px;aspect-ratio:auto}.cm32p .ph8q{top:4px}}
@media (max-width:600px){.cam32card svg{width:104px}.cam32card b{font-size:19px}.cm32end .ph8pol{width:29%}.cm32end .ph8gem{padding-right:62px;box-sizing:border-box;gap:8px;white-space:nowrap}.cm32p .ph8slot{flex-basis:48px}}
@media (prefers-reduced-motion:reduce){.cm32cl,.cm32bt,.cm32st.nw .cm32pc,.cmstp.go,.cmhe{animation:none!important}}
body.lite .cm32cl,body.lite .cm32bt,body.lite .cm32st.nw .cm32pc{animation:none!important}`;document.head.appendChild(css);
}catch(e){console.log('n32j5_photo',e)}}).toString()+')()')})();
