/* ================= 2.6 STORY26 故事屋（n26f_books.js）—— 2026-12-03 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 繪製） =================
 * 1. 舊繪本（v4.7 ART99）裡的動物：原本是「頭＋方塊身體」（crit）或共用 fullBody()，改成圓潤全身（照 2.5 小客人 n25h_guests.js 的畫法：
 *    圓肚子、粗粗圓圓的手腳、白色亮點、沒有黑描邊）。姿勢、手上拿的東西、衣服（消防衣、背心、圍裙、披肩、圍巾、眼鏡、書包）都照原本的位置。
 *    patches/9q_story26.py 在 crit()／fbAt()／owlDoc／nurse 加了掛勾：window.ST26CRIT／ST26FB／ST26DOC。
 * 2. 故事屋第九季《地球轉一圈》《一滴水的旅行》18 頁補整頁插畫（照 ART99.books 的格式：每頁一個函式 → 800×400 SVG 內容）。
 * window.ROUND26(key,pose,opt) → '<svg viewBox="0 0 100 100">'（腳底 y≈94）。漸層 id 每次都不同。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const G=window;
const N=v=>(+v).toFixed(1);
let UID=0;const uid=p=>'r26'+p+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const lg=(id,a,b,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.4,cy=.35,r=.75,oa=1,ob=1)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}" stop-opacity="${oa}"/><stop offset="1" stop-color="${b}" stop-opacity="${ob}"/></radialGradient>`;
const inner=s=>String(s||'').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const anHead=k=>{try{return inner(animal(k))}catch(e){return ''}};
const motion=(x,y)=>`<g opacity=".75"><path d="M${x+5} ${y-7} Q${x+9} ${y-2} ${x+7} ${y+4}" stroke="#FFC24D" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M${x+9} ${y-10} Q${x+14} ${y-3} ${x+11} ${y+5}" stroke="#FFC24D" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;

/* ---------- 1. 圓潤全身 ---------- */
// 毛色（照 n25h 的小客人；沒有的動物照遊戲頭的顏色補）
const PAL={
 bunny:{c:'#F8F5FF',c2:'#DCD3F2',belly:'#FFFFFF',paw:'#FFFFFF',foot:'#F2ECFF',hc:64,hs:.58,hy:40,tail:'cotton'},
 bear:{c:'#CF9466',c2:'#B07448',belly:'#F2D6BC',paw:'#F2C9A8',hc:60,hs:.6},
 squirrel:{c:'#E8AE7C',c2:'#C98652',belly:'#FBE3C8',hc:62,hs:.62,hy:36},
 hedgehog:{c:'#F2D2B0',c2:'#E0B488',belly:'#FFF0DE',paw:'#F6DCC0',foot:'#B08A70',hc:62,hs:.6,tail:'spikes'},
 kitten:{c:'#FFC98A',c2:'#F2A866',belly:'#FFF1DE',paw:'#FFF1DE',tail:'cat'},
 lion:{c:'#F9BE5A',c2:'#E8962E',belly:'#FFE7B8',paw:'#FFE0A0',hc:58,hs:.6,hy:35,tail:'lion'},
 dogshiba:{c:'#F2A85C',c2:'#D8843A',belly:'#FFF1DE',paw:'#FFF1DE',hc:58,hs:.6,tail:'curl'},
 dogcorgi:{c:'#F2A85C',c2:'#D8843A',belly:'#FFFFFF',paw:'#FFFFFF',hc:58,hs:.6,tail:'stub'},
 dogfu:{c:'#B47C50',c2:'#8E5A34',belly:'#F4DABA',paw:'#F4DABA',hc:58,hs:.6,tail:'stub'},
 dog:{c:'#FFC34D',c2:'#F29A2E',belly:'#FFF1DE',paw:'#F0D2A8',hc:56,hs:.62,tail:'stub'},
 pig:{c:'#FFC8D8',c2:'#F6A6BE',belly:'#FFE0EA',paw:'#FFC8D8',hc:58,hs:.62,tail:'pig'},
 deer:{c:'#DDA672',c2:'#C08050',belly:'#FFF3E0',paw:'#8A5A3A',foot:'#8A5A3A',hc:62,hs:.6,hy:38},
 mouse:{c:'#CFC8E4',c2:'#ACA3CC',belly:'#F3F0FA',paw:'#FFD0DE',foot:'#FFC2D6',hc:58,hs:.62},
 frog:{c:'#8BE0A4',c2:'#5CC27A',belly:'#DFF8E6',paw:'#A8EAB8',foot:'#6FD08C',hc:62,hs:.62,hy:38},
 duck:{bird:1,c:'#FFF09A',c2:'#FFD24D',belly:'#FFF8CC',w1:'#FFE98A',w2:'#FFC93A',foot:'#FFA43A',hc:58,hs:.62,hy:36},
 owl:{bird:1,c:'#B89AE6',c2:'#8E70C8',belly:'#ECE2FF',w1:'#A98ADE',w2:'#7E62B8',foot:'#FFB347',hc:60,hs:.58,hy:36}};
// 手的位置（100×100 座標；跟舊的 crit 姿勢對好，手上拿的東西才放得準）
const POSE={down:[[28.4,75.6],[71.6,75.6]],up:[[18,34],[82,34]],hold:[[42.7,66],[57.3,66]],wave:[[28.4,75.6],[77,44]],point:[[28.4,75.6],[82,52.3]],
 hug:[[57.3,62.3],[42.7,60.5]],hip:[[30,69],[70,69]],mic:[[28.4,75.6],[56.4,46]],stand:[[28.4,75.6],[71.6,75.6]]};
const SH=[[35,60],[65,60]];
function tailOf(t,o,u){const c=o.c,c2=o.c2;
 if(t==='cotton')return `<circle cx="69" cy="82" r="5" fill="#FFFFFF"/>`;
 if(t==='squirrel')return `<defs>${lg(u+'t',c,c2,1,1)}</defs><path d="M64 84 Q92 82 90 58 Q88 38 74 34 Q64 32 62 42 Q72 42 76 52 Q80 66 64 72Z" fill="url(#${u}t)"/><path d="M80 44 Q86 50 86 60" stroke="#FBE3C8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>`;
 if(t==='spikes')return `<defs>${lg(u+'s','#9C7A68','#7A5A4A')}</defs><path d="M26 82 L20 74 L26 70 L20 62 L28 60 L24 52 L33 52 L32 46 L50 48 L68 46 L67 52 L76 52 L72 60 L80 62 L74 70 L80 74 L74 82Z" fill="url(#${u}s)"/>`;
 if(t==='cat')return `<path d="M66 84 Q84 86 84 72 Q84 62 90 58" stroke="${c2}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(t==='lion')return `<path d="M67 84 Q86 86 86 70" stroke="${c2}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="86" cy="66" rx="5" ry="6.4" fill="#D9822A"/>`;
 if(t==='curl')return `<path d="M68 80 Q84 82 82 68 Q80 60 72 64 Q76 70 70 72" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M80 70 Q80 64 75 65" stroke="#FFF1DE" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 if(t==='stub')return `<ellipse cx="70" cy="80" rx="6" ry="4" fill="${c2}" transform="rotate(-30 70 80)"/>`;
 if(t==='pig')return `<path d="M68 80 q8 -2 6 -7 q-3 -3 -5 1" stroke="${c2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 return ''}
// 衣服（畫在身體上面）
function wear(o,u){let d='';
 const BODY='M38 52 Q28.6 57 28.6 71.6 Q28.6 88.6 50 88.6 Q71.4 88.6 71.4 71.6 Q71.4 57 62 52Z';
 if(o.coat){d+=`<path d="${BODY}" fill="${o.coat}"/><path d="M50 54 V88" stroke="${o.trim||'#9FC8F0'}" stroke-width="1.4"/>`;
  if(o.trim&&/FFD24D/i.test(o.trim))d+=`<path d="M29.4 72 H70.6 M30.6 80 H69.4" stroke="${o.trim}" stroke-width="3"/>`;
  else d+=`<rect x="54" y="64" width="9" height="7" rx="2" fill="none" stroke="${o.trim||'#9FC8F0'}" stroke-width="1.4"/>`;
  d+=`<path d="M40 53 L50 62 L60 53" fill="none" stroke="${o.trim||'#9FC8F0'}" stroke-width="1.6" stroke-linejoin="round"/><path d="M33 64 Q33 58 38 55" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>`}
 if(o.vest)d+=`<path d="M38 52 Q30 57 29.4 70 Q29.4 84 40 87 L42 60 Z M62 52 Q70 57 70.6 70 Q70.6 84 60 87 L58 60Z M40 87 Q50 89.4 60 87 L58 74 H42Z" fill="${o.vest}"/><path d="M29.6 72 H70.4 M30.4 80 H69.6" stroke="#F4F8FF" stroke-width="2.6" opacity=".95"/>`;
 if(o.apron)d+=`<path d="M40 58 H60 V82 Q50 87 40 82Z" fill="${o.apron}"/><path d="M40 58 Q50 54 60 58" stroke="#fff" stroke-width="1.4" fill="none"/><path d="M44 68 H56" stroke="#fff" stroke-width="1.2" opacity=".7"/>`;
 if(o.shawl)d+=`<path d="M34 54 Q50 72 66 54 Q64 64 50 69 Q36 64 34 54Z" fill="${o.shawl}"/><circle cx="50" cy="66" r="2" fill="#FFE27A"/>`;
 return d}
function round26(k,pose,o){o=o||{};if(window.CAST5&&CAST5.wired&&CAST5.has(k)&&k!=='dog'&&k!=='pig')try{return `<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" class="r26 r26${k} c5">${CAST5.inner(k,pose||'down',Object.assign({plain:1,hatF:o.cap?null:(CAST5.DOGHAT||{})[k]},o,{item:''},o.coat?{armC:null}:{}))}</svg>`}catch(e){console.log('r26 c5',k,e)}const p=PAL[k]||PAL.bunny;const u=uid(k.slice(0,3));const P=POSE[pose]||POSE.down;
 const armC=o.coat||o.armC||p.c,pawC=p.paw||p.belly||p.c;const foot=p.foot||p.c2;
 const arm=(s,h)=>{const [x0,y0]=SH[s];const [x1,y1]=h;const ex=s?Math.max(x0,x1)+(pose==='hip'?8:3):Math.min(x0,x1)-(pose==='hip'?8:3),ey=(y0+y1)/2;
  const path=(pose==='hip'||pose==='up')?`M${x0} ${y0} Q${N(ex)} ${N(ey)} ${x1} ${y1}`:`M${x0} ${y0} L${x1} ${y1}`;
  return `<path d="${path}" stroke="${armC}" stroke-width="8.4" stroke-linecap="round" fill="none"/>`+(p.bird&&!o.coat?'':`<circle cx="${x1}" cy="${y1}" r="4.6" fill="${pawC}"/><circle cx="${N(x1-1.4)}" cy="${N(y1-1.4)}" r="1.3" fill="#fff" opacity=".55"/>`)};
 const wing=(s,h)=>{const [x0,y0]=SH[s];const [x1,y1]=h;return `<path d="M${x0} ${y0-2} Q${N((x0+x1)/2+(s?6:-6))} ${N((y0+y1)/2)} ${x1} ${y1}" stroke="url(#${u}w)" stroke-width="10" stroke-linecap="round" fill="none"/>`};
 const limb=(s,h)=>p.bird&&!o.coat?wing(s,h):arm(s,h);
 let d=`<defs>${lg(u+'b',p.c,p.c2,.3,1)}${p.bird?lg(u+'w',p.w1,p.w2,1,1):''}</defs><ellipse cx="50" cy="95.4" rx="21" ry="3" fill="#3A2A5A" opacity=".16"/>`;
 if(o.bag)d+=`<rect x="25" y="52" width="50" height="32" rx="9" fill="${o.bag}"/><rect x="27" y="54" width="10" height="20" rx="4" fill="#fff" opacity=".25"/>`;
 if(p.tail)d+=tailOf(p.tail,p,u);
 if(p.bird){d+=`<path d="M41 84 V90 M59 84 V90" stroke="${foot}" stroke-width="3" stroke-linecap="round"/>`+[40,60].map(x=>`<path d="M${x-6} 93.6 Q${x-5} 89 ${x} 89.4 Q${x+5} 89 ${x+6} 93.6 Q${x+3} 92 ${x} 94 Q${x-3} 92 ${x-6} 93.6Z" fill="${foot}"/>`).join('')}
 else d+=`<path d="M41 84 V90" stroke="${p.c2}" stroke-width="8" stroke-linecap="round"/><path d="M59 84 V90" stroke="${p.c2}" stroke-width="8" stroke-linecap="round"/><ellipse cx="40" cy="91.4" rx="7.4" ry="4.2" fill="${foot}"/><ellipse cx="60" cy="91.4" rx="7.4" ry="4.2" fill="${foot}"/><ellipse cx="37.6" cy="90" rx="2.4" ry="1.2" fill="#fff" opacity=".45"/><ellipse cx="57.6" cy="90" rx="2.4" ry="1.2" fill="#fff" opacity=".45"/>`;
 const back=pose==='down'||pose==='stand';
 if(back){d+=limb(0,P[0])+limb(1,P[1])}
 else if(pose==='wave'||pose==='point'||pose==='mic')d+=limb(0,P[0]);
 d+=`<path d="M38 52 Q28.6 57 28.6 71.6 Q28.6 88.6 50 88.6 Q71.4 88.6 71.4 71.6 Q71.4 57 62 52Z" fill="url(#${u}b)"/>`;
 if(p.belly&&!o.coat)d+=`<ellipse cx="50" cy="73" rx="12.6" ry="12" fill="${p.belly}"/>`;
 if(k==='hedgehog'||k==='bunny')d+='';
 d+=`<path d="M33.4 64 Q33.4 58 38 55.6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".45"/>`;
 if(o.bag)d+=`<path d="M38 54 Q36 66 37 76 M62 54 Q64 66 63 76" stroke="${o.bag}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 d+=wear(o,u);
 if(!back){if(pose==='wave'||pose==='point'||pose==='mic')d+=limb(1,P[1]);else d+=limb(0,P[0])+limb(1,P[1])}
 if(pose==='wave')d+=motion(79,41);
 if(o.cane){const [rx,ry]=P[1];d+=`<path d="M${rx} ${ry} V93 M${rx} ${ry} q0 -5 -4.5 -5" stroke="#8A5A3A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
 // 頭（遊戲自己的 animal() 頭）＋頭上的東西（座標用頭自己的 100×100）
 const hs=p.hs||.6,hc=p.hc||60,hy=p.hy||37;let hx='';
 if(o.glasses)hx+=`<g fill="none" stroke="#5A4A7A" stroke-width="2.6"><circle cx="38.5" cy="56.7" r="8.4"/><circle cx="61.5" cy="56.7" r="8.4"/><path d="M47 56.7 H53"/></g><circle cx="35" cy="53" r="2" fill="#fff" opacity=".7"/><circle cx="58" cy="53" r="2" fill="#fff" opacity=".7"/>`;
 if(o.cheek)hx+=`<ellipse cx="71" cy="67" rx="11" ry="9" fill="#FF8FA3" opacity=".75"/>`;
 if(o.band)hx+=`<path d="M10 54 Q50 82 90 54" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".95"/>`;
 if(o.closed){const E={bear:[[40,54],[61,54]],bunny:[[40,60],[60,60]],squirrel:[[34,58],[54,58]],lion:[[42,47],[58,47]],duck:[[39,52],[61,52]]}[k];const fc=o.face||p.paw||p.c;
  if(E)hx+=E.map(([ex,ey])=>`<ellipse cx="${ex}" cy="${ey}" rx="6.6" ry="6.6" fill="${fc}"/><path d="M${ex-4.6} ${ey} Q${ex} ${ey+4.4} ${ex+4.6} ${ey}" stroke="#3A2A5C" stroke-width="1.9" fill="none" stroke-linecap="round"/>`).join('')}
 d+=`<g${pose==='wave'?' transform="rotate(-4 50 40)"':''}><g transform="translate(${N(50-50*hs)} ${N(hy-hc*hs)}) scale(${hs})">${anHead(k)}${hx}</g>`;
 if(o.scarf)d+=`<path d="M36.6 51 Q50 58.6 63.4 51 L63.4 55.4 Q50 63 36.6 55.4Z" fill="${o.scarf}"/><path d="M56 56 l3.4 11 l-5.4 1Z" fill="${o.scarf}"/>`;
 if(o.cap)d+=o.cap;
 d+=`</g>`;
 return `<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" class="r26 r26${k}">${d}</svg>`}
G.ROUND26=function(k,pose,o){try{return round26(k,pose||'down',o||{})}catch(e){console.log('ROUND26',k,e);return ''}};
G.ROUND26.has=k=>!!PAL[k];
const ON=()=>!G.__st26off;
// crit(k,x,fy,s,o)：原本的動物頭在 (-52,-206) 寬 104，全身大約 210 高；換成 220 寬的 100×100 圖（腳底對齊 fy），手上的東西（o.item）照原本的座標
G.ST26CRIT=function(k,x,fy,s,o){if(!ON()||!PAL[k])return '';o=o||{};const fl=o.flip?-1:1;const sc=s*1.1;
 const b=round26(k,o.pose||'down',o).replace(/^<svg /,'<svg x="-110" y="-207" width="220" height="220" ');
 return `<g transform="translate(${N(x)} ${N(fy)}) scale(${N(sc*fl*100)/100} ${N(sc*100)/100})">${b}${o.item||''}</g>`};
// fbAt(k,o,cx,fy,h)：共用 fullBody 的位置（place(b,cx-h*.5,fy-h*.96,h,h)）
G.ST26FB=function(k,o,cx,fy,h){if(!ON()||!PAL[k])return '';const pose=o&&o.pose==='up'?'up':o&&o.pose==='wave'?'wave':'down';
 return round26(k,pose,{}).replace(/^<svg /,`<svg x="${N(cx-h*.5)}" y="${N(fy-h*.96)}" width="${N(h)}" height="${N(h)}" `)};
// owlDoc（貓頭鷹醫生，白袍＋聽診器）、nurse（兔兔護理師，白衣粉紅邊＋小帽）
G.ST26DOC=function(who,x,fy,s,o){try{return doc26(who,x,fy,s,o)}catch(e){console.log('ST26DOC',e);return ''}};   // 2.6 審查：出錯就退回原圖
function doc26(who,x,fy,s,o){if(!ON())return '';o=o||{};
 if(who==='owl'){const scope=o.scope!==false?`<path d="M44 55 Q42 66 50 70 Q58 66 56 55" stroke="#3A6AB8" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="50" cy="71.6" r="2.6" fill="#C9D6E8" stroke="#3A6AB8" stroke-width="1.4"/>`:'';
  const b=round26('owl','down',{coat:'#FFFFFF',trim:'#9FC8F0',armC:'#FFFFFF'}).replace(/<\/svg>$/,scope+'</svg>').replace(/^<svg /,'<svg x="-110" y="-212" width="220" height="220" ');
  return `<g transform="translate(${N(x)} ${N(fy)}) scale(${s})">${b}</g>`}
 if(who==='nurse'){const cap=`<g transform="translate(50 ${N(40-64*.58+14*.58)})"><path d="M-9 -4 H9 L7 3 H-7Z" fill="#FFFFFF"/><path d="M-1.6 -2.6 h3.2 v1.6 h1.6 v3.2 h-1.6 v1.6 h-3.2 v-1.6 h-1.6 v-3.2 h1.6Z" fill="#FF8FB1" transform="translate(0 .4) scale(.7)"/></g>`;
  const b=round26('bunny','down',{coat:'#FFFFFF',trim:'#FF8FB1',cap}).replace(/^<svg /,'<svg x="-92" y="-173" width="184" height="184" ');
  return `<g transform="translate(${N(x)} ${N(fy)}) scale(${s})">${b}</g>`}
 return ''}

/* ---------- 2. 第九季兩本繪本插畫 ---------- */
const f=n=>Math.round(n*10)/10;
let Q=0;const qid=p=>'b26'+p+(++Q).toString(36)+Math.random().toString(36).slice(2,4);
const svgOf=s=>{const m=String(s||'').match(/<svg[\s\S]*<\/svg>/);return m?m[0]:''};
const place=(svg,x,y,w,h,vb)=>{let s=svgOf(svg);if(!s)return '';s=s.replace(/^<svg /,`<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" preserveAspectRatio="xMidYMax meet" `);if(vb)s=s.replace(/viewBox="[^"]*"/,`viewBox="${vb}"`);return s};
const BOYB=()=>window.HERO==='prince';
const look=o=>Object.assign({},S.look,o||{});
const plain=()=>look({prop:'',back:''});
const pj=()=>look({dress:BOYB()?'b_pajama':'pajama',head:'',prop:'',back:'',wrist:''});
const skin=()=>{try{return (typeof SKT!=='undefined'&&SKT[S.look.skin])||SKIN}catch(e){return '#FFE4D4'}};
function hero(cx,fy,h,lk,o={}){const w=h*120/172;let ex='';const by=BOYB()?51:53;
 const shut=x=>`<ellipse cx="${x}" cy="${by}" rx="6.4" ry="6.2" fill="${skin()}"/><path d="M${x-4.5} ${by+.5}Q${x} ${by+4} ${x+4.5} ${by+.5}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`;
 if(o.eyes==='closed')ex+=shut(51)+shut(69);
 if(o.mouth==='open')ex+=`<ellipse cx="60" cy="${BOYB()?61:63}" rx="4.2" ry="5" fill="#B3364F"/><ellipse cx="60" cy="${BOYB()?63:65}" rx="2.6" ry="1.8" fill="#FF8FA3"/>`;
 if(o.mouth==='yawn')ex+=`<ellipse cx="60" cy="${BOYB()?61:63}" rx="5" ry="6.4" fill="#B3364F"/><ellipse cx="60" cy="${BOYB()?64:66}" rx="3" ry="2" fill="#FF8FA3"/>`;
 let s='';try{s=princess(lk||plain())}catch(e){}s=svgOf(s);if(!s)return '';if(ex)s=s.replace(/<\/svg>$/,ex+'</svg>');
 return place(s,cx-w/2,fy-h,w,h)}
const heroHead=(cx,cy,w,lk,o={})=>{const h=w*.9;const by=BOYB()?51:53;let ex='';
 if(o.eyes==='closed')ex=[51,69].map(x=>`<ellipse cx="${x}" cy="${by}" rx="6.4" ry="6.2" fill="${skin()}"/><path d="M${x-4.5} ${by+.5}Q${x} ${by+4} ${x+4.5} ${by+.5}" fill="none" stroke="#3A2A5C" stroke-width="1.5" stroke-linecap="round"/>`).join('');
 if(o.mouth==='yawn')ex+=`<ellipse cx="60" cy="${BOYB()?61:63}" rx="4.6" ry="5.8" fill="#B3364F"/><ellipse cx="60" cy="${BOYB()?64:66}" rx="2.8" ry="1.8" fill="#FF8FA3"/>`;
 let s='';try{s=svgOf(princess(lk||pj()))}catch(e){}if(!s)return '';if(ex)s=s.replace(/<\/svg>$/,ex+'</svg>');return place(s,cx-w/2,cy-h/2,w,h,'22 8 76 68')};
const pet=(cx,fy,w,flip)=>{let s='';try{s=myPet()}catch(e){}const p=place(s,cx-w/2,fy-w*110/120,w,w*110/120);return flip?`<g transform="translate(${f(cx*2)} 0) scale(-1 1)">${p}</g>`:p};
const ch51=(k,e)=>{try{return G.CH51&&G.CH51[k]?G.CH51[k].svg('',e||'happy'):(typeof animal==='function'?animal(k):'')}catch(e){return ''}};
const didi=(cx,fy,h,e,plainOne,flip)=>{const p=place(ch51(plainOne?'didi51plain':'didi51',e),cx-h/2,fy-h,h,h);return flip?`<g transform="translate(${f(cx*2)} 0) scale(-1 1)">${p}</g>`:p};
const drop=(cx,cy,h,e,rot)=>{const p=place(ch51('drop53',e),cx-h/2,cy-h/2,h,h);return rot?`<g transform="rotate(${rot} ${f(cx)} ${f(cy)})">${p}</g>`:p};
const bg=k=>{try{return CHBG[k]?CHBG[k](800,400):''}catch(e){console.log('book26 bg',k,e);return ''}};
const star5=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f(cx+r*Math.cos(a))+' '+f(cy+r*Math.sin(a))}return d+'Z'};
const sparks=(pts,c='#FFE27A')=>pts.map(([x,y,r])=>`<path d="${star5(x,y,r||7)}" fill="${c}"/>`).join('');
const hearts=pts=>pts.map(([x,y,s])=>{s=s||9;return `<path d="M${f(x)} ${f(y+s*.9)}C${f(x-s*1.5)} ${f(y-s*.1)} ${f(x-s*.9)} ${f(y-s*1.2)} ${f(x)} ${f(y-s*.45)}C${f(x+s*.9)} ${f(y-s*1.2)} ${f(x+s*1.5)} ${f(y-s*.1)} ${f(x)} ${f(y+s*.9)}Z" fill="#FF8FB1"/>`}).join('');
const bubble=(x,y,w,h,inr,tail='l')=>{const t=tail==='l'?`M${x+22} ${y+h-2}L${x+8} ${y+h+18}L${x+40} ${y+h-2}Z`:tail==='r'?`M${x+w-22} ${y+h-2}L${x+w-8} ${y+h+18}L${x+w-40} ${y+h-2}Z`:`M${x+w/2-12} ${y+h-2}L${x+w/2} ${y+h+16}L${x+w/2+12} ${y+h-2}Z`;
 return `<g><rect x="${x+3}" y="${y+5}" width="${w}" height="${h}" rx="${Math.min(22,h/2)}" fill="#3A2A7A" opacity=".12"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(22,h/2)}" fill="#FFFFFF"/><path d="${t}" fill="#FFFFFF"/>${inr}</g>`};
const qmark=(x,y,s=1,c='#9A7AE0')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 -10 Q-9 -22 1 -22 Q11 -22 11 -13 Q11 -6 4 -3 Q1 -1 1 4" stroke="${c}" stroke-width="5.4" fill="none" stroke-linecap="round"/><circle cx="1" cy="14" r="3.4" fill="${c}"/></g>`;
const sunI=(x,y,r)=>{const g=qid('s');return `<defs>${rg(g,'#FFF3B0','#FFF3B0',.5,.5,.5,.9,0)}</defs><circle cx="${x}" cy="${y}" r="${r*2.6}" fill="url(#${g})"/>`+[0,45,90,135,180,225,270,315].map(a=>{const c=Math.cos(a*Math.PI/180),s=Math.sin(a*Math.PI/180);return `<path d="M${f(x+c*r*1.3)} ${f(y+s*r*1.3)} L${f(x+c*r*1.7)} ${f(y+s*r*1.7)}" stroke="#FFC23A" stroke-width="${f(r*.22)}" stroke-linecap="round"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFD84D"/><circle cx="${f(x-r*.35)}" cy="${f(y-r*.35)}" r="${f(r*.28)}" fill="#FFF6C8" opacity=".8"/>`};
const moonI=(x,y,r,c='#FFF2B8')=>`<path d="M${f(x+r*.3)} ${f(y-r)}A${r} ${r} 0 1 0 ${f(x+r)} ${f(y+r*.35)}A${f(r*.8)} ${f(r*.8)} 0 0 1 ${f(x+r*.3)} ${f(y-r)}Z" fill="${c}"/>`;
const cloud=(x,y,w,c='#FFFFFF',op=1)=>`<g opacity="${op}" fill="${c}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(w*.5)}" ry="${f(w*.2)}"/><circle cx="${f(x-w*.18)}" cy="${f(y-w*.12)}" r="${f(w*.17)}"/><circle cx="${f(x+w*.1)}" cy="${f(y-w*.2)}" r="${f(w*.22)}"/></g>`;
const notes=pts=>pts.map(([x,y,c])=>`<g fill="${c||'#7A5AC0'}"><ellipse cx="${x}" cy="${y+9}" rx="5" ry="3.8"/><rect x="${x+3.6}" y="${y-8}" width="2.2" height="17"/><path d="M${x+5.8} ${y-8}q7 3 6 9q-2 -4 -6 -4z"/></g>`).join('');
const smallDrop=(x,y,s,face)=>{const g=qid('d');return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><defs>${lg(g,'#CFF0FF','#5AB4F0')}</defs><path d="M0 -14 Q11 0 11 6 A11 11 0 0 1 -11 6 Q-11 0 0 -14Z" fill="url(#${g})"/><ellipse cx="-4" cy="1" rx="2.4" ry="3.4" fill="#fff" opacity=".7"/>${face?`<circle cx="-3.4" cy="5" r="1.4" fill="#2A3A6A"/><circle cx="3.4" cy="5" r="1.4" fill="#2A3A6A"/><path d="M-2 8.6 Q0 10.4 2 8.6" stroke="#2A3A6A" stroke-width="1" fill="none" stroke-linecap="round"/>`:''}</g>`};
const flake=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"><path d="M0 -8V8M-7 -4L7 4M-7 4L7 -4"/></g>`;
// 地球儀：中心 (cx,cy)、半徑 r；light 'l'／'r' 燈在哪邊；tw 台灣在哪：'lit'／'dark'／'' ；stand 有沒有底座
function globe(cx,cy,r,o={}){const g=qid('gl');const lit=o.light||'l';const k=r/100;
 const tw=o.tw;// 台灣在亮面或暗面：用經度位置表示（亮面在燈那邊）
 const twx=tw==='lit'?(lit==='l'?-42:42):tw==='dark'?(lit==='l'?52:-52):null;
 const land=(dx)=>`<g transform="translate(${dx} 0)"><path d="M-62 -40 Q-40 -66 -6 -60 Q18 -54 22 -30 Q10 -24 -2 -30 Q-14 -10 -30 -16 Q-50 -10 -60 -26Z" fill="#8FD8A0"/><path d="M-14 6 Q8 -2 24 10 Q30 30 12 48 Q-4 50 -10 34 Q-20 22 -14 6Z" fill="#9FDDA8"/><path d="M40 -20 Q60 -30 74 -14 Q70 4 54 2 Q42 -4 40 -20Z" fill="#8FD8A0"/><path d="M-70 20 Q-56 12 -46 26 Q-50 40 -64 38Z" fill="#A8E0B0"/></g>`;
 let d=`<defs>${rg(g+'o','#8FD4FF','#3A88D8',.38,.32,.8)}<clipPath id="${g}c"><circle cx="0" cy="0" r="100"/></clipPath>${lg(g+'n','#14164A','#14164A',1,0)}${rg(g+'h','#FFF6C8','#FFF6C8',.5,.5,.5,.85,0)}</defs>`;
 if(o.stand)d+=`<path d="M-20 128 H20 L14 112 H-14Z" fill="#C8A0D8"/><path d="M0 100 V114" stroke="#B88AC8" stroke-width="8"/><path d="M-112 0 A112 112 0 0 1 104 -40" stroke="#E8C870" stroke-width="7" fill="none" stroke-linecap="round" transform="rotate(-20)"/>`;
 if(o.glow)d+=`<circle r="${o.glow}" fill="url(#${g}h)"/>`;
 d+=`<g clip-path="url(#${g}c)"><circle r="100" fill="url(#${g}o)"/>${land(o.spin||0)}`;
 if(twx!=null)d+=`<g transform="translate(${twx} -6)"><path d="M0 -12 Q6 -8 5 2 Q3 10 -1 13 Q-5 6 -4 -2 Q-3 -9 0 -12Z" fill="#7BCB72"/></g>`;
 // 暗面
 d+=`<path d="${lit==='l'?'M0 -100 A100 100 0 0 1 0 100 Q30 0 0 -100Z M0 -100 H120 V100 H0':'M0 -100 A100 100 0 0 0 0 100 Q-30 0 0 -100Z M0 -100 H-120 V100 H0'}" fill="#1A1C5C" opacity=".58"/>`;
 d+=`</g><path d="M-62 -58 Q-30 -88 12 -86" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".45"/>`;
 if(twx!=null){d+=`<g transform="translate(${twx} -6)"><circle r="20" fill="none" stroke="${tw==='lit'?'#FF6F91':'#FFE27A'}" stroke-width="4"/><path d="${star5(0,-30,8)}" fill="${tw==='lit'?'#FF6F91':'#FFE27A'}"/></g>`}
 if(o.arrow)d+=`<path d="M-80 108 Q0 140 80 108" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/><path d="M72 98 L88 108 L72 120" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
 return `<g transform="translate(${f(cx)} ${f(cy)}) scale(${f(k*1000)/1000})">${d}</g>`}
// 小燈（燈罩＋發光）
const lamp=(x,fy,s=1)=>{const g=qid('lp');return `<g transform="translate(${x} ${fy}) scale(${s})"><defs>${rg(g,'#FFF4B8','#FFF4B8',.5,.5,.5,.95,0)}</defs><circle cx="0" cy="-118" r="120" fill="url(#${g})"/><ellipse cx="0" cy="0" rx="34" ry="8" fill="#C8A0D8"/><path d="M-4 0 V-86" stroke="#B88AC8" stroke-width="8" stroke-linecap="round"/><path d="M-36 -84 H36 L22 -134 H-22Z" fill="#FFE27A"/><path d="M-30 -84 H30" stroke="#F2B83A" stroke-width="4"/><circle cx="0" cy="-80" r="12" fill="#FFF8D8"/></g>`};
// 夜晚臥室（自己的房間的顏色：牆、窗簾跟著房間設定，沒有就粉紅）
function bedroom(o={}){const g=qid('br');let wall=['#3A3A8A','#4E4AA0'],cur='#FF8FC8';
 try{const w=roomGet('wall');wall={pink:['#5A3A86','#7A4AA0'],blue:['#2E3E8A','#4A5AAE'],mint:['#2E5A7A','#3E7A8A'],purple:['#4A3A8E','#6A4AAA']}[w]||wall;cur={pink:'#FF8FC8',lace:'#F4F0FF',star:'#5A5ABA'}[roomGet('curtain')]||cur}catch(e){}
 if(!o.night)wall=['#FFE6F2','#FFF4FA'];
 let d=`<defs>${lg(g+'w',wall[0],wall[1])}${lg(g+'f','#B88A5E','#9A6E46')}${lg(g+'s','#1C2466','#3A4AA6')}</defs><rect width="800" height="400" fill="url(#${g}w)"/>`;
 for(let i=0;i<26;i++)d+=`<circle cx="${(i*97+30)%800}" cy="${(i*53+20)%270}" r="3" fill="#FFFFFF" opacity="${o.night?.12:.5}"/>`;
 d+=`<rect y="300" width="800" height="100" fill="url(#${g}f)"/><rect y="300" width="800" height="6" fill="#8A5E3A" opacity=".5"/>`;
 // 窗戶（右上）＋月亮
 d+=`<rect x="520" y="56" width="190" height="150" rx="12" fill="url(#${g}s)"/>${moonI(600,110,26)}${sparks([[660,90,5],[560,160,4],[680,170,4],[640,140,3]],'#FFF6C8')}<path d="M520 131 H710 M615 56 V206" stroke="#FFFFFF" stroke-width="6"/><rect x="520" y="56" width="190" height="150" rx="12" fill="none" stroke="#FFFFFF" stroke-width="8"/>`;
 d+=`<path d="M500 44 H556 Q546 130 566 222 H500Z" fill="${cur}" opacity=".92"/><path d="M730 44 H674 Q684 130 664 222 H730Z" fill="${cur}" opacity=".92"/><rect x="492" y="38" width="246" height="10" rx="5" fill="#C99A6A"/>`;
 if(o.night)d+=`<path d="M560 206 L470 400 H760 L700 206Z" fill="#FFF6C8" opacity=".08"/>`;
 return d}
// 床（中間偏左）：主角躺著（只露出頭）、蓋星星被子
function bedWithHero(o={}){const g=qid('bd');const x=150,w=380;
 let d=`<defs>${lg(g+'b','#FFC0DC','#FF94C2')}${lg(g+'q','#8FA8FF','#6A80E8')}</defs>`;
 d+=`<rect x="${x-14}" y="150" width="26" height="200" rx="12" fill="#C99A6A"/><rect x="${x+w-12}" y="216" width="24" height="134" rx="11" fill="#C99A6A"/>`;
 d+=`<rect x="${x}" y="240" width="${w}" height="80" rx="18" fill="url(#${g}b)"/>`;
 d+=`<ellipse cx="${x+80}" cy="226" rx="70" ry="28" fill="#FFFFFF"/><ellipse cx="${x+70}" cy="218" rx="40" ry="10" fill="#FFF" opacity=".6"/>`;
 d+=heroHead(x+92,o.sit?160:196,o.sit?150:128,pj(),{eyes:o.eyes,mouth:o.mouth});
 d+=`<path d="M${x+120} 222 Q${x+250} 206 ${x+w+6} 226 L${x+w+10} 300 Q${x+240} 318 ${x+84} 300 Q${x+92} 250 ${x+120} 222Z" fill="url(#${g}q)"/>`+sparks([[x+190,256,8],[x+270,248,7],[x+330,272,8],[x+230,286,6]],'#FFE27A');
 return d}

const B26={};
B26.earthspin=[
 // 1 晚上，公主躺在床上，看著窗外的月亮問：「太陽到哪裡去了？」
 ()=>bedroom({night:1})+bedWithHero({})+pet(560,318,96)+bubble(300,40,190,96,sunI(360,88,22)+qmark(430,92,1.3),'l')+sparks([[480,40,6]]),
 // 2 嘀嘀拿出一顆會發光的地球儀，再打開一盞小燈：「這盞燈，就是太陽。」
 ()=>bedroom({night:1})+`<rect width="800" height="400" fill="#0A0A30" opacity=".25"/>`+lamp(190,330,1.1)+globe(420,206,62,{light:'l',stand:1,glow:150})+didi(520,330,170,'talk',1)+hero(650,340,210,plain())+bubble(80,22,190,70,sunI(150,57,18)+`<path d="M196 57 H236" stroke="#C9B8E8" stroke-width="5" stroke-linecap="round"/><path d="M228 49 L240 57 L228 65" stroke="#C9B8E8" stroke-width="5" fill="none" stroke-linecap="round"/>`,'l'),
 // 3 嘀嘀慢慢轉動地球儀。對著燈的那一面亮亮的，是白天；另一面暗暗的，是晚上。
 ()=>bedroom({night:1})+`<rect width="800" height="400" fill="#0A0A30" opacity=".35"/>`+lamp(150,330,1.05)+globe(400,190,110,{light:'l',glow:220,arrow:1})+sunI(330,70,16)+moonI(486,62,16)+didi(620,340,160,'happy',1),
 // 4 公主在地球儀上找到台灣：「台灣現在亮亮的，是白天！」
 ()=>bedroom({night:1})+`<rect width="800" height="400" fill="#0A0A30" opacity=".3"/>`+lamp(130,330,1)+globe(380,196,104,{light:'l',tw:'lit',glow:200})+hero(600,350,230,plain(),{mouth:'open'})+bubble(470,24,130,70,sunI(535,59,20),'b')+sparks([[318,140,7],[300,190,5]]),
 // 5 嘀嘀再轉一轉，台灣轉到暗暗的那一邊：「現在，台灣是晚上了。」
 ()=>bedroom({night:1})+`<rect width="800" height="400" fill="#0A0A30" opacity=".3"/>`+lamp(130,330,1)+globe(380,196,104,{light:'l',tw:'dark',glow:200,arrow:1})+didi(610,340,170,'talk',1)+bubble(470,24,130,70,moonI(535,59,22,'#F2C94C')+sparks([[560,44,5]]),'b'),
 // 6 公主問：「那地球另一邊的小朋友呢？」嘀嘀說：「他們那邊正好是白天，起床上學囉！」
 ()=>bedroom({night:1})+`<rect width="800" height="400" fill="#0A0A30" opacity=".3"/>`+lamp(130,330,1)+globe(380,196,104,{light:'l',tw:'dark',glow:200})+bubble(184,30,128,78,(()=>{const k=(x,c)=>`<circle cx="${x}" cy="62" r="9" fill="#FFE4D4"/><path d="M${x-9} 60 Q${x} 46 ${x+9} 60" fill="#6A4A3A"/><rect x="${x-9}" y="72" width="18" height="20" rx="7" fill="${c}"/><rect x="${x+5}" y="74" width="8" height="12" rx="3" fill="#FFB84D"/><circle cx="${x-3}" cy="63" r="1.4" fill="#3A2A5C"/><circle cx="${x+3}" cy="63" r="1.4" fill="#3A2A5C"/>`;return sunI(286,50,9)+k(224,'#7FC8FF')+k(256,'#FF8FB1')})(),'r')+hero(560,350,220,plain())+didi(690,340,150,'talk',1),
 // 7 原來，太陽沒有下山去睡覺，是地球自己在轉圈圈。
 ()=>bg('sky51earth')+`<rect width="800" height="400" fill="#000" opacity=".05"/>`+`<g transform="translate(250 170)"><path d="M-130 40 Q0 110 130 40" stroke="#FFE27A" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="2 16"/><path d="M118 28 L138 42 L116 54" stroke="#FFE27A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`+didi(640,390,150,'happy',1)+pet(520,392,90),
 // 8 地球轉一圈，就是一天：有白天，也有晚上。
 ()=>bg('sky51night')+`<rect width="800" height="400" fill="#000" opacity=".1"/>`+sunI(120,90,30)+globe(400,180,118,{light:'l',tw:'lit',arrow:1})+moonI(650,80,24)+sparks([[700,140,6],[600,40,5],[730,60,4]],'#FFF6C8')+hero(620,392,170,plain())+pet(700,392,74),
 // 9 公主打了一個呵欠：「晚安，太陽。明天早上，台灣會再轉回來找你！」
 ()=>bedroom({night:1})+bedWithHero({sit:1,eyes:'closed',mouth:'yawn'})+pet(560,318,90)+bubble(300,30,170,80,moonI(350,70,20,'#F2C94C')+`<text x="420" y="82" text-anchor="middle" font-size="30" font-weight="700" fill="#9A7AE0">Zz</text>`,'l')+sparks([[480,40,6],[260,60,5]])];
B26.dropjourney=[
 // 1 高高的山頂上，下了一場雪。雪裡面，住著一顆小水滴，叫做滴滴。
 ()=>bg('river53peak')+`<rect width="800" height="400" fill="#E8F4FF" opacity=".25"/>`+[[120,60],[220,120],[330,40],[460,90],[600,50],[700,130],[540,170],[260,200],[660,230],[150,250]].map(([x,y])=>flake(x,y,1.2)).join('')+`<ellipse cx="400" cy="232" rx="110" ry="40" fill="#FFFFFF"/><ellipse cx="370" cy="218" rx="60" ry="22" fill="#F4FAFF"/>`+drop(410,200,96,'happy'),
 // 2 天氣變暖了，雪慢慢融化，滴滴醒過來說：「我要去旅行！」
 ()=>bg('river53peak')+sunI(130,80,34)+`<ellipse cx="400" cy="250" rx="90" ry="26" fill="#FFFFFF" opacity=".9"/>`+[[330,270],[470,272],[400,284]].map(([x,y])=>smallDrop(x,y,1.1)).join('')+drop(400,190,120,'talk')+sparks([[480,130,8],[320,140,6]]),
 // 3 滴滴從山頂往下流，遇到好多好多小水滴，大家一起變成一條小溪。
 ()=>bg('river53stream')+drop(400,300,90,'happy')+[[330,250,1.3],[470,250,1.2],[300,320,1.1],[500,330,1.3],[360,350,1],[440,360,1.1],[260,280,.9],[540,290,1]].map(([x,y,s])=>smallDrop(x,y,s,1)).join('')+sparks([[400,220,7]]),
 // 4 小溪一邊唱歌一邊往下流，跟別的小溪合在一起，變成一條大河。
 ()=>bg('river53stream')+`<path d="M260 210 Q330 250 380 300 M560 210 Q480 250 420 300" stroke="#9FD8FF" stroke-width="16" fill="none" stroke-linecap="round" opacity=".7"/><path d="M400 300 Q400 350 380 400" stroke="#7FC4F0" stroke-width="44" fill="none" stroke-linecap="round" opacity=".8"/>`+drop(300,250,70,'happy',-16)+smallDrop(500,250,1.6,1)+notes([[340,160,'#7A5AC0'],[460,150,'#FF6F91'],[400,120,'#5AA8F0']])+drop(400,350,70,'talk'),
 // 5 大河流過一個大大的湖。湖是陸地上的一大片水，小鴨在上面游來游去。
 ()=>bg('river53lake')+(()=>{const dk=(x,y,s,fl)=>{const b=round26('duck','down',{}).replace(/^<svg /,`<svg x="${f(x-50*s)}" y="${f(y-80*s)}" width="${f(100*s)}" height="${f(100*s)}" `);const cl=qid('dc');return `<defs><clipPath id="${cl}"><rect x="${x-60*s}" y="${y-90*s}" width="${120*s}" height="${90*s}"/></clipPath></defs><g${fl?` transform="translate(${f(x*2)} 0) scale(-1 1)"`:''}><g clip-path="url(#${cl})">${b}</g><ellipse cx="${x}" cy="${y}" rx="${36*s}" ry="${6*s}" fill="#BFE6FF" opacity=".8"/></g>`};return dk(300,300,1.2)+dk(380,320,.9,1)+dk(560,290,1)})()+drop(460,250,80,'happy'),
 // 6 公主在湖邊揮揮手：「滴滴，旅行愉快！」大河繼續流，越流越寬。
 ()=>bg('river53')+hero(230,392,200,plain(),{mouth:'open'})+pet(330,392,84)+drop(470,262,66,'talk')+`<path d="M520 262 Q560 250 580 232 M524 276 Q570 272 596 258" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`+hearts([[300,150,10],[350,130,8]]),
 // 7 最後，滴滴撲通一聲，流進了好大好大的海！
 ()=>bg('river53sea')+`<g transform="translate(560 320)"><path d="M-60 10 Q-40 -30 -20 4 Q0 -46 20 4 Q40 -30 60 10Z" fill="#FFFFFF" opacity=".9"/>${[[-50,-30],[50,-34],[-20,-56],[24,-60]].map(([x,y])=>smallDrop(x,y,.9)).join('')}</g>`+drop(560,250,96,'happy')+`<text x="660" y="220" font-size="30" font-weight="700" fill="#FFFFFF" stroke="#3E86D8" stroke-width="1">撲通！</text>`,
 // 8 太陽曬呀曬，滴滴變得輕輕的，飛上天空，變成了一朵雲。
 ()=>bg('river53sea')+sunI(735,58,30)+[[360,300],[420,250],[480,200]].map(([x,y],i)=>`<path d="M${x} ${y} q-10 -16 0 -32 q10 -16 0 -32" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity="${.5+i*.15}"/>`).join('')+cloud(520,110,220,'#FFFFFF')+`<g transform="translate(520 100)"><circle cx="-16" cy="-2" r="5" fill="#2A3A6A"/><circle cx="16" cy="-2" r="5" fill="#2A3A6A"/><circle cx="-14" cy="-4" r="1.6" fill="#fff"/><circle cx="18" cy="-4" r="1.6" fill="#fff"/><path d="M-8 10 Q0 18 8 10" stroke="#2A3A6A" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="-30" cy="10" rx="7" ry="4" fill="#FF8FB1" opacity=".6"/><ellipse cx="30" cy="10" rx="7" ry="4" fill="#FF8FB1" opacity=".6"/></g>`,
 // 9 雲飄到山上，又下起雨和雪。滴滴笑著說：「我要再旅行一次！」
 ()=>bg('river53peak')+cloud(330,90,240,'#E8F0FA')+[[260,150],[300,180],[340,150],[380,180]].map(([x,y])=>smallDrop(x,y,.8)).join('')+[[420,160],[460,200]].map(([x,y])=>flake(x,y,1.2)).join('')+drop(560,230,100,'happy')+`<path d="M640 120 A70 70 0 1 1 590 110" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/><path d="M582 98 L594 112 L578 120" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`+sparks([[500,140,7],[640,280,6]])];
G.__B26=B26;G.__b26={globe,bedroom,bedWithHero,place,hero,pet};
function install(){try{if(!G.ART99||!ART99.books)return false;Object.keys(B26).forEach(id=>{const cur=ART99.books[id];if(cur&&cur.length&&!cur.__b26)return;
  const fns=B26[id].map(fn=>function(){if(G.__b26off)return '';Q=0;try{return fn()}catch(e){console.log('book26',id,e);return ''}});fns.__b26=1;ART99.books[id]=fns});return true}catch(e){console.log('book26 install',e);return false}}
if(!install())setTimeout(install,0);
}catch(e){console.log('n26f_books',e)}}).toString()+')()')})();
