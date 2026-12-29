/* ================= 2.4 浴室（m9zr_bath24.js）—— 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 給 BATH。說明：dev/bath24.md。台詞：lines/bt24.tsv（BT24_）＋ lines/bt24_ssml.json。測試：qa/v24/bath/。原始碼：qa/v24/bath/src（mk.py 合成這個檔）。
 * 遊樂園「我的家」新畫面 bath24「浴室」：動手玩學正確的刷牙、洗澡（含洗頭），也可以幫寵物洗澡。不鎖章節，做完一次給寶石（今天第一次 3 顆、之後 1 顆）。
 * 內容照衛福部、國健署、食藥署和兒童牙科資料（出處在 dev/bath24.md）；查不到一致說法的（先洗頭還是先洗身體）不寫死。
 * 畫面得體：主角洗澡只畫頭，脖子以下一律是浴缸邊、不透明的水和厚厚的泡泡；洗頭用泡泡帽；擦乾後是大毛巾、浴袍、睡衣的半身像。
 * 遊樂園禮物：bt_duck 浴缸小鴨、bt_toothbrush 恐龍牙刷、bt_bubble 彩色泡泡沐浴（G22.ART／SIL）。修正 ROUTINE.brush 最後一步「漱漱口」→「吐掉泡泡」。
 * 動畫只用移動、旋轉（物品、頭輕輕往後仰）、淡入、亮光；角色不放大縮小。減少動態、流暢模式都停。語音只用 say()（沒錄音只出字幕），不用裝置語音。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
let UID=0;const uid=p=>(p||'bt')+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const boy=()=>{try{return window.HERO==='prince'}catch(e){return false}};
const snd=k=>{try{sfx(k)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const RM=()=>{try{return !!reduced||!!S.lite||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const PHONE=()=>Math.min(innerWidth,innerHeight)<=500;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
/* ---------- 美術（全部程式畫；平塗＋柔和漸層＋白色亮點，沒有黑色描邊；漸層 id 每次都不同） ---------- */
const f1=v=>Math.round(v*10)/10;
const st5=(cx,cy,R,k=.45)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*k:R;d+=(i?'L':'M')+f1(cx+r*Math.cos(a))+' '+f1(cy+r*Math.sin(a))}return d+'Z'};
const spk=(x,y,r,c='#FFFFFF',cls='')=>`<path${cls?` class="${cls}"`:''} d="M${x} ${f1(y-r)} Q${f1(x+r*.18)} ${f1(y-r*.18)} ${f1(x+r)} ${y} Q${f1(x+r*.18)} ${f1(y+r*.18)} ${x} ${f1(y+r)} Q${f1(x-r*.18)} ${f1(y+r*.18)} ${f1(x-r)} ${y} Q${f1(x-r*.18)} ${f1(y-r*.18)} ${x} ${f1(y-r)}Z" fill="${c}"/>`;
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</linearGradient>`;
const rg=(id,stops,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a!=null?` stop-opacity="${a}"`:''}/>`).join('')}</radialGradient>`;
const mx=(a,b,t)=>{try{return mix(a,b,t)}catch(e){return a}};
// 隨機但可重現（每次玩不一樣，同一局畫面重畫時一樣）
const rnd=seed=>{let s=(seed|0)||1;return ()=>{s=(s*16807)%2147483647;return (s&0xffff)/65536}};
const BUBC=['#FFB3D1','#B3E0FF','#FFE59A','#C8F2B8','#D9C2FF','#FFD0A8'];
/* 一顆泡泡（白色或彩色）：用共用的漸層 */
function bub(x,y,r,u,ci){const fill=ci==null?`url(#${u}b)`:`url(#${u}c${ci})`;
 return `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}"/><ellipse cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" rx="${f1(r*.28)}" ry="${f1(r*.18)}" fill="#FFFFFF" opacity=".85" transform="rotate(-30 ${f1(x-r*.35)} ${f1(y-r*.4)})"/>`}
function bubDefs(u){return rg(u+'b',[[0,'#FFFFFF'],[.7,'#F4FAFF'],[1,'#D8ECFF']],.42,.38,.62)+BUBC.map((c,i)=>rg(u+'c'+i,[[0,'#FFFFFF'],[.55,mx(c,'#FFFFFF',.45)],[1,c]],.42,.38,.62)).join('')}
/* 一大片厚厚的泡泡（x0..x1，上緣 y，往下塞滿到 y+h）；colorful＝彩色泡泡沐浴 */
function foamBank(x0,x1,y,h,u,o={}){const R=rnd(o.seed||7);let s='';const rows=Math.max(2,Math.round(h/14));
 // 底：一整片白色（不透明，什麼都看不到）
 s+=`<path d="M${x0} ${y+10} Q${(x0+x1)/2} ${y-4} ${x1} ${y+10} V${y+h} H${x0}Z" fill="url(#${u}b)"/>`;
 for(let r=rows-1;r>=0;r--){const yy=y+r*(h/rows)+4;const n=Math.round((x1-x0)/22);for(let i=0;i<=n;i++){const x=x0+(i+.5*(r%2))*(x1-x0)/n+(R()-.5)*8;if(x<x0-4||x>x1+4)continue;
  const rr=10+R()*9-(r===0?0:2);s+=bub(x,yy+(R()-.5)*6,rr,u,o.color?Math.floor(R()*6):null)}}
 return s}
/* ===== 主角的頭（只畫頭；脖子以下交給泡泡、浴缸邊、毛巾、浴袍） =====
 o：{boy, hair, skin, eye:[深,淺], eyes:'open'|'closed'|'happy', mouth:'smile'|'open'|'o', wet, foam:0..3, color(彩色泡泡), drops, fluffy}
 座標：臉中心 (0,0)，臉寬約 92，頭頂約 y-58，下巴 y+44 */
function heroLook(){let hair='#8A5238',skin='#FFE4D4',ec=null,boy=false;try{boy=window.HERO==='prince';const L=S.look||{};hair=(ITEM[L.hair]||{}).c||hair;skin=(SKT&&SKT[L.skin])||skin;ec=EYEC&&EYEC[L.eye]}catch(e){}
 return {boy,hair,skin,eye:ec||(boy?['#1E3A6A','#4F9AE0']:['#3A2A5C','#7A5CD0'])}}
function head(o,u){const boy=!!o.boy,hc=o.wet?mx(o.hair,'#1A1030',.22):o.hair,hl=mx(hc,'#FFFFFF',.38),sk=o.skin||'#FFE4D4',skd=mx(sk,'#E89A80',.35),ec=o.eye||['#3A2A5C','#7A5CD0'];
 let d=`<defs>${lg(u+'h',[[0,mx(hc,'#FFFFFF',.12)],[1,mx(hc,'#2A1830',.12)]])}${lg(u+'s',[[0,sk],[1,mx(sk,'#FFC8B0',.5)]])}${bubDefs(u)}</defs>`;
 // 後面的頭髮（公主長髮；被泡泡、毛巾蓋住的部分不用管）
 if(!boy)d+=`<path d="M-50 -6 Q-56 -60 0 -62 Q56 -60 50 -6 Q60 40 56 ${o.fluffy?84:78} Q30 ${o.fluffy?92:86} 0 84 Q-30 ${o.fluffy?92:86} -56 ${o.fluffy?84:78} Q-60 40 -50 -6Z" fill="url(#${u}h)"/>`+(o.fluffy?`<path d="M-58 40 q-10 14 -2 30 M58 40 q10 14 2 30" stroke="${hc}" stroke-width="10" stroke-linecap="round" fill="none"/>`:'');
 else d+=`<path d="M-48 -4 Q-52 -58 0 -60 Q52 -58 48 -4 Q50 14 44 22 Q-0 30 -44 22 Q-50 14 -48 -4Z" fill="url(#${u}h)"/>`;
 // 脖子
 d+=`<path d="M-15 36 V62 H15 V36Z" fill="${skd}" opacity=".9"/>`;
 // 耳朵（王子露耳朵）
 if(boy)d+=`<ellipse cx="-46" cy="6" rx="7" ry="9" fill="${sk}"/><ellipse cx="46" cy="6" rx="7" ry="9" fill="${sk}"/><ellipse cx="-46" cy="7" rx="3" ry="4.6" fill="${skd}" opacity=".5"/><ellipse cx="46" cy="7" rx="3" ry="4.6" fill="${skd}" opacity=".5"/>`;
 // 臉
 d+=`<ellipse cx="0" cy="2" rx="45" ry="43" fill="url(#${u}s)"/>`;
 // 眼睛
 const E=x=>{const L=x<0;if(o.eyes==='closed')return `<path d="M${x-9} 3 Q${x} 10 ${x+9} 3" stroke="${ec[0]}" stroke-width="3" fill="none" stroke-linecap="round"/>`+(boy?'':`<path d="M${x+(L?-9:9)} 3 l${L?-4:4} -2 M${x+(L?-6:6)} 6 l${L?-3:3} 1" stroke="${ec[0]}" stroke-width="2" stroke-linecap="round"/>`);
  if(o.eyes==='happy')return `<path d="M${x-9} 6 Q${x} -4 ${x+9} 6" stroke="${ec[0]}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  const rx=boy?7.4:8.4,ry=boy?8.2:10;
  return `<ellipse cx="${x}" cy="2" rx="${rx}" ry="${ry}" fill="${ec[0]}"/><ellipse cx="${x}" cy="${boy?4:5}" rx="${rx-1.6}" ry="${ry-3.6}" fill="${ec[1]}"/><circle cx="${x-2.4}" cy="-2" r="${boy?2.8:3.2}" fill="#FFFFFF"/><circle cx="${x+2.6}" cy="${boy?5.6:6.6}" r="1.4" fill="#FFFFFF" opacity=".9"/>`
   +(boy?'':`<path d="M${x+(L?-7:7)} -6 l${L?-4:4} -4 M${x+(L?-3:3)} -8.6 l${L?-2:2} -5 M${x+(L?-8.6:8.6)} -1.6 l${L?-4.6:4.6} -1.6" stroke="${ec[0]}" stroke-width="2" stroke-linecap="round"/>`)};
 d+=E(-18)+E(18);
 if(boy)d+=`<path d="M-26 -13 Q-18 -17 -10 -14 M10 -14 Q18 -17 26 -13" stroke="${mx(o.hair,'#2A1830',.3)}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`;
 // 腮紅、鼻子、嘴巴
 d+=`<ellipse cx="-27" cy="17" rx="8" ry="5" fill="#FF9FB8" opacity=".55"/><ellipse cx="27" cy="17" rx="8" ry="5" fill="#FF9FB8" opacity=".55"/><ellipse cx="0" cy="11" rx="2" ry="1.4" fill="${skd}" opacity=".7"/>`;
 if(o.mouth==='open')d+=`<path d="M-9 20 Q0 34 9 20Z" fill="#D94F70"/><path d="M-5 27 Q0 31 5 27 Q0 24 -5 27Z" fill="#FF9FB0"/>`;
 else if(o.mouth==='o')d+=`<ellipse cx="0" cy="24" rx="4.4" ry="5" fill="#D94F70"/>`;
 else d+=`<path d="M-9 21 Q0 29 9 21" stroke="#C0466A" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 // 前面的頭髮（瀏海）
 if(!boy)d+=`<path d="M-48 2 Q-54 -54 0 -58 Q54 -54 48 2 Q42 -24 24 -30 Q14 -18 -2 -28 Q-16 -16 -30 -28 Q-44 -22 -48 2Z" fill="url(#${u}h)"/>
  <path d="M-48 -2 Q-56 30 -48 58 Q-40 40 -40 8Z M48 -2 Q56 30 48 58 Q40 40 40 8Z" fill="url(#${u}h)"/>
  <path d="M-34 -40 Q-16 -52 8 -50" stroke="${hl}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
 else d+=`<path d="M-46 0 Q-52 -56 0 -58 Q50 -56 46 0 Q44 -22 32 -28 Q18 -16 -6 -30 Q-24 -18 -36 -24 Q-44 -16 -46 0Z" fill="url(#${u}h)"/><path d="M-30 -42 Q-12 -52 10 -50" stroke="${hl}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
 // 濕濕的水滴
 if(o.wet&&!o.foam)d+=[[-50,24],[50,30],[-36,-46],[30,-50]].map(([x,y],i)=>`<path class="bt24drip" style="--dl:${i*.3}s" d="M${x} ${y-6} Q${x+4} ${y} ${x} ${y+4} Q${x-4} ${y} ${x} ${y-6}Z" fill="#8FD0FF"/>`).join('');
 // 泡泡帽（洗頭）
 if(o.foam){const R=rnd(11+o.foam);const lv=o.foam;const cl=o.color;
  if(lv===1)d+=bub(-6,-56,12,u,cl?0:null)+bub(8,-60,9,u,cl?2:null);
  else{const top=lv>=3?-92:-74,w=lv>=3?60:54;let s=`<path d="M${-w} -14 Q${-w-6} ${top} 0 ${top-4} Q${w+6} ${top} ${w} -14 Q30 -30 0 -26 Q-30 -30 ${-w} -14Z" fill="url(#${u}b)"/>`;
   const pts=lv>=3?[[-50,-24,14],[-36,-50,17],[-12,-70,18],[14,-74,17],[38,-56,16],[52,-30,13],[-26,-30,12],[2,-44,15],[28,-34,12],[-4,-88,12],[22,-90,9],[-30,-78,10]]:[[-46,-22,13],[-30,-44,15],[-6,-58,16],[18,-58,15],[40,-40,14],[50,-20,11],[-14,-32,12],[14,-36,12]];
   pts.forEach(([x,y,r],i)=>{s+=bub(x,y,r,u,cl?i%6:null)});
   if(lv>=3)s+=bub(-62,-82,6,u,cl?1:null)+bub(64,-70,7,u,cl?3:null)+bub(52,-100,5,u,cl?4:null);d+=s}}
 return d}
/* 主角在浴缸裡：頭＋前面一大片泡泡（下巴以下全部蓋住） */
function heroInTub(o,u){return `<g class="bt24hero">${head(o,u)}</g>`}
/* ===== 半身像（擦乾、穿衣、吹頭髮）：大毛巾、浴袍、睡衣 ===== */
function bust(o,u){const L=heroLook();const k=o.wear||'towel';const c=o.c||(L.boy?'#7FB8FF':'#FFB3D1');
 let d=`<defs>${lg(u+'w',[[0,mx(c,'#FFFFFF',.25)],[1,mx(c,'#7A5AA0',.12)]])}</defs>`;
 const body=`M-90 150 Q-92 86 -40 66 Q0 58 40 66 Q92 86 90 150Z`;
 if(k==='towel')d+=`<path d="${body}" fill="url(#${u}w)"/><path d="M-80 104 Q0 92 80 104 M-86 128 Q0 116 86 128" stroke="#FFFFFF" stroke-width="5" opacity=".55" fill="none"/>`;
 else if(k==='robe')d+=`<path d="${body}" fill="url(#${u}w)"/><path d="M-36 64 Q-20 92 0 120 Q20 92 36 64 Q46 70 52 80 Q24 110 0 150 Q-24 110 -52 80 Q-46 70 -36 64Z" fill="${mx(c,'#FFFFFF',.55)}"/><path d="M-60 132 H60" stroke="${mx(c,'#7A5AA0',.25)}" stroke-width="10" stroke-linecap="round"/><path d="M-30 74 Q-14 96 0 116" stroke="#FFFFFF" stroke-width="3" opacity=".7" fill="none"/>`;
 else d+=`<path d="${body}" fill="url(#${u}w)"/><path d="M-26 64 Q0 84 26 64" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round"/>${[[-56,100],[40,96],[-20,124],[58,132],[8,104]].map(([x,y])=>`<path d="${st5(x,y,7)}" fill="#FFF4B8"/>`).join('')}<circle cx="0" cy="96" r="3.4" fill="#FFFFFF"/><circle cx="0" cy="116" r="3.4" fill="#FFFFFF"/>`;
 // 頭在衣服上面（脖子插進領口）
 const h=head(Object.assign({},L,o),u+'k');
 return `<g>${d}<g class="bt24bh">${h}</g>${k==='towel'?`<path d="M-42 64 Q0 84 42 64 Q30 78 0 82 Q-30 78 -42 64Z" fill="${mx(c,'#FFFFFF',.35)}"/>`:''}</g>`}
/* ===== 大人的手（只畫袖子和手，不畫人） ===== */
function adultHand(u,o={}){const sl=o.sleeve||'#8C7CE6';
 return `<g><path d="M-70 -14 H-8 Q2 -14 2 -4 V8 Q2 18 -8 18 H-70Z" fill="${sl}"/><path d="M-12 -14 V18" stroke="${mx(sl,'#FFFFFF',.4)}" stroke-width="5"/>
  <path d="M-2 -10 Q20 -14 34 -8 Q42 -4 38 2 L22 2 Q34 4 34 9 Q32 13 22 12 Q28 16 24 20 Q20 22 10 18 Q0 18 -2 10Z" fill="#FFE0CC"/>
  <path d="M8 -9 Q20 -11 30 -7" stroke="#FFFFFF" stroke-width="2" opacity=".7" fill="none" stroke-linecap="round"/></g>`}
/* ===== 浴室背景（800 以內任何寬；這裡用 500×400） ===== */
function bathBG(u,o={}){const night=o.night,W=o.W||500,H=o.H||400,FY=o.fy||318;
 let d=`<defs>${lg(u+'wl',[[0,'#E4F4FF'],[1,'#F4EEFF']])}${lg(u+'fl',[[0,'#CDEBF5'],[1,'#B4DCEC']])}${lg(u+'sky',night?[[0,'#2A2F7A'],[1,'#5A5AB0']]:[[0,'#8FD4FF'],[1,'#DDF3FF']])}
  <pattern id="${u}tp" width="36" height="36" patternUnits="userSpaceOnUse"><rect x="2" y="2" width="32" height="32" rx="6" fill="#FFFFFF" opacity=".5"/></pattern></defs>
  <rect width="${W}" height="${H}" fill="url(#${u}wl)"/><rect width="${W}" height="${FY}" fill="url(#${u}tp)"/>
  <rect y="${FY}" width="${W}" height="${H-FY}" fill="url(#${u}fl)"/><path d="M0 ${FY} H${W}" stroke="#A8D4E6" stroke-width="3"/>
  ${[0,1,2,3,4,5,6].map(i=>`<path d="M${i*90+20} ${FY} L${i*90-30} ${H}" stroke="#A8D4E6" stroke-width="2" opacity=".7"/>`).join('')}`;
 // 小窗戶（白天／晚上照真實時間）
 if(o.win!==false){const wx=o.wx||34,wy=o.wy||40;d+=`<g transform="translate(${wx} ${wy})"><rect x="-6" y="-6" width="92" height="82" rx="16" fill="#FFFFFF"/><rect width="80" height="70" rx="12" fill="url(#${u}sky)"/>
  ${night?`<circle cx="56" cy="22" r="10" fill="#FFF3C4"/><circle cx="60" cy="19" r="9" fill="url(#${u}sky)"/><path d="${st5(20,20,4)}" fill="#FFF4C8"/><path d="${st5(30,48,3)}" fill="#FFF4C8"/>`:`<circle cx="58" cy="20" r="10" fill="#FFD84D"/><path d="M8 52 Q14 42 24 46 Q30 38 40 46 Q50 46 48 54Z" fill="#FFFFFF"/>`}
  <path d="M40 0 V70 M0 35 H80" stroke="#FFFFFF" stroke-width="4"/></g>`}
 return d}
/* 浴缸（前面板）：o.x 中心、o.y 浴缸邊上緣、o.w 寬；水是不透明的 */
function tubBack(u,o){const x=o.x,y=o.y,w=o.w;return `<defs>${lg(u+'wt',[[0,'#9FDBFF'],[1,'#6FC0F0']])}</defs><path d="M${x-w/2+8} ${y+6} Q${x} ${y-6} ${x+w/2-8} ${y+6} V${y+40} H${x-w/2+8}Z" fill="url(#${u}wt)"/>`}
function tubFront(u,o){const x=o.x,y=o.y,w=o.w,h=o.h||86;const L=x-w/2,R=x+w/2;
 return `<defs>${lg(u+'tf',[[0,'#FFFFFF'],[1,'#E2ECFA']])}${lg(u+'lg',[[0,'#FFE08A'],[1,'#E8B04A']])}</defs>
  <path d="M${L+30} ${y+h} l-10 22 h20 l8 -20Z M${R-30} ${y+h} l10 22 h-20 l-8 -20Z" fill="url(#${u}lg)"/>
  <path d="M${L+4} ${y+8} H${R-4} Q${R-10} ${y+h-6} ${R-50} ${y+h+4} H${L+50} Q${L+10} ${y+h-6} ${L+4} ${y+8}Z" fill="url(#${u}tf)"/>
  <rect x="${L-6}" y="${y-2}" width="${w+12}" height="18" rx="9" fill="#FFFFFF"/><path d="M${L+6} ${y+3} H${R-6}" stroke="#E6F2FF" stroke-width="3" stroke-linecap="round"/>
  <path d="M${L+24} ${y+30} Q${L+20} ${y+56} ${L+34} ${y+74}" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="${st5(R-44,y+46,6)}" fill="#FFD0E4"/><path d="${st5(L+64,y+60,4)}" fill="#C9E6FF"/>`}
/* 水龍頭（冷藍、熱紅）＋出水口 */
function faucets(u,o){const x=o.x,y=o.y;return `<defs>${lg(u+'mt',[[0,'#F4F7FF'],[1,'#B8C4DC']])}</defs>
 <rect x="${x-46}" y="${y-8}" width="92" height="16" rx="8" fill="url(#${u}mt)"/>
 <g class="bt24cold" data-k="cold"><circle cx="${x-34}" cy="${y-14}" r="13" fill="url(#${u}mt)"/><circle cx="${x-34}" cy="${y-14}" r="7" fill="#5AAEFF"/><circle cx="${x-36}" cy="${y-16}" r="2.4" fill="#FFFFFF"/></g>
 <g class="bt24hot" data-k="hot"><circle cx="${x+34}" cy="${y-14}" r="13" fill="url(#${u}mt)"/><circle cx="${x+34}" cy="${y-14}" r="7" fill="#FF6A6A"/><circle cx="${x+32}" cy="${y-16}" r="2.4" fill="#FFFFFF"/></g>
 <path d="M${x-6} ${y} V${y+16} Q${x-6} ${y+28} ${x-18} ${y+28} H${x-24}" stroke="url(#${u}mt)" stroke-width="11" fill="none" stroke-linecap="round"/>`}
/* 手拿蓮蓬頭（握把在下、出水面朝左下） */
function showerHead(u,water){return `<g><defs>${lg(u+'sh',[[0,'#F6F9FF'],[1,'#AFC0DA']])}</defs>
 ${water?`<g class="bt24spray">${[-14,-7,0,7,14].map((dx,i)=>`<path d="M${-30+dx*.4} ${10+dx} L${-80+dx*1.6} ${46+dx*1.3}" stroke="#8FD0FF" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 8" opacity=".9"/>`).join('')}</g>`:''}
 <rect x="-6" y="0" width="14" height="56" rx="7" fill="url(#${u}sh)" transform="rotate(30 0 0)"/>
 <ellipse cx="-14" cy="-2" rx="24" ry="16" fill="url(#${u}sh)" transform="rotate(-50 -14 -2)"/><ellipse cx="-20" cy="4" rx="16" ry="9" fill="#DDE8F8" transform="rotate(-50 -20 4)"/>
 ${[[-24,10],[-18,4],[-12,-2],[-26,2],[-16,12]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#8AA0C4"/>`).join('')}<path d="M-30 -10 Q-22 -18 -10 -16" stroke="#FFFFFF" stroke-width="3" opacity=".8" fill="none" stroke-linecap="round"/></g>`}
/* 瓶子：洗髮精（粉紫）、沐浴乳（黃）、寵物洗毛精（藍）、彩色泡泡沐浴（彩虹） */
function bottle(u,k){const C={sham:['#D9B8FF','#A57CF0','洗'],body:['#FFE59A','#F2B84A','浴'],pet:['#B8E6FF','#5AB4F0','寵'],rainbow:['#FFB3D1','#9AD0FF','彩']}[k]||['#D9B8FF','#A57CF0'];
 return `<g><defs>${lg(u+'bt',[[0,C[0]],[1,C[1]]])}</defs><rect x="-14" y="-30" width="28" height="44" rx="10" fill="url(#${u}bt)"/>
 <rect x="-6" y="-40" width="12" height="12" rx="3" fill="#FFFFFF"/><path d="M0 -40 V-46 H12" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/>
 <rect x="-9" y="-16" width="18" height="16" rx="5" fill="#FFFFFF" opacity=".85"/>${k==='rainbow'?['#FF8FB8','#FFD24D','#7FD39A','#7FB8FF'].map((c,i)=>`<path d="M${-6+i*4} -12 V-4" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`).join(''):k==='pet'?`<circle cx="0" cy="-7" r="3" fill="#5AB4F0"/><circle cx="-4" cy="-12" r="1.6" fill="#5AB4F0"/><circle cx="4" cy="-12" r="1.6" fill="#5AB4F0"/>`:`<path d="${st5(0,-8,5)}" fill="${C[1]}"/>`}
 <path d="M-9 -24 Q-10 -6 -8 8" stroke="#FFFFFF" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/></g>`}
/* 海綿（星星形） */
function sponge(u,c='#FFD24D'){return `<g><defs>${lg(u+'sp',[[0,mx(c,'#FFFFFF',.3)],[1,c]])}</defs><path d="M-24 -14 Q-26 -22 -16 -22 H16 Q26 -22 24 -14 L24 14 Q26 22 16 22 H-16 Q-26 22 -24 14Z" fill="url(#${u}sp)"/>${[[-12,-8],[6,-12],[14,6],[-8,8],[2,0]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${mx(c,'#C08020',.3)}" opacity=".5"/>`).join('')}<path d="M-18 -16 H6" stroke="#FFFFFF" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>`}
/* 毛巾（拿在手上的一條） */
function towel(u,c='#FFB3D1'){return `<g><defs>${lg(u+'tw',[[0,mx(c,'#FFFFFF',.3)],[1,c]])}</defs><path d="M-34 -22 Q0 -30 34 -22 Q38 0 34 24 Q0 16 -34 24 Q-38 0 -34 -22Z" fill="url(#${u}tw)"/><path d="M-30 12 Q0 6 30 12" stroke="#FFFFFF" stroke-width="4" opacity=".7" fill="none"/><path d="M-30 -14 Q0 -20 30 -14" stroke="#FFFFFF" stroke-width="3" opacity=".5" fill="none"/></g>`}
/* 防滑墊 */
function mat(u){return `<g><defs>${lg(u+'mm',[[0,'#C8F2D8'],[1,'#8FDDB0']])}</defs><rect x="-60" y="-14" width="120" height="28" rx="14" fill="url(#${u}mm)"/>${[-44,-26,-8,10,28,44].map((x,i)=>`<circle cx="${x}" cy="${i%2?4:-4}" r="4" fill="#FFFFFF" opacity=".7"/>`).join('')}</g>`}
/* 吹風機（大人拿） */
function dryer(u,on){return `<g><defs>${lg(u+'dr',[[0,'#FFC8E0'],[1,'#F08AB8']])}</defs>${on?`<g class="bt24air">${[-10,0,10].map(dy=>`<path d="M-60 ${dy} q-10 -6 -20 0 q-10 6 -20 0" stroke="#FFE9A8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}</g>`:''}
 <rect x="-44" y="-12" width="22" height="24" rx="6" fill="#F7A8CC"/><path d="M-26 -22 H18 Q30 -22 30 -6 V6 Q30 22 18 22 H-26Z" fill="url(#${u}dr)"/><rect x="0" y="16" width="16" height="40" rx="7" fill="#F08AB8"/><circle cx="10" cy="0" r="7" fill="#FFFFFF" opacity=".7"/><path d="M-18 -16 H12" stroke="#FFFFFF" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>`}
/* ===== 牙刷 =====
 k：star（星星，小朋友）、heart（愛心，小朋友）、dino（恐龍牙刷，禮物）、dad／mom（大人的，大支、細柄）
 橫放：刷頭在右（x 0..len），o.paste＝牙膏大小（0..1.6），o.flav 口味顏色 */
const BR={star:{c:['#FFB3D9','#F07AB8'],kid:1,n:'星星牙刷'},heart:{c:['#AEE8FF','#5AB8F0'],kid:1,n:'愛心牙刷'},rocket:{c:['#FFE08A','#F2A23A'],kid:1,n:'火箭牙刷'},dino:{c:['#B8F0A0','#5CC46A'],kid:1,n:'恐龍牙刷'},
 dad:{c:['#9DB4E8','#4F6FB8'],kid:0,n:'爸爸的牙刷'},mom:{c:['#E8B8F0','#B07AD0'],kid:0,n:'媽媽的牙刷'}};
const FLAV=[['#FFC0D8','#FF8FB8','草莓'],['#C8F5E0','#7FDDB0','薄荷'],['#E0CCFF','#B08CF0','葡萄']];
function brush(u,k,o={}){const B=BR[k]||BR.star,kid=B.kid,len=kid?150:190,hw=kid?16:9;let d=`<defs>${lg(u+'bh',[[0,B.c[0]],[1,B.c[1]]])}</defs>`;
 const hx=len-34; // 刷頭開始
 // 握把：小朋友的粗粗短短、大人的細細長長
 d+=`<path d="M0 ${-hw/2} Q-6 0 0 ${hw/2} H${hx-26} Q${hx-12} 5 ${hx} 4 V-4 Q${hx-12} -5 ${hx-26} ${-hw/2}Z" fill="url(#${u}bh)"/>`;
 d+=`<path d="M6 ${-hw/2+3} H${hx-30}" stroke="#FFFFFF" stroke-width="2.6" opacity=".6" stroke-linecap="round"/>`;
 if(k==='star')d+=`<path d="${st5(28,0,8)}" fill="#FFF4B8"/>`;
 if(k==='heart')d+=`<path d="M28 4 Q18 -4 23 -8 Q27 -10 28 -6 Q29 -10 33 -8 Q38 -4 28 4Z" fill="#FFFFFF"/>`;
 if(k==='rocket')d+=`<path d="M20 0 L28 -6 H38 L42 0 L38 6 H28Z" fill="#FFFFFF"/><circle cx="34" cy="0" r="2.4" fill="#7FB8FF"/>`;
 if(k==='dino')d+=`<path d="M4 ${-hw/2} l6 -8 l6 8 l6 -9 l6 9 l6 -8 l6 8 l6 -7 l6 7" fill="#8ED88A"/><circle cx="12" cy="-1" r="3.2" fill="#FFFFFF"/><circle cx="12.6" cy="-1" r="1.8" fill="#2A3A2A"/><path d="M4 4 Q10 7 16 4" stroke="#2F8A44" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="34" cy="3" r="2.2" fill="#FFE08A"/><circle cx="48" cy="-2" r="2.6" fill="#FFE08A"/>`;
 // 刷頭和刷毛（白＋淺藍）
 d+=`<rect x="${hx}" y="-6" width="34" height="12" rx="6" fill="url(#${u}bh)"/>`+[0,1,2,3,4].map(i=>`<rect x="${hx+3+i*6.2}" y="-24" width="4.6" height="19" rx="2" fill="${i%2?'#CFEAFF':'#FFFFFF'}"/>`).join('');
 // 牙膏（豌豆大小＝paste 1）
 if(o.paste>0){const p=o.paste,fl=FLAV[o.flav||0];const r=6.5*Math.sqrt(p),cx=hx+17;d+=`<defs>${rg(u+'pp',[[0,'#FFFFFF'],[.5,fl[0]],[1,fl[1]]],.4,.35,.7)}</defs><ellipse cx="${cx}" cy="${f1(-24-r*.72)}" rx="${f1(r*1.15)}" ry="${f1(r*.95)}" fill="url(#${u}pp)"/><circle cx="${f1(cx-r*.4)}" cy="${f1(-24-r*1.05)}" r="${f1(Math.max(1,r*.28))}" fill="#FFFFFF"/>`}
 // 刷牙時的泡泡
 if(o.foam)d+=`<defs>${bubDefs(u+'f')}</defs>`+[[hx+6,-28,6],[hx+18,-31,7],[hx+30,-27,5],[hx+12,-36,4]].map(([x,y,r])=>bub(x,y,r,u+'f',null)).join('');
 return `<g>${d}</g>`}
/* 牙膏（橫躺；口味色在蓋子和條紋） */
function paste(u,fl=0,sq=0){const F=FLAV[fl]||FLAV[0];return `<g><defs>${lg(u+'pt',[[0,'#FFFFFF'],[1,'#E4ECF8']])}</defs>
 <path d="M-70 -18 H18 Q26 -18 30 -10 V10 Q26 18 18 18 H-70 L-74 ${12-sq*4} V${-12+sq*4}Z" fill="url(#${u}pt)"/><rect x="-78" y="-16" width="8" height="32" rx="2" fill="#D8E2F0"/>
 <path d="M-60 -6 H6 M-60 6 H6" stroke="${F[1]}" stroke-width="5" stroke-linecap="round"/><path d="M30 -8 H40 V8 H30Z" fill="#F4F7FF"/><rect x="40" y="-11" width="12" height="22" rx="4" fill="${F[1]}"/>
 <circle cx="-20" cy="0" r="7" fill="${F[0]}"/><path d="M-62 -14 H10" stroke="#FFFFFF" stroke-width="3" opacity=".8" stroke-linecap="round"/></g>`}
/* 豌豆（用量對照） */
function pea(u){return `<g><defs>${rg(u+'pe',[[0,'#D8FFB0'],[1,'#6FC24A']],.4,.35,.7)}</defs><path d="M-26 6 Q-10 -18 24 -6 Q30 4 20 12 Q-6 22 -26 6Z" fill="#8ED86A"/><circle cx="-8" cy="2" r="7" fill="url(#${u}pe)"/><circle cx="7" cy="1" r="7" fill="url(#${u}pe)"/><circle cx="-10" cy="-1" r="2" fill="#FFFFFF" opacity=".8"/><circle cx="5" cy="-2" r="2" fill="#FFFFFF" opacity=".8"/></g>`}
/* 漱口杯（放牙刷）：c 顏色 */
function cup(u,c){return `<g><defs>${lg(u+'cu',[[0,mx(c,'#FFFFFF',.35)],[1,c]])}</defs><path d="M-24 -30 H24 L20 26 Q19 32 12 32 H-12 Q-19 32 -20 26Z" fill="url(#${u}cu)"/><path d="M-16 -24 Q-18 0 -14 24" stroke="#FFFFFF" stroke-width="3.4" opacity=".6" fill="none" stroke-linecap="round"/></g>`}
/* ===== 大嘴巴（刷牙）：500×400；12 顆牙（上 6、下 6），兩顆一區，6 區 ===== */
const TEETH=(()=>{const T=[];const up=[[98,132],[146,122],[196,116],[246,114],[296,116],[346,122]],lo=[[110,262],[156,270],[204,274],[252,276],[300,274],[348,270]];
 up.forEach(([x,y],i)=>T.push({x,y,w:48,h:62,up:1,i}));lo.forEach(([x,y],i)=>T.push({x,y,w:46,h:52,up:0,i:i+6}));
 // 6 區：上排從左到右三區，下排從右到左三區（一路接著刷，不會漏掉）
 const Z=[[0,1],[2,3],[4,5],[10,11],[8,9],[6,7]];return {T,Z}})();
function mouth(u,o={}){const pl=o.plaque||[],clean=o.clean||[],cur=o.zone;
 let d=`<defs>${rg(u+'bg',[[0,'#FFF0F6'],[1,'#FFD6E6']],.5,.5,.75)}${lg(u+'lip',[[0,'#FF9FB8'],[1,'#F0708F']])}${lg(u+'in',[[0,'#7A2A4A'],[1,'#A8466A']])}
  ${lg(u+'th',[[0,'#FFFFFF'],[1,'#EEF3FF']])}${lg(u+'gum',[[0,'#FFB8C8'],[1,'#FF9AB2']])}${rg(u+'pl',[[0,'#F6DC8A'],[1,'#EAC46A',.0]],.5,.5,.5)}</defs>
  <rect width="500" height="400" fill="url(#${u}bg)"/>
  <ellipse cx="250" cy="206" rx="232" ry="176" fill="url(#${u}lip)"/><ellipse cx="250" cy="204" rx="206" ry="150" fill="url(#${u}in)"/>
  <path d="M140 276 Q150 196 250 192 Q350 196 360 276Z" fill="#FF8FA6"/><path d="M250 206 V262" stroke="#F0708F" stroke-width="4" opacity=".5" stroke-linecap="round"/>
  <path d="M84 146 Q250 66 416 146" stroke="url(#${u}gum)" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M96 322 Q250 362 404 322" stroke="url(#${u}gum)" stroke-width="40" fill="none" stroke-linecap="round"/>
  <path d="M60 210 Q60 120 140 86" stroke="#FFFFFF" stroke-width="7" fill="none" stroke-linecap="round" opacity=".35"/>`;
 TEETH.T.forEach(t=>{const zi=TEETH.Z.findIndex(z=>z.includes(t.i));const on=zi===cur;const cl=clean.includes(zi);
  const x=t.x,y=t.y,w=t.w,h=t.h;const path=t.up?`M${x} ${y} H${x+w} V${y+h-14} Q${x+w} ${y+h} ${x+w-14} ${y+h} H${x+14} Q${x} ${y+h} ${x} ${y+h-14}Z`:`M${x} ${y+h} H${x+w} V${y+14} Q${x+w} ${y} ${x+w-14} ${y} H${x+14} Q${x} ${y} ${x} ${y+14}Z`;
  d+=`<path class="bt24tooth" data-z="${zi}" d="${path}" fill="url(#${u}th)"/>`;
  d+=`<path d="M${x+8} ${t.up?y+10:y+16} V${t.up?y+h-18:y+h-8}" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
  // 牙菌斑（黃黃霧霧的小點，刷了會慢慢不見）
  (pl[t.i]||[]).forEach((p,j)=>{d+=`<circle class="bt24pl" data-z="${zi}" cx="${f1(x+p[0]*w)}" cy="${f1(y+p[1]*h)}" r="${f1(p[2])}" fill="#EED27A" opacity="${o.fade&&o.fade[zi]!=null?f1(Math.max(0,.85*(1-o.fade[zi]))):.85}"/>`});
  if(cl)d+=spk(x+w-12,t.up?y+16:y+h-16,9,'#FFFFFF','bt24tw');
 });
 // 這一區：亮框＋來回箭頭
 if(cur!=null&&cur>=0){const ts=TEETH.Z[cur].map(i=>TEETH.T[i]);const x0=Math.min(...ts.map(t=>t.x))-6,x1=Math.max(...ts.map(t=>t.x+t.w))+6,y0=Math.min(...ts.map(t=>t.y))-6,y1=Math.max(...ts.map(t=>t.y+t.h))+6;
  d+=`<rect class="bt24zone" x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="18" fill="none" stroke="#FFE27A" stroke-width="6"/>`;
  const ay=ts[0].up?y0-22:y1+22,ax=(x0+x1)/2;d+=`<g class="bt24arw"><path d="M${ax-34} ${ay} H${ax+34}" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><path d="M${ax-34} ${ay} l12 -10 M${ax-34} ${ay} l12 10 M${ax+34} ${ay} l-12 -10 M${ax+34} ${ay} l-12 10" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/><path d="M${ax-30} ${ay} H${ax+30}" stroke="#FFC24D" stroke-width="3.4" stroke-linecap="round"/></g>`}
 return d}
/* 刷牙用的隨機牙菌斑：每顆牙 1～3 點，位置每次不同 */
function plaqueSet(seed){const R=rnd(seed);const P={};TEETH.T.forEach(t=>{const n=1+Math.floor(R()*3);P[t.i]=Array.from({length:n},()=>[.2+R()*.6,t.up?.45+R()*.45:.1+R()*.45,5+R()*6])});return P}
/* ===== 洗手台（刷牙的前後步驟） ===== */
function sinkBG(u,o={}){let d=bathBG(u,{fy:330,win:false});
 d+=`<defs>${lg(u+'mr',[[0,'#EAF8FF'],[1,'#B8DCF2']],1,1)}${lg(u+'ct',[[0,'#FFFFFF'],[1,'#E0EAF6']])}</defs>
  <g transform="translate(250 0)"><rect x="-96" y="8" width="192" height="172" rx="74" fill="#FFFFFF"/><rect x="-86" y="18" width="172" height="152" rx="64" fill="url(#${u}mr)"/><path d="M-40 70 l34 -24 M-30 104 l52 -38" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".8"/></g>
  <rect x="20" y="228" width="460" height="26" rx="12" fill="url(#${u}ct)"/><path d="M40 254 H460 V300 Q460 330 430 330 H70 Q40 330 40 300Z" fill="#F4F8FF"/>
  <ellipse cx="250" cy="238" rx="78" ry="12" fill="#D6E6F6"/><path d="M250 228 V200 H272" stroke="#C4D0E6" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="236" cy="204" r="7" fill="#C4D0E6"/>
  <path d="M60 276 H440" stroke="#E2EAF6" stroke-width="3"/>`;
 return d}
/* ===== 寵物的澡盆 ===== */
function basinBack(u,x,y,w){return `<defs>${lg(u+'bw',[[0,'#A8E0FF'],[1,'#78C6F2']])}</defs><ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="18" fill="url(#${u}bw)"/>`}
function basinFront(u,x,y,w){return `<defs>${lg(u+'bf',[[0,'#FFD6E8'],[1,'#F7A8CA']])}</defs><path d="M${x-w/2} ${y} Q${x-w/2+6} ${y+70} ${x-w/2+30} ${y+74} H${x+w/2-30} Q${x+w/2-6} ${y+70} ${x+w/2} ${y}Z" fill="url(#${u}bf)"/><ellipse cx="${x}" cy="${y}" rx="${w/2+6}" ry="10" fill="none" stroke="#FFE6F0" stroke-width="10"/><path d="M${x-w/2+22} ${y+22} Q${x-w/2+20} ${y+44} ${x-w/2+34} ${y+60}" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>${[0,1,2].map(i=>`<circle cx="${x-40+i*40}" cy="${y+44}" r="6" fill="#FFFFFF" opacity=".55"/>`).join('')}`}
/* ===== 浴缸小鴨 ===== */
function duck(u,x=0,y=0,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><defs>${lg(u+'dk',[[0,'#FFF0A0'],[1,'#FFCC3A']])}</defs>
 <path d="M-24 4 Q-26 -6 -16 -6 Q-6 -2 4 -4 Q2 -16 10 -22 Q22 -28 28 -16 Q32 -6 24 0 Q30 4 28 12 Q22 22 0 22 Q-20 22 -24 4Z" fill="url(#${u}dk)"/>
 <path d="M26 -14 Q38 -14 38 -9 Q34 -5 26 -7Z" fill="#FF9A3C"/><circle cx="18" cy="-15" r="2.6" fill="#3A2A5C"/><circle cx="19" cy="-16" r=".9" fill="#FFFFFF"/><ellipse cx="22" cy="-7" rx="3.4" ry="2" fill="#FF9FB8" opacity=".7"/>
 <path d="M-12 4 Q-2 12 10 4" stroke="#F2B21A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M8 -18 Q12 -24 18 -24" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/></g>`}
/* ===== 遊樂園禮物圖（64×64；影子 cy=60.5、閃光在 g22fx） ===== */
const FX64=`<g class="g22fx"><path d="M53 8 l1.4 3.2 3.2 1.4 -3.2 1.4 -1.4 3.2 -1.4 -3.2 -3.2 -1.4 3.2 -1.4Z" fill="#FFE27A"/><circle cx="9" cy="13" r="2" fill="#FFB3D1"/></g>`;
function giftInner(id){const u=uid('bg');
 if(id==='bt_duck')return `<ellipse cx="32" cy="60.5" rx="20" ry="2.6" fill="#3A2A5A" opacity=".16"/><path d="M8 50 Q20 44 32 50 Q44 56 56 50" stroke="#8FD0FF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>${duck(u,30,34,1.15)}${FX64}`;
 if(id==='bt_toothbrush')return `<ellipse cx="32" cy="60.5" rx="22" ry="2.6" fill="#3A2A5A" opacity=".16"/><g transform="translate(6 46) rotate(-32) scale(.36)">${brush(u,'dino',{paste:1,flav:1})}</g>${FX64}`;
 if(id==='bt_bubble')return `<ellipse cx="32" cy="60.5" rx="16" ry="2.6" fill="#3A2A5A" opacity=".16"/><defs>${bubDefs(u+'q')}</defs><g transform="translate(26 44) scale(.95)">${bottle(u,'rainbow')}</g>${bub(46,18,7,u+'q',0)+bub(52,32,5,u+'q',1)+bub(40,8,4,u+'q',2)+bub(14,22,5,u+'q',3)}${FX64}`;
 return ''}
const giftSVG=id=>`<svg viewBox="0 0 64 64" aria-hidden="true">${giftInner(id)}</svg>`;
function stripFx(s){let i;while((i=s.indexOf('<g class="g22fx">'))>=0){let dd=0,j=-1;const re=/<g[\s>]|<\/g>/g;re.lastIndex=i;let m;
  while((m=re.exec(s))){if(m[0]==='</g>'){dd--;if(dd===0){j=m.index+4;break}}else dd++}if(j<0){s=s.slice(0,i);break}s=s.slice(0,i)+s.slice(j)}return s}
const giftSil=(id,c)=>{let s=giftInner(id).replace(/<ellipse cx="32" cy="60\.5"[^>]*\/>/,'');s=stripFx(s);
 s=s.replace(/(fill|stroke)="(?!none)[^"]*"/g,(m,a)=>a+'="'+(c||'#8C7CE6')+'"').replace(/ (?:fill-|stroke-)?opacity="[^"]*"/g,'');return `<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`};
/* ===== 遊樂園卡片圖示：浴缸＋泡泡＋小鴨（只用平塗、不用漸層：大門「繼續玩」會複製這張圖，漸層 id 重複時會畫不出來） ===== */
function iconSVG(){const fb=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c||'#CFE6FA'}"/><circle cx="${f1(x+r*.18)}" cy="${f1(y+r*.2)}" r="${f1(r*.72)}" fill="${c?mx(c,'#FFFFFF',.45):'#FFFFFF'}"/><ellipse cx="${f1(x-r*.35)}" cy="${f1(y-r*.4)}" rx="${f1(r*.28)}" ry="${f1(r*.18)}" fill="#FFFFFF" transform="rotate(-30 ${f1(x-r*.35)} ${f1(y-r*.4)})"/>`;
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="26" ry="3" fill="#3A2A5A" opacity=".16"/><path d="M14 54 l-3 6 h6 l3 -6Z M50 54 l3 6 h-6 l-3 -6Z" fill="#F2C05A"/>
 ${[[14,32,7,'#FFC6DC'],[22,26,8],[31,24,8,'#BFE4FF'],[40,27,7],[48,31,6,'#FFE59A'],[26,34,6],[38,34,6,'#D9C2FF']].map(([x,y,r,c])=>fb(x,y,r,c)).join('')}
 <g transform="translate(44 22) scale(.42)"><path d="M-24 4 Q-26 -6 -16 -6 Q-6 -2 4 -4 Q2 -16 10 -22 Q22 -28 28 -16 Q32 -6 24 0 Q30 4 28 12 Q22 22 0 22 Q-20 22 -24 4Z" fill="#FFD84A"/><path d="M26 -14 Q38 -14 38 -9 Q34 -5 26 -7Z" fill="#FF9A3C"/><circle cx="18" cy="-15" r="2.6" fill="#3A2A5C"/><path d="M8 -18 Q12 -24 18 -24" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
 <path d="M6 34 H58 Q56 52 46 55 H18 Q8 52 6 34Z" fill="#FFFFFF"/><path d="M8 44 H56 Q53 53 46 55 H18 Q11 53 8 44Z" fill="#E2ECFA"/><rect x="4" y="31" width="56" height="6" rx="3" fill="#FFFFFF"/><path d="M8 33 H56" stroke="#E6F2FF" stroke-width="1.4" stroke-linecap="round"/><path d="${st5(46,44,3.4)}" fill="#FFC6DC"/>
 <path d="M10 14 Q10 6 18 6 H22" stroke="#B8C4DC" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="8" rx="5" ry="3.4" fill="#C9D4EA"/>
 ${[[22,13],[25,16],[20,17]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#8FD0FF"/>`).join('')}</svg>`}
/* ===== 步驟卡的小圖（64×64） ===== */
function stepIcon(k){const u=uid('si');const W=s=>`<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
 if(k==='water')return W(`<defs>${lg(u+'w',[[0,'#9FDBFF'],[1,'#6FC0F0']])}</defs><path d="M8 34 H56 Q54 54 42 56 H22 Q10 54 8 34Z" fill="#FFFFFF"/><path d="M11 38 H53 Q51 50 42 52 H22 Q13 50 11 38Z" fill="url(#${u}w)"/><path d="M38 10 V20 Q38 26 32 26" stroke="#B8C4DC" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="28" cy="10" r="5" fill="#5AAEFF"/><circle cx="48" cy="10" r="5" fill="#FF6A6A"/><path d="M31 30 v4" stroke="#8FD0FF" stroke-width="3" stroke-linecap="round"/>${window.BP34&&BP34.face&&BP34.face()?BP34.face().replace('<svg ','<svg x="0" y="9" width="23" height="23" '):`<g transform="translate(40 40) scale(.36)">${adultHand(u)}</g>`}`);
 if(k==='wet')return W(`<g transform="translate(46 20) scale(.6)">${showerHead(u,1)}</g>${[[14,44],[24,50],[18,56]].map(([x,y])=>`<path d="M${x} ${y-5} Q${x+3} ${y} ${x} ${y+3} Q${x-3} ${y} ${x} ${y-5}Z" fill="#8FD0FF"/>`).join('')}`);
 if(k==='hair'){const L=heroLook();return W(`<g transform="translate(32 40) scale(.36)">${head(Object.assign({},L,{foam:3,eyes:'closed'}),u)}</g>`)}
 if(k==='body')return W(`<defs>${bubDefs(u)}</defs>${[[14,46,9],[28,42,10],[44,44,9],[52,50,6],[20,54,7],[36,54,8]].map(([x,y,r])=>bub(x,y,r,u,null)).join('')}<g transform="translate(34 22) rotate(-12) scale(.62)">${sponge(u)}</g>`);
 if(k==='rinse')return W(`<g transform="translate(46 18) scale(.58)">${showerHead(u,1)}</g>${spk(16,46,7,'#FFE27A')}${spk(30,54,5,'#8FD0FF')}${spk(12,28,4,'#FFB3D1')}`);
 if(k==='dry')return W(`<g transform="translate(32 34) scale(.32)">${bust({wear:'robe',eyes:'happy'},u)}</g>`);
 if(k==='blow')return W(`<g transform="translate(38 30) scale(.6)">${dryer(u,1)}</g>`);
 if(k==='spit')return W(`<defs>${bubDefs(u)}</defs><path d="M6 38 H58 Q54 56 32 56 Q10 56 6 38Z" fill="#FFFFFF"/><ellipse cx="32" cy="40" rx="22" ry="6" fill="#D6E6F6"/>${bub(28,36,6,u,null)}${bub(36,34,5,u,null)}${bub(32,28,4,u,null)}<path d="M32 8 V18" stroke="#B8C4DC" stroke-width="4" stroke-linecap="round"/>`);
 if(k==='brushup'||k==='brushdn'){const up=k==='brushup';return W(`<rect x="8" y="${up?14:34}" width="48" height="16" rx="6" fill="#FFFFFF"/>${[0,1,2,3].map(i=>`<path d="M${14+i*12} ${up?16:36} V${up?28:48}" stroke="#EEF3FF" stroke-width="2"/>`).join('')}<path d="M8 ${up?32:32} H56" stroke="#FF9AB2" stroke-width="3"/><g transform="translate(12 ${up?46:18}) scale(.3)">${brush(u,'star',{foam:1})}</g>`)}
 if(k==='tooth')return W(`<defs>${lg(u+'t',[[0,'#FFFFFF'],[1,'#E4EEFF']])}</defs><ellipse cx="30" cy="60" rx="20" ry="2.6" fill="#3A2A5A" opacity=".14"/>
  <path d="M14 14 Q14 6 23 6 Q28 6 31 9 Q34 6 39 6 Q48 6 48 14 Q48 26 44 34 Q42 48 39 56 Q37 60 35 56 L33 44 Q31 40 29 44 L27 56 Q25 60 23 56 Q20 48 18 34 Q14 26 14 14Z" fill="url(#${u}t)"/>
  <path d="M19 12 Q20 9 24 9" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="25" cy="22" r="2" fill="#3A2A5C"/><circle cx="37" cy="22" r="2" fill="#3A2A5C"/><circle cx="25.6" cy="21.4" r=".7" fill="#FFFFFF"/><circle cx="37.6" cy="21.4" r=".7" fill="#FFFFFF"/>
  <path d="M27 27 Q31 31 35 27" stroke="#C0466A" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="21" cy="27" rx="3" ry="2" fill="#FF9FB8" opacity=".6"/><ellipse cx="41" cy="27" rx="3" ry="2" fill="#FF9FB8" opacity=".6"/>
  <g transform="translate(36 54) rotate(-50) scale(.26)">${brush(u+'b','star',{paste:1})}</g>${spk(52,10,5,'#FFE27A')}${spk(10,40,3.4,'#9FDBFF')}`);
 if(k==='check')return W(`<circle cx="32" cy="32" r="24" fill="#FFF4C8"/><path d="M20 32 l8 9 l16 -18" stroke="#6FC24A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
 if(k==='paste')return W(`<g transform="translate(36 34) scale(.42)">${paste(u,0)}</g><g transform="translate(10 52) scale(.3)">${brush(u,'star',{paste:1})}</g>`);
 return W('')}
/* ===== 整張畫面（500×400）：遊戲和樣張共用 ===== */
const NIGHT=()=>{try{if(window.TOD36&&TOD36.phase)return TOD36.phase()==='night';const h=new Date().getHours();return h>=18||h<5}catch(e){return false}};
const GEO={tub:{x:250,y:250,w:330},head:{x:236,y:150,s:1.1},faucet:{x:388,y:176},showerHome:{x:452,y:222},shelf:{y:140},
 sham:{x:420,y:126},body:{x:462,y:126},duck:{x:344,y:234},mat:{x:250,y:368},matHome:{x:96,y:372}};
const hoseD=(x,y,fx=GEO.faucet.x,fy=GEO.faucet.y+8)=>`M${fx} ${fy} Q${f1((x+fx)/2+30)} ${f1(Math.max(y,fy)+70)} ${f1(x+16)} ${f1(y+26)}`;
/* 洗澡：o={hero:{…head 參數}, water:0..1, foam:0..1（身上的泡泡多寡）, color, duck, mat(0 沒有／1 在旁邊／2 鋪好), tilt, shower:{x,y,on}, hand:{x,y,k}, hideTools} */
function sceneTub(o={}){const u=uid('bt');const T=GEO.tub,Hh=GEO.head;let d=bathBG(u,{night:o.night!=null?o.night:NIGHT(),fy:318});
 // 毛巾架（左牆）
 d+=`<rect x="22" y="146" width="86" height="7" rx="3.5" fill="#D8C8F0"/><path d="M30 152 h36 v64 q-18 8 -36 0Z" fill="#FFB3D1"/><path d="M30 202 q18 8 36 0" stroke="#FFFFFF" stroke-width="3" fill="none"/><path d="M70 152 h32 v52 q-16 7 -32 0Z" fill="#AEE8FF"/>`;
 // 架子＋瓶子
 if(!o.hideTools){d+=`<rect x="398" y="${GEO.shelf.y}" width="96" height="8" rx="4" fill="#E8D8F8"/>`;
  d+=`<g class="bt24tool" data-k="sham" transform="translate(${GEO.sham.x} ${GEO.sham.y})">${bottle(u+'a',o.color?'rainbow':'sham')}</g><g class="bt24tool" data-k="body" transform="translate(${GEO.body.x} ${GEO.body.y})">${bottle(u+'b','body')}</g>`}
 // 大人幫忙：媽媽站在浴缸後面（n34cd_bathplay.js）；沒有那個檔就照原本畫一隻手
 let mum=null;try{mum=o.hand&&o.hand.k!=='dryer'&&window.BP34&&BP34.tubMum?BP34.tubMum(o.hand):null}catch(e){}if(mum)d+=mum.back;
 // 水龍頭
 d+=faucets(u,GEO.faucet);if(mum&&!mum.t)d+=mum.arm;
 if(o.pour)d+=`<path class="bt24pour" d="M${GEO.faucet.x-30} ${GEO.faucet.y+28} Q${GEO.faucet.x-34} ${GEO.faucet.y+52} ${GEO.faucet.x-32} ${T.y+6}" stroke="${o.pour==='hot'?'#FFC0C0':'#9FDBFF'}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".9"/>`;
 // 浴缸裡的水（後面）
 const wl=o.water==null?1:o.water;if(wl>0)d+=`<defs>${lg(u+'wa',[[0,'#A8E2FF'],[1,'#6FC0F0']])}</defs><path d="M${T.x-T.w/2+10} ${T.y+40-wl*36} Q${T.x} ${T.y+30-wl*36} ${T.x+T.w/2-10} ${T.y+40-wl*36} V${T.y+12} H${T.x-T.w/2+10}Z" fill="url(#${u}wa)"/>`;
 // 主角（只有頭）
 let me=null;if(o.hero)try{me=window.BP34&&BP34.tub?BP34.tub(o.hero,Hh,o.tilt||0):null}catch(e){console.log('bt24 tub',e)}   // 頭＋肩膀＋搭在浴缸邊的手（n34cd_bathplay.js）
 if(me)d+=me.back;
 else if(o.hero){const H=o.hero;d+=`<g class="bt24hd" transform="translate(${Hh.x} ${Hh.y+18}) rotate(${o.tilt||0} 0 30) scale(${Hh.s})">${heroInTub(H,u+'h')}</g>`}
 // 厚厚的泡泡（下巴以下全部蓋住）
 const fm=o.foam==null?(o.hero?1:0):o.foam;
 if(o.hero||fm>0){d+=`<defs>${bubDefs(u+'f')}${lg(u+'wb',[[0,'#A8E2FF'],[1,'#7CC8F2']])}</defs>`;
  // 主角在的時候：一定有一層不透明的水面＋至少一層泡泡把脖子以下蓋住
  if(o.hero)d+=`<path d="M${T.x-T.w/2+6} ${T.y-10} Q${T.x} ${T.y-22} ${T.x+T.w/2-6} ${T.y-10} V${T.y+12} H${T.x-T.w/2+6}Z" fill="url(#${u}wb)"/>`;
  const top=T.y-12-Math.round(fm*6);d+=foamBank(T.x-T.w/2+8,T.x+T.w/2-8,top,T.y+16-top,u+'f',{seed:o.seed||3,color:o.color});
  if(me){const ci=i=>o.color?i%6:null,fy=T.y-9-Math.round(fm*5);d+=me.body+foamBank(Hh.x-56,Hh.x+56,fy,T.y+8-fy,u+'f',{seed:(o.seed||3)+2,color:o.color})+me.head}}
 if(o.duck)d+=`<g class="bt24duck" data-k="duck">${duck(u+'d',GEO.duck.x,GEO.duck.y-(o.hero?Math.round(fm*6):0),1)}</g>`;
 if(o.floats)d+=o.floats;
 if(mum&&mum.t)d+=mum.arm;
 d+=tubFront(u,T);
 if(me){d+=me.arms;const ci=i=>o.color?i%6:null;[[-68,83,8],[70,82,9],[-52,72,7],[54,71,8],[-74,96,7],[76,95,7],[-60,94,8],[62,93,7]].slice(0,Math.round(Math.max(0,(o.foam||0)-.1)*9)).forEach(([x,y,r],i)=>{d+=`<g pointer-events="none">${bub(Hh.x+x*Hh.s,Hh.y+y*Hh.s,r,u+'f',ci(i))}</g>`})}
 // 防滑墊
 if(o.mat)d+=`<g class="bt24mat" data-k="mat" transform="translate(${o.mat===2?GEO.mat.x:GEO.matHome.x} ${o.mat===2?GEO.mat.y:GEO.matHome.y})${o.mat===2?'':' rotate(-8)'}">${mat(u)}</g>`;
 // 大人的手
 if(o.hand&&!mum)d+=`<g class="bt24hand" transform="translate(${o.hand.x} ${o.hand.y}) rotate(${o.hand.r||0})">${o.hand.k==='dryer'?`<g transform="translate(60 -8)">${dryer(u+'r',1)}</g>`:''}${adultHand(u+'q')}</g>`;
 // 蓮蓬頭（可以拖）
 const sh=o.shower||GEO.showerHome;
 if(!o.noShower)d+=`<path class="bt24hose" d="${hoseD(sh.x,sh.y)}" stroke="#C4D0E6" stroke-width="6" fill="none" stroke-linecap="round"/><g class="bt24shower" data-k="shower" transform="translate(${sh.x} ${sh.y})">${showerHead(u+'s',sh.on)}</g>`;
 return d}
/* 半身像（擦乾、穿衣、吹頭髮） */
function sceneBust(o={}){const u=uid('bb'),bp=window.BP34;let d='';const rack=`<rect x="22" y="146" width="86" height="7" rx="3.5" fill="#D8C8F0"/><path d="M70 152 h32 v52 q-16 7 -32 0Z" fill="#AEE8FF"/>`;
 // 3.3：主角坐在完整的梳妝台後面（n34cd_bathplay.js），不再從腰切平
 if(bp)try{const mu=o.hand&&o.hand.k==='dryer'&&bp.hasMum();d=bp.bust(mu?Object.assign({},o,{tool:dryer(u+'r',1)}):o,bathBG(u,{fy:330,win:false})+rack)||'';if(d&&mu)o=Object.assign({},o,{hand:null})}catch(e){console.log('bt24 bust',e)}
 if(!d){d=bathBG(u,{night:o.night!=null?o.night:NIGHT(),fy:330})+rack;d+=`<g class="bt24bust" transform="translate(250 196) scale(1.18)">${bust(o,u)}</g>`}
 if(o.hand)d+=`<g class="bt24hand" transform="translate(${o.hand.x} ${o.hand.y}) rotate(${o.hand.r||0})">${o.hand.k==='dryer'?`<g transform="translate(60 -8)">${dryer(u+'r',1)}</g>`:''}${adultHand(u+'q')}</g>`;
 if(o.towel)d+=`<g class="bt24towel" data-k="towel" transform="translate(${o.towel.x} ${o.towel.y})">${towel(u+'t')}</g>`;
 return d}
/* 刷牙：洗手台＋鏡子裡的主角＋兩個杯子 */
function sceneSink(o={}){const u=uid('bs');let d=sinkBG(u);const L=heroLook();
 d+=`<defs><clipPath id="${u}mc"><rect x="164" y="18" width="172" height="152" rx="64"/></clipPath></defs><g clip-path="url(#${u}mc)"><g transform="translate(250 68) scale(.72)">${bust({wear:'pj',eyes:o.eyes||'open',mouth:o.mouth||'smile'},u+'m')}</g><path d="M176 60 l40 -30 M188 100 l70 -60" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".45"/></g>`;
 if(o.cups){const c=o.cups;[['adult',c.adultX,'#C8D4F0'],['kid',c.kidX,L.boy?'#9FD8FF':'#FFC0DA']].forEach(([k,x,col],ci)=>{
   const ks=k==='adult'?['dad','mom']:c.kids;const n=ks.length;
   d+=`<g class="bt24cup" data-cup="${k}">`+ks.map((b,i)=>{const ang=-90+(i-(n-1)/2)*16;return `<g class="bt24pick" data-b="${b}" transform="translate(${x+(i-(n-1)/2)*12} 214) rotate(${ang})">${brush(u+k+i,b)}</g>`}).join('')+
    `<g transform="translate(${x} 200)">${cup(u+'c'+ci,col)}</g><rect x="${x-46}" y="240" width="92" height="30" rx="15" fill="#FFFFFF" opacity=".92"/><text x="${x}" y="263" text-anchor="middle" font-size="22" font-weight="700" fill="${k==='adult'?'#6A6A9A':'#E0608F'}">${k==='adult'?'大人的':'我的'}</text></g>`})}
 if(o.tube)d+=o.tube;
 if(o.extra)d+=o.extra;
 return d}
const PSH={x:440,y:250};
/* 寵物洗澡：o={pet, bubbles:[[x,y,r,ci]], wet, drops, duck, color, shower, towel, shake} */
function scenePet(o={}){const u=uid('bp');let d=bathBG(u,{night:o.night!=null?o.night:NIGHT(),fy:318});
 d+=`<rect x="22" y="146" width="86" height="7" rx="3.5" fill="#D8C8F0"/><path d="M30 152 h36 v64 q-18 8 -36 0Z" fill="#FFB3D1"/>`;
 if(!o.hideTools)d+=`<rect x="398" y="${GEO.shelf.y}" width="96" height="8" rx="4" fill="#E8D8F8"/><g class="bt24tool" data-k="petsham" transform="translate(440 126)">${bottle(u+'a',o.color?'rainbow':'pet')}</g>`;
 const bx=250,by=280,bw=250;
 d+=basinBack(u,bx,by,bw);
 let pet='';try{pet=petSVG(o.pet||'puppy','',`x="125" y="92" width="250" height="220" class="bt24pet"`)}catch(e){}
 d+=`<g class="bt24pg${o.shake?' shake':''}">${pet}`;
 if(o.wet)d+=[[180,170],[320,180],[250,140]].map(([x,y],i)=>`<path class="bt24drip" style="--dl:${i*.3}s" d="M${x} ${y-7} Q${x+5} ${y} ${x} ${y+5} Q${x-5} ${y} ${x} ${y-7}Z" fill="#8FD0FF"/>`).join('');
 if(o.bubbles&&o.bubbles.length){d+=`<defs>${bubDefs(u+'f')}</defs>`+o.bubbles.map(b=>bub(b[0],b[1],b[2],u+'f',o.color?b[3]:null)).join('')}
 if(o.sparkle)d+=[[170,150,10],[330,170,12],[250,120,9],[200,230,8],[300,240,9]].map(([x,y,r])=>spk(x,y,r,'#FFF4B8','bt24tw')).join('');
 d+=`</g>`;
 // 水面＋泡泡（澡盆裡）
 d+=`<defs>${bubDefs(u+'g')}</defs>`+foamBank(bx-bw/2+14,bx+bw/2-14,by-10,24,u+'g',{seed:5,color:o.color});
 if(o.duck)d+=`<g class="bt24duck" data-k="duck">${duck(u+'d',bx+86,by-12,.8)}</g>`;
 d+=basinFront(u,bx,by,bw);
 let mum=null;try{mum=o.hand&&window.BP34&&BP34.petMum?BP34.petMum():null}catch(e){}if(mum)d+=mum;
 if(o.hand&&!mum)d+=`<g class="bt24hand" transform="translate(${o.hand.x} ${o.hand.y}) rotate(${o.hand.r||0})">${adultHand(u+'q')}</g>`;
 if(o.towel)d+=`<g class="bt24towel" data-k="towel" transform="translate(${o.towel.x} ${o.towel.y})">${towel(u+'t','#AEE8FF')}</g>`;
 const sh=o.shower||PSH;if(!o.noShower)d+=`<g class="bt24shower" data-k="shower" transform="translate(${sh.x} ${sh.y})">${showerHead(u+'s',sh.on)}</g>`;
 return d}
/* 擠牙膏：按住牙膏尾巴往前推，擠到豌豆那裡就好（f＝推到哪裡 0..1） */
const PASTE={X0:120,X1:332,TGT:.45,LO:.3,HI:.62};
function scenePaste(o={}){const u=uid('pa');const {X0,X1,TGT,LO,HI}=PASTE;const f=o.f||0,p=f/TGT,inB=f>=LO&&f<=HI,flav=o.flav||0;
 let s=`<defs>${lg(u+'bg',[[0,'#FFF6FB'],[1,'#FFE6F0']])}${lg(u+'ct',[[0,'#FFFFFF'],[1,'#E0EAF6']])}</defs><rect width="500" height="400" fill="#FFF3F8"/><rect x="0" y="300" width="500" height="100" fill="url(#${u}ct)"/>`;
 s+=`<g transform="translate(${f1(336-133*1.6)} 292) scale(1.6)">${brush(u+'b',o.brushK||'star',{paste:p,flav})}</g>`;
 s+=`<ellipse cx="336" cy="${f1(292-24*1.6-6.5*1.6*.72)}" rx="${f1(6.5*1.15*1.6)}" ry="${f1(6.5*.95*1.6)}" fill="none" stroke="${inB?'#6FE3A8':'#B99CFF'}" stroke-width="3" stroke-dasharray="${inB?'0':'5 5'}"/>`;
 const hx=X0+(X1-X0)*f;s+=`<g transform="translate(${f1(336-52*1.62)} 150) scale(1.62)">${paste(u+'t',flav,0)}</g>`;
 if(f>0)s+=`<rect x="${X0-16}" y="120" width="${f1(hx-X0+16)}" height="60" fill="#FFF3F8"/><path d="M${X0-8} 150 H${f1(hx)}" stroke="#E4ECF8" stroke-width="12" stroke-linecap="round"/><path d="M${X0-8} 146 H${f1(hx)}" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>`;
 if(f>0&&o.held)s+=`<path d="M336 168 Q338 200 336 ${f1(292-24*1.6-6.5*1.6*Math.sqrt(p)*1.2)}" stroke="${FLAV[flav][1]}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".85"/>`;
 const tx=X0+(X1-X0)*TGT,lx=X0+(X1-X0)*LO,hhx=X0+(X1-X0)*HI;
 s+=`<rect x="${f1(lx)}" y="186" width="${f1(hhx-lx)}" height="12" rx="6" fill="#C8F5D8"/><rect x="${f1(hhx)}" y="186" width="${f1(X1-hhx)}" height="12" rx="6" fill="#FFE0C8"/><g transform="translate(${f1(tx)} 222) scale(1.1)">${pea(u+'p')}</g>`;
 s+=`<g class="bt24thumb${o.glow?' bt24glow':''}" transform="translate(${f1(hx)} 150)"><circle r="26" fill="#FFFFFF" opacity=".6"/><g transform="translate(-13 -6) scale(1.15)"><path d="M0 0 C-2 -4 -1 -10 3 -10 C5 -10 6 -8 6 -6 L6 -16 C6 -20 12 -20 12 -16 L12 -8 C14 -10 18 -9 18 -6 C20 -8 24 -7 24 -3 L24 6 C24 14 18 20 10 20 C4 20 0 14 0 8Z" fill="#FFE4D4"/></g></g>`;
 if(!f&&!o.held)s+=`<path class="bt24nudge" d="M${X0+34} 108 H${X0+96} M${X0+82} 96 L${X0+98} 108 L${X0+82} 120" stroke="#FFC24D" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 return s}
const SV=(inner,cls='')=>`<svg class="bt24svg ${cls}" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
/* ---------- 台詞（lines/bt24.tsv 由這張表產生：BT24_＋key；一句就是一個錄音單位） ---------- */
/*BT24LINES*/
const T={
"name":"浴室！",
"hello":"歡迎來到浴室！今天要做什麼呢？",
"o_brush":"刷牙！","o_bath":"洗澡！","o_pet":"幫寵物洗澡！",
"night":"現在是晚上，睡覺前一定要刷牙喔！",
"b_pick":"先拿自己的牙刷。哪一支是你的呢？",
"b_pick_ok":"對！這是你的牙刷。",
"b_kid":"小朋友的牙刷，頭小小的、柄粗粗的，好拿又好刷。",
"b_pick_adult":"這是大人的牙刷喔。牙刷要用自己的！",
"b_paste":"牙膏要擠多少呢？按住牙膏往旁邊拉，擠到像一顆小豌豆那麼多就好。",
"b_paste_more":"再多一點點。",
"b_paste_much":"太多了！像小豌豆那麼多就好，再擠一次。",
"b_paste_ok":"剛剛好，像一顆小豌豆！",
"b_paste_adult":"平常請爸爸媽媽幫忙擠牙膏喔。",
"b_brush":"照著亮亮的地方，兩顆兩顆，照箭頭來回刷！",
"b_zone1":"刷乾淨了！換下一區。","b_zone2":"亮晶晶！換下一區。","b_zone3":"好乾淨！換下一區。",
"b_zone_wrong":"先刷亮亮的這一區喔！",
"b_upper":"上面的牙刷好了，換下面的牙！",
"b_all":"全部刷乾淨了，牙齒亮晶晶！",
"b_dino":"恐龍牙刷說：嗷嗚！刷得好乾淨！",
"b_spit_q":"刷好了！嘴巴裡的泡泡要怎麼辦呢？",
"b_spit_ok":"把泡泡吐掉就好，不用馬上漱口喔。",
"b_spit_no":"泡泡不要吞下去，要吐掉喔！",
"b_check":"最後，請爸爸媽媽幫你檢查一下，再刷一刷。",
"b_checked":"檢查好了，刷得好乾淨！",
"o_spit":"吐掉泡泡","o_swallow":"吞下去",
"a_order":"洗澡要先做什麼、再做什麼呢？一個一個點，把順序排好！",
"a_order_ok":"順序排好了！我們開始洗澡吧！",
"a_order_no":"想一想，平常是先做哪一個呢？",
"a_order_hint":"發亮的那一張是下一個喔！",
"a_either":"先洗頭還是先洗身體，照爸爸媽媽教的就可以。",
"a_adult":"洗澡的時候，爸爸媽媽要一直在旁邊喔。",
"a_water":"先請大人幫忙放洗澡水。點「請大人幫忙」！",
"a_hot":"熱水很燙，要請大人開喔！",
"a_cold":"放洗澡水，請大人幫忙喔！",
"a_pour":"先放冷水，再放熱水。",
"a_test":"大人用手背試一試水溫。",
"a_temp_ok":"溫溫的，剛剛好！",
"a_mat":"浴室地板濕濕的會滑。把防滑墊拖到地上鋪好！",
"a_mat_ok":"鋪好了，不怕滑倒！",
"a_wet":"拿蓮蓬頭，先把頭髮和身體沖濕。",
"a_wet_ok":"沖濕了！",
"a_sham":"洗頭囉！點一下洗髮精，擠一點點在頭上。",
"a_rub":"用手指在頭上搓一搓，搓出泡泡！",
"a_rub_ok":"好多泡泡，像一頂泡泡帽！",
"a_eyes":"要沖水囉！先閉上眼睛、頭往後仰。",
"a_eyes_wait":"等一下！先閉上眼睛、頭往後仰，泡泡才不會跑進眼睛。",
"a_rinse_hair":"拿蓮蓬頭，把頭上的泡泡沖乾淨。",
"a_hair_ok":"頭髮洗好了，香香的！",
"a_body":"洗身體囉！點一下沐浴乳，再用海綿搓一搓。",
"a_body_rub":"脖子、手手、肚子、腳腳，都要洗乾淨喔。",
"a_body_ok":"身體洗好了！",
"a_rinse":"拿蓮蓬頭，把泡泡沖乾淨。",
"a_rinse_ok":"沖得好乾淨！",
"a_out":"洗好了！點「起來囉」，出來擦乾。",
"a_dry":"拿毛巾，把頭髮擦一擦。",
"a_dry_ok":"擦乾了！",
"a_dress":"要穿浴袍，還是睡衣呢？",
"a_robe":"穿上軟軟的浴袍！","a_pj":"換上舒服的睡衣！",
"a_drain":"浴缸的水，請大人放掉喔。",
"a_blow":"最後，請大人幫忙吹頭髮。",
"a_blow_ok":"頭髮乾乾的、香香的！",
"p_hello":"幫寵物洗澡囉！",
"p_water":"先請大人幫忙試一試水溫。",
"p_wet":"拿蓮蓬頭，把寵物的毛沖濕。",
"p_sham":"點一下寵物洗毛精，再用手指在牠身上搓一搓！",
"p_rub_ok":"好多泡泡！",
"p_dry":"拿毛巾，幫牠擦乾。",
"p_done":"洗得香香的，寵物好開心！",
"done_brush":"刷好牙了！","done_bath":"洗好澡了！","done_pet":"寵物洗好澡了！",
"s_water":"請大人放水、試水溫","s_wet":"沖濕","s_hair":"洗頭","s_body":"洗身體","s_rinse":"沖乾淨","s_dry":"擦乾、穿衣服","s_blow":"請大人吹頭髮",
"n_duck":"浴缸小鴨！","n_toothbrush":"恐龍牙刷！","n_bubble":"彩色泡泡沐浴！","into":"放進浴室了！",
"new_duck":"浴缸小鴨也來一起洗澡！","new_bubble":"今天用彩色泡泡沐浴！","new_dino":"恐龍牙刷來了！",
"r_spit":"吐掉泡泡","r_hint":"要先「吐掉泡泡」喔！"
};
/*BT24END*/
const say24=(...keys)=>{try{const a=[];keys.filter(Boolean).forEach((k,i)=>{if(i)a.push({pause:300});a.push(T[k]||k)});if(!a.length)return Promise.resolve();try{hush()}catch(e){}return Promise.resolve(say(a)).catch(()=>{})}catch(e){return Promise.resolve()}};
/* ---------- 存檔：V2.bath24={n:{brush,bath,pet},brush:'上次的牙刷',bub:0/1}（每個小朋友一份） ---------- */
function bst(){let o=V2.bath24;if(!o||typeof o!=='object'||Array.isArray(o))o=V2.bath24={};if(!o.n||typeof o.n!=='object')o.n={};return o}
const HAS=id=>{try{return !!(window.G22&&G22.has(id))}catch(e){return false}};
const FRESH=id=>{try{return !!(window.G22&&G22.st().fresh[id])}catch(e){return false}};
const unfresh=ids=>{try{let ch=0;ids.forEach(id=>{if(G22.st().fresh[id]){delete G22.st().fresh[id];ch=1}});if(ch)sv2()}catch(e){}};
const colorOn=()=>HAS('bt_bubble')&&bst().bub!==0;
function gems(){try{const P5=window.__P5;if(P5&&typeof P5.gems==='function')return P5.gems('bt24Day')}catch(e){}
 try{const first=V2.bt24Day!==today();V2.bt24Day=today();sv2();const n=first?3:1;S.wallet+=n;try{save()}catch(e){}try{renderBar()}catch(e){}snd('gem');return n}catch(e){return 0}}
const myPets=()=>{try{return ITEMS.filter(x=>x.slot==='pet'&&owns(x.id))}catch(e){return []}};
const petName=id=>{try{return (ITEM[id]||{}).name||'寵物'}catch(e){return '寵物'}};
const shuffle2=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const SPKI=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L12.5 5v14l-4.9-4.5H4z" fill="#5A3E9A"/><path d="M15.5 8.6a4.6 4.6 0 0 1 0 6.8M18 6.2a8 8 0 0 1 0 11.6" stroke="#5A3E9A" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
const HANDI=`<svg viewBox="-4 -22 32 46" aria-hidden="true"><path d="M0 0 C-2 -4 -1 -10 3 -10 C5 -10 6 -8 6 -6 L6 -16 C6 -20 12 -20 12 -16 L12 -8 C14 -10 18 -9 18 -6 C20 -8 24 -7 24 -3 L24 6 C24 14 18 20 10 20 C4 20 0 14 0 8Z" fill="#FFE4D4"/><ellipse cx="9" cy="-15" rx="1.6" ry="2.2" fill="#FFFFFF" opacity=".8"/></svg>`;
const ADULTI=()=>{const mf=window.BP34&&BP34.face?BP34.face():null;if(mf)return mf;const u=uid('ai');return `<svg viewBox="-34 -24 80 48" aria-hidden="true">${adultHand(u)}</svg>`};

/* ---------- 畫面 ---------- */
let tok=0,G=null;
const MODES={brush:{n:'刷牙',steps:['選牙刷','擠牙膏','刷牙','吐泡泡','請大人檢查']},
 bath:{n:'洗澡',steps:['排順序','放水','沖濕','洗頭','洗身體','沖乾淨','擦乾穿衣','吹頭髮']},
 pet:{n:'幫寵物洗澡',steps:['試水溫','沖濕','搓泡泡','沖乾淨','擦乾']}};
SCREENS.bath24=function(){const my=++tok;const live=()=>my===tok&&S.screen==='bath24';const calm=RM();
 const fromRoom=S.from==='room';
 screen.innerHTML=`<div class="bt24${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="bt24back" type="button">${fromRoom?'回房間':'回遊樂園'}</button><h2 class="gtitle">浴室</h2><span class="phsp"></span></div>
  <div class="bt24top" id="bt24top" hidden><div class="bt24dots" id="bt24dots"></div><b class="bt24stn" id="bt24stn"></b></div>
  <div class="bt24tipw" id="bt24tipw" hidden><p class="bt24tip u24q" id="bt24tip"></p><button class="spk22 bt24spk" id="bt24spk" type="button" aria-label="再聽一次">${SPKI}</button></div>
  <div class="bt24stage" id="bt24stage" hidden></div><div class="bt24tools empty" id="bt24tools" hidden></div>
  <div class="bt24menu" id="bt24menu"><div class="bt24mc">
   <div class="bt24mh"><span class="bt24mi">${art('i:bath24')}</span><div><b>浴室</b><small>今天要做什麼呢？</small></div></div>
   <div class="bt24opts" id="bt24opts"></div><div class="bt24pets" id="bt24pets"></div><div class="bt24extra" id="bt24extra"></div>
   <div class="bt24row2"><button class="btn bt24go" id="bt24go" type="button">開始！</button></div>
  </div></div></div>`;
 const $i=id=>document.getElementById(id);
 const back=()=>{tok++;G=null;try{hush()}catch(e){}go(fromRoom?'room':'park')};$i('bt24back').onclick=back;
 $i('bt24spk').onclick=e=>{e.stopPropagation();if(G&&G.tipK)say24(G.tipK)};
 /* --- 開始卡 --- */
 const o=bst();const pets=myPets();let sel=o.last&&MODES[o.last]?o.last:'brush';if(sel==='pet'&&!pets.length)sel='brush';
 const newB=FRESH('bt_toothbrush'),newD=FRESH('bt_duck'),newC=FRESH('bt_bubble');
 if(newB)sel='brush';else if(newD||newC)sel='bath';
 const ico={brush:stepIcon('tooth'),bath:stepIcon('hair'),pet:(()=>{try{const p=(pets.find(x=>x.id===S.look.pet)||pets[0]);return p?petSVG(p.id,''):''}catch(e){return ''}})()};
 const newOf={brush:newB,bath:newD||newC,pet:newD||newC};
 $i('bt24opts').innerHTML=['brush','bath','pet'].filter(k=>k!=='pet'||pets.length).map(k=>`<button class="bt24opt${k===sel?' sel':''}" type="button" data-k="${k}"><span class="bt24oi">${ico[k]}</span><b>${MODES[k].n}</b>${newOf[k]?'<small class="bt24new">新！</small>':''}</button>`).join('');
 let petSel=(pets.find(x=>x.id===S.look.pet)||pets[0]||{}).id;
 const drawPets=()=>{const h=$i('bt24pets');if(sel!=='pet'||pets.length<2){h.innerHTML='';h.hidden=true;return}h.hidden=false;
  h.innerHTML=`<div class="bt24lab">幫誰洗澡呢？</div><div class="bt24prow">${pets.map(p=>`<button class="bt24pp${p.id===petSel?' sel':''}" type="button" data-id="${p.id}" aria-label="${esc(p.name)}">${petSVG(p.id,'')}</button>`).join('')}</div>`;
  h.querySelectorAll('.bt24pp').forEach(b=>b.onclick=()=>{petSel=b.dataset.id;snd('pop');h.querySelectorAll('.bt24pp').forEach(x=>x.classList.toggle('sel',x===b))})};
 const drawExtra=()=>{const h=$i('bt24extra');if(!(HAS('bt_bubble')&&sel!=='brush')){h.innerHTML='';h.hidden=true;return}h.hidden=false;
  h.innerHTML=`<button class="bt24chip${colorOn()?' on':''}" id="bt24bub" type="button"><span class="bt24ci">${giftSVG('bt_bubble')}</span>彩色泡泡沐浴：${colorOn()?'開':'關'}</button>`;
  $i('bt24bub').onclick=()=>{bst().bub=colorOn()?0:1;sv2();snd('pop');drawExtra();if(colorOn())say24('new_bubble')}};
 const pick=k=>{sel=k;$i('bt24opts').querySelectorAll('.bt24opt').forEach(x=>x.classList.toggle('sel',x.dataset.k===k));drawPets();drawExtra()};
 $i('bt24opts').querySelectorAll('.bt24opt').forEach(b=>b.onclick=()=>{snd('pop');pick(b.dataset.k);say24('o_'+b.dataset.k)});
 pick(sel);
 $i('bt24go').onclick=()=>{snd('pop');o.last=sel;sv2();start(sel)};
 const firstNew=newB?'new_dino':newD?'new_duck':newC?'new_bubble':'';
 say24('hello',firstNew);
 unfresh(['bt_toothbrush','bt_duck','bt_bubble'].filter(FRESH));

 /* --- 舞台：SVG 500×400，三層（場景、拿著的工具、效果） --- */
 let SVG=null,LB=null,LT=null,LF=null;
 function stageSVG(){const h=$i('bt24stage');const wasH=h.classList.contains('html');h.classList.remove('html');if(wasH)setTimeout(fit,0);h.innerHTML=`<svg class="bt24svg" viewBox="0 0 500 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="bt24lb"></g><g class="bt24lt"></g><g class="bt24lf"></g></svg>`;
  SVG=h.firstChild;LB=SVG.querySelector('.bt24lb');LT=SVG.querySelector('.bt24lt');LF=SVG.querySelector('.bt24lf');bindPtr()}
 function htmlStage(html){const h=$i('bt24stage');h.classList.add('html');h.innerHTML=`<div class="bt24hs">${html}</div>`;SVG=null;fit();return h.firstChild}
 const base=s=>{if(!SVG)stageSVG();LB.innerHTML=s};
 function svgPt(e){const p=SVG.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=SVG.getScreenCTM();if(!m)return {x:0,y:0};const q=p.matrixTransform(m.inverse());return {x:q.x,y:q.y}}
 const H=()=>G&&G.h||{};
 function bindPtr(){let id=null;
  SVG.addEventListener('pointerdown',e=>{if(!G||!live())return;const t=e.target;
   // 漂浮泡泡、小鴨：點了就有反應（不影響步驟）
   const fb=t.closest&&t.closest('.bt24fb');if(fb){popFloat(fb);return}
   const dk=t.closest&&t.closest('.bt24duck');if(dk&&!H().noDuck){squeak(dk);return}
   const p=svgPt(e);if(H().down&&H().down(p,e)!==false){id=e.pointerId;try{SVG.setPointerCapture(id)}catch(_){}}});
  SVG.addEventListener('pointermove',e=>{if(id!==e.pointerId||!G)return;e.preventDefault();H().move&&H().move(svgPt(e),e)});
  const up=e=>{if(id!==e.pointerId)return;id=null;if(G&&H().up)H().up(svgPt(e),e)};
  SVG.addEventListener('pointerup',up);SVG.addEventListener('pointercancel',up)}
 /* --- 字幕、步驟星星、工具列 --- */
 function tip(k,noSay){if(!G)return;G.tipK=k;$i('bt24tip').textContent=T[k]||k;if(!noSay)say24(k)}
 function dots(){const m={steps:G.steps||MODES[G.mode].steps};$i('bt24dots').innerHTML=m.steps.map((t,i)=>`<i class="${i<G.si?'on':i===G.si?'now':''}"></i>`).join('');$i('bt24stn').textContent=G.si<m.steps.length?`${G.si+1}. ${m.steps[G.si]}`:'完成！'}
 function tools(html){const t=$i('bt24tools');t.innerHTML=html||'';t.classList.toggle('empty',!html);fit();requestAnimationFrame(fit);return t}
 const btn=(id,label,icon,cls='')=>`<button class="btn bt24act ${cls}" id="${id}" type="button">${icon?`<span class="bt24ai">${icon}</span>`:''}<span>${label}</span></button>`;
 function glowEl(el){if(!el)return;el.classList.remove('bt24glow');void el.getBoundingClientRect();el.classList.add('bt24glow')}
 function oops(k,glowTarget){G.wrong=(G.wrong||0)+1;snd('wrong');tip(k);if(G.wrong>=2&&glowTarget)glowEl(typeof glowTarget==='function'?glowTarget():glowTarget)}
 const later=(fn,ms)=>{const t=setTimeout(()=>{if(live()&&G)fn()},calm?Math.min(ms,120):ms);return t};
 /* 版面：舞台 5:4。直的：字幕、舞台、工具由上往下；iPad 橫的：工具在舞台右邊；手機橫放：舞台在左、星星字幕工具在右 */
 function fit(){try{const root=document.querySelector('.bt24'),st=$i('bt24stage'),tl=$i('bt24tools');if(!root||!st||st.hidden)return;
  const R=root.getBoundingClientRect(),hd=root.querySelector('.phead').getBoundingClientRect().height,tp=$i('bt24top').getBoundingClientRect().height,ti=$i('bt24tipw').getBoundingClientRect().height;
  const land=innerWidth>innerHeight*1.15,phl=land&&innerHeight<=500,emp=tl.classList.contains('empty'),html=st.classList.contains('html');
  root.classList.toggle('land',land&&!phl);root.classList.toggle('phl',phl);let w,h;
  if(phl){const sw=Math.max(230,Math.min(340,R.width*.36));h=R.height-hd-14;w=html?R.width-sw-24:Math.min(R.width-sw-24,h*1.25);if(!html)h=w/1.25;root.style.gridTemplateColumns=`${Math.floor(w)}px minmax(0,1fr)`;tl.style.width=''}
  else if(land){const tw=emp?0:Math.max(200,Math.min(300,R.width*.26));h=R.height-hd-tp-ti-26;w=html?R.width-tw-24:Math.min(R.width-tw-24,h*1.25);if(!html)h=w/1.25;root.style.gridTemplateColumns=tw?`${Math.floor(w)}px ${Math.floor(tw)}px`:`${Math.floor(w)}px`;tl.style.width=tw?Math.floor(tw)+'px':''}
  else{tl.style.width='';const th=emp?0:Math.min(tl.scrollHeight||0,R.height*.34)+10;h=R.height-hd-tp-ti-th-26;w=html?R.width-12:Math.min(R.width-12,h*1.25);if(!html)h=w/1.25;root.style.gridTemplateColumns=''}
  st.style.width=Math.max(150,Math.floor(w))+'px';st.style.height=Math.max(120,Math.floor(h))+'px'}catch(e){console.log('bt24 fit',e)}}
 const onRs=()=>{if(!live()){removeEventListener('resize',onRs);return}fit()};addEventListener('resize',onRs);
 /* --- 拿著的工具（蓮蓬頭、毛巾、海綿、牙刷） --- */
 function holdTool(kind,home,o={}){LT.innerHTML='';const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24held');LT.appendChild(g);
  let hose=null;if(kind==='shower'&&o.hose!==false){hose=document.createElementNS('http://www.w3.org/2000/svg','path');hose.setAttribute('stroke','#C4D0E6');hose.setAttribute('stroke-width','6');hose.setAttribute('fill','none');hose.setAttribute('stroke-linecap','round');LT.insertBefore(hose,g)}
  let on=null,x=home.x,y=home.y;
  const draw=b=>{if(b===on)return;on=b;const u=uid('ht');g.innerHTML=kind==='shower'?showerHead(u,b):kind==='towel'?towel(u,o.c):kind==='sponge'?sponge(u,o.c):''};
  const set=(nx,ny)=>{x=nx;y=ny;g.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);if(hose)hose.setAttribute('d',hoseD(x,y))};
  draw(false);set(x,y);
  const T={g,set,draw,get x(){return x},get y(){return y},home,
   back(){const x0=x,y0=y;if(calm){set(home.x,home.y);draw(false);return}const t0=performance.now();const st=n=>{const k=Math.min(1,(n-t0)/260);const e=1-(1-k)*(1-k);set(x0+(home.x-x0)*e,y0+(home.y-y0)*e);if(k<1&&live())requestAnimationFrame(st)};draw(false);requestAnimationFrame(st)}};
  return T}
 /* 拖著工具在某個區域「做事」：在區域裡就累積進度（停著不動也會慢慢加，動一動加更快） */
 function workTool(tool,o){let held=false,last=null,raf=0,lt=0,done=false;
  const inZ=(x,y)=>o.zone(x,y);
  const tick=n=>{if(!held||done||!live()||!G)return;const dt=Math.min(.1,(n-lt)/1000);lt=n;if(inZ(tool.x,tool.y)){if(o.check&&o.check()===false){held=false;tool.back();return}tool.draw(o.onDraw?o.onDraw(true):true);o.add(dt/(o.sec||2.2))}else tool.draw(false);raf=requestAnimationFrame(tick)};
  G.h={down(p){if(done)return false;const dx=p.x-tool.x,dy=p.y-tool.y;if(dx*dx+dy*dy>(o.grab||80)**2&&!inZ(p.x+(o.ox||0),p.y+(o.oy||0)))return false;
    held=true;last=p;tool.set(p.x+(o.ox||0),p.y+(o.oy||0));lt=performance.now();raf=requestAnimationFrame(tick);if(o.onGrab)o.onGrab();return true},
   move(p){if(!held)return;const d=Math.hypot(p.x-last.x,p.y-last.y);last=p;tool.set(p.x+(o.ox||0),p.y+(o.oy||0));if(inZ(tool.x,tool.y)&&!(o.check&&o.check(true)===false)){o.add(d/(o.dist||900));if(o.onMove)o.onMove(tool.x,tool.y)}},
   up(){if(!held)return;held=false;cancelAnimationFrame(raf);if(!done)tool.back()}};
  return {finish(){done=true;held=false;cancelAnimationFrame(raf);tool.back()}}}
 /* 用手指搓（洗頭、寵物）：在區域裡移動就加進度，冒小泡泡 */
 function rubZone(o){let held=false,last=null,done=false,acc=0;
  G.h={down(p){if(done||!o.zone(p.x,p.y))return false;if(o.check&&o.check()===false)return false;held=true;last=p;return true},
   move(p){if(!held||done)return;const d=Math.hypot(p.x-last.x,p.y-last.y);last=p;if(!o.zone(p.x,p.y))return;acc+=d;if(acc>26){acc=0;miniBub(p.x,p.y);if(o.onSpot)o.onSpot(p.x,p.y)}o.add(d/(o.dist||1400))},
   up(){held=false}};
  return {finish(){done=true;held=false}}}
 function miniBub(x,y){if(!LF)return;const u=uid('mb');const c=colorOn()?Math.floor(Math.random()*6):null;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24mini');
  g.innerHTML=`<defs>${bubDefs(u)}</defs>${bub(x+(Math.random()-.5)*16,y+(Math.random()-.5)*12,5+Math.random()*5,u,c)}`;LF.appendChild(g);setTimeout(()=>g.remove(),calm?300:900)}
 /* 漂浮泡泡（點了會破）、小鴨（點了會叫） */
 let floatT=0;
 function floats(on){clearInterval(floatT);if(!on||calm)return;floatT=setInterval(()=>{if(!live()||!G||!LF){clearInterval(floatT);return}if(LF.querySelectorAll('.bt24fb').length>5)return;
  const u=uid('fb'),c=colorOn()?Math.floor(Math.random()*6):null,x=90+Math.random()*320,r=7+Math.random()*9;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24fb');g.style.setProperty('--dx',((Math.random()-.5)*60).toFixed(0)+'px');
  g.innerHTML=`<defs>${bubDefs(u)}</defs><g>${bub(x,262,r,u,c)}<circle cx="${x}" cy="262" r="${r+8}" fill="transparent"/></g>`;LF.appendChild(g);setTimeout(()=>{try{g.remove()}catch(e){}},6200)},colorOn()?900:1500)}
 function popFloat(el){try{const c=el.querySelector('circle');const x=+c.getAttribute('cx'),y=+c.getAttribute('cy');tone(1200+Math.random()*500,0,.08,'sine',.07);el.remove();const r=el.getBoundingClientRect();}catch(e){}}
 function squeak(el){try{tone(980,0,.09,'square',.035);tone(760,.08,.12,'square',.03)}catch(e){}el.classList.remove('bob');void el.getBoundingClientRect();el.classList.add('bob')}
 /* 進度環（拿工具做事的時候） */
 function ring(x,y,p){if(!LF)return;let g=LF.querySelector('.bt24ring');if(p==null){if(g)g.remove();return}
  if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24ring');g.innerHTML=`<circle r="22" fill="rgba(255,255,255,.85)"/><circle r="17" fill="none" stroke="#E8E0FF" stroke-width="7"/><circle class="a" r="17" fill="none" stroke="#FFC24D" stroke-width="7" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 200"/><path d="${st5(0,0,7)}" fill="#FFC24D"/>`;LF.appendChild(g)}
  g.setAttribute('transform',`translate(${f1(x)} ${f1(y)})`);g.querySelector('.a').setAttribute('stroke-dasharray',`${f1(106.8*Math.min(1,p))} 200`)}
 function sparkleAt(x,y,n=5){if(!LF)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24spk');let s='';for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=26+Math.random()*16;s+=spk(f1(x+Math.cos(a)*r),f1(y+Math.sin(a)*r),6+Math.random()*5,['#FFE27A','#FFFFFF','#FFB3D1','#9FDBFF'][i%4])}
  g.innerHTML=s;LF.appendChild(g);setTimeout(()=>g.remove(),calm?400:1100)}

 /* ===== 開始 ===== */
 function start(mode){G={mode,si:0,wrong:0,h:null,tipK:'',seed:1+Math.floor(Math.random()*9999)};
  $i('bt24menu').style.display='none';['bt24top','bt24tipw','bt24stage','bt24tools'].forEach(id=>$i(id).hidden=false);
  if(mode==='brush')brushGame();else if(mode==='bath')bathGame();else petGame(petSel);fit()}
 function next(fn){if(!live()||!G)return;G.si++;G.wrong=0;G.h=null;dots();ring(0,0,null);fn()}

 /* ===================== 刷牙 ===================== */
 function brushGame(){const L=heroLook();const kids=[L.boy?'rocket':'star','heart'].concat(HAS('bt_toothbrush')?['dino']:[]);const flav=Math.floor(Math.random()*3);
  const swap=Math.random()<.5;const cupX={adultX:swap?390:110,kidX:swap?110:390,kids};let brushK=null;
  dots();
  // 1. 選自己的牙刷
  (function pickStep(){base(sceneSink({cups:cupX}));tools('');tip('b_pick',true);say24(NIGHT()?'night':'','b_pick');
   G.h={down(p){
     // 用位置判斷點到哪一個杯子：杯子和牙刷那一帶
     const near=(x)=>Math.abs(p.x-x)<75&&p.y>50&&p.y<275;
     if(near(cupX.kidX)){// 點到我的杯子：選最靠近的那一支（照牙刷的角度）
       const n=kids.length;let bi;if(p.y>176)bi=Math.max(0,kids.indexOf(bst().brush));else{const ang=Math.atan2(p.x-cupX.kidX,214-p.y)*180/Math.PI;bi=Math.round(ang/16+(n-1)/2)}bi=Math.max(0,Math.min(n-1,bi));
       brushK=kids[bi];bst().brush=brushK;sv2();sfx('ding22');
       const g=LB.querySelector(`.bt24pick[data-b="${brushK}"]`);if(g)g.classList.add('picked');
       const c=LB.querySelector('.bt24cup[data-cup="kid"]');if(c)c.classList.add('ok22');
       G.h=null;say24('b_pick_ok','b_kid').then(()=>{});later(()=>next(pasteStep),calm?200:1700);return true}
     if(near(cupX.adultX)){const g=LB.querySelector('.bt24cup[data-cup="adult"]');if(g){g.classList.remove('nope');void g.getBoundingClientRect();g.classList.add('nope')}
       oops('b_pick_adult',()=>LB.querySelector('.bt24cup[data-cup="kid"]'));return true}
     return false}}})();
  // 2. 擠牙膏：按住牙膏尾巴往前推（像捲牙膏），擠到豌豆那裡就好
  function pasteStep(){const {X0,X1,LO,HI}=PASTE;let f=0,held=false;
   const draw=()=>base(scenePaste({brushK,flav,f,held,glow:G.wrong>=2&&!held&&f===0}));
   draw();tools('');tip('b_paste');
   G.h={down(p){if(Math.abs(p.y-150)>70)return false;held=true;this.move(p);return true},
    move(p){if(!held)return;const nf=Math.max(0,Math.min(1,(p.x-X0)/(X1-X0)));if(nf>f){f=nf;if(Math.random()<.4)tone(300+f*500,0,.05,'sine',.03)}draw()},
    up(){if(!held)return;held=false;
     if(f<LO){draw();if(f>.05)tip('b_paste_more');return}
     if(f>HI){f=0;oops('b_paste_much');draw();return}
     G.h=null;draw();sfx('ding22');sparkleAt(336,236,6);say24('b_paste_ok','b_paste_adult');later(()=>next(brushStep),calm?200:2600)}}}
  // 3. 刷牙：6 區，一區兩顆，照箭頭來回刷 10 下；每刷一下唱一個音（刷牙小曲）
  function brushStep(){const pl=plaqueSet(G.seed);let z=0;const clean=[];const cnt=[0,0,0,0,0,0];const NEED=10;
   const MEL=[[0,2,4,5,7,7,9,7,5,4,2,0,2,4,2,0],[4,4,7,9,7,4,2,4,5,4,2,0,2,2,4,0],[0,4,7,4,5,9,7,5,4,2,4,7,5,4,2,0]][G.seed%3];
   const SC=[523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5,1174.66,1318.51];let ni=0;
   const fade={};
   const draw=()=>{base(mouth(uid('mo'),{plaque:pl,zone:z<6?z:-1,clean,fade})+`<g class="bt24zp">${zbar()}</g>`)};
   const zbar=()=>{// 6 顆小牙齒：刷好的亮起來
    return [0,1,2,3,4,5].map(i=>{const x=170+i*32,on=clean.includes(i),now=i===z;return `<g transform="translate(${x} 17)"><path d="M-10 -12 H10 V4 Q10 12 4 12 Q2 6 0 6 Q-2 6 -4 12 Q-10 12 -10 4Z" fill="${on?'#FFFFFF':now?'#FFF4C8':'rgba(255,255,255,.45)'}"/>${on?spk(8,-12,5,'#FFE27A'):''}</g>`}).join('')};
   draw();tools('');tip('b_brush');
   // 牙刷跟著手指；下排時刷毛朝下
   let tool=null;const mkTool=()=>{LT.innerHTML='';const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bt24held');LT.appendChild(g);
    let fl=null;const u=uid('bb');const setP=(x,y)=>{const down=y>205;if(down!==fl){fl=down;g.innerHTML=`<g class="in">${brush(u+(down?'d':'u'),brushK,{foam:1})}</g>`}
     g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) scale(1.25${down?' -1.25':''}) translate(-133 14)`)};return {g,setP}};
   tool=mkTool();tool.setP(250,200);
   const zoneAt=p=>{const t=TEETH.T.find(t=>p.x>=t.x-10&&p.x<=t.x+t.w+10&&p.y>=t.y-14&&p.y<=t.y+t.h+14);return t?TEETH.Z.findIndex(zz=>zz.includes(t.i)):-1};
   let held=false,lp=null,dirX=0,dirY=0,runX=0,runY=0,offN=0,offT=0;
   const stroke=()=>{cnt[z]++;const k=cnt[z]/NEED;fade[z]=k;LB.querySelectorAll(`.bt24pl[data-z="${z}"]`).forEach(c=>c.setAttribute('opacity',f1(Math.max(0,.85*(1-k)))));
    try{tone(SC[MEL[ni%MEL.length]],0,.22,'triangle',.07)}catch(e){}ni++;
    const zb=LB.querySelector('.bt24zone');if(zb){zb.setAttribute('stroke-dasharray',`${f1(Math.min(1,k)*100)} 100`);zb.setAttribute('pathLength','100')}
    if(cnt[z]>=NEED){clean.push(z);const ts=TEETH.Z[z].map(i=>TEETH.T[i]);sparkleAt(ts[0].x+ts[0].w,ts[0].y+ts[0].h/2,6);sfx('ding22');z++;G.wrong=0;
     if(z>=6){held=false;G.h=null;draw();LT.innerHTML='';say24('b_all',brushK==='dino'?'b_dino':'');later(()=>next(spitStep),calm?200:3000);return}
     draw();if(z===3)say24('b_upper');else say24('b_zone'+(1+Math.floor(Math.random()*3)))}};
   G.h={down(p){held=true;lp=p;runX=runY=0;dirX=dirY=0;tool.setP(p.x,p.y);return true},
    move(p){if(!held)return;tool.setP(p.x,p.y);const dx=p.x-lp.x,dy=p.y-lp.y;lp=p;const zz=zoneAt(p);
     if(zz!==z){if(zz>=0){offN+=Math.abs(dx)+Math.abs(dy);if(offN>140&&Date.now()-offT>4000){offN=0;offT=Date.now();oops('b_zone_wrong',()=>LB.querySelector('.bt24zone'))}}return}
     offN=0;
     // 來回：同一個方向走了 8 以上、再往回走 6 以上，就算一下
     const sx=Math.sign(dx);if(Math.abs(dx)>.5){if(sx===dirX||dirX===0){runX+=Math.abs(dx);dirX=sx}else{if(runX>=8){runX=Math.abs(dx);dirX=sx;stroke();if(!G||!G.h)return}else{runX=Math.abs(dx);dirX=sx}}}
     const sy=Math.sign(dy);if(Math.abs(dy)>.5){if(sy===dirY||dirY===0){runY+=Math.abs(dy);dirY=sy}else{if(runY>=8){runY=Math.abs(dy);dirY=sy;stroke()}else{runY=Math.abs(dy);dirY=sy}}}},
    up(){held=false}};
   // 點一下也算刷一下（手指不好拖的時候，還是可以完成）
   const _down=G.h.down;G.h.down=function(p){const r=_down.call(this,p);if(zoneAt(p)===z){G._tapT=Date.now()}return r};
   const _up=G.h.up;G.h.up=function(p){if(G._tapT&&Date.now()-G._tapT<300&&zoneAt(p)===z)stroke();G._tapT=0;return _up.call(this,p)}}
  // 4. 吐掉泡泡
  function spitStep(){const u=uid('sq');const opts=shuffle2([['spit','o_spit'],['swallow','o_swallow']]);
   const icon=k=>k==='spit'?stepIcon('spit'):`<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${bubDefs(u)}</defs><circle cx="32" cy="26" r="20" fill="#FFE4D4"/><path d="M22 30 Q32 38 42 30" stroke="#C0466A" stroke-width="3" fill="none" stroke-linecap="round"/>${bub(26,22,4,u,null)}${bub(36,20,3,u,null)}<path d="M32 46 V60 M26 54 L32 60 L38 54" stroke="#B99CFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
   const h=htmlStage(`<div class="bt24q"><div class="bt24qpic">${SV(sceneSink({mouth:'o'}))}</div><div class="bt24qopts">${opts.map(([k,l])=>`<button class="bt24qo" type="button" data-k="${k}"><span class="bt24qi">${icon(k)}</span><b>${T[l]}</b></button>`).join('')}</div></div>`);
   tools('');tip('b_spit_q');
   h.querySelectorAll('.bt24qo').forEach(b=>b.onclick=()=>{if(!G||G.h==='x')return;if(b.dataset.k==='spit'){G.h='x';b.classList.add('ok22');sfx('ding22');
     const pic=h.querySelector('.bt24qpic');if(pic){pic.innerHTML=SV(sceneSink({mouth:'open',extra:`<g class="bt24spit">${(()=>{const v=uid('sp');return `<defs>${bubDefs(v)}</defs>`+bub(250,96,8,v,null)+bub(241,105,6,v,null)+bub(259,107,5,v,null)})()}</g>`}))}
     try{tone(420,0,.12,'sine',.06);tone(300,.1,.16,'sine',.05)}catch(e){}say24('b_spit_ok');later(()=>next(checkStep),calm?200:2800)}
    else{b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');oops('b_spit_no',()=>h.querySelector('.bt24qo[data-k="spit"]'))}})}
  // 5. 請大人檢查（一句話帶過）
  function checkStep(){stageSVG();base(sceneSink({eyes:'happy',mouth:'open'}));tools(btn('bt24chk','請爸爸媽媽檢查',stepIcon('check')));tip('b_check');
   $i('bt24chk').onclick=()=>{if(!G)return;$i('bt24chk').disabled=true;snd('pop');let ck=null;try{ck=window.BP34&&BP34.check?BP34.check():null}catch(e){console.log('bt24 check',e)}base(ck||sceneSink({eyes:'happy',mouth:'open',extra:`<g class="bt24hand in" transform="translate(150 150) rotate(-20)">${adultHand(uid('ah'))}</g>${spk(300,96,14,'#FFE27A','bt24tw')}${spk(214,80,10,'#FFFFFF','bt24tw')}<g transform="translate(372 74)"><circle r="26" fill="#FFF4C8"/><path d="M-12 0 l8 9 l16 -18" stroke="#6FC24A" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`}));sfx('ding22');say24('b_checked');later(()=>finish('brush'),calm?300:2400)}}
 }

 /* ===================== 洗澡 ===================== */
 function bathGame(){const L=heroLook();const col=colorOn(),dk=HAS('bt_duck');const night=NIGHT();
  const ST={hero:null,water:0,foam:0,hf:0,wet:0,eyes:'open',mouth:'smile',tilt:0,mat:0,pour:null,hand:null};
  const toy=G.seed%3;// 每次浴缸裡多一樣小玩具
  const toyS=()=>toy===0?`<g transform="translate(116 238)"><path d="M-16 0 H16 L10 10 H-10Z" fill="#FF9AB8"/><path d="M0 0 V-18 L12 -4Z" fill="#FFFFFF"/><path d="M0 -18 V0" stroke="#C88AF0" stroke-width="2"/></g>`:toy===1?`<g transform="translate(116 238)"><path d="${st5(0,0,13)}" fill="#FFD24D"/><circle cx="-4" cy="-2" r="1.8" fill="#5A3A14"/><circle cx="4" cy="-2" r="1.8" fill="#5A3A14"/></g>`:`<g transform="translate(118 240)"><ellipse rx="16" ry="9" fill="#7FB8FF"/><path d="M14 -2 l8 -6 v14Z" fill="#7FB8FF"/><circle cx="-7" cy="-2" r="1.8" fill="#2A3A5A"/><path d="M-2 -10 q2 -8 6 -10 M2 -10 q4 -6 8 -6" stroke="#9FDBFF" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const draw=o=>base(sceneTub(Object.assign({night,color:col,duck:dk&&ST.water>.5,seed:G.seed,water:ST.water,foam:ST.foam,mat:ST.mat,pour:ST.pour,hand:ST.hand,tilt:ST.tilt,floats:ST.water>.5?toyS():'',
   hero:ST.hero?Object.assign({},L,{eyes:ST.eyes,mouth:ST.mouth,wet:ST.wet,foam:ST.hf,color:col}):null},o||{})));
  // 0. 排順序（每次抽 4～5 張，洗頭／洗身體誰先都可以）
  const ALL=['water','wet','hair','body','rinse','dry','blow'];
  const pickN=4+Math.floor(Math.random()*2);const extra=shuffle2(ALL.filter(k=>k!=='hair'&&k!=='body')).slice(0,pickN-2);const sub=ALL.filter(k=>k==='hair'||k==='body'||extra.includes(k));
  let hairFirst=Math.random()<.5;
  dots();
  (function orderStep(){const cards=shuffle2(sub);let idx=0;const placed=[];
   const h=htmlStage(`<div class="bt24ord"><div class="bt24slots">${sub.map((_,i)=>`<div class="bt24slot"><i>${i+1}</i><span></span></div>`).join('')}</div>
    <div class="bt24cards">${cards.map(k=>`<button class="bt24card" type="button" data-k="${k}"><span class="bt24ci">${stepIcon(k)}</span><b>${T['s_'+k]}</b></button>`).join('')}</div></div>`);
   tools('');tip('a_order');
   const okNext=k=>{const need=sub[idx];if(k===need)return true;
    // 洗頭、洗身體：還沒放的那一張也可以先放
    const hb=['hair','body'];if(hb.includes(k)&&hb.includes(need)&&!placed.includes(k))return true;return false};
   h.querySelectorAll('.bt24card').forEach(b=>b.onclick=()=>{if(!G||b.classList.contains('gone'))return;const k=b.dataset.k;
    if(okNext(k)){if(k!==sub[idx]){const j=sub.indexOf(k);[sub[idx],sub[j]]=[sub[j],sub[idx]]}
     placed.push(k);if(k==='hair'&&!placed.includes('body'))hairFirst=true;if(k==='body'&&!placed.includes('hair'))hairFirst=false;
     const sl=h.querySelectorAll('.bt24slot')[idx];sl.classList.add('fill');sl.querySelector('span').innerHTML=`<em>${stepIcon(k)}</em><small>${T['s_'+k]}</small>`;b.classList.add('gone');b.classList.add('ok22');
     try{tone(520+idx*120,0,.22,'triangle',.1)}catch(e){}idx++;G.wrong=0;h.querySelectorAll('.bt24card').forEach(x=>x.classList.remove('bt24glow'));
     if(idx===sub.length){G.h='x';G.hairFirst=hairFirst;if(!hairFirst){const st=MODES.bath.steps.slice();st[3]='洗身體';st[4]='洗頭';G.steps=st}sfx('ding22');const both=sub.includes('hair')&&sub.includes('body');say24('a_order_ok',both?'a_either':'');later(()=>next(waterStep),calm?300:(both?4200:2000))}
     else say24('s_'+k)}
    else{b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');
     oops(G.wrong>=1?'a_order_hint':'a_order_no',()=>{const need=sub[idx];return h.querySelector(`.bt24card[data-k="${need}"]`)||h.querySelector('.bt24card[data-k="hair"]:not(.gone)')})}})})();
  // 1. 請大人放水、試水溫 → 防滑墊
  function waterStep(){stageSVG();draw({noShower:false});tools(btn('bt24adult','請大人幫忙',ADULTI()));tip('a_water',true);say24('a_adult','a_water');
   G.h={down(p){const F=GEO.faucet;if(Math.hypot(p.x-(F.x+34),p.y-(F.y-14))<26){oops('a_hot',$i('bt24adult'));return true}
     if(Math.hypot(p.x-(F.x-34),p.y-(F.y-14))<26){oops('a_cold',$i('bt24adult'));return true}return false}};
   $i('bt24adult').onclick=()=>{if(!G)return;G.h=null;$i('bt24adult').disabled=true;snd('pop');const F=GEO.faucet;
    const seq=[()=>{ST.hand={x:F.x-34-36,y:F.y-30,r:0};ST.pour='cold';draw();say24('a_pour')},()=>{ST.water=.5;draw()},()=>{ST.hand={x:F.x+34-36,y:F.y-30,r:0};ST.pour='hot';draw()},()=>{ST.water=1;ST.pour=null;draw()},
     ()=>{ST.hand={x:250,y:236,r:24};draw();say24('a_test')},()=>{ST.hand=null;draw();sfx('ding22');sparkleAt(250,230,6);say24('a_temp_ok')}];
    let i=0;const run=()=>{if(!live()||!G)return;seq[i++]();if(i<seq.length)later(run,[1500,1100,1300,900,2200][i-1]);else later(matStep,1600)};run()}}
  function matStep(){ST.mat=1;draw();tools('');tip('a_mat');const M=GEO.matHome;let held=false,pos={x:M.x,y:M.y};
   const mg=()=>LB.querySelector('.bt24mat');
   G.h={down(p){if(Math.hypot(p.x-pos.x,p.y-pos.y)>80)return false;held=true;return true},
    move(p){if(!held)return;pos={x:p.x,y:p.y};const g=mg();if(g)g.setAttribute('transform',`translate(${f1(p.x)} ${f1(p.y)})`)},
    up(p){if(!held)return;held=false;if(p.y>330&&p.x>130&&p.x<380){ST.mat=2;G.h=null;draw();sfx('ding22');sparkleAt(GEO.mat.x,GEO.mat.y,6);say24('a_mat_ok');later(()=>next(wetStep),calm?200:1800)}
     else{pos={x:M.x,y:M.y};const g=mg();if(g)g.setAttribute('transform',`translate(${M.x} ${M.y}) rotate(-8)`);if(G.wrong>=1)glowEl(mg());G.wrong++}}}}
  // 拿蓮蓬頭沖（共用）：zone＝頭或身上的泡泡
  const HZ=(x,y)=>{const sx=x-48,sy=y+40;return Math.hypot(sx-GEO.head.x,sy-(GEO.head.y-10))<88||Math.hypot(x-GEO.head.x,y-GEO.head.y)<70};
  const BZ=(x,y)=>{const sx=x-48,sy=y+40;return sx>90&&sx<410&&sy>190&&sy<275};
  function shower(zone,o){draw({noShower:true});const tool=holdTool('shower',GEO.showerHome);let p=0;
   const w=workTool(tool,{zone,sec:o.sec||2.4,dist:900,check:o.check,add(d){p=Math.min(1,p+d);ring(tool.x-48,tool.y+40-58,p);if(o.prog)o.prog(p);if(p>=1){w.finish();ring(0,0,null);o.done()}},onGrab:o.onGrab});
   return w}
  function wetStep(){ST.hero=1;ST.foam=0;draw();floats(true);tip('a_wet');tools('');
   const w=shower((x,y)=>HZ(x,y)||BZ(x,y),{prog(p){if(p>.45&&!ST.wet){ST.wet=1;draw({noShower:true})}},done(){ST.wet=1;draw({noShower:true});sfx('ding22');say24('a_wet_ok');later(()=>next(hairFirst?hairStep:bodyStep),calm?200:1500)}})}
  function hairStep(){draw();tip('a_sham');tools('');
   G.h={down(p){const B=GEO.sham;if(Math.hypot(p.x-B.x,p.y-(B.y-10))<44){G.h=null;snd('pop');ST.hf=1;draw();try{tone(500,0,.1,'sine',.06)}catch(e){}later(rub,600);return true}
     if(Math.hypot(p.x-GEO.head.x,p.y-GEO.head.y)<80){oops('a_sham',()=>LB.querySelector('.bt24tool[data-k="sham"]'));return true}return false}};
   function rub(){tip('a_rub');let p=0;const r=rubZone({zone:(x,y)=>Math.hypot(x-GEO.head.x,y-(GEO.head.y-30))<74,dist:1100,add(d){p=Math.min(1,p+d);const lv=p<.45?1:p<.9?2:3;if(lv!==ST.hf){ST.hf=lv;draw()}ring(GEO.head.x+82,GEO.head.y-70,p);
     if(p>=1){r.finish();ring(0,0,null);sfx('ding22');say24('a_rub_ok');later(eyes,calm?200:1600)}}})}
   function eyes(){tip('a_eyes');tools(btn('bt24eyes','閉上眼睛、頭往後仰',`<svg viewBox="-24 -14 48 28" aria-hidden="true"><path d="M-20 0 Q-12 8 -4 0 M4 0 Q12 8 20 0" stroke="#3A2A5C" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`));
    let closed=false;$i('bt24eyes').onclick=()=>{if(closed||!G)return;closed=true;snd('pop');ST.eyes='closed';ST.tilt=-9;draw({noShower:true});$i('bt24eyes').disabled=true;$i('bt24eyes').classList.add('ok22');tip('a_rinse_hair')};
    shower(HZ,{sec:2.8,check(){if(closed)return true;if(!G._ew||Date.now()-G._ew>3000){G._ew=Date.now();oops('a_eyes_wait',$i('bt24eyes'))}return false},
     prog(p){const lv=p<.33?3:p<.66?2:p<.95?1:0;if(lv!==ST.hf){ST.hf=lv;draw({noShower:true})}},
     done(){ST.hf=0;ST.eyes='happy';ST.tilt=0;ST.mouth='open';draw({noShower:true});tools('');sfx('ding22');sparkleAt(GEO.head.x,GEO.head.y-50,6);say24('a_hair_ok');
      later(()=>{ST.eyes='open';ST.mouth='smile';next(hairFirst?bodyStep:rinseStep)},calm?200:1700)}})}}
  function bodyStep(){ST.eyes='open';draw();tip('a_body');tools('');
   G.h={down(p){const B=GEO.body;if(Math.hypot(p.x-B.x,p.y-(B.y-10))<44){G.h=null;snd('pop');later(scrub,200);return true}
     if(BZ(p.x+48,p.y-40)){oops('a_body',()=>LB.querySelector('.bt24tool[data-k="body"]'));return true}return false}};
   function scrub(){tip('a_body_rub');draw();const tool=holdTool('sponge',{x:GEO.body.x-6,y:GEO.body.y+40},{c:col?'#FFB3D1':'#FFD24D'});let p=0;
    const w=workTool(tool,{zone:(x,y)=>x>96&&x<404&&y>205&&y<280,sec:3.2,dist:1300,onMove(x,y){if(Math.random()<.35)miniBub(x,y-8)},
     add(d){p=Math.min(1,p+d);const f=Math.min(1,p*1.2);if(Math.abs(f-ST.foam)>.18||p>=1){ST.foam=f;draw()}ring(tool.x,tool.y-50,p);
      if(p>=1){w.finish();ring(0,0,null);LT.innerHTML='';sfx('ding22');say24('a_body_ok');later(()=>next(hairFirst?rinseStep:hairStep),calm?200:1500)}}})}}
  function rinseStep(){ST.eyes='open';tip('a_rinse');tools('');const f0=Math.max(ST.foam,.6);ST.foam=f0;draw({noShower:true});
   shower((x,y)=>BZ(x,y)||HZ(x,y),{sec:2.8,prog(p){const f=f0*(1-p);if(Math.abs(f-ST.foam)>.15){ST.foam=f;draw({noShower:true})}},
    done(){ST.foam=0;draw({noShower:true});sfx('ding22');sparkleAt(250,236,7);say24('a_rinse_ok');later(()=>next(outStep),calm?200:1500)}})}
  // 起來擦乾、穿衣服
  function outStep(){draw();tip('a_out');tools(btn('bt24out','起來囉！',stepIcon('dry')));G.h=null;
   $i('bt24out').onclick=()=>{if(!G)return;snd('pop');floats(false);LT.innerHTML='';LF.innerHTML='';dryStep()}}
  function dryStep(){const tc=['#FFB3D1','#AEE8FF','#C8F2B8','#E0CCFF'][G.seed%4];let wet=1;const B={wear:'towel',c:tc,wet:1,eyes:'open',mouth:'smile'};
   const bd=o=>base(sceneBust(Object.assign({},B,o||{})));bd();tools('');tip('a_dry');
   const tool=holdTool('towel',{x:410,y:120},{c:mx(tc,'#FFFFFF',.2)});let p=0;
   const w=workTool(tool,{zone:(x,y)=>Math.hypot(x-250,y-150)<96,sec:2.6,dist:1000,onMove(x,y){},add(d){p=Math.min(1,p+d);ring(tool.x,tool.y-44,p);if(p>.6&&B.wet){B.wet=0;bd()}
    if(p>=1){w.finish();ring(0,0,null);B.wet=0;B.eyes='happy';bd();LT.innerHTML='';sfx('ding22');say24('a_dry_ok');later(()=>dress(),calm?200:1300)}}});
   function dress(){tip('a_dress');const c2=L.boy?'#9FC8FF':'#FFC0DA';
    tools(`<div class="bt24wear">${[['robe','浴袍'],['pj','睡衣']].map(([k,n])=>`<button class="bt24wo" type="button" data-k="${k}"><span class="bt24wi">${(window.BP34&&BP34.mini({wear:k,c:c2,eyes:'happy',mouth:'smile',low:1}))||`<svg viewBox="-92 -66 184 218" aria-hidden="true">${bust({wear:k,c:c2,eyes:'happy'},uid('wo'))}</svg>`}</span><b>${n}</b></button>`).join('')}</div>`);
    $i('bt24tools').querySelectorAll('.bt24wo').forEach(b=>b.onclick=()=>{if(!G||G._dressed)return;G._dressed=1;const k=b.dataset.k;G._wear=k;b.classList.add('ok22');sfx('ding22');B.wear=k;B.c=c2;B.eyes='happy';bd();say24(k==='robe'?'a_robe':'a_pj','a_drain');
     later(()=>next(()=>blowStep(B)),calm?300:3800)})}}
  function blowStep(B){const bd=o=>base(sceneBust(Object.assign({},B,o||{})));B.eyes='open';bd();tip('a_blow');tools(btn('bt24blow','請大人幫忙吹頭髮',`<svg viewBox="-50 -26 90 86" aria-hidden="true">${dryer(uid('di'),0)}</svg>`));
   $i('bt24blow').onclick=()=>{if(!G)return;$i('bt24blow').disabled=true;snd('pop');B.eyes='happy';B.mouth='open';
    const pos=[{x:430,y:96,r:180,k:'dryer'},{x:430,y:150,r:180,k:'dryer'},{x:430,y:110,r:180,k:'dryer'}];let i=0;
    const run=()=>{if(!live()||!G)return;if(i<pos.length){bd({hand:pos[i],fluffy:i>0});try{tone(180,0,.5,'sawtooth',.012)}catch(e){}i++;later(run,900)}else{B.fluffy=1;bd();sfx('ding22');sparkleAt(250,120,7);say24('a_blow_ok');later(()=>finish('bath'),calm?300:2200)}};run()}}
 }

 /* ===================== 幫寵物洗澡 ===================== */
 function petGame(pid){pid=pid||(myPets()[0]||{}).id||'puppy';const col=colorOn(),dk=HAS('bt_duck');const night=NIGHT();
  const ST={bub:[],wet:0,hand:null,sparkle:0,shake:0};
  const draw=o=>base(scenePet(Object.assign({pet:pid,night,color:col,duck:dk,bubbles:ST.bub,wet:ST.wet,hand:ST.hand,sparkle:ST.sparkle,shake:ST.shake},o||{})));
  dots();stageSVG();draw();floats(true);tools(btn('bt24adult','請大人幫忙',ADULTI()));tip('p_water',true);say24('p_hello','p_water');
  $i('bt24adult').onclick=()=>{if(!G)return;$i('bt24adult').disabled=true;snd('pop');ST.hand={x:196,y:262,r:24};draw();say24('a_test');
   later(()=>{ST.hand=null;draw();sfx('ding22');sparkleAt(250,270,6);say24('a_temp_ok');later(()=>next(wet),1500)},2000)};
  const PZ=(x,y)=>Math.hypot(x-250,y-205)<110;
  function wet(){tools('');tip('p_wet');draw({noShower:true});const tool=holdTool('shower',PSH,{hose:false});let p=0;
   const w=workTool(tool,{zone:(x,y)=>PZ(x-48,y+40)||PZ(x,y),sec:2.4,add(d){p=Math.min(1,p+d);ring(tool.x-48,tool.y-18,p);if(p>=1){w.finish();ring(0,0,null);ST.wet=1;draw({noShower:true});sfx('ding22');say24('a_wet_ok');later(()=>next(soap),1300)}}})}
  function soap(){draw();tip('p_sham');
   G.h={down(p){if(Math.hypot(p.x-440,p.y-116)<44){G.h=null;snd('pop');ST.wet=0;later(rub,200);return true}if(PZ(p.x,p.y)){oops('p_sham',()=>LB.querySelector('.bt24tool[data-k="petsham"]'));return true}return false}};
   function rub(){let p=0;const NEED=12;const r=rubZone({zone:PZ,dist:1400,onSpot(x,y){if(ST.bub.length>=NEED+4)return;if(ST.bub.some(b=>Math.hypot(b[0]-x,b[1]-y)<20))return;ST.bub.push([f1(x),f1(y),9+Math.random()*6,Math.floor(Math.random()*6)]);draw()},
     add(d){p=Math.min(1,Math.max(p+d*.4,ST.bub.length/NEED));ring(372,110,p);if(p>=1){r.finish();ring(0,0,null);sfx('ding22');say24('p_rub_ok');later(()=>next(rinse),1300)}}})}}
  function rinse(){tip('a_rinse');draw({noShower:true});const tool=holdTool('shower',PSH,{hose:false});const n0=ST.bub.length;let p=0;
   const w=workTool(tool,{zone:(x,y)=>PZ(x-48,y+40),sec:2.6,add(d){p=Math.min(1,p+d);ring(tool.x-48,tool.y-18,p);const keep=Math.round(n0*(1-p));if(keep<ST.bub.length){
      const sx=tool.x-48,sy=tool.y+40;ST.bub.sort((a,b)=>Math.hypot(b[0]-sx,b[1]-sy)-Math.hypot(a[0]-sx,a[1]-sy));ST.bub.length=keep;draw({noShower:true});try{tone(1300+Math.random()*400,0,.06,'sine',.05)}catch(e){}}
     if(p>=1){w.finish();ring(0,0,null);ST.bub=[];ST.wet=1;draw({noShower:true});sfx('ding22');say24('a_rinse_ok');later(()=>next(dry),1300)}}})}
  function dry(){tip('p_dry');draw({noShower:true});const tool=holdTool('towel',{x:410,y:230},{c:'#AEE8FF'});let p=0;
   const w=workTool(tool,{zone:PZ,sec:2.4,dist:1000,add(d){p=Math.min(1,p+d);ring(tool.x,tool.y-44,p);if(p>=1){w.finish();ring(0,0,null);LT.innerHTML='';ST.wet=0;ST.shake=1;ST.sparkle=1;draw({noShower:true});
     try{const P=S.pcare;if(P){if(!P[pid]){const t=Date.now()-5*3600e3;P[pid]={h:t,c:t,j:t,love:0,day:'',dl:0}}P[pid].c=Date.now();saveP()}}catch(e){}
     sfx('ding22');say24('p_done');later(()=>finish('pet'),calm?300:2400)}}})}
 }

 /* ===================== 完成 ===================== */
 function finish(kind){if(!live()||!G)return;floats(false);G.si=(G.steps||MODES[G.mode].steps).length;dots();const o=bst();o.n[kind]=(o.n[kind]||0)+1;sv2();
  const gem=gems();const L=heroLook();let pic='';
  if(kind==='brush')pic=SV(sceneSink({eyes:'happy',mouth:'open',extra:spk(300,96,14,'#FFE27A','bt24tw')+spk(214,80,10,'#FFFFFF','bt24tw')}));
  else if(kind==='bath')pic=SV(sceneBust({wear:G._wear||'robe',eyes:'happy',mouth:'open',fluffy:1,c:L.boy?'#9FC8FF':'#FFC0DA'}));
  else pic=SV(scenePet({pet:petSel||(myPets()[0]||{}).id,sparkle:1,noShower:true,hideTools:true}));
  const ov=overlay(screen,`<div class="card bt24end"><div class="bt24ep">${pic}</div><h2>${T['done_'+kind]}</h2>${gem?`<p class="small bt24gem">得到 ${gem} 顆寶石！</p>`:''}
   <div class="row"><button class="btn" id="bt24again" type="button">再玩一次</button><button class="btn2" id="bt24out" type="button">${fromRoom?'回房間':'回遊樂園'}</button></div></div>`);
  ov.classList.add('bt24ov');say24('done_'+kind);
  ov.querySelector('#bt24again').onclick=()=>{snd('pop');ov.remove();SCREENS.bath24()};
  ov.querySelector('#bt24out').onclick=()=>{snd('pop');ov.remove();back()}}
 // 給測試用
 window.__BT24.G=()=>({G,ST:null,start,finish,fit});
};
/* ---------- 遊樂園禮物（G22）：圖、遊戲名稱、畫面、退路資料 ---------- */
try{if(window.G22){G22.ART=G22.ART||{};G22.SIL=G22.SIL||{};
 ['bt_duck','bt_toothbrush','bt_bubble'].forEach(id=>{Object.defineProperty(G22.ART,id,{enumerable:true,configurable:true,get:()=>giftSVG(id)});Object.defineProperty(G22.SIL,id,{enumerable:true,configurable:true,get:()=>giftSil(id)})});
 G22.GAMENAME=Object.assign(G22.GAMENAME||{},{bath24:'浴室',bath:'浴室'});
 G22.SCR23=Object.assign(G22.SCR23||{},{bath24:'bath24'});
 G22.NEEDCH23=Object.assign(G22.NEEDCH23||{},{bath24:0,bath:0});
 if(G22.SCR)['bath24','bath'].forEach(g=>{try{Object.defineProperty(G22.SCR,g,{enumerable:true,configurable:true,get:()=>typeof SCREENS.bath24==='function'?'bath24':undefined})}catch(e){}});
 // A9 沒放進 G22.ITEMS 的時候，自己補（同樣的章、關、名字）
 if(Array.isArray(G22.ITEMS))[{id:'bt_duck',ch:51,lv:9,game:'bath24',name:'浴缸小鴨'},{id:'bt_toothbrush',ch:53,lv:6,game:'bath24',name:'恐龍牙刷'},{id:'bt_bubble',ch:55,lv:6,game:'bath24',name:'彩色泡泡沐浴'}]
  .forEach(it=>{if(!G22.ITEMS.some(x=>x.id===it.id))G22.ITEMS.push(it)});
 // 禮物卡上的遊戲小圖示：用浴室卡片的圖
 try{const Z=window.__z7;if(Z&&typeof Z.parkIcon==='function'&&!Z.parkIcon.__bt24){const _pi=Z.parkIcon;Z.parkIcon=function(k){if(k==='bath24'){try{return art('i:bath24')}catch(e){}}return _pi.apply(this,arguments)};Z.parkIcon.__bt24=1}}catch(e){}
}}catch(e){console.log('bt24 g22',e)}

/* ---------- 遊樂園大門：「我的家」多一張「浴室」卡（照手作小工坊的做法） ---------- */
window.__BT24=Object.assign(window.__BT24||{},{gate:()=>''});window.__BATH24=window.__BT24;
try{ICONART['i:bath24']=iconSVG()}catch(e){}
try{UXPD.bath24='刷牙、洗澡、幫寵物洗澡'}catch(e){}
try{const X=window.__gateExt=window.__gateExt||{};X.zones=Object.assign(X.zones||{},{bath24:'home'});X.gemDay=Object.assign(X.gemDay||{},{bath24:'bt24Day'});
 X.newest=['bath24'].concat((X.newest||[]).filter(k=>k!=='bath24'))}catch(e){}
function mkCard(g){if(!g||g.querySelector('[data-k="bath24"]'))return;
 const after=g.querySelector('[data-k="craft23"]')||g.querySelector('[data-k="pethouse"]')||g.querySelector('[data-k="room"]');
 const b=document.createElement('button');b.className='pcard';b.dataset.k='bath24';b.style.setProperty('--dl','.55s');
 b.innerHTML=`<span class="pic">${art('i:bath24')}</span><b>浴室</b><span>刷牙、洗澡</span>`;
 b.dataset.gz='home';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='home')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
try{const d=Object.getOwnPropertyDescriptor(window,'__gateExt');const fix=()=>{try{if(S.screen==='park')mkCard(document.querySelector('#screen>.park>.pgrid'))}catch(e){}};
 if(d&&d.get){Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return d.get.call(window)},set(v){d.set&&d.set.call(window,v)}})}
 else{let X=window.__gateExt;Object.defineProperty(window,'__gateExt',{configurable:true,get(){fix();return X},set(v){X=v}})}}catch(e){console.log('bt24 ext',e)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard(document.querySelector('#screen>.park>.pgrid')||document.querySelector('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park bath24',e)}return r}}
try{PARKS.push('bath24')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="bath24"]');if(!c)return;
 e.stopImmediatePropagation();e.preventDefault();V2.parkSeen=V2.parkSeen||{};
 const enter=()=>{V2.parkSeen.bath24=(V2.parkSeen.bath24||0)+1;sv2();snd('pop');S.from='park';try{hush()}catch(_){}go('bath24')};
 if((V2.parkSeen.bath24||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return enter();
 const g=c.parentNode;g.querySelectorAll('.pcard.uxsel').forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();snd('pop');say24('name')}catch(_){}},true);

/* ---------- 主程式題目修正：ROUTINE.brush 最後一步「漱漱口」→「吐掉泡泡」（食藥署：含氟牙膏刷完吐掉泡沫，不用馬上漱口） ---------- */
try{Object.defineProperty(ICONART,'i:bt24spit',{enumerable:true,configurable:true,get:()=>stepIcon('spit')})}catch(e){}
try{if(typeof ROUTINE==='object'&&ROUTINE.brush&&Array.isArray(ROUTINE.brush[1])){const st=ROUTINE.brush[1];const i=st.findIndex(x=>x&&x[1]==='漱漱口');if(i>=0)st[i]=['i:bt24spit','吐掉泡泡']}}catch(e){console.log('bt24 routine',e)}
/* ---------- 樣式 ---------- */
{const st=document.createElement('style');st.id='bt24css';st.textContent=`
.bt24{position:relative;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto auto auto;grid-template-areas:"head" "top" "tip" "stage" "tools";justify-content:center;justify-items:center;align-content:start;height:100%;min-height:0;gap:6px 12px;box-sizing:border-box;padding:0 6px 8px}
.bt24 .phead{grid-area:head;justify-self:stretch}
.bt24top{grid-area:top;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}
.bt24top[hidden],.bt24tipw[hidden],.bt24stage[hidden],.bt24tools[hidden],.bt24pets[hidden],.bt24extra[hidden]{display:none!important}
.bt24dots{display:flex;gap:6px;align-items:center}
.bt24dots i{font-style:normal;line-height:1;display:inline-block}
.bt24dots i::before{content:'★';font-size:24px;color:rgba(255,255,255,.3);transition:color .3s,text-shadow .3s}
.bt24dots i.on::before{color:#FFE27A;text-shadow:0 0 10px #FFE27A}.bt24dots i.now::before{color:rgba(255,226,122,.65)}
.bt24stn{font-size:20px;color:#FFE7B0;font-weight:700;letter-spacing:1px}
.bt24tipw{grid-area:tip;position:relative;display:flex;align-items:center;gap:10px;max-width:900px;width:100%;justify-self:center}
.bt24tip{flex:1;margin:0;min-height:48px;box-sizing:border-box;display:flex;align-items:center;padding:8px 16px;border-radius:20px;background:rgba(255,255,255,.93);color:#3A2A55;font-size:20px;line-height:1.35;box-shadow:0 3px 0 rgba(16,10,56,.35)}
.bt24tipw .bt24spk{flex:0 0 auto;position:relative}
.bt24stage{grid-area:stage;position:relative;border-radius:26px;overflow:hidden;box-shadow:0 4px 0 rgba(16,10,56,.35),inset 0 0 0 3px rgba(255,217,138,.7);background:#F4FAFF}
.bt24stage.html{background:none;box-shadow:none;overflow:auto;border-radius:0}
.bt24svg{display:block;width:100%;height:100%;touch-action:none;-webkit-user-select:none;user-select:none;cursor:pointer}
.bt24tools{grid-area:tools;width:100%;max-width:620px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;padding:2px;box-sizing:border-box}
.bt24tools.empty{display:none!important}
.bt24.land{grid-template-areas:"head head" "top top" "tip tip" "stage tools";grid-template-rows:auto auto auto 1fr}
.bt24.land .bt24tools{flex-direction:column;align-self:center}
.bt24.phl{grid-template-areas:"head head" "stage top" "stage tip" "stage tools";grid-template-rows:auto auto auto 1fr;justify-content:stretch}
.bt24.phl .bt24stage{align-self:start}
.bt24.phl .bt24tools{flex-direction:column;align-self:start;max-width:none}
.bt24.phl .bt24tipw{max-width:none}
.bt24act{min-height:64px;min-width:200px;font-size:22px;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:6px 20px}
.bt24ai{display:inline-block;width:56px;height:40px}.bt24ai svg{width:100%;height:100%}
.bt24act:disabled{opacity:.6}
/* 開始卡：深紫卡＋白色選項、選中金框 */
.bt24menu{position:absolute;inset:0;display:grid;place-items:center;padding:56px 10px 10px;box-sizing:border-box;overflow:auto;z-index:3}
.bt24mc{width:min(720px,100%);box-sizing:border-box;padding:16px 18px 18px;background:linear-gradient(180deg,rgba(60,50,140,.97),rgba(34,28,94,.97));border:2px solid #FFD98A;border-radius:32px;color:#FFF8EC;box-shadow:0 10px 30px rgba(0,0,0,.38);display:flex;flex-direction:column;gap:12px}
.bt24mh{display:flex;align-items:center;gap:12px}.bt24mi{width:64px;height:64px;flex:0 0 64px}.bt24mi svg{width:100%;height:100%}
.bt24mh b{display:block;font-size:26px;color:#FFF8EC}.bt24mh small{display:block;font-size:16px;color:#D4CCF4}
.bt24opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.bt24opt{position:relative;background:#FFFFFF;color:#3A2A55;border:3px solid #FFFFFF;border-radius:22px;box-shadow:0 3px 0 rgba(16,10,56,.45);padding:8px 4px 10px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;font:inherit;min-height:130px}
.bt24opt .bt24oi{width:92px;height:92px}.bt24opt .bt24oi svg{width:100%;height:100%}
.bt24opt b{font-size:19px;color:#3A2A55}
.bt24opt.sel{border-color:#FFC24D;background:#FFF6DA;box-shadow:0 0 0 2px #FFC24D,0 0 14px rgba(255,194,77,.6),0 3px 0 rgba(16,10,56,.45)}
.bt24new{position:absolute;top:4px;right:6px;font-size:16px;background:#FFC24D;color:#5A3A14;border-radius:10px;padding:0 6px;font-weight:700}
.bt24lab{font-size:16px;color:#D4CCF4;text-align:center;margin-bottom:4px}
.bt24prow{display:flex;gap:8px;overflow-x:auto;justify-content:safe center;padding:2px;scrollbar-width:none}.bt24prow::-webkit-scrollbar{display:none}
.bt24pp{flex:0 0 auto;width:64px;height:64px;border-radius:18px;border:3px solid #FFFFFF;background:#FFFFFF;padding:2px;cursor:pointer}
.bt24pp svg{width:100%;height:100%}.bt24pp.sel{border-color:#FFC24D;background:#FFF6DA;box-shadow:0 0 0 2px #FFC24D}
.bt24extra{display:flex;justify-content:center}
.bt24chip{min-height:48px;border-radius:24px;border:3px solid #FFFFFF;background:#FFFFFF;color:#3A2A55;font:inherit;font-size:17px;font-weight:700;display:inline-flex;align-items:center;gap:6px;padding:2px 14px 2px 6px;cursor:pointer}
.bt24chip.on{border-color:#FFC24D;background:#FFF6DA}.bt24ci{width:38px;height:38px;display:inline-block}.bt24ci svg{width:100%;height:100%}
.bt24row2{display:flex;justify-content:center}.bt24go{min-height:64px;min-width:200px;font-size:26px}
/* 排順序、選選看 */
.bt24hs{width:100%;min-height:100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:4px}
.bt24ord{display:flex;flex-direction:column;gap:14px;align-items:center;width:100%;max-width:900px}
.bt24slots{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.bt24slot{position:relative;width:118px;height:118px;border-radius:22px;border:3px dashed rgba(255,217,138,.8);background:rgba(255,255,255,.12);display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.bt24slot>i{position:absolute;left:6px;top:4px;font-style:normal;font-size:18px;font-weight:800;color:#FFE7B0}
.bt24slot span{display:flex;flex-direction:column;align-items:center}.bt24slot em{display:block;width:62px;height:62px}.bt24slot em svg{width:100%;height:100%}
.bt24slot small{font-size:15px;color:#FFF8EC;font-weight:700;text-align:center;line-height:1.15}
.bt24slot.fill{border-style:solid;border-color:#6FE3A8;background:rgba(111,227,168,.16)}
.bt24cards{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bt24card,.bt24qo,.bt24wo{background:#FFFFFF;color:#3A2A55;border:3px solid #FFFFFF;border-radius:22px;box-shadow:0 3px 0 rgba(16,10,56,.45);padding:6px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:2px;cursor:pointer;font:inherit;width:132px;min-height:132px;box-sizing:border-box}
.bt24card .bt24ci{width:76px;height:76px}.bt24card b{font-size:17px;line-height:1.2;text-align:center}
.bt24card.gone{visibility:hidden}
.bt24q{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
.bt24qpic{width:min(420px,90%);border-radius:22px;overflow:hidden;box-shadow:0 4px 0 rgba(16,10,56,.35)}.bt24qpic svg{display:block;width:100%;height:auto}
.bt24qopts{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.bt24qo{width:160px}.bt24qo .bt24qi{width:84px;height:84px}.bt24qo .bt24qi svg{width:100%;height:100%}.bt24qo b{font-size:19px}
.bt24wear{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}
.bt24wo{width:140px;min-height:140px}.bt24wi{width:110px;height:118px}.bt24wi svg{width:100%;height:100%}.bt24wo b{font-size:18px}
.bt24 .ok22{border-color:#6FE3A8!important;box-shadow:0 0 0 3px #6FE3A8,0 0 16px rgba(111,227,168,.75)!important}
.bt24glow{animation:bt24gl 1s ease-in-out 4}
button.bt24glow{box-shadow:0 0 0 4px #FFE27A,0 0 22px rgba(255,226,122,.95)!important}
@keyframes bt24gl{0%,100%{filter:none}50%{filter:drop-shadow(0 0 10px #FFE27A) brightness(1.12)}}
.bt24 .nope{animation:bt24no .45s ease}
@keyframes bt24no{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}45%{transform:translateX(9px)}70%{transform:translateX(-6px)}}
.bt24 g.nope{transform-box:fill-box}
/* SVG 裡的小動畫（只有移動、旋轉、淡入、亮光） */
.bt24duck,.bt24pg{transform-box:fill-box;transform-origin:50% 80%}
.bt24svg .bt24glow{animation:bt24gp .8s ease-in-out 5}
@keyframes bt24gp{0%,100%{opacity:1}50%{opacity:.3}}
.bt24hero{animation:bt24bob 3.2s ease-in-out infinite}
@keyframes bt24bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
.bt24drip{animation:bt24dr 1.6s ease-in infinite;animation-delay:var(--dl,0s)}
@keyframes bt24dr{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(16px);opacity:0}}
.bt24spray path{animation:bt24sp .5s linear infinite}
@keyframes bt24sp{to{stroke-dashoffset:-14}}
.bt24air path{animation:bt24sp .4s linear infinite;stroke-dasharray:8 6}
.bt24fb{animation:bt24up 6s linear forwards;cursor:pointer}
@keyframes bt24up{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--dx,0px),-230px);opacity:.2}}
.bt24mini{animation:bt24mf .9s ease-out forwards}
@keyframes bt24mf{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-22px)}}
.bt24spk{animation:bt24mf 1.1s ease-out forwards}
.bt24tw{animation:bt24t 1.6s ease-in-out infinite}
@keyframes bt24t{0%,100%{opacity:.35}50%{opacity:1}}
.bt24duck{cursor:pointer}.bt24duck.bob{animation:bt24db .7s ease}
@keyframes bt24db{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-10px) rotate(-8deg)}60%{transform:translateY(0) rotate(5deg)}}
.bt24arw{animation:bt24t 1.2s ease-in-out infinite}
.bt24zone{animation:bt24t 1.4s ease-in-out infinite}
.bt24pick.picked>*{animation:bt24pk .5s ease forwards}
@keyframes bt24pk{to{transform:translateX(26px)}}
.bt24pg.shake{animation:bt24sh .5s ease 3}
@keyframes bt24sh{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}75%{transform:rotate(4deg)}}
.bt24hand.in>*{animation:bt24fi .5s ease}
@keyframes bt24fi{from{opacity:0}to{opacity:1}}
.bt24nudge{animation:bt24nd 1.2s ease-in-out infinite}
@keyframes bt24nd{0%,100%{transform:translateX(0);opacity:.5}50%{transform:translateX(16px);opacity:1}}
.bt24spit{animation:bt24fall 1.1s ease-in forwards}
@keyframes bt24fall{0%{transform:translateY(0);opacity:1}100%{transform:translateY(78px);opacity:0}}
.bt24thumb{cursor:grab}
/* 結束卡 */
.bt24ov .card{width:min(560px,100%)}
.bt24end{text-align:center}
.bt24ep{width:min(320px,70vw,38vh*1.25);margin:0 auto 4px;border-radius:22px;overflow:hidden;box-shadow:0 3px 0 rgba(16,10,56,.25)}.bt24ep svg{display:block;width:100%;height:auto}
.bt24gem{color:#FFE7B0;font-size:18px!important;margin:0 0 6px}
/* 減少動態、流暢模式 */
@media (prefers-reduced-motion:reduce){.bt24 *,.bt24ov *{animation:none!important}.bt24fb{display:none}}
.bt24.calm *,.lite .bt24 *{animation-duration:0s!important;animation-iteration-count:1!important}
.lite .bt24fb,.bt24.calm .bt24fb{display:none}
/* 手機 */
@media (max-width:600px),(max-height:500px){
 .bt24stn{font-size:16px}.bt24dots i::before{font-size:18px}.bt24tip{font-size:16px;min-height:44px;padding:6px 12px}
 .bt24act{min-height:52px;min-width:150px;font-size:18px;padding:4px 14px}.bt24ai{width:44px;height:32px}
 .bt24menu{padding:50px 6px 8px}.bt24mc{padding:12px 12px 14px;gap:10px;border-radius:26px}
 .bt24mh b{font-size:22px}.bt24mh small{font-size:14px}.bt24mi{width:52px;height:52px;flex-basis:52px}
 .bt24opts{gap:8px}.bt24opt{min-height:96px;padding:4px 2px 6px;border-radius:18px}.bt24opt .bt24oi{width:58px;height:58px}.bt24opt b{font-size:15px}.bt24new{font-size:14px;top:2px;right:3px;padding:0 4px}
 .bt24lab{font-size:14px}.bt24pp{width:54px;height:54px}.bt24chip{font-size:15px;min-height:44px}.bt24go{min-height:56px;min-width:170px;font-size:22px}
 .bt24slots,.bt24cards{gap:6px}.bt24slot{width:70px;height:84px;border-radius:16px}.bt24slot>i{font-size:14px;left:4px;top:2px}.bt24slot em{width:40px;height:40px}.bt24slot small{font-size:14px}
 .bt24card{width:92px;min-height:96px;border-radius:16px;padding:4px}.bt24card .bt24ci{width:50px;height:50px}.bt24card b{font-size:14px}
 .bt24qo{width:130px;min-height:110px}.bt24qo .bt24qi{width:60px;height:60px}.bt24qo b{font-size:16px}
 .bt24wo{width:112px;min-height:112px}.bt24wi{width:84px;height:90px}.bt24wo b{font-size:15px}
 .bt24ord{gap:8px}
}
@media (orientation:landscape) and (max-height:500px){
 .bt24stn{display:none}.bt24tip{min-height:40px}.bt24act{min-width:0;width:100%}
 .bt24menu{padding:44px 6px 6px;align-items:start}.bt24mc{gap:8px;padding:10px 12px 12px}.bt24mh small{display:none}.bt24mi{width:40px;height:40px;flex-basis:40px}
 .bt24opt{min-height:78px;flex-direction:row;gap:8px;justify-content:center}.bt24opt .bt24oi{width:52px;height:52px}.bt24go{min-height:52px}
 .bt24.phl .gtitle{font-size:20px;margin:0}
 .bt24q{flex-direction:row;justify-content:center}.bt24qpic{width:min(300px,44vw)}.bt24qopts{flex-direction:column}
}
`;document.head.appendChild(st)}
/* ---------- 給美術總表、測試用 ---------- */
window.__BT24=Object.assign(window.__BT24||{},{ver:'2026-11-28',art:{bathBG,head,heroLook,bust,sceneTub,sceneBust,sceneSink,scenePet,scenePaste,PASTE,mouth,plaqueSet,brush,paste,pea,cup,duck,bottle,sponge,towel,mat,dryer,adultHand,showerHead,giftSVG,giftSil,iconSVG,stepIcon,SV,BR,FLAV,TEETH}});
}catch(e){console.log('m9zr_bath24',e)}}).toString()+')()')})();
