/* ================= 3.1 B31 答案卡圖示補畫（n31e1_icons.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 盤點（qa/v31/b31/t_emo2.js）：遊戲裡所有 emoji 用 art() 檢查，沒有 ICONART、會退回手機 emoji 的 81 種；扣掉只出現在註解、程式、各季自己換圖對照表（S46.QI、S51.QI）裡的，
 * 照出現次數（答案卡選項優先）畫前 53 種＋性別不同的職業 4 種借用已有的圖。畫風照 W29／ICONART：64×64、平塗加柔和漸層、白色亮點、沒有黑色描邊、圓潤；人物用 2.2／W29 的 person 那套。
 * 已經有的鍵不蓋掉；FE0F 兩種寫法都登記；每次讀都換一組唯一的漸層 id。小幫手（IA、C、face、person…）照抄 n29f_fix.js。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof ICONART==='undefined')return;
const N=v=>(+v).toFixed(1);
const IA=b=>`<svg viewBox="0 0 64 64" aria-hidden="true">${b}</svg>`;
const st=a=>a.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('');
const lg=(i,a,x2=0,y2=1)=>`<linearGradient id="${i}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st(a)}</linearGradient>`;
const rg=(i,a,cx=.4,cy=.35,r=.75)=>`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${st(a)}</radialGradient>`;
const D=(...g)=>`<defs>${g.join('')}</defs>`;
const S3=(a,b,c)=>[[0,a],[.55,b],[1,c]];
const C={pink:S3('#FFD4E6','#FF9FC8','#EB7FAE'),red:S3('#FFB8B0','#FF7A6E','#E8564E'),orange:S3('#FFE0B0','#FFB054','#F08A2E'),yellow:S3('#FFF6C0','#FFE066','#F2BE2E'),
 green:S3('#D8F8C0','#8FE08A','#5CBF6A'),mint:S3('#D0FAF0','#7EE0C8','#44BCA8'),blue:S3('#D4ECFF','#8CC8FF','#5A9AE8'),purple:S3('#EADCFF','#B89AF0','#8E70D8'),
 brown:S3('#E8C8A0','#C8925E','#9A6A40'),gray:S3('#F4F4FA','#D2D2E2','#A8A8C0'),white:S3('#FFFFFF','#F6F4FF','#DEDAF0'),dark:S3('#8A84A8','#5A5478','#3E3A58'),
 gold:S3('#FFF4B8','#FFD04A','#E89E22'),skin:S3('#FFECE0','#FFE4D4','#F2C6BC'),navy:S3('#9AB0F0','#5A72D0','#3E52A8'),teal:S3('#C8F2F0','#5CCFD0','#2EA6B0')};
const hl=(x,y,rx,ry,r=-30,o=.55)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="#fff" opacity="${o}"/>`;
const sh=(cx=32,rx=20,cy=59)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="2.6" fill="#3A2A5A" opacity=".14"/>`;
const EY='#3A2A5C';
const dot=(x,y,r=2.6)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${N(r*1.2)}" fill="${EY}"/><circle cx="${N(x+r*.35)}" cy="${N(y-r*.45)}" r="${N(r*.4)}" fill="#fff"/>`;
const blush=(x,y,rx=3.4,ry=2.1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF8FAB" opacity=".55"/>`;
const ln=(d,c=EY,w=2,o)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${o!=null?` opacity="${o}"`:''}/>`;
const star=(cx,cy,R,r=R*.48)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;return N(cx+q*Math.cos(a))+' '+N(cy+q*Math.sin(a))}).join(' L')+'Z';
const heart=(x,y,r)=>`M${N(x)} ${N(y+r*.9)} C${N(x-r*1.5)} ${N(y-r*.1)} ${N(x-r*.9)} ${N(y-r*1.2)} ${N(x)} ${N(y-r*.45)} C${N(x+r*.9)} ${N(y-r*1.2)} ${N(x+r*1.5)} ${N(y-r*.1)} ${N(x)} ${N(y+r*.9)}Z`;
const spark=(x,y,r)=>`M${N(x)} ${N(y-r)} Q${N(x+r*.18)} ${N(y-r*.18)} ${N(x+r)} ${N(y)} Q${N(x+r*.18)} ${N(y+r*.18)} ${N(x)} ${N(y+r)} Q${N(x-r*.18)} ${N(y+r*.18)} ${N(x-r)} ${N(y)} Q${N(x-r*.18)} ${N(y-r*.18)} ${N(x)} ${N(y-r)}Z`;
const tile=(c,x=9,y=8,w=46,h=46,r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${c})"/><rect x="${x+4}" y="${y+3}" width="${N(w*.42)}" height="${N(h*.16)}" rx="${N(h*.08)}" fill="#fff" opacity=".4"/>`;
// ---- 臉 ----
const EYES={
 dot:()=>dot(24,30)+dot(40,30),
 big:()=>dot(24,29,3.2)+dot(40,29,3.2),
 happy:()=>ln('M20 30 Q24 25.6 28 30')+ln('M36 30 Q40 25.6 44 30'),
 wink:()=>dot(24,30)+ln('M36 30 Q40 26 44 30'),
 x:()=>ln('M20 26 L27 30 L20 34',EY,2.2)+ln('M44 26 L37 30 L44 34',EY,2.2),
 line:()=>ln('M20 30 H28')+ln('M36 30 H44'),
 worried:()=>dot(24,31)+dot(40,31)+ln('M19 24 Q23 21.6 27 23',EY,1.6)+ln('M45 24 Q41 21.6 37 23',EY,1.6),
 closed:()=>ln('M20 29 Q24 32.6 28 29')+ln('M36 29 Q40 32.6 44 29'),
 coin:()=>`<circle cx="24" cy="30" r="5" fill="#FFD04A"/><circle cx="40" cy="30" r="5" fill="#FFD04A"/><circle cx="24" cy="30" r="2.6" fill="#F2B52E"/><circle cx="40" cy="30" r="2.6" fill="#F2B52E"/><circle cx="22.4" cy="28.2" r="1.2" fill="#fff"/><circle cx="38.4" cy="28.2" r="1.2" fill="#fff"/>`,
 zany:()=>dot(23,28,3.6)+dot(41,31,2),
 tight:()=>ln('M19 26 L27 30',EY,2.2)+ln('M45 26 L37 30',EY,2.2),
 dots:()=>`<circle cx="24" cy="30" r="2.4" fill="${EY}"/><circle cx="40" cy="30" r="2.4" fill="${EY}"/>`};
const MOUTH={
 smile:()=>ln('M26 41 Q32 46 38 41'),
 grin:()=>`<path d="M23 39 Q32 50 41 39Z" fill="#7A3A4A"/><path d="M26.6 42.4 Q32 46.6 37.4 42.4 Q32 44.4 26.6 42.4Z" fill="#FF8FA8"/>`,
 open:()=>`<ellipse cx="32" cy="43" rx="4" ry="4.6" fill="#7A3A4A"/>`,
 o:()=>`<ellipse cx="32" cy="43" rx="2.6" ry="3" fill="#7A3A4A"/>`,
 flat:()=>ln('M26 43 H38'),
 frown:()=>ln('M26 45 Q32 40 38 45'),
 wavy:()=>ln('M24 44 Q27 41 30 44 Q33 47 36 44 Q39 41 41 44'),
 tongue:()=>ln('M25 40 Q32 45 39 40')+`<path d="M29 42.6 Q29 50 32.6 50 Q36 50 35.6 42.6Z" fill="#FF7FA0"/>`,
 teeth:()=>`<rect x="24" y="39" width="16" height="7" rx="3.5" fill="#fff"/>`+ln('M24.6 42.5 H39.4',EY,1.2),
 blow:()=>`<ellipse cx="34" cy="43" rx="2.2" ry="2.4" fill="#7A3A4A"/>`,
 none:()=>''};
function face(o={}){const c=o.c||'yellow';let s=D(rg('f',C[c]||C.yellow,.4,.32,.78))+sh(32,20,60)+(o.back||'')+`<circle cx="32" cy="33" r="23" fill="url(#f)"/>`+hl(22,18,7,4);
 s+=(EYES[o.e||'dot']||EYES.dot)()+(o.nb?'':blush(17.6,38)+blush(46.4,38))+(MOUTH[o.m||'smile']||MOUTH.smile)()+(o.x||'');return IA(s)}
// ---- 人 ----
const HAIR={brown:['#9A6A4A','#6E4632'],black:['#5A4A5E','#3A2E40'],gold:['#F6CF7A','#D8A44A'],red:['#E58A5A','#C0603A']};
function person(o={}){const hc=HAIR[o.hair||'brown'];const top=C[o.top||'blue'];let s=D(lg('t',top),lg('k',C.skin),lg('h',[[0,hc[0]],[1,hc[1]]]))+sh(32,18,60)+(o.behind||'');
 s+=`<path d="M14 60 Q14 42 32 40 Q50 42 50 60Z" fill="url(#t)"/>`+hl(20,48,4,2.4,-40,.35)+(o.outfit||'');
 s+=`<rect x="28.6" y="35" width="6.8" height="6" rx="2" fill="#F6D2BE"/>`;
 if(o.long)s+=`<path d="M17 28 Q16 44 22 46 L42 46 Q48 44 47 28Z" fill="url(#h)"/>`;
 s+=`<circle cx="32" cy="25" r="14" fill="url(#k)"/>`;
 if(!o.nohair)s+=`<path d="M18 26 Q17 10 32 10 Q47 10 46 26 Q44 18 38 16 Q31 20 22 18 Q19 21 18 26Z" fill="url(#h)"/>`;
 s+=dot(26.6,27,1.9)+dot(37.4,27,1.9)+blush(22.6,31.4,2.4,1.5)+blush(41.4,31.4,2.4,1.5)+(o.mouth||ln('M29.4 32.4 Q32 34.6 34.6 32.4',EY,1.5));
 s+=(o.hat||'')+(o.prop||'');return IA(s)}
// ---- 小工具 ----
const arrowT=(c,glyph)=>IA(D(lg('a',C[c]))+sh(32,20,59)+tile('a')+glyph);
const W='#FFFFFF';
const disc=(c)=>IA(D(rg('d',C[c],.38,.32,.8))+sh(32,18,59)+`<circle cx="32" cy="31" r="20" fill="url(#d)"/>`+hl(24,22,6,3.4));
const sqr=(c)=>IA(D(lg('s',C[c],1,1))+sh(32,20,59)+`<rect x="11" y="10" width="42" height="42" rx="9" fill="url(#s)"/>`+hl(20,17,6,3,-20));
const keycap=n=>IA(D(lg('kc',S3('#E4DCFF','#B8A6F4','#8E78DC')),lg('kt',S3('#FFFFFF','#F7F3FF','#E6DEFF')))+sh(32,21,59)+`<rect x="9" y="8" width="46" height="48" rx="12" fill="url(#kc)"/><rect x="13" y="11" width="38" height="38" rx="9" fill="url(#kt)"/>`+hl(20,15,5,2.4,-15,.8)+`<text x="32" y="41" text-anchor="middle" font-size="27" font-family="Huninn,sans-serif" fill="#6A4FCB">${n}</text>`);
const speaker=(x)=>IA(D(lg('sp',C.purple))+sh(32,20,59)+`<path d="M12 25 H20 L31 15 Q33 14 33 17 V47 Q33 50 31 49 L20 39 H12 Q9 39 9 36 V28 Q9 25 12 25Z" fill="url(#sp)"/>`+hl(17,28,3,1.6,0)+x);
const lockI=(open,x='')=>IA(D(lg('lb',C.gold),lg('ls',C.gray))+sh(32,17,59)+`<path d="${open?'M21 29 V21 Q21 10 32 10 Q41 10 42.6 18':'M21 29 V21 Q21 10 32 10 Q43 10 43 21 V29'}" stroke="url(#ls)" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="14" y="28" width="36" height="27" rx="8" fill="url(#lb)"/>`+hl(20,32,4,2,0)+`<circle cx="32" cy="39" r="3.6" fill="#B8781E"/><rect x="30.6" y="40" width="2.8" height="7" rx="1.4" fill="#B8781E"/>`+x);
const phone=(x='')=>`<rect x="20" y="8" width="24" height="44" rx="6" fill="url(#ph)"/><rect x="23" y="13" width="18" height="31" rx="3" fill="#BFE4FF"/><circle cx="32" cy="48" r="1.8" fill="#fff" opacity=".7"/>`+x;
const NO=`<circle cx="32" cy="31" r="22" fill="none" stroke="#FF6F6F" stroke-width="5" opacity=".9"/><path d="M16.4 46.6 L47.6 15.4" stroke="#FF6F6F" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
const hand=(inner)=>IA(D(lg('hd',C.skin))+sh(32,18,59)+inner);
// ===== 3.1 B31 補畫：還會退回手機 emoji 的答案卡／題目圖（照孩子會看到的次數排，前 50 種＋同義的 4 種借用已有的圖）=====
const ART={};
// ---- 圓圓全身小動物（正面坐著）----
const beast=o=>{let s=D(rg('b',o.c,.4,.3,.85))+sh(32,17,59)+(o.back||'');
 s+=`<ellipse cx="32" cy="45" rx="15.6" ry="12.4" fill="url(#b)"/>`+(o.belly?`<ellipse cx="32" cy="47" rx="9" ry="8" fill="${o.belly}"/>`:'');
 s+=`<ellipse cx="18.6" cy="45" rx="3.6" ry="5" fill="url(#b)"/><ellipse cx="45.4" cy="45" rx="3.6" ry="5" fill="url(#b)"/>`;
 s+=`<ellipse cx="24.6" cy="56.4" rx="5.4" ry="3.4" fill="${o.foot||o.c[2][1]}"/><ellipse cx="39.4" cy="56.4" rx="5.4" ry="3.4" fill="${o.foot||o.c[2][1]}"/>`;
 s+=(o.earsB||'')+`<circle cx="32" cy="25" r="13.4" fill="url(#b)"/>`+(o.earsF||'')+(o.mz||'');
 s+=dot(26.6,23.6,2)+dot(37.4,23.6,2)+blush(22.8,29,2.4,1.5)+blush(41.2,29,2.4,1.5)+(o.x||'')+hl(25,16,4,2.2);return IA(s)};
ART['🐖']=()=>beast({c:C.pink,earsF:`<path d="M20.6 17 L19 7.6 L28 12.6Z M43.4 17 L45 7.6 L36 12.6Z" fill="#EB7FAE"/>`,
 mz:`<ellipse cx="32" cy="30.4" rx="5.6" ry="4" fill="#FFB8D4"/><ellipse cx="30" cy="30.4" rx="1.1" ry="1.5" fill="#C85A8A"/><ellipse cx="34" cy="30.4" rx="1.1" ry="1.5" fill="#C85A8A"/>`,
 back:ln('M46.6 46 Q52.6 44.6 51 40.6 Q48.6 39 48.6 42.6','#EB7FAE',2.2)});
ART['🐇']=()=>beast({c:C.white,belly:'#FFFFFF',foot:'#E2DCEE',earsB:`<ellipse cx="25.6" cy="9.6" rx="4.6" ry="11" fill="#F2EEFA"/><ellipse cx="38.4" cy="9.6" rx="4.6" ry="11" fill="#F2EEFA"/><ellipse cx="25.6" cy="10.6" rx="2.2" ry="7.6" fill="#FFC4D8"/><ellipse cx="38.4" cy="10.6" rx="2.2" ry="7.6" fill="#FFC4D8"/>`,
 mz:`<path d="M30.4 28.4 Q32 30.4 33.6 28.4Z" fill="#FF8FB0"/>`+ln('M32 30 V31.6 M32 31.6 Q30.4 33 29 32 M32 31.6 Q33.6 33 35 32',EY,1),back:`<circle cx="47.4" cy="51" r="4" fill="#FFFFFF"/>`});
ART['🐀']=()=>beast({c:C.gray,belly:'#F6F4FA',foot:'#FFC4D8',earsB:`<circle cx="20" cy="15" r="7" fill="#D2D2E2"/><circle cx="44" cy="15" r="7" fill="#D2D2E2"/><circle cx="20" cy="15" r="4" fill="#FFC4D8"/><circle cx="44" cy="15" r="4" fill="#FFC4D8"/>`,
 mz:`<ellipse cx="32" cy="29.6" rx="2.6" ry="2" fill="#FF8FB0"/>`+ln('M27 30 L19 28.6 M27 31.6 L19.6 33 M37 30 L45 28.6 M37 31.6 L44.4 33','#A8A8C0',.9),back:ln('M46 52 Q56 52 56 44 Q56 38 51 38','#FFB8CF',2.2)});
ART['🐅']=()=>beast({c:C.orange,belly:'#FFF6EA',earsB:`<circle cx="21" cy="14.6" r="5.4" fill="#FFB054"/><circle cx="43" cy="14.6" r="5.4" fill="#FFB054"/><circle cx="21" cy="14.6" r="2.8" fill="#FFE0C8"/><circle cx="43" cy="14.6" r="2.8" fill="#FFE0C8"/>`,
 mz:`<ellipse cx="32" cy="30" rx="6" ry="4.4" fill="#FFF6EA"/><path d="M30.4 28 H33.6 L32 29.8Z" fill="#7A3A4A"/>`+ln('M28 14.6 l2 4 M32 13 V17.6 M36 14.6 l-2 4 M19.6 23 l4 1 M44.4 23 l-4 1 M22 40 l5 2 M42 40 l-5 2 M20 46 l5 1 M44 46 l-5 1','#C8642A',1.6),
 back:ln('M46.6 50 Q54 50 54.6 42','#F08A2E',3)});
ART['🐏']=()=>{let s=D(rg('b',S3('#FFFFFF','#FAF4E8','#E8DCC8'),.4,.3,.85),lg('h',C.brown))+sh(32,18,59);
 [[20,42],[26,38],[32,36.6],[38,38],[44,42],[22,50],[32,52],[42,50],[18,47],[46,47]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="6.6" fill="url(#b)"/>`);
 s+=`<ellipse cx="25.4" cy="57" rx="4" ry="2.6" fill="#B89A82"/><ellipse cx="38.6" cy="57" rx="4" ry="2.6" fill="#B89A82"/>`;
 s+=`<path d="M19 18 Q9 18 10 27 Q11 34 18 31 Q22 29 19 25" stroke="url(#h)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M45 18 Q55 18 54 27 Q53 34 46 31 Q42 29 45 25" stroke="url(#h)" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 s+=`<ellipse cx="32" cy="25" rx="10" ry="11.6" fill="#F6DCC4"/>`+[[24,15],[29,12.6],[35,12.6],[40,15]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="url(#b)"/>`).join('');
 s+=dot(28,24,1.9)+dot(36,24,1.9)+blush(25,29.4,2,1.3)+blush(39,29.4,2,1.3)+ln('M30 31 Q32 32.6 34 31',EY,1.3)+hl(24,38,4,2.2);return IA(s)};
// （🐵 改成全身，見 monkeyFB）
ART['🐤']=()=>{let s=D(rg('b',C.yellow,.4,.32,.8))+sh(32,17,59);
 s+=`<path d="M44 40 Q54 34 56 40 Q52 46 44 46Z" fill="#F2BE2E"/><ellipse cx="33" cy="41" rx="16" ry="14" fill="url(#b)"/><circle cx="25" cy="25" r="11" fill="url(#b)"/>`;
 s+=`<path d="M14.6 25 L8 27.4 L14.6 29.6Z" fill="#FFB054"/>`+dot(22,23,2)+blush(19.6,28.6,2.2,1.4)+`<path d="M30 40 Q38 36 42 42 Q36 48 30 44Z" fill="#F2BE2E" opacity=".75"/>`;
 s+=ln('M28 54.6 V58.6 M36 54.6 V58.6 M26 58.6 H30 M34 58.6 H38','#F08A2E',1.8)+`<path d="M24 13.6 Q26 9.6 29 12.6" stroke="#F2BE2E" stroke-width="2" fill="none" stroke-linecap="round"/>`+hl(21,18,3.4,2);return IA(s)};
ART['🐳']=()=>{let s=D(lg('w',C.blue),lg('s',S3('#E8F6FF','#C4E6FF','#A0D0F8')))+sh(32,22,59);
 s+=`<path d="M8 44 Q6 30 22 28 Q40 26 48 36 Q52 28 58 26 Q58 34 54 40 Q58 44 58 50 Q52 48 48 44 Q42 54 26 54 Q10 54 8 44Z" fill="url(#w)"/>`;
 s+=`<path d="M10 46 Q22 52 40 48 Q34 54 24 54 Q12 53 10 46Z" fill="url(#s)"/>`+dot(18,39,2.2)+blush(15,44,2.4,1.4)+ln('M20 46 Q24 48 28 46',EY,1.4);
 s+=`<path d="M24 26 V18 M24 18 Q20 10 15 12 M24 18 Q28 10 33 12" stroke="#8CC8FF" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="14" cy="12" r="2.4" fill="#BFE4FF"/><circle cx="34" cy="12" r="2.4" fill="#BFE4FF"/>`+hl(20,32,5,2.2,-10);return IA(s)};
// ---- 人（照 2.2／W29 人物圖示：圓頭、肩膀、柔和漸層）----
// （👧 改成全身，見 PPL）
// （🧑‍✈️ 改成全身，見 PPL）
// （🧑‍🎨 改成全身，見 PPL）
// （🧑‍🎤 改成全身，見 PPL）
// （👷 改成全身，見 PPL）
ART['🫂']=()=>{let s=D(lg('a',C.pink),lg('b',C.blue),lg('k',C.skin),lg('h',[[0,'#9A6A4A'],[1,'#6E4632']]),lg('g',[[0,'#5A4A5E'],[1,'#3A2E40']]))+sh(32,24,60);
 s+=`<path d="M6 60 Q6 42 22 40 Q34 42 36 60Z" fill="url(#a)"/><path d="M28 60 Q30 42 42 40 Q58 42 58 60Z" fill="url(#b)"/>`;
 s+=`<rect x="17" y="34" width="8" height="9" rx="3" fill="#F6D2BE"/><rect x="39" y="34" width="8" height="9" rx="3" fill="#F6D2BE"/>`;
 s+=`<circle cx="21" cy="27" r="11" fill="url(#k)"/><path d="M10.4 28 Q9.6 15 21 15 Q31 15 31.6 26 Q28 20 23 20 Q17 22 10.4 28Z" fill="url(#h)"/>`;
 s+=`<circle cx="43" cy="27" r="11" fill="url(#k)"/><path d="M32.4 26 Q33 15 43 15 Q54 15 53.6 28 Q50 20 44 20 Q38 20 32.4 26Z" fill="url(#g)"/>`;
 s+=ln('M17 28 Q19 30 21 28',EY,1.4)+ln('M43 28 Q45 30 47 28',EY,1.4)+blush(16,32,2,1.3)+blush(48,32,2,1.3);
 s+=`<path d="M14 46 Q26 52 40 46" stroke="#FFE4D4" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="M50 46 Q38 53 26 47" stroke="#FFE4D4" stroke-width="4.6" fill="none" stroke-linecap="round"/><path d="${heart(32,10,4)}" fill="#FF8FB8"/>`;return IA(s)};
// ---- 臉 ----
ART['😳']=()=>face({e:'big',m:'o',x:`<ellipse cx="17" cy="38" rx="5" ry="3" fill="#FF6F8F" opacity=".55"/><ellipse cx="47" cy="38" rx="5" ry="3" fill="#FF6F8F" opacity=".55"/>`+ln('M19 22 Q23 20 27 21.6 M45 22 Q41 20 37 21.6',EY,1.5)});
ART['🤕']=()=>face({e:'worried',m:'frown',x:`<path d="M10 20 Q32 10 54 20 L53 26 Q32 17 11 26Z" fill="#FFFFFF"/><path d="M14 20 Q32 13 50 20" stroke="#E6E2F4" stroke-width="1.2" fill="none" stroke-dasharray="2 2"/><rect x="40" y="38" width="10" height="5" rx="2.4" fill="#FFD9B8" transform="rotate(-20 45 40)"/>`});
// （🤒 改成發燒臉，見 feverFace）
ART['🙂']=()=>face({e:'dot',m:'smile'});
ART['🌞']=()=>{let s=D(rg('s',C.gold,.4,.35,.8))+sh(32,16,60);for(let i=0;i<8;i++){const a=i*Math.PI/4;s+=`<path d="M${N(32+20*Math.cos(a-.17))} ${N(31+20*Math.sin(a-.17))} L${N(32+28*Math.cos(a))} ${N(31+28*Math.sin(a))} L${N(32+20*Math.cos(a+.17))} ${N(31+20*Math.sin(a+.17))}Z" fill="#FFB054"/>`}
 s+=`<circle cx="32" cy="31" r="17" fill="url(#s)"/>`+dot(26,29,2.2)+dot(38,29,2.2)+blush(22.4,35,2.6,1.6)+blush(41.6,35,2.6,1.6)+ln('M27.6 36 Q32 40 36.4 36',EY,1.7)+hl(25,22,4.4,2.4);return IA(s)};
// ---- 東西 ----
ART['🏅']=()=>IA(D(lg('r',C.blue),lg('q',C.red),rg('g',C.gold,.4,.35,.8))+sh(32,14,60)+`<path d="M18 4 H28 L36 28 H26Z" fill="url(#r)"/><path d="M46 4 H36 L28 28 H38Z" fill="url(#q)"/><circle cx="32" cy="40" r="15" fill="url(#g)"/><circle cx="32" cy="40" r="10.6" fill="#FFE98A"/><path d="${star(32,40,7)}" fill="#F2B52E"/>`+hl(25,33,4,2));
const book=(c,x='')=>IA(D(lg('k',C[c],1,1))+sh(32,18,60)+`<rect x="15" y="9" width="36" height="48" rx="5" fill="#FFFFFF"/><rect x="13" y="7" width="34" height="48" rx="5" fill="url(#k)"/><rect x="13" y="7" width="7" height="48" rx="3" fill="${C[c][2][1]}" opacity=".55"/>`+
 `<rect x="24" y="15" width="17" height="9" rx="3" fill="#FFFFFF" opacity=".85"/><path d="${star(32.6,37,6)}" fill="#FFFFFF" opacity=".8"/>`+hl(31,11,6,1.6,0,.5)+x);
ART['📕']=()=>book('red');ART['📗']=()=>book('green');ART['📘']=()=>book('blue');ART['📙']=()=>book('orange');
ART['🛟']=()=>IA(D(lg('o',C.orange))+sh(32,20,60)+`<circle cx="32" cy="32" r="19" fill="none" stroke="url(#o)" stroke-width="11"/><circle cx="32" cy="32" r="19" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-dasharray="10 19.8" transform="rotate(-18 32 32)"/>`+
 `<circle cx="32" cy="32" r="25" fill="none" stroke="#C8A070" stroke-width="1.4" stroke-dasharray="3 4" opacity=".8"/>`+hl(22,20,5,2.4));
ART['🔤']=()=>{let s=D(lg('a',C.pink),lg('b',C.blue),lg('c',C.yellow))+sh(32,24,60);[['a',4,30,'a'],['b',22,22,'b'],['c',40,30,'c']].forEach(([g,x,y,t])=>{s+=`<rect x="${x}" y="${y}" width="20" height="22" rx="6" fill="url(#${g})"/><rect x="${x+3}" y="${y+2.4}" width="8" height="3" rx="1.5" fill="#fff" opacity=".5"/><text x="${x+10}" y="${y+17}" text-anchor="middle" font-size="16" font-family="Baloo,Huninn,sans-serif" font-weight="bold" fill="#FFFFFF">${t}</text>`});return IA(s)};
ART['🍒']=()=>IA(D(rg('r',C.red,.38,.32,.8))+sh(32,18,60)+`<path d="M22 44 Q26 22 36 10 M42 42 Q40 24 36 10" stroke="#6CB860" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M36 10 Q46 4 52 12 Q44 16 36 10Z" fill="#8FE08A"/>`+
 `<circle cx="21" cy="46" r="10" fill="url(#r)"/><circle cx="43" cy="44" r="10" fill="url(#r)"/>`+hl(17.6,42,3,1.8)+hl(39.6,40,3,1.8));
ART['🛴']=()=>IA(D(lg('d',C.mint),lg('p',C.purple))+sh(32,24,60)+`<path d="M44 50 L40 10" stroke="url(#p)" stroke-width="4.4" stroke-linecap="round"/><path d="M33 10 H47" stroke="#8E70D8" stroke-width="4.4" stroke-linecap="round"/><rect x="10" y="46" width="36" height="6" rx="3" fill="url(#d)"/>`+
 `<circle cx="14" cy="54" r="5" fill="#5A5478"/><circle cx="14" cy="54" r="2" fill="#D2D2E2"/><circle cx="46" cy="54" r="5" fill="#5A5478"/><circle cx="46" cy="54" r="2" fill="#D2D2E2"/>`+hl(20,47.6,5,1.2,0,.6));
ART['🛡️']=()=>IA(D(lg('s',C.blue),lg('i',C.gold))+sh(32,16,60)+`<path d="M32 6 L52 13 Q52 42 32 56 Q12 42 12 13Z" fill="url(#s)"/><path d="M32 12 L46 17 Q46 39 32 49.6 Q18 39 18 17Z" fill="#D4ECFF" opacity=".45"/><path d="${star(32,30,9)}" fill="url(#i)"/>`+hl(21,17,4,2.2));
ART['🚆']=()=>IA(D(lg('t',C.teal),lg('w',S3('#E8F6FF','#BFE4FF','#9CCFF4')))+sh(32,20,60)+`<rect x="14" y="8" width="36" height="42" rx="12" fill="url(#t)"/><rect x="18" y="14" width="28" height="16" rx="5" fill="url(#w)"/><rect x="14" y="34" width="36" height="4" fill="#FFFFFF" opacity=".55"/>`+
 `<circle cx="21" cy="43" r="3" fill="#FFF6C0"/><circle cx="43" cy="43" r="3" fill="#FFF6C0"/><path d="M20 50 L14 58 M44 50 L50 58" stroke="#8A84A8" stroke-width="3" stroke-linecap="round"/><path d="M12 58 H52" stroke="#C8A070" stroke-width="2.6" stroke-linecap="round"/>`+hl(22,17,4,1.8,0,.7));
ART['🚃']=()=>IA(D(lg('t',C.green),lg('w',S3('#E8F6FF','#BFE4FF','#9CCFF4')))+sh(32,26,60)+`<rect x="5" y="16" width="54" height="30" rx="8" fill="url(#t)"/><rect x="5" y="36" width="54" height="4" fill="#FFFFFF" opacity=".6"/>`+
 [10,24,38].map(x=>`<rect x="${x}" y="21" width="11" height="11" rx="3" fill="url(#w)"/>`).join('')+`<rect x="50" y="21" width="5" height="18" rx="2" fill="#FFF6C0"/><circle cx="16" cy="50" r="4.6" fill="#5A5478"/><circle cx="48" cy="50" r="4.6" fill="#5A5478"/><circle cx="16" cy="50" r="1.8" fill="#D2D2E2"/><circle cx="48" cy="50" r="1.8" fill="#D2D2E2"/>`+
 `<path d="M3 55 H61" stroke="#C8A070" stroke-width="2.4" stroke-linecap="round"/>`+hl(14,19,5,1.4,0,.6));
ART['🪜']=()=>IA(D(lg('l',C.brown))+sh(32,16,60)+`<path d="M20 6 L16 58 M44 6 L48 58" stroke="url(#l)" stroke-width="4.6" stroke-linecap="round"/>`+[14,25,36,47].map(y=>`<path d="M${N(19.6-(y-6)*.08)} ${y} H${N(44.4+(y-6)*.08)}" stroke="#C8925E" stroke-width="3.6" stroke-linecap="round"/>`).join('')+hl(19,10,1.4,3,0,.6));
ART['⛑️']=()=>IA(D(lg('h',C.mint))+sh(32,20,60)+`<path d="M10 40 Q10 14 32 13 Q54 14 54 40 Q54 44 50 44 H14 Q10 44 10 40Z" fill="url(#h)"/>`+
 [[22,22],[32,19],[42,22]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="3" ry="5.6" fill="#44BCA8" opacity=".55"/>`).join('')+`<rect x="10" y="38" width="44" height="6" rx="3" fill="#2EA6B0"/><path d="M18 44 Q20 54 30 54 M46 44 Q44 54 34 54" stroke="#8A84A8" stroke-width="2" fill="none"/><rect x="29" y="52" width="6" height="4" rx="1.5" fill="#5A5478"/>`+hl(20,22,5,2.4));
ART['🎡']=()=>{let s=D(lg('l',C.purple))+sh(32,20,60)+`<path d="M32 30 L18 58 M32 30 L46 58" stroke="url(#l)" stroke-width="3.4" stroke-linecap="round"/><circle cx="32" cy="28" r="20" fill="none" stroke="#B89AF0" stroke-width="2.4"/>`;
 const cs=['#FF7A6E','#FFD04A','#8FE08A','#8CC8FF','#FF9FC8','#B89AF0'];for(let i=0;i<6;i++){const a=i*Math.PI/3;const x=32+20*Math.cos(a),y=28+20*Math.sin(a);s+=`<path d="M32 28 L${N(x)} ${N(y)}" stroke="#D2C6F4" stroke-width="1.4"/><rect x="${N(x-4)}" y="${N(y-1)}" width="8" height="7" rx="2.6" fill="${cs[i]}"/>`}
 return IA(s+`<circle cx="32" cy="28" r="3.4" fill="#8E70D8"/>`)};
ART['🧯']=()=>IA(D(lg('r',C.red,1,0))+sh(32,14,60)+`<rect x="21" y="18" width="20" height="38" rx="8" fill="url(#r)"/><rect x="27" y="11" width="8" height="8" rx="2" fill="#8A84A8"/><path d="M31 12 H44 L48 16" stroke="#5A5478" stroke-width="3" fill="none" stroke-linecap="round"/>`+
 `<path d="M25 22 Q16 28 16 42 Q16 48 20 50" stroke="#5A5478" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="31" cy="32" r="5" fill="#FFFFFF"/><path d="M31 32 L33 29.6" stroke="#5CBF6A" stroke-width="1.4"/><rect x="21" y="42" width="20" height="5" fill="#FFFFFF" opacity=".55"/>`+hl(25,25,1.8,6,0,.5));
ART['🛶']=()=>IA(D(lg('b',C.brown),lg('w',C.blue))+`<path d="M4 52 Q32 46 60 52 Q32 58 4 52Z" fill="url(#w)" opacity=".7"/><path d="M6 38 Q32 34 58 38 Q52 50 32 50 Q12 50 6 38Z" fill="url(#b)"/><path d="M10 39 Q32 36 54 39" stroke="#F6DFC0" stroke-width="2" fill="none"/>`+
 `<path d="M40 16 L26 52" stroke="#E8C8A0" stroke-width="2.6" stroke-linecap="round"/><path d="M25 50 Q22 58 26 60 Q30 58 28 51Z" fill="#E8C8A0"/>`+hl(18,42,5,1.6,0,.5));
ART['🏘️']=()=>{const hs=(x,y,w,c,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${N(w*.8)}" rx="2" fill="url(#${c})"/><path d="M${x-3} ${y+1} L${N(x+w/2)} ${N(y-w*.55)} L${x+w+3} ${y+1}Z" fill="${r}"/><rect x="${N(x+w*.38)}" y="${N(y+w*.4)}" width="${N(w*.24)}" height="${N(w*.4)}" rx="2" fill="#C8925E"/><rect x="${N(x+w*.12)}" y="${N(y+w*.16)}" width="${N(w*.18)}" height="${N(w*.16)}" rx="1.4" fill="#BFE4FF"/>`;
 return IA(D(lg('a',C.yellow),lg('b',C.white))+sh(32,26,60)+hs(6,32,24,'a','#FF7A6E')+hs(30,24,28,'b','#5A9AE8')+`<path d="M2 57.6 H62" stroke="#8FE08A" stroke-width="3" stroke-linecap="round"/>`)};
ART['🖊️']=()=>IA(D(lg('p',C.blue,1,0))+sh(32,18,60)+`<g transform="rotate(40 32 32)"><rect x="27" y="4" width="10" height="44" rx="4" fill="url(#p)"/><rect x="27" y="4" width="10" height="12" rx="4" fill="#3E52A8"/><rect x="36" y="6" width="2.6" height="14" rx="1.2" fill="#C8CCDC"/><path d="M27.6 48 L32 58 L36.4 48Z" fill="#F4F4FA"/><path d="M31 55 L32 58 L33 55Z" fill="#3E52A8"/><rect x="29" y="24" width="2.4" height="18" rx="1.2" fill="#fff" opacity=".5"/></g>`);
ART['☎️']=()=>IA(D(lg('p',C.red))+sh(32,22,60)+`<path d="M12 54 L16 34 H48 L52 54Z" fill="url(#p)"/><path d="M8 22 Q8 14 18 14 H46 Q56 14 56 22 L54 28 H44 L42 22 H22 L20 28 H10Z" fill="#E8564E"/><circle cx="32" cy="44" r="8" fill="#FFF6EA"/>`+
 [0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;return `<circle cx="${N(32+5*Math.cos(a))}" cy="${N(44+5*Math.sin(a))}" r="1.2" fill="#E8564E"/>`}).join('')+hl(18,17,5,1.6,0,.5));
ART['💊']=()=>IA(sh(32,16,60)+`<g transform="rotate(-35 32 32)"><rect x="12" y="22" width="40" height="20" rx="10" fill="#F2EEFA" stroke="#D8D0EE" stroke-width="1.4"/><path d="M22 22 H32 V42 H22 Q12 42 12 32 Q12 22 22 22Z" fill="#8CC8FF"/><rect x="16" y="25" width="12" height="3" rx="1.5" fill="#fff" opacity=".6"/><rect x="36" y="25" width="10" height="3" rx="1.5" fill="#E6E2F4"/></g>`);
ART['🥝']=()=>IA(D(rg('g',S3('#F4FFD8','#A8E070','#6CB840'),.5,.5,.6))+sh(32,22,60)+`<ellipse cx="20" cy="38" rx="14" ry="16" fill="#B08454"/>`+[[14,30],[22,28],[26,40],[16,44]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#8A6440"/>`).join('')+
 `<circle cx="40" cy="36" r="17" fill="#B08454"/><circle cx="40" cy="36" r="15" fill="url(#g)"/><circle cx="40" cy="36" r="4.6" fill="#FFFDE8"/>`+Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<ellipse cx="${N(40+8*Math.cos(a))}" cy="${N(36+8*Math.sin(a))}" rx=".9" ry="1.6" transform="rotate(${N(i*36+90)} ${N(40+8*Math.cos(a))} ${N(36+8*Math.sin(a))})" fill="#3A2A3A"/>`}).join('')+hl(34,28,3,1.6));
ART['🌶️']=()=>IA(D(lg('r',C.red,1,1))+sh(30,16,60)+`<path d="M40 16 Q48 22 44 34 Q38 50 16 56 Q12 56 14 52 Q30 44 34 30 Q34 20 40 16Z" fill="url(#r)"/><path d="M38 16 Q40 10 46 8 M36 18 Q40 12 46 16 Q42 20 36 18Z" stroke="#5CBF6A" stroke-width="2.6" fill="#8FE08A" stroke-linecap="round"/>`+hl(36,28,1.6,5,20,.5));
ART['🧁']=()=>IA(D(lg('w',C.purple),lg('f',C.pink))+sh(32,18,60)+`<path d="M15 34 H49 L44 56 H20Z" fill="url(#w)"/>`+[22,28,34,40].map(x=>`<path d="M${x} 35 L${x+1} 55" stroke="#EADCFF" stroke-width="1.6"/>`).join('')+
 `<path d="M12 34 Q10 26 18 24 Q18 14 28 16 Q32 8 40 14 Q48 14 46 24 Q54 26 52 34Z" fill="url(#f)"/><circle cx="32" cy="10" r="4.6" fill="#E8564E"/><path d="M32 6 Q34 2 37 3" stroke="#5CBF6A" stroke-width="1.6" fill="none"/>`+
 [[22,28,'#FFE066'],[30,22,'#8CC8FF'],[40,26,'#8FE08A'],[36,31,'#FFFFFF']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="4" height="1.6" rx=".8" fill="${c}" transform="rotate(30 ${x} ${y})"/>`).join('')+hl(20,27,3.4,1.6));
ART['🩰']=()=>{const sh1=(x,r)=>`<g transform="rotate(${r} ${x} 44)"><path d="M${x-11} 36 Q${x-12} 54 ${x} 57 Q${x+12} 54 ${x+11} 36 Q${x} 31 ${x-11} 36Z" fill="url(#s)"/><ellipse cx="${x}" cy="37.4" rx="7.6" ry="3.8" fill="#FFF0F6"/><path d="M${x-3} 47 q3 2 6 0" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".7"/></g>`;
 return IA(D(lg('s',C.pink))+sh(32,22,60)+`<path d="M20 34 Q14 18 24 6 M24 33 Q30 20 22 8 M42 34 Q36 18 46 6 M46 33 Q52 20 44 8" stroke="#FF9FC8" stroke-width="2.2" fill="none" stroke-linecap="round"/>`+sh1(21,-10)+sh1(43,10)+hl(15,44,2.6,1.4))};
ART['🍆']=()=>IA(D(lg('e',C.purple,1,1))+sh(32,16,60)+`<path d="M38 16 Q50 22 46 38 Q42 54 26 56 Q12 56 14 44 Q16 34 26 28 Q32 22 38 16Z" fill="url(#e)"/><path d="M36 14 Q42 8 50 12 Q46 18 40 20 Q42 24 38 26 Q34 22 34 18Z" fill="#8FE08A"/><path d="M42 12 Q44 6 48 5" stroke="#5CBF6A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`+hl(22,44,2,5,30,.45));
ART['🥒']=()=>IA(D(lg('c',C.green,1,1))+sh(32,20,60)+`<g transform="rotate(-35 32 34)"><rect x="8" y="27" width="48" height="14" rx="7" fill="url(#c)"/>`+[14,22,30,38,46].map((x,i)=>`<circle cx="${x}" cy="${i%2?31:37}" r="1.1" fill="#3E9A50" opacity=".7"/>`).join('')+`<path d="M55 32 Q60 30 60 26" stroke="#5CBF6A" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="14" y="29" width="22" height="2.6" rx="1.3" fill="#fff" opacity=".45"/></g>`);
ART['🍐']=()=>IA(D(rg('p',S3('#FBFFD0','#D8EE70','#A8C840'),.4,.45,.75))+sh(32,17,60)+`<path d="M32 14 Q40 14 40 26 Q40 32 46 38 Q52 46 46 54 Q40 60 32 60 Q24 60 18 54 Q12 46 18 38 Q24 32 24 26 Q24 14 32 14Z" fill="url(#p)"/><path d="M32 15 Q32 9 35 6" stroke="#9A6A40" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M34 10 Q42 4 48 9 Q42 14 34 10Z" fill="#8FE08A"/>`+hl(24,40,3,6,10,.45));
ART['🌂']=()=>IA(D(lg('u',C.purple,1,0))+sh(32,14,60)+`<g transform="rotate(30 32 32)"><path d="M32 4 L40 44 Q32 47 24 44Z" fill="url(#u)"/><path d="M32 4 L33.6 44" stroke="#8E70D8" stroke-width="1.2" opacity=".6"/><rect x="25" y="28" width="14" height="4" rx="2" fill="#FFE066"/><path d="M32 46 V54 Q32 60 26 58" stroke="#C8925E" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`+hl(28,16,1.6,5,30,.5));
ART['🚯']=()=>IA(D(lg('t',C.gray))+`<circle cx="32" cy="31" r="22" fill="#FFFFFF"/><path d="M22 26 H42 L40 46 H24Z" fill="url(#t)"/><rect x="20" y="22" width="24" height="5" rx="2.4" fill="#A8A8C0"/><path d="M28 30 V42 M36 30 V42" stroke="#F4F4FA" stroke-width="1.6" stroke-linecap="round"/><path d="M44 12 Q50 10 50 16 Q48 20 44 18Z" fill="#FFE066"/>`+NO);
ART['🎬']=()=>IA(D(lg('b',C.dark))+sh(32,22,60)+`<rect x="10" y="26" width="44" height="28" rx="5" fill="url(#b)"/><g transform="rotate(-14 10 24)"><rect x="10" y="16" width="44" height="9" rx="3" fill="#5A5478"/>`+[14,24,34,44].map(x=>`<path d="M${x} 16 L${x+5} 25 H${x+9} L${x+4} 16Z" fill="#FFFFFF"/>`).join('')+`</g><path d="M16 36 H40 M16 44 H32" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><path d="${star(46,44,5)}" fill="#FFE066"/>`);
const mailbox=flag=>IA(D(lg('m',C.blue))+sh(32,14,60)+`<rect x="29" y="34" width="6" height="24" rx="2" fill="#C8925E"/><path d="M12 36 V22 Q12 12 24 12 H42 Q52 12 52 22 V36Z" fill="url(#m)"/><path d="M24 12 Q14 12 14 22 V36" fill="none" stroke="#3E52A8" stroke-width="1.4" opacity=".5"/>`+
 (flag?`<path d="M18 24 L34 18 L38 30Z" fill="#FFFFFF"/><path d="M20 24 L33 19.6" stroke="#E6E2F4" stroke-width="1.2"/>`:'')+`<rect x="49" y="14" width="3" height="18" rx="1.4" fill="#8A84A8"/><rect x="49" y="14" width="10" height="6" rx="1.4" fill="#FF7A6E"/>`+hl(20,18,4,1.8,0,.6));
ART['📬']=()=>mailbox(1);ART['📫']=()=>mailbox(0);
ART['🚛']=()=>IA(D(lg('b',C.yellow),lg('c',C.green))+sh(32,28,60)+`<rect x="4" y="18" width="36" height="28" rx="5" fill="url(#b)"/><path d="M40 26 H50 Q54 26 56 30 L60 38 V46 H40Z" fill="url(#c)"/><path d="M44 29 H50 L54 36 H44Z" fill="#BFE4FF"/>`+
 `<rect x="8" y="23" width="28" height="4" rx="2" fill="#FFFFFF" opacity=".5"/><path d="${star(22,36,5)}" fill="#FFFFFF" opacity=".8"/>`+[14,32,50].map(x=>`<circle cx="${x}" cy="49" r="5" fill="#5A5478"/><circle cx="${x}" cy="49" r="2" fill="#D2D2E2"/>`).join('')+
 `<path d="M10 12 v-6 l5 -1.4 v5" stroke="#B89AF0" stroke-width="1.6" fill="none"/><circle cx="9" cy="12" r="1.8" fill="#B89AF0"/><path d="M22 10 v-6" stroke="#FF9FC8" stroke-width="1.6"/><circle cx="21" cy="10" r="1.8" fill="#FF9FC8"/>`);
// ---- 同一個東西換寫法：借用已經畫好的圖（性別不同的職業）----
// ===== 3.1 審查後補（12/15 晚）：答案卡人物、猴子改成圓潤全身；發燒臉；純色圓點；藥丸 =====
// 圓潤全身小人物（64×64）：頭 (32,19) r10.5、身體 y29～48、腳到 58；膚色 #FFE4D4；衣服從胸口開始
const HAIRX={brown:['#9A6A4A','#6E4632'],black:['#5A4A5E','#3A2E40'],gold:['#F6CF7A','#D8A44A'],red:['#E58A5A','#C0603A']};
function personFB(o={}){const hc=HAIRX[o.hair||'brown'],top=C[o.top||'blue'],pc=o.pants||'#6A78B8';
 let s=D(lg('t',top),lg('k',C.skin),lg('h',[[0,hc[0]],[1,hc[1]]]),lg('p',[[0,pc],[1,pc]]))+sh(32,15,60)+(o.behind||'');
 // 腳和鞋
 if(o.skirt)s+=`<rect x="26.4" y="47" width="4.6" height="9.4" rx="2.3" fill="url(#k)"/><rect x="33" y="47" width="4.6" height="9.4" rx="2.3" fill="url(#k)"/>`;
 else s+=`<rect x="25.6" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#p)"/><rect x="32.8" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#p)"/>`;
 s+=`<ellipse cx="28.2" cy="57.4" rx="4.2" ry="2.3" fill="${o.shoe||'#7A5A8A'}"/><ellipse cx="35.8" cy="57.4" rx="4.2" ry="2.3" fill="${o.shoe||'#7A5A8A'}"/>`;
 if(o.long)s+=`<path d="M21.6 20 Q20.4 34 25 36 L39 36 Q43.6 34 42.4 20Z" fill="url(#h)"/>`;
 // 身體（脖子、肩膀是膚色，衣服從胸口開始）
 s+=`<path d="M27 28.6 Q32 27.4 37 28.6 Q41.6 30.4 42 36 L42.6 44 Q42.6 48.6 32 48.6 Q21.4 48.6 21.4 44 L22 36 Q22.4 30.4 27 28.6Z" fill="url(#k)"/>`;
 s+=o.skirt?`<path d="M22.6 33.6 Q32 31.4 41.4 33.6 L42.4 44 Q45.6 50.4 44 51.6 Q32 54.4 20 51.6 Q18.4 50.4 21.6 44Z" fill="url(#t)"/>`
  :`<path d="M22.4 33.6 Q32 31.4 41.6 33.6 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44Z" fill="url(#t)"/>`;
 s+=`<path d="M27.4 33 Q32 36.4 36.6 33" stroke="#FFFFFF" stroke-width="1.2" fill="none" opacity=".55"/>`+hl(25.4,39,1.4,3.4,0,.3)+(o.outfit||'');
 // 手（上段是膚色）
 const arm=(x0,y0,x1,y1)=>`<path d="M${x0} ${y0} Q${N((x0+x1)/2+(x1>32?1.6:-1.6))} ${N((y0+y1)/2)} ${x1} ${y1}" stroke="url(#t)" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="2.6" fill="url(#k)"/>`;
 s+=o.wave?arm(23,33.4,17.4,45)+arm(41,33.4,48.6,24):arm(23,33.4,18.4,45)+arm(41,33.4,45.6,45);
 // 頭
 s+=`<rect x="29.6" y="25.4" width="4.8" height="5" rx="2" fill="#F6D2BE"/><circle cx="32" cy="19" r="10.6" fill="url(#k)"/>`;
 if(!o.nohair)s+=o.short2?`<path d="M21.6 20.4 Q20.6 7.6 32 7.6 Q43.4 7.6 42.4 20.4 Q41 13.4 36 12.4 Q32 15 28 12.4 Q23 13.4 21.6 20.4Z" fill="url(#h)"/>`
  :`<path d="M21.6 20 Q20.8 8.2 32 8.2 Q43.2 8.2 42.4 20 Q40.6 14 36 13 Q30.6 16 25 14 Q22.6 16 21.6 20Z" fill="url(#h)"/>`;
 if(o.pony)s+=`<path d="M41 12 Q48 14 46 24 Q45 28 42 29 Q44 22 40.6 17Z" fill="url(#h)"/><circle cx="41.6" cy="12.4" r="1.6" fill="#FF8FB8"/>`;
 if(o.twin)s+=`<ellipse cx="20" cy="22" rx="3" ry="5" fill="url(#h)"/><ellipse cx="44" cy="22" rx="3" ry="5" fill="url(#h)"/><circle cx="21.6" cy="17" r="1.8" fill="#FF8FB8"/><circle cx="42.4" cy="17" r="1.8" fill="#FF8FB8"/>`;
 s+=dot(28,20.4,1.6)+dot(36,20.4,1.6)+blush(25,23.6,1.9,1.2)+blush(39,23.6,1.9,1.2)+(o.mouth||ln('M30 24.4 Q32 26.2 34 24.4',EY,1.2))+hl(27,12.6,3,1.4,-20,.35);
 return IA(s+(o.hat||'')+(o.prop||''))}
// 帽子、道具（座標照上面的頭）
const HAT={
 pilot:`<path d="M21.4 14.6 Q21 5.6 32 5 Q43 5.6 42.6 14.6Z" fill="#3E52A8"/><path d="M19.6 15.4 Q32 12 44.4 15.4 Q43.6 18 32 17.6 Q20.4 18 19.6 15.4Z" fill="#2E3E88"/><path d="M28 10.4 Q32 8.6 36 10.4 L32 12.6Z" fill="#FFD04A"/>`,
 beret:`<ellipse cx="30.4" cy="9.4" rx="11.6" ry="4" fill="#E8564E"/><circle cx="31.6" cy="5" r="1.6" fill="#E8564E"/>`,
 helmet:`<path d="M20.6 15.6 Q20.6 4.6 32 4.6 Q43.4 4.6 43.4 15.6Z" fill="#FFD04A"/><path d="M18.4 15.4 H45.6 Q45.6 17.8 43.4 17.8 H20.6 Q18.4 17.8 18.4 15.4Z" fill="#F2BE2E"/><rect x="30.4" y="4.8" width="3.2" height="10.6" fill="#FFE98A"/>`,
 straw:`<ellipse cx="32" cy="12.6" rx="16" ry="4" fill="#F6CF7A"/><path d="M23.4 12 Q23.4 4 32 4 Q40.6 4 40.6 12Z" fill="#F2C060"/><path d="M23.6 10 Q32 12 40.4 10" stroke="#FF7A6E" stroke-width="1.8" fill="none"/>`,
 chef:`<path d="M23 12.6 Q19.6 4.6 26 4.4 Q27.6 0.4 32 1.2 Q36.4 0.4 38 4.4 Q44.4 4.6 41 12.6Z" fill="#FFFFFF"/><rect x="23" y="10.4" width="18" height="4.2" rx="1.8" fill="#F0ECFA"/>`,
 police:`<path d="M21.6 13.4 Q21.6 6 32 5.6 Q42.4 6 42.4 13.4Z" fill="#3E52A8"/><path d="M20 13.8 H44 Q44 16.4 41.6 16.4 H22.4 Q20 16.4 20 13.8Z" fill="#2E3E88"/><path d="${star(32,10,2.8)}" fill="#FFD04A"/>`,
 fire:`<path d="M20.4 15.6 Q20.4 4 32 4 Q43.6 4 43.6 15.6 Q46 16.6 46 18 H18 Q18 16.6 20.4 15.6Z" fill="#FF7A6E"/><path d="M28.6 6.4 H35.4 V12.4 H28.6Z" fill="#FFE066"/>`,
 cap:`<path d="M21.4 15 Q21.4 6.4 32 6.4 Q42.6 6.4 42.6 15Z" fill="#FFB054"/><path d="M40 14.6 Q46.4 14.6 48 16.6 H40Z" fill="#F08A2E"/>`,
 space:`<circle cx="32" cy="19" r="14" fill="#E6F4FF" opacity=".55"/><circle cx="32" cy="19" r="14" fill="none" stroke="#C8CCDC" stroke-width="2.4"/><ellipse cx="26" cy="11" rx="4" ry="2" fill="#FFFFFF" opacity=".8"/>`,
 bow:`<path d="M36 10 Q42 5 44.6 9.4 Q41.6 12.6 36.6 11.4Z M36 10 Q37 4 32.6 6 Q32.6 10 36 11.4Z" fill="#FF8FB8"/><circle cx="36.4" cy="10.4" r="1.6" fill="#EB7FAE"/>`};
const PROP={
 palette:`<path d="M44 52 Q41 44 48 41.6 Q56 40 57.4 46 Q58 50.4 54 50.4 Q52 50.4 52.6 52.6 Q53 55 48.6 55 Q45.6 55 44 52Z" fill="#F6DFC0"/><circle cx="47.6" cy="45.6" r="1.6" fill="#FF7A6E"/><circle cx="52" cy="44.4" r="1.6" fill="#5A9AE8"/><circle cx="54.4" cy="48" r="1.6" fill="#FFE066"/>`,
 mic:`<path d="M46.4 45 L50.4 33" stroke="#5A5478" stroke-width="2.4" stroke-linecap="round"/><circle cx="51" cy="31" r="3.6" fill="#C8CCDC"/><path d="M53 22 v-6 l4 -1 v5" stroke="#B89AF0" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="52.4" cy="22" r="1.5" fill="#B89AF0"/>`,
 steth:`<path d="M28 31 Q27 40 32 41 Q37 40 36 31" stroke="#5A9AE8" stroke-width="1.6" fill="none"/><circle cx="32" cy="42.4" r="2.2" fill="#8CC8FF"/>`,
 coat:`<path d="M22.4 33.6 L28 33 L32 41 L36 33 L41.6 33.6 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44Z" fill="#FFFFFF"/><path d="M32 41 V48.6" stroke="#E6E2F4" stroke-width="1.2"/>`,
 apron:`<path d="M26.4 36 H37.6 V48.2 Q32 49 26.4 48.2Z" fill="#FFFFFF" opacity=".9"/>`,
 sprout:`<path d="M47 56 V40" stroke="#C8925E" stroke-width="2" stroke-linecap="round"/><path d="M47 40 q-5 -4 -6 -9 q5 1 6 6 q1 -6 6 -7 q-1 6 -6 10Z" fill="#7CD66A"/>`,
 overall:`<path d="M26.6 38 V48.6 M37.4 38 V48.6" stroke="#5A9AE8" stroke-width="2.4"/><rect x="26" y="40.6" width="12" height="7.6" rx="1.6" fill="#5A9AE8" opacity=".85"/>`,
 pointer:`<path d="M46 45 L55 27" stroke="#C8925E" stroke-width="1.8" stroke-linecap="round"/><rect x="47" y="4" width="14" height="10" rx="2" fill="#5CBF6A"/><path d="M49.4 8 H58 M49.4 11 H55" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round"/>`,
 wrench:`<g transform="rotate(30 48 44)"><rect x="46.6" y="38" width="3" height="12" rx="1.5" fill="#C8CCDC"/><path d="M44.6 36 Q44.6 32 48 32 Q51.4 32 51.4 36 L49.6 37.6 H46.4Z" fill="#C8CCDC"/></g>`,
 hose:`<path d="M45.6 45 Q52 50 56 44 Q58 40 55 36" stroke="#5A5478" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M53 35 l4 -2 l1 3 l-4 2Z" fill="#C8CCDC"/>`,
 vest:`<path d="M22.4 33.6 Q32 31.4 41.6 33.6 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44Z" fill="#FFB054"/><path d="M22 40.6 H42" stroke="#FFF6C0" stroke-width="2.2"/><path d="M28 33.4 V48.6 M36 33.4 V48.6" stroke="#FFF6C0" stroke-width="1.6"/>`,
 badge:`<path d="${star(36.6,38,2.4)}" fill="#FFD04A"/>`,
 suit:`<path d="M22.4 33.6 Q32 31.4 41.6 33.6 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44Z" fill="#F4F4FA"/><rect x="28.6" y="37.4" width="6.8" height="5" rx="1.4" fill="#8CC8FF"/><circle cx="30.4" cy="39.8" r=".9" fill="#FF7A6E"/>`};
const PPL={
 '👧':()=>personFB({twin:1,top:'pink',skirt:1,hat:HAT.bow,shoe:'#EB7FAE'}),
 '🧑‍✈️':()=>personFB({top:'navy',short2:1,hat:HAT.pilot,outfit:`<path d="M24.6 44 H28 M36 44 H39.4" stroke="#FFD04A" stroke-width="1.8" stroke-linecap="round"/><path d="M29.6 33.4 L32 37 L34.4 33.4" fill="#FFFFFF"/>`,pants:'#3E52A8'}),
 '🧑‍🎨':()=>personFB({top:'teal',hat:HAT.beret,prop:PROP.palette,pants:'#5A72D0'}),
 '🧑‍🎤':()=>personFB({top:'purple',long:1,wave:1,prop:PROP.mic,outfit:`<path d="${star(32,41,3)}" fill="#FFE066"/>`,pants:'#8E70D8'}),
 '👷':()=>personFB({top:'orange',hat:HAT.helmet,outfit:PROP.vest,pants:'#5A72D0',shoe:'#9A6A40'}),
 '🧑‍⚕️':()=>personFB({top:'mint',outfit:PROP.coat+PROP.steth,pants:'#7EC6C0'}),
 '👩‍⚕️':()=>personFB({top:'mint',long:1,outfit:PROP.coat+PROP.steth,skirt:1}),
 '👨‍⚕️':()=>personFB({top:'mint',short2:1,hair:'black',outfit:PROP.coat+PROP.steth,pants:'#7EC6C0'}),
 '🧑‍🌾':()=>personFB({top:'green',hat:HAT.straw,outfit:PROP.overall,prop:PROP.sprout,pants:'#5A9AE8'}),
 '👨‍🌾':()=>personFB({top:'green',hair:'black',hat:HAT.straw,outfit:PROP.overall,prop:PROP.sprout,pants:'#5A9AE8'}),
 '👩‍🌾':()=>personFB({top:'yellow',long:1,hat:HAT.straw,outfit:PROP.overall,prop:PROP.sprout,pants:'#5A9AE8'}),
 '🧑‍🍳':()=>personFB({top:'white',hat:HAT.chef,outfit:PROP.apron,pants:'#8A84A8'}),
 '👨‍🍳':()=>personFB({top:'white',hair:'black',hat:HAT.chef,outfit:PROP.apron,pants:'#8A84A8'}),
 '👩‍🍳':()=>personFB({top:'white',long:1,hat:HAT.chef,outfit:`<path d="M26.4 36 H37.6 V48.2 Q32 49 26.4 48.2Z" fill="#FFB8CF" opacity=".85"/>`,skirt:1}),
 '👩‍🏫':()=>personFB({top:'purple',long:1,pony:1,prop:PROP.pointer,skirt:1}),
 '👮':()=>personFB({top:'navy',hat:HAT.police,outfit:PROP.badge,pants:'#3E52A8'}),
 '🧑‍🚒':()=>personFB({top:'red',hat:HAT.fire,outfit:`<path d="M21.6 42 H42.4" stroke="#FFE066" stroke-width="2"/>`,prop:PROP.hose,pants:'#E8564E'}),
 '🧑‍🔧':()=>personFB({top:'navy',hat:HAT.cap,prop:PROP.wrench,pants:'#3E52A8'}),
 '🧑‍🚀':()=>personFB({top:'white',outfit:PROP.suit,hat:HAT.space,pants:'#D2D2E2',shoe:'#A8A8C0'}),
 '👩‍🚀':()=>personFB({top:'white',long:1,outfit:PROP.suit,hat:HAT.space,pants:'#D2D2E2',shoe:'#A8A8C0'})};
// 猴子：圓潤全身（坐著，長尾巴）
const monkeyFB=()=>{let s=D(rg('b',C.brown,.4,.3,.85),lg('k',S3('#FFF0E4','#F6D8C0','#E8C0A0')))+sh(32,17,59);
 s+=`<path d="M45 52 Q58 54 56 42 Q55 34 49 36" stroke="#9A6A40" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 s+=`<ellipse cx="32" cy="45" rx="14" ry="12" fill="url(#b)"/><ellipse cx="32" cy="47" rx="8.6" ry="8" fill="url(#k)"/>`;
 s+=`<path d="M20 40 Q14 46 18 52" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 40 Q50 46 46 52" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="18.4" cy="52.6" r="3" fill="url(#k)"/><circle cx="45.6" cy="52.6" r="3" fill="url(#k)"/>`;
 s+=`<ellipse cx="25" cy="56.6" rx="5" ry="3" fill="#E8C0A0"/><ellipse cx="39" cy="56.6" rx="5" ry="3" fill="#E8C0A0"/>`;
 s+=`<circle cx="17" cy="22" r="5.4" fill="#C8925E"/><circle cx="47" cy="22" r="5.4" fill="#C8925E"/><circle cx="17" cy="22" r="3" fill="#F6D8C0"/><circle cx="47" cy="22" r="3" fill="#F6D8C0"/>`;
 s+=`<circle cx="32" cy="22" r="14.4" fill="url(#b)"/><path d="M20.4 23.6 Q20 15.4 26 15 Q29.4 15 32 17.6 Q34.6 15 38 15 Q44 15.4 43.6 23.6 Q43.4 34 32 34.4 Q20.6 34 20.4 23.6Z" fill="url(#k)"/>`;
 s+=dot(27.4,21.6,1.9)+dot(36.6,21.6,1.9)+`<ellipse cx="30.4" cy="26.6" rx=".9" ry="1.1" fill="#9A6A40"/><ellipse cx="33.6" cy="26.6" rx=".9" ry="1.1" fill="#9A6A40"/>`+ln('M28 29.4 Q32 32.4 36 29.4',EY,1.4)+blush(23.4,26.6,2,1.2)+blush(40.6,26.6,2,1.2)+hl(26,11.6,3.4,1.8);return IA(s)};
// 發燒：黃色臉、眼睛累累的、額頭冰袋、嘴裡體溫計、臉頰紅紅
const feverFace=()=>{let s=D(rg('f',C.yellow,.4,.32,.78),lg('ic',S3('#E8F6FF','#B8E0FA','#8CC8F4')))+sh(32,20,60)+`<circle cx="32" cy="33" r="23" fill="url(#f)"/>`+hl(22,18,7,4);
 s+=ln('M20 32 Q24 34.6 28 32')+ln('M36 32 Q40 34.6 44 32')+ln('M19.4 27.4 Q23 25.6 27 26.6',EY,1.4)+ln('M44.6 27.4 Q41 25.6 37 26.6',EY,1.4);
 s+=`<ellipse cx="18" cy="39" rx="5" ry="3.2" fill="#FF7A8E" opacity=".6"/><ellipse cx="46" cy="39" rx="5" ry="3.2" fill="#FF7A8E" opacity=".6"/>`;
 s+=`<rect x="18" y="9.6" width="28" height="11" rx="5.5" fill="url(#ic)"/><path d="M22 13 h6 M31 12.4 h5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" opacity=".85"/><path d="M42 11 l2.4 -2.4 M44.6 13 l2.6 -1" stroke="#8CC8F4" stroke-width="1.2" stroke-linecap="round"/>`;
 s+=`<ellipse cx="32" cy="45" rx="3.4" ry="2.4" fill="#7A3A4A"/><g transform="rotate(-18 34 45)"><rect x="33" y="43.6" width="19" height="3.4" rx="1.7" fill="#F4F4FA"/><circle cx="51.6" cy="45.3" r="2.2" fill="#FF6A5A"/><rect x="40" y="44.6" width="8" height="1.2" rx=".6" fill="#FF9A8A"/></g>`;return IA(s)};
// 小牛、小兔子：圓潤全身（原本只有頭）
const calfFB=()=>beast({c:S3('#FFFFFF','#F6F2FA','#DCD4EA'),belly:'#FFFFFF',foot:'#8A7A9A',
 earsB:`<ellipse cx="17.6" cy="21" rx="6" ry="3.2" fill="#F2EEFA" transform="rotate(-20 17.6 21)"/><ellipse cx="46.4" cy="21" rx="6" ry="3.2" fill="#F2EEFA" transform="rotate(20 46.4 21)"/><ellipse cx="18" cy="21" rx="3.4" ry="1.6" fill="#FFC4D8" transform="rotate(-20 18 21)"/><ellipse cx="46" cy="21" rx="3.4" ry="1.6" fill="#FFC4D8" transform="rotate(20 46 21)"/><path d="M24.6 13.6 Q23 8.6 26 7.4 M39.4 13.6 Q41 8.6 38 7.4" stroke="#F2D27A" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
 mz:`<path d="M34 13 Q40 12 41 18 Q37 19 34 13Z" fill="#5A5470"/><ellipse cx="32" cy="30" rx="7" ry="4.6" fill="#FFC4D8"/><ellipse cx="29.6" cy="30" rx="1.2" ry="1.6" fill="#C85A8A"/><ellipse cx="34.4" cy="30" rx="1.2" ry="1.6" fill="#C85A8A"/>`,
 x:`<ellipse cx="25" cy="43" rx="4.6" ry="3.4" fill="#5A5470" opacity=".85"/><ellipse cx="40.6" cy="47.6" rx="3.6" ry="3" fill="#5A5470" opacity=".85"/>`,back:ln('M46.4 48 Q53 48 52 40','#8A7A9A',2)+`<circle cx="52" cy="39.4" r="2.2" fill="#5A5470"/>`});
const bunnyFB=()=>beast({c:S3('#FFFFFF','#FFF2F6','#EEDCE6'),belly:'#FFFFFF',foot:'#FFC4D8',
 earsB:`<ellipse cx="26.4" cy="10.4" rx="4" ry="9.4" fill="#FFF2F6" transform="rotate(-8 26.4 10.4)"/><ellipse cx="37.6" cy="10.4" rx="4" ry="9.4" fill="#FFF2F6" transform="rotate(8 37.6 10.4)"/><ellipse cx="26.4" cy="11.4" rx="2" ry="6.4" fill="#FFC4D8" transform="rotate(-8 26.4 11.4)"/><ellipse cx="37.6" cy="11.4" rx="2" ry="6.4" fill="#FFC4D8" transform="rotate(8 37.6 11.4)"/>`,
 mz:`<path d="M30.4 28.4 Q32 30.4 33.6 28.4Z" fill="#FF8FB0"/>`+ln('M32 30 V31.6 M32 31.6 Q30.4 33 29 32 M32 31.6 Q33.6 33 35 32',EY,1),
 x:`<g transform="rotate(-30 40 46)"><path d="M37 42 L43 42 L40 54Z" fill="#FFA04A"/><path d="M38.4 42 q1.6 -4 1.6 -6 M40 42 q2 -3 4 -4" stroke="#5CBF6A" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`,back:`<circle cx="47.4" cy="51" r="4" fill="#FFFFFF"/>`});
// 純色圓點（紅色、圓形…）：一個平平的圓，淡淡的上亮下暗，沒有亮點、不像球
const dotC=(c1,c2,ring)=>IA(D(lg('d',[[0,c1],[1,c2]]))+`<circle cx="32" cy="32" r="21" fill="url(#d)"${ring?` stroke="${ring}" stroke-width="2"`:''}/>`);
const DOTS={'🔴':['#FF7E70','#F05A4C'],'🟠':['#FFB25A','#F7902E'],'🟡':['#FFE27A','#F7C838'],'🟢':['#7ED88A','#4FBF62'],'🔵':['#6FB4F6','#4A90E6'],'🟣':['#B896F2','#9670E0'],'🟤':['#C08A5E','#9A6A42'],'⚫':['#5A5470','#3E3A54'],'⚪':['#FFFFFF','#F4F2FA','#D8D2EA']};
const ALIAS31={};   // 12/15 晚：女醫生、男醫生、農夫改成自己畫的全身（PPL），不再借用半身像

// ---- 登記 ----
let UQ=0;
const uniq0=s=>{s=String(s==null?'':s);if(s.indexOf('id="')<0)return s;const ids=new Set();s.replace(/\sid="([^"]+)"/g,(m,i)=>{ids.add(i);return m});if(!ids.size)return s;
 const n='_b31i'+(++UQ).toString(36);return s.replace(/(\sid="|url\(#|href="#)([^")\s]+)/g,(m,a,i)=>ids.has(i)?a+i+n:m)};
const added=[],kept=[];
const has=k=>{try{return !!Object.getOwnPropertyDescriptor(ICONART,k)}catch(e){return false}};
const def1=(k,get)=>{if(has(k)){kept.push(k);return}let ov=null;
 try{Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:uniq0(get())}catch(e){return ov||''}},set(v){ov=v}});added.push(k)}catch(e){console.log('b31 icon',k,e)}};
const put=(k,get)=>{def1(k,get);const k2=k.replace(/\uFE0F/g,'');if(k2!==k)def1(k2,get);else if(!/\uFE0F/.test(k)&&/^[\u2600-\u27BF\u2B00-\u2BFF\u2190-\u21FF\u2300-\u23FF]$/.test(k))def1(k+'\uFE0F',get)};
Object.keys(ART).forEach(k=>{if(typeof ART[k]==='function')put(k,ART[k])});
Object.keys(ALIAS31).forEach(k=>put(k,()=>{const s=ICONART[ALIAS31[k]];return typeof s==='string'?s:''}));
// 審查後：這幾個不管原本有沒有都換掉（人物全身、猴子全身、發燒臉、純色圓點）
const force=(k,get)=>{[k,k.replace(/\uFE0F/g,''),/\uFE0F/.test(k)?null:k+'\uFE0F'].filter((x,i,a)=>x&&a.indexOf(x)===i).forEach(kk=>{let ov=null;try{Object.defineProperty(ICONART,kk,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:uniq0(get())}catch(e){return ov||''}},set(v){ov=v}});forced.push(kk)}catch(e){console.log('b31 force',kk,e)}})};
const forced=[];
Object.keys(PPL).forEach(k=>force(k,PPL[k]));force('🐵',monkeyFB);force('🐒',monkeyFB);force('🐮',calfFB);force('🐰',bunnyFB);force('🤒',feverFace);
Object.keys(DOTS).forEach(k=>{const [a,b,r]=DOTS[k];force(k,()=>dotC(a,b,r))});
window.__b31icons={keys:Object.keys(ART),alias:Object.keys(ALIAS31),added,kept,forced,ppl:Object.keys(PPL),dots:Object.keys(DOTS),ver:'2026-12-15b'};
}catch(e){console.log('n31e1 icons',e)}}).toString()+')()')})();
