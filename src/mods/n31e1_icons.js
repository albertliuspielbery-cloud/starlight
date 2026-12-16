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
const HAIRX={brown:['#9A6A4A','#6E4632'],black:['#5A4A5E','#3A2E40'],gold:['#F6CF7A','#D8A44A'],red:['#E58A5A','#C0603A'],grey:['#F0EEF6','#C8C2D6']};
function personFB(o={}){const hc=HAIRX[o.hair||'brown'],top=C[o.top||'blue'],pc=o.pants||'#6A78B8',A=!!o.adult;
 const defs=D(lg('t',top),lg('k',C.skin),lg('h',[[0,hc[0]],[1,hc[1]]]),lg('p',[[0,pc],[1,pc]]));
 const shoe=o.shoe||'#7A5A8A';let legs='';
 // 腳和鞋（大人腿長；小朋友可以穿短褲 o.shorts）
 if(A){if(o.skirt)legs=`<rect x="26.8" y="42" width="4.4" height="15.6" rx="2.2" fill="url(#k)"/><rect x="32.8" y="42" width="4.4" height="15.6" rx="2.2" fill="url(#k)"/>`;
  else legs=`<rect x="26" y="38" width="5.4" height="19.6" rx="2.7" fill="url(#p)"/><rect x="32.6" y="38" width="5.4" height="19.6" rx="2.7" fill="url(#p)"/>`;
  legs+=`<ellipse cx="28.4" cy="58.6" rx="4.2" ry="2.2" fill="${shoe}"/><ellipse cx="35.6" cy="58.6" rx="4.2" ry="2.2" fill="${shoe}"/>`}
 else if(o.pose==='walk'){const lg2=(r,cx)=>`<g transform="rotate(${r} ${cx} 46)"><rect x="${cx-2.8}" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#k)"/>${o.shorts?'':`<rect x="${cx-2.8}" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#p)"/>`}${o.shorts?`<rect x="${cx-2.8}" y="45" width="5.6" height="5.6" rx="2" fill="url(#p)"/>`:''}<ellipse cx="${cx+(r<0?1.4:-1.4)}" cy="57.2" rx="4.2" ry="2.3" fill="${shoe}"/></g>`;legs=lg2(16,30.4)+lg2(-16,33.6)}
 else{if(o.skirt)legs=`<rect x="26.4" y="47" width="4.6" height="9.4" rx="2.3" fill="url(#k)"/><rect x="33" y="47" width="4.6" height="9.4" rx="2.3" fill="url(#k)"/>`;
  else if(o.shorts)legs=`<rect x="25.8" y="45" width="5.2" height="11.4" rx="2.6" fill="url(#k)"/><rect x="33" y="45" width="5.2" height="11.4" rx="2.6" fill="url(#k)"/><rect x="25.4" y="45" width="6" height="6" rx="2" fill="url(#p)"/><rect x="32.6" y="45" width="6" height="6" rx="2" fill="url(#p)"/>`;
  else legs=`<rect x="25.6" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#p)"/><rect x="32.8" y="45" width="5.6" height="11.4" rx="2.8" fill="url(#p)"/>`;
  legs+=`<ellipse cx="28.2" cy="57.4" rx="4.2" ry="2.3" fill="${shoe}"/><ellipse cx="35.8" cy="57.4" rx="4.2" ry="2.3" fill="${shoe}"/>`}
 const longBack=o.long?`<path d="M21.6 20 Q20.4 34 25 36 L39 36 Q43.6 34 42.4 20Z" fill="url(#h)"/>`:'';
 // 身體（脖子、肩膀是膚色，衣服從胸口開始）
 let torso=`<path d="M27 28.6 Q32 27.4 37 28.6 Q41.6 30.4 42 36 L42.6 44 Q42.6 48.6 32 48.6 Q21.4 48.6 21.4 44 L22 36 Q22.4 30.4 27 28.6Z" fill="url(#k)"/>`;
 if(A)torso+=o.skirt?`<path d="M27.6 28.8 Q32 31.6 36.4 28.8 Q41.4 30.2 41.8 35.4 L42.4 44 Q46 51 44.4 52.4 Q32 55.4 19.6 52.4 Q18 51 21.6 44 L22.2 35.4 Q22.6 30.2 27.6 28.8Z" fill="url(#t)"/>`
  :`<path d="M27.6 28.8 Q32 31.6 36.4 28.8 Q41.4 30.2 41.8 35.4 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44 L22.2 35.4 Q22.6 30.2 27.6 28.8Z" fill="url(#t)"/>`;
 else torso+=o.skirt?`<path d="M22.6 33.6 Q32 31.4 41.4 33.6 L42.4 44 Q45.6 50.4 44 51.6 Q32 54.4 20 51.6 Q18.4 50.4 21.6 44Z" fill="url(#t)"/>`
  :`<path d="M22.4 33.6 Q32 31.4 41.6 33.6 L42.6 44 Q42.6 48.8 32 48.8 Q21.4 48.8 21.4 44Z" fill="url(#t)"/>`;
 torso+=(A?'':`<path d="M27.4 33 Q32 36.4 36.6 33" stroke="#FFFFFF" stroke-width="1.2" fill="none" opacity=".55"/>`)+hl(25.4,39,1.4,3.4,0,.3)+(o.collar?(A?`<path d="M27.6 28.8 L32 34.4 L36.4 28.8 L35.2 28.4 L32 31.8 L28.8 28.4Z" fill="#FFFFFF"/>`:`<path d="M27.4 32.8 L32 37 L36.6 32.8 L35 32 L32 34.8 L29 32Z" fill="#FFFFFF"/>`):'')+(o.outfit||'');
 // 手（摀臉的手顏色深一點、加淡淡的輪廓，才不會跟臉混在一起）
 const HK=`fill="#F6C6AA" stroke="#DFA284" stroke-width=".9"`;
 const arm=(x0,y0,x1,y1,w=4.6,r=2.6)=>`<path d="M${x0} ${y0} Q${N((x0+x1)/2+(x1>32?1.6:-1.6))} ${N((y0+y1)/2)} ${x1} ${y1}" stroke="url(#t)" stroke-width="${w}" fill="none" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="${r}" fill="url(#k)"/>`;
 // 動作（o.pose）：down 放下、raise 舉右手、up 兩手舉高、circle 兩手在頭上圈起來、shrug 攤手、x 兩手在胸前打叉、pray 雙手合十、walk 走路、eyes／ears／mouth 摀眼睛／耳朵／嘴巴（手畫在臉前面）
 const P=o.pose||(o.wave?'raise':'down');const curve=(x0,y0,cx,cy,x1,y1)=>`<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="url(#t)" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="2.6" fill="url(#k)"/>`;let afterFace='',arms='';
 if(A)arms=P==='raise'?arm(23,25.4,18,40.6,4.4,2.5)+arm(41,25.4,48.4,11.4,4.4,2.5):arm(23,25.4,18.2,40.8,4.4,2.5)+arm(41,25.4,45.8,40.8,4.4,2.5);
 else if(P==='raise')arms=arm(23,33.4,17.4,45)+arm(41,33.4,48.6,24);
 else if(P==='walk')arms=arm(23,33.4,16.4,42.6)+arm(41,33.4,46.4,45.4);
 else if(P==='up')arms=arm(23,33.4,15.4,12)+arm(41,33.4,48.6,12);
 else if(P==='circle')arms=curve(23,33.4,10,15,29.6,5.4)+curve(41,33.4,54,15,34.4,5.4);
 else if(P==='shrug')arms=curve(23,33.4,16,38,12.6,31)+curve(41,33.4,48,38,51.4,31);
 else if(P==='x'){const dk=(C[o.top||'blue']||C.blue)[2][1];const cv=(x0,y0,cx,cy,x1,y1)=>`<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="${dk}" stroke-width="4.8" fill="none" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="2.7" fill="url(#k)"/>`;arms=arm(23,33.4,20,40).replace(/<circle[^>]*>/,'')+arm(41,33.4,44,40).replace(/<circle[^>]*>/,'');afterFace=cv(20.6,40,26,40,39.4,30.4)+cv(43.4,40,38,40,24.6,30.4)}
 else if(P==='pray')arms=curve(23,33.4,24,40,30.8,35)+curve(41,33.4,40,40,33.2,35);
 else if(P==='eyes')afterFace=curve(23,33.4,18,28,26.6,20.4).replace(/<circle[^>]*>/,'')+curve(41,33.4,46,28,37.4,20.4).replace(/<circle[^>]*>/,'')+`<circle cx="26.6" cy="20.4" r="3.4" ${HK}/><circle cx="37.4" cy="20.4" r="3.4" ${HK}/>`;
 else if(P==='ears')afterFace=curve(23,33.4,15,30,20.6,20).replace(/<circle[^>]*>/,'')+curve(41,33.4,49,30,43.4,20).replace(/<circle[^>]*>/,'')+`<circle cx="20.6" cy="20" r="3.2" ${HK}/><circle cx="43.4" cy="20" r="3.2" ${HK}/>`;
 else if(P==='mouth')afterFace=curve(23,33.4,22,32,30.6,25).replace(/<circle[^>]*>/,'')+curve(41,33.4,42,32,33.4,25).replace(/<circle[^>]*>/,'')+`<circle cx="30.4" cy="25" r="3" ${HK}/><circle cx="33.6" cy="25" r="3" ${HK}/>`;
 else arms=arm(23,33.4,18.4,45)+arm(41,33.4,45.6,45);
 // 頭
 let head=`<rect x="29.6" y="25.4" width="4.8" height="5" rx="2" fill="#F6D2BE"/><circle cx="32" cy="19" r="10.6" fill="url(#k)"/>`;
 if(!o.nohair)head+=o.short2?`<path d="M21.6 20.4 Q20.6 7.6 32 7.6 Q43.4 7.6 42.4 20.4 Q41 13.4 36 12.4 Q32 15 28 12.4 Q23 13.4 21.6 20.4Z" fill="url(#h)"/>`
  :`<path d="M21.6 20 Q20.8 8.2 32 8.2 Q43.2 8.2 42.4 20 Q40.6 14 36 13 Q30.6 16 25 14 Q22.6 16 21.6 20Z" fill="url(#h)"/>`;
 if(o.pony)head+=`<path d="M41 12 Q48 14 46 24 Q45 28 42 29 Q44 22 40.6 17Z" fill="url(#h)"/><circle cx="41.6" cy="12.4" r="1.6" fill="#FF8FB8"/>`;
 if(o.bun)head+=`<circle cx="32" cy="7" r="4.6" fill="url(#h)"/>`;
 if(o.twin)head+=`<ellipse cx="20" cy="22" rx="3" ry="5" fill="url(#h)"/><ellipse cx="44" cy="22" rx="3" ry="5" fill="url(#h)"/><circle cx="21.6" cy="17" r="1.8" fill="#FF8FB8"/><circle cx="42.4" cy="17" r="1.8" fill="#FF8FB8"/>`;
 head+=dot(28,20.4,1.6)+dot(36,20.4,1.6)+blush(25,23.6,1.9,1.2)+blush(39,23.6,1.9,1.2)+(o.mouth||ln('M30 24.4 Q32 26.2 34 24.4',EY,1.2))+hl(27,12.6,3,1.4,-20,.35)+(o.face||'');
 if(o.glasses)head+=`<circle cx="28" cy="20.4" r="3.2" fill="none" stroke="#8A6A9A" stroke-width="1.1"/><circle cx="36" cy="20.4" r="3.2" fill="none" stroke="#8A6A9A" stroke-width="1.1"/><path d="M31.2 20.4 H32.8" stroke="#8A6A9A" stroke-width="1.1"/>`;
 if(!A)return IA(defs+sh(32,15,60)+(o.behind||'')+legs+longBack+torso+arms+head+(o.hat||'')+afterFace+(o.prop||''));
 // 大人：頭小一點（0.72）、身體寬一點、腿長，整個人從頭頂到腳快要填滿卡片（小朋友頭大、腿短，比大人矮一截）
 const HT='translate(32 12) scale(.77) translate(-32 -19)',BT='translate(0 20.2) scale(1 1.06) translate(0 -28.6)';
 const prop=o.propA!=null?o.propA:(o.prop?`<g transform="translate(0 -4.4)">${o.prop}</g>`:'');
 return IA(defs+sh(32,16,60.6)+legs+`<g transform="${HT}">${longBack}</g><g transform="${BT}">${torso}</g>`+arms+`<g transform="${HT}">${head+(o.hat||'')}</g>`+prop)}
// 大人的臉：爸爸小鬍子、媽媽粉紅嘴唇
const MUS=`<path d="M27.4 24.2 Q29.6 22 32 23.6 Q34.4 22 36.6 24.2 Q34.4 25.6 32 24.6 Q29.6 25.6 27.4 24.2Z" fill="#5A4A5E"/>`,MUSM=ln('M30.4 26.8 Q32 27.8 33.6 26.8',EY,1.1);
const LIPS=`<path d="M29.8 24.2 Q32 27 34.2 24.2 Q32 25.2 29.8 24.2Z" fill="#E8708E"/>`;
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
 chefA:`<path d="M23 12.6 Q19.8 7 26 6.8 Q27.8 3.8 32 4.4 Q36.2 3.8 38 6.8 Q44.2 7 41 12.6Z" fill="#FFFFFF"/><rect x="23" y="10.4" width="18" height="4.2" rx="1.8" fill="#F0ECFA"/>`,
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
 '🧑‍✈️':()=>personFB({adult:1,top:'navy',short2:1,hat:HAT.pilot,outfit:`<path d="M24.6 44 H28 M36 44 H39.4" stroke="#FFD04A" stroke-width="1.8" stroke-linecap="round"/><path d="M29.6 33.4 L32 37 L34.4 33.4" fill="#FFFFFF"/>`,pants:'#3E52A8'}),
 '🧑‍🎨':()=>personFB({adult:1,top:'teal',hat:HAT.beret,prop:PROP.palette,pants:'#5A72D0'}),
 '🧑‍🎤':()=>personFB({adult:1,top:'purple',long:1,wave:1,mouth:LIPS,propA:`<path d="M48 13.4 L49.2 8.4" stroke="#5A5478" stroke-width="2.4" stroke-linecap="round"/><circle cx="49.6" cy="6.6" r="3.2" fill="#C8CCDC"/><path d="M55.4 24 v-6 l4 -1 v5" stroke="#B89AF0" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="54.8" cy="24" r="1.5" fill="#B89AF0"/>`,outfit:`<path d="${star(32,41,3)}" fill="#FFE066"/>`,pants:'#8E70D8'}),
 '👷':()=>personFB({adult:1,top:'orange',hat:HAT.helmet,outfit:PROP.vest,pants:'#5A72D0',shoe:'#9A6A40'}),
 '🧑‍⚕️':()=>personFB({adult:1,top:'mint',outfit:PROP.coat+PROP.steth,pants:'#7EC6C0'}),
 '👩‍⚕️':()=>personFB({adult:1,top:'mint',long:1,mouth:LIPS,outfit:PROP.coat+PROP.steth,skirt:1}),
 '👨‍⚕️':()=>personFB({adult:1,top:'mint',short2:1,hair:'black',glasses:1,outfit:PROP.coat+PROP.steth,pants:'#7EC6C0'}),
 '🧑‍🌾':()=>personFB({adult:1,top:'green',hat:HAT.straw,outfit:PROP.overall,propA:PROP.sprout,pants:'#5A9AE8'}),
 '👨‍🌾':()=>personFB({adult:1,top:'green',hair:'black',hat:HAT.straw,outfit:PROP.overall,propA:PROP.sprout,face:MUS,mouth:MUSM,pants:'#5A9AE8'}),
 '👩‍🌾':()=>personFB({adult:1,top:'yellow',long:1,hat:HAT.straw,outfit:PROP.overall,propA:PROP.sprout,mouth:LIPS,pants:'#5A9AE8'}),
 '🧑‍🍳':()=>personFB({adult:1,top:'white',hat:HAT.chefA,outfit:PROP.apron,pants:'#8A84A8'}),
 '👨‍🍳':()=>personFB({adult:1,top:'white',hair:'black',face:MUS,mouth:MUSM,hat:HAT.chefA,outfit:PROP.apron,pants:'#8A84A8'}),
 '👩‍🍳':()=>personFB({adult:1,top:'white',long:1,mouth:LIPS,hat:HAT.chefA,outfit:`<path d="M26.4 36 H37.6 V48.2 Q32 49 26.4 48.2Z" fill="#FFB8CF" opacity=".85"/>`,skirt:1}),
 '👩‍🏫':()=>personFB({adult:1,top:'purple',long:1,pony:1,mouth:LIPS,collar:1,propA:`<path d="M46.6 39 L55.4 22" stroke="#C8925E" stroke-width="1.8" stroke-linecap="round"/><rect x="47.4" y="5" width="14" height="10" rx="2" fill="#5CBF6A"/><path d="M49.8 9 H58.4 M49.8 12 H55.4" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round"/>`,skirt:1}),
 '👮':()=>personFB({adult:1,top:'navy',hat:HAT.police,outfit:PROP.badge,pants:'#3E52A8'}),
 '🧑‍🚒':()=>personFB({adult:1,top:'red',hat:HAT.fire,outfit:`<path d="M21.6 42 H42.4" stroke="#FFE066" stroke-width="2"/>`,prop:PROP.hose,pants:'#E8564E'}),
 '🧑‍🔧':()=>personFB({adult:1,top:'navy',hat:HAT.cap,prop:PROP.wrench,pants:'#3E52A8'}),
 '🧑‍🚀':()=>personFB({adult:1,top:'white',outfit:PROP.suit,hat:HAT.space,pants:'#D2D2E2',shoe:'#A8A8C0'}),
 '👩‍🚀':()=>personFB({adult:1,top:'white',long:1,outfit:PROP.suit,hat:HAT.space,pants:'#D2D2E2',shoe:'#A8A8C0'})};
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
// ===== 3.1 收尾（12/16）：只露頭的動物改圓潤全身；剩下的 emoji 補畫 =====
const AN5={
 '🐶':()=>beast({c:S3('#FFF6EA','#F2DCB8','#D8B48A'),belly:'#FFFAF2',foot:'#C89A6A',
  earsF:`<ellipse cx="19.6" cy="25.6" rx="4.6" ry="8.4" fill="#B8865A" transform="rotate(16 19.6 25.6)"/><ellipse cx="44.4" cy="25.6" rx="4.6" ry="8.4" fill="#B8865A" transform="rotate(-16 44.4 25.6)"/><ellipse cx="38.6" cy="20.4" rx="4" ry="3.6" fill="#E8C49A" opacity=".8"/>`,
  mz:`<ellipse cx="32" cy="30" rx="6" ry="4.4" fill="#FFFAF2"/><ellipse cx="32" cy="28" rx="2" ry="1.5" fill="#5A3A3A"/>`+ln('M32 29.4 V31 M32 31 Q30.4 32.6 29 31.6 M32 31 Q33.6 32.6 35 31.6',EY,.9),
  back:ln('M46.4 47 Q54 44 52.6 37.6','#D8B48A',3)}),
 '🐱':()=>beast({c:S3('#FFE6C4','#FFC98A','#E8A060'),belly:'#FFF6E8',foot:'#E8A060',
  earsB:`<path d="M20.4 18 L19 6.4 L28.6 12.4Z M43.6 18 L45 6.4 L35.4 12.4Z" fill="#FFC98A"/><path d="M21.6 15.4 L21 9.4 L26 12.6Z M42.4 15.4 L43 9.4 L38 12.6Z" fill="#FFC0CC"/>`,
  mz:`<path d="M30.6 28 H33.4 L32 29.6Z" fill="#FF8FA8"/>`+ln('M32 29.6 V30.6 M32 30.6 Q30.6 32 29.4 31 M32 30.6 Q33.4 32 34.6 31',EY,.9)+ln('M24 28.4 L17.6 27.4 M24 30 L18 31 M40 28.4 L46.4 27.4 M40 30 L46 31','#FFFFFF',.8)+ln('M29 14.4 v3 M32 13.6 v3.6 M35 14.4 v3','#E8A060',1.4),
  back:ln('M46.4 50 Q56 50 55 41 Q54.4 36 50.6 37.4','#E8A060',3.2)}),
 '🐴':()=>beast({c:S3('#F8E6CE','#E0B486','#C08C5C'),belly:'#F8E6CE',foot:'#7A5236',
  earsB:`<path d="M22.4 16 L21.6 7 L28 12Z M41.6 16 L42.4 7 L36 12Z" fill="#E0B486"/>`,
  earsF:`<path d="M24 14.4 Q29 8.4 38 11.4 Q36 15 33 14 Q32 17.6 29 16 Q26.6 18.4 24 14.4Z" fill="#8A5A3A"/><path d="M43 17 Q47 22 45 30 Q43 25 42 21Z" fill="#8A5A3A"/>`,
  mz:`<ellipse cx="32" cy="30.4" rx="7.4" ry="5" fill="#F2D6B4"/><ellipse cx="29.4" cy="30.4" rx="1.1" ry="1.5" fill="#8A5A3A"/><ellipse cx="34.6" cy="30.4" rx="1.1" ry="1.5" fill="#8A5A3A"/>`,
  back:`<path d="M46 46 Q55 44 55 52 Q52 50 50 52 Q50 48 46 49Z" fill="#8A5A3A"/>`}),
 '🐻':()=>beast({c:C.brown,belly:'#F2D8B4',
  earsB:`<circle cx="21" cy="14.6" r="5.4" fill="#C8925E"/><circle cx="43" cy="14.6" r="5.4" fill="#C8925E"/><circle cx="21" cy="14.6" r="2.8" fill="#F2D8B4"/><circle cx="43" cy="14.6" r="2.8" fill="#F2D8B4"/>`,
  mz:`<ellipse cx="32" cy="29.6" rx="6" ry="4.4" fill="#F2D8B4"/><ellipse cx="32" cy="27.8" rx="2.2" ry="1.5" fill="#5A3A3A"/>`+ln('M32 29.2 V30.6 M32 30.6 Q30.4 32 29.2 31 M32 30.6 Q33.6 32 34.8 31',EY,.9),back:`<circle cx="47.6" cy="50.6" r="3.4" fill="#9A6A40"/>`}),
 '🐻‍❄️':()=>beast({c:S3('#FFFFFF','#F4F2FA','#DAD6EA'),belly:'#FFFFFF',foot:'#C8C4DA',
  earsB:`<circle cx="21" cy="14.6" r="5.2" fill="#F2F0FA"/><circle cx="43" cy="14.6" r="5.2" fill="#F2F0FA"/><circle cx="21" cy="14.6" r="2.6" fill="#E2DCEE"/><circle cx="43" cy="14.6" r="2.6" fill="#E2DCEE"/>`,
  mz:`<ellipse cx="32" cy="29.6" rx="6" ry="4.4" fill="#FFFFFF"/><ellipse cx="32" cy="27.8" rx="2.2" ry="1.5" fill="#3E3A54"/>`+ln('M32 29.2 V30.6 M32 30.6 Q30.4 32 29.2 31 M32 30.6 Q33.6 32 34.8 31',EY,.9)}),
 '🐼':()=>beast({c:S3('#FFFFFF','#F4F2FA','#DAD6EA'),foot:'#3E3A54',
  earsB:`<circle cx="21" cy="14.4" r="5.6" fill="#4A4560"/><circle cx="43" cy="14.4" r="5.6" fill="#4A4560"/>`,
  mz:`<ellipse cx="26.2" cy="24.2" rx="4.4" ry="5.4" fill="#4A4560" transform="rotate(20 26.2 24.2)"/><ellipse cx="37.8" cy="24.2" rx="4.4" ry="5.4" fill="#4A4560" transform="rotate(-20 37.8 24.2)"/><circle cx="26.6" cy="23.6" r="2.7" fill="#FFFFFF"/><circle cx="37.4" cy="23.6" r="2.7" fill="#FFFFFF"/><ellipse cx="32" cy="28.6" rx="2.2" ry="1.5" fill="#3E3A54"/>`+ln('M32 30 V31 M32 31 Q30.4 32.4 29.2 31.4 M32 31 Q33.6 32.4 34.8 31.4',EY,.9),
  x:`<ellipse cx="18.6" cy="45" rx="3.8" ry="5.2" fill="#4A4560"/><ellipse cx="45.4" cy="45" rx="3.8" ry="5.2" fill="#4A4560"/><path d="M20 36 Q32 32 44 36 Q41 39.4 32 39.4 Q23 39.4 20 36Z" fill="#4A4560" opacity=".9"/>`}),
 '🦁':()=>beast({c:S3('#FFEAB4','#FFCB60','#E8A040'),belly:'#FFF4D8',foot:'#E8A040',
  earsB:Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return `<circle cx="${N(32+15.4*Math.cos(a))}" cy="${N(25+15*Math.sin(a))}" r="5.6" fill="${i%2?'#E8902A':'#D87A20'}"/>`}).join('')+`<circle cx="21.6" cy="15.6" r="3.6" fill="#FFCB60"/><circle cx="42.4" cy="15.6" r="3.6" fill="#FFCB60"/>`,
  mz:`<ellipse cx="32" cy="29.6" rx="6" ry="4.4" fill="#FFF4D8"/><path d="M30.2 27.4 H33.8 L32 29.4Z" fill="#7A3A4A"/>`+ln('M32 29.4 V30.6 M32 30.6 Q30.4 32 29.2 31 M32 30.6 Q33.6 32 34.8 31',EY,.9),
  back:ln('M46.4 50 Q55 50 54.4 41','#E8A040',2.4)+`<ellipse cx="54.4" cy="39.6" rx="3" ry="3.6" fill="#D87A20"/>`}),
 '🦊':()=>beast({c:S3('#FFD2A4','#FF9A4A','#E87A2A'),belly:'#FFFFFF',foot:'#7A4A3A',
  back:`<path d="M44 52 Q58 54 58 40 Q57 32 51 33 Q54 42 46 46Z" fill="#FF9A4A"/><path d="M56 36 Q57 32 51 33 Q53 36 52.6 39Z" fill="#FFFFFF"/>`,
  earsB:`<path d="M20 18 L18.4 5 L29 12Z M44 18 L45.6 5 L35 12Z" fill="#FF9A4A"/><path d="M19.4 9.4 L18.4 5 L22.6 8Z M44.6 9.4 L45.6 5 L41.4 8Z" fill="#5A3A3A"/><path d="M21.4 15 L20.6 9 L25.6 12.4Z M42.6 15 L43.4 9 L38.4 12.4Z" fill="#FFE0C4"/>`,
  mz:`<path d="M19.2 25.6 Q22 34.6 32 34.6 Q42 34.6 44.8 25.6 Q40 30 32 29.4 Q24 30 19.2 25.6Z" fill="#FFFFFF"/><ellipse cx="32" cy="29" rx="2" ry="1.5" fill="#3E3A54"/>`+ln('M32 30.4 V31.4 M32 31.4 Q30.6 32.6 29.4 31.8 M32 31.4 Q33.4 32.6 34.6 31.8',EY,.9)}),
 '🦓':()=>beast({c:S3('#FFFFFF','#F4F2FA','#DCD8E8'),belly:'#FFFFFF',foot:'#3E3A54',
  earsB:`<path d="M21.4 16.6 L20.4 6.6 L27.6 12Z M42.6 16.6 L43.6 6.6 L36.4 12Z" fill="#F4F2FA"/><path d="M22 14 L21.4 9.4 L25 12Z M42 14 L42.6 9.4 L39 12Z" fill="#4A4560"/>`,
  earsF:`<path d="M26 12.4 Q30 9 34 10 Q37 10.6 38.4 12.6 L36 13.4 L35 11.6 L33 13.4 L31.6 11.4 L29.6 13.6 L28.4 11.8Z" fill="#3E3A54"/>`,
  mz:`<path d="M28.4 14.4 Q29.4 16 28.8 17.6 M32 13.6 V17.4 M35.6 14.4 Q34.6 16 35.2 17.6 M19.4 25.6 Q21.4 26.6 22.6 25.4 M44.6 25.6 Q42.6 26.6 41.4 25.4" stroke="#4A4560" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="30.4" rx="6.6" ry="4.6" fill="#7A7494"/><ellipse cx="29.6" cy="30" rx="1.1" ry="1.4" fill="#3E3A54"/><ellipse cx="34.4" cy="30" rx="1.1" ry="1.4" fill="#3E3A54"/>`,
  x:`<path d="M15.3 41.9 Q20.4 41.2 25.6 44.6 Q20.2 43.4 15.3 44.3Z M15.5 46.8 Q21.2 46.2 27 49.8 Q21 48.4 15.5 49.1Z M19.8 51.9 Q24.2 51.4 28.4 54.4 Q24 53.4 20.2 54.1Z M48.7 41.9Q43.6 41.2 38.4 44.6Q43.8 43.4 48.7 44.3Z M48.5 46.8Q42.8 46.2 37 49.8Q43 48.4 48.5 49.1Z M44.2 51.9Q39.8 51.4 35.6 54.4Q40 53.4 43.8 54.1Z" fill="#4A4560"/>`,   // 12/16：身體條紋改成從兩側包進來的尖尖條紋（不再是散落的線）

  back:ln('M46.4 48 Q53 48 52 40','#4A4560',2)}),
 '🐹':()=>beast({c:S3('#FFEACC','#F2C080','#D89A58'),belly:'#FFF8EE',foot:'#FFC4D0',
  earsB:`<circle cx="21.4" cy="15.4" r="4.4" fill="#F2C080"/><circle cx="42.6" cy="15.4" r="4.4" fill="#F2C080"/><circle cx="21.4" cy="15.4" r="2.4" fill="#FFC4D0"/><circle cx="42.6" cy="15.4" r="2.4" fill="#FFC4D0"/>`,
  mz:`<ellipse cx="25.4" cy="29.4" rx="5" ry="4" fill="#FFF8EE"/><ellipse cx="38.6" cy="29.4" rx="5" ry="4" fill="#FFF8EE"/><path d="M32 18 Q30 22 32 26 Q34 22 32 18Z" fill="#FFF8EE" opacity=".8"/><ellipse cx="32" cy="27.8" rx="1.6" ry="1.2" fill="#FF8FA8"/>`+ln('M32 29 V30 M32 30 Q30.8 31.2 29.8 30.4 M32 30 Q33.2 31.2 34.2 30.4',EY,.8)}),
 '🐸':()=>{let s=D(rg('b',C.green,.4,.3,.85))+sh(32,17,59);
  s+=`<ellipse cx="17" cy="53" rx="7.4" ry="4.4" fill="#5CBF6A"/><ellipse cx="47" cy="53" rx="7.4" ry="4.4" fill="#5CBF6A"/><ellipse cx="32" cy="46" rx="15" ry="12" fill="url(#b)"/><ellipse cx="32" cy="48.4" rx="9" ry="7.6" fill="#E8FAD0"/>`;
  s+=`<ellipse cx="22.4" cy="54.6" rx="4.6" ry="2.6" fill="#5CBF6A"/><ellipse cx="41.6" cy="54.6" rx="4.6" ry="2.6" fill="#5CBF6A"/><ellipse cx="19" cy="44" rx="3.2" ry="5" fill="url(#b)"/><ellipse cx="45" cy="44" rx="3.2" ry="5" fill="url(#b)"/>`;
  s+=`<ellipse cx="32" cy="29" rx="15.6" ry="11" fill="url(#b)"/><circle cx="23.6" cy="20.4" r="6.6" fill="url(#b)"/><circle cx="40.4" cy="20.4" r="6.6" fill="url(#b)"/><circle cx="23.6" cy="20.4" r="4.4" fill="#FFFFFF"/><circle cx="40.4" cy="20.4" r="4.4" fill="#FFFFFF"/>`;
  s+=dot(24.2,20.8,2.2)+dot(41,20.8,2.2)+ln('M24 30 Q32 35.6 40 30',EY,1.4)+blush(21,29,2.6,1.6)+blush(43,29,2.6,1.6)+hl(22,17,2.2,1.2)+hl(39,17,2.2,1.2);return IA(s)},
 '🦆':()=>{let s=D(rg('b',C.yellow,.4,.32,.8))+sh(32,17,59);
  s+=`<path d="M45 42 Q55 35 57 41 Q53 47 45 47Z" fill="#F2BE2E"/><ellipse cx="33" cy="43" rx="16" ry="13" fill="url(#b)"/><circle cx="25" cy="25" r="11" fill="url(#b)"/>`;
  s+=`<path d="M15.4 25.6 Q9 24 7.6 27 Q9 30.4 15.6 29.4Z" fill="#FFA04A"/><path d="M8.6 27.4 H15" stroke="#E8782A" stroke-width=".9" stroke-linecap="round"/>`+dot(22,22.6,2)+blush(19.6,28.2,2.2,1.4)+`<path d="M30 41 Q39 37 43 43 Q37 49 30 45Z" fill="#F2BE2E" opacity=".75"/>`;
  s+=`<path d="M25 55.4 h6 l-3 3.6Z M34 55.4 h6 l-3 3.6Z" fill="#FFA04A"/>`+hl(21,18,3.4,2);return IA(s)}};
// 12/16 收尾再掃：獵豹、河馬、刺蝟、小雞原本也只有頭（或圓圈頭像），一起改全身
const spikes=(cx,cy,rx,ry,a0,a1,n,o)=>{let d='';for(let i=0;i<=n*2;i++){const a=(a0+(a1-a0)*i/(n*2))*Math.PI/180,r=i%2?1:o;d+=(i?' L':'M')+N(cx+rx*r*Math.cos(a))+' '+N(cy+ry*r*Math.sin(a))}return d};
Object.assign(AN5,{
 '🐆':()=>beast({c:S3('#FFF2C8','#FFD25E','#E8A834'),belly:'#FFF8E4',foot:'#E8A834',
  earsB:`<circle cx="21.2" cy="15" r="4.4" fill="#F2BE48"/><circle cx="42.8" cy="15" r="4.4" fill="#F2BE48"/><circle cx="21.2" cy="15" r="2.2" fill="#8A6040"/><circle cx="42.8" cy="15" r="2.2" fill="#8A6040"/>`,
  mz:`<ellipse cx="32" cy="30.2" rx="6.2" ry="4.4" fill="#FFF8E4"/><path d="M30.2 27.6 H33.8 L32 29.6Z" fill="#7A4A3A"/>`+ln('M32 29.6 V30.8 M32 30.8 Q30.6 32 29.4 31.2 M32 30.8 Q33.4 32 34.6 31.2',EY,.9)+ln('M24.6 25.6 Q23.8 28.6 25.6 31.4 M39.4 25.6 Q40.2 28.6 38.4 31.4','#8A6040',1.3),
  x:[[27,15.6,1.1],[32,14,1.2],[37,15.6,1.1],[20.4,22.4,1],[43.6,22.4,1],[19.6,40.6,1.3],[22.6,36.4,1.1],[44.4,40.6,1.3],[41.4,36.4,1.1],[18.6,47,1.2],[45.4,47,1.2],[21.4,52,1.1],[42.6,52,1.1],[27.6,54.2,1],[36.4,54.2,1]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#8A6040" opacity=".85"/>`).join(''),
  back:ln('M46.4 50 Q56 50 55 39','#F2BE48',2.6)+`<circle cx="52.4" cy="47.6" r=".9" fill="#8A6040"/><circle cx="55.2" cy="43" r=".9" fill="#8A6040"/><circle cx="55" cy="39.4" r="1.5" fill="#8A6040"/>`}),
 '🦛':()=>beast({c:S3('#E8E0FF','#C2B2F0','#9A88D4'),belly:'#E8E2FA',foot:'#9A88D4',
  earsB:`<ellipse cx="21.6" cy="14.4" rx="3.4" ry="2.8" fill="#B4A2EA"/><ellipse cx="42.4" cy="14.4" rx="3.4" ry="2.8" fill="#B4A2EA"/><ellipse cx="21.6" cy="14.6" rx="1.7" ry="1.3" fill="#FFC4D8"/><ellipse cx="42.4" cy="14.6" rx="1.7" ry="1.3" fill="#FFC4D8"/>`,
  mz:`<ellipse cx="32" cy="31.4" rx="10.4" ry="6.6" fill="#D6CCF6"/><ellipse cx="28.2" cy="29.6" rx="1.3" ry="1.7" fill="#7A6AB0"/><ellipse cx="35.8" cy="29.6" rx="1.3" ry="1.7" fill="#7A6AB0"/>`+ln('M27.4 34 Q32 36.4 36.6 34',EY,1)+`<rect x="29" y="34.6" width="2.2" height="2" rx=".6" fill="#FFFFFF"/><rect x="32.8" y="34.6" width="2.2" height="2" rx=".6" fill="#FFFFFF"/>`,
  back:ln('M46.6 50.4 Q51 51 50.6 47.4','#9A88D4',2)}),
 '🦔':()=>beast({c:S3('#FFF4E6','#F2D4B2','#D8AE86'),belly:'#FFF8EE',foot:'#B8865A',
  back:D(lg('sp',[[0,'#B8865A'],[1,'#8A5E3E']]))+`<path d="${spikes(32,35,23,24,150,390,13,.78)}Z" fill="url(#sp)" stroke-linejoin="round"/>`+`<path d="${spikes(32,35,18,19,165,375,11,.8)}Z" fill="#C8966A" opacity=".55"/>`,
  earsF:`<path d="${spikes(32,25.6,15.4,17.6,212,328,7,.8)} Q32 17.6 ${N(32+15.4*.8*Math.cos(212*Math.PI/180))} ${N(25.6+17.6*.8*Math.sin(212*Math.PI/180))}Z" fill="#A87450"/><circle cx="20.6" cy="17.4" r="3" fill="#E8C29A"/><circle cx="43.4" cy="17.4" r="3" fill="#E8C29A"/><circle cx="20.6" cy="17.4" r="1.5" fill="#FFC4D0"/><circle cx="43.4" cy="17.4" r="1.5" fill="#FFC4D0"/>`,
  mz:`<ellipse cx="32" cy="30" rx="5" ry="3.8" fill="#FFF8EE"/><ellipse cx="32" cy="28.4" rx="1.9" ry="1.5" fill="#5A3A3A"/>`+ln('M32 29.8 V30.8 M32 30.8 Q30.8 31.8 29.8 31.1 M32 30.8 Q33.2 31.8 34.2 31.1',EY,.9)}),
 '🐥':()=>{let s=D(rg('b',C.yellow,.4,.32,.82))+sh(32,17,59);
  s+=`<ellipse cx="32" cy="44" rx="15.4" ry="12.8" fill="url(#b)"/><circle cx="32" cy="26" r="12.4" fill="url(#b)"/>`;
  s+=`<path d="M30 14.2 Q29.4 9 32.4 8.4 Q31.4 11 33.4 13.8 Q34.6 10.4 37.4 11 Q34.6 12.6 34.6 14.6Z" fill="#F2BE2E"/>`;
  s+=`<ellipse cx="17.4" cy="43.4" rx="4" ry="7" fill="#F2BE2E" transform="rotate(22 17.4 43.4)"/><ellipse cx="46.6" cy="43.4" rx="4" ry="7" fill="#F2BE2E" transform="rotate(-22 46.6 43.4)"/>`;
  s+=dot(27.4,24.8,2)+dot(36.6,24.8,2)+`<path d="M29.4 29 L32 27.6 L34.6 29 L32 31.4Z" fill="#FFA04A"/>`+blush(23.6,30,2.2,1.4)+blush(40.4,30,2.2,1.4);
  s+=`<path d="M24.4 56.4 h6 l-3 3.4Z M33.6 56.4 h6 l-3 3.4Z" fill="#FFA04A"/>`+hl(26,18,3.6,2);return IA(s)}});
// 剩下的 emoji（只出現一兩次的）
const MORE5={
 '👶':()=>personFB({top:'yellow',nohair:1,hat:`<path d="M30 9 Q31 5 34 6 Q32 7 32.6 9.6Z" fill="#9A6A4A"/>`,outfit:`<path d="M26.4 33.6 Q32 38 37.6 33.6 L37 37 Q32 40 27 37Z" fill="#FFFFFF"/>`,mouth:`<ellipse cx="32" cy="25" rx="2.2" ry="1.6" fill="#8CC8FF"/><circle cx="32" cy="25" r=".8" fill="#5A9AE8"/>`,pants:'#FFE066',shoe:'#FFC4D8'}),
 '➕':()=>IA(D(lg('a',C.green))+sh(32,20,59)+tile('a')+`<path d="M32 19 V43 M20 31 H44" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>`),
 '➖':()=>IA(D(lg('a',C.blue))+sh(32,20,59)+tile('a')+`<path d="M20 31 H44" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round"/>`),
 '🔷':()=>IA(D(lg('d',C.blue,1,1))+sh(32,14,59)+`<path d="M32 6 L54 31 L32 56 L10 31Z" fill="url(#d)"/><path d="M32 6 L54 31 H10Z" fill="#FFFFFF" opacity=".22"/>`+hl(24,22,4,2,-40,.6)),
 '🧐':()=>face({e:'dot',m:'flat',x:`<circle cx="40" cy="30" r="6.4" fill="#FFFFFF" fill-opacity=".35" stroke="#C8925E" stroke-width="2"/><path d="M45.6 33 Q50 42 46 50" stroke="#C8925E" stroke-width="1.2" fill="none"/>`+ln('M19 24 Q23 21.6 27 23',EY,1.5)}),
 '📊':()=>IA(D(lg('w',C.white))+sh(32,20,59)+`<rect x="10" y="10" width="44" height="42" rx="7" fill="url(#w)"/><rect x="10" y="10" width="44" height="42" rx="7" fill="none" stroke="#D8D2EA" stroke-width="1.4"/>`+
  `<rect x="17" y="30" width="7" height="16" rx="2" fill="#FF7A6E"/><rect x="28.5" y="20" width="7" height="26" rx="2" fill="#5A9AE8"/><rect x="40" y="25" width="7" height="21" rx="2" fill="#8FE08A"/><path d="M15 46.6 H49" stroke="#A8A8C0" stroke-width="1.6" stroke-linecap="round"/>`),
 '🚻':()=>{const fig=(x,dress)=>`<circle cx="${x}" cy="20" r="4" fill="#FFFFFF"/>`+(dress?`<path d="M${x-4.6} 26 H${x+4.6} L${x+7} 39 H${x-7}Z" fill="#FFFFFF"/>`:`<rect x="${x-4.6}" y="26" width="9.2" height="13" rx="2.6" fill="#FFFFFF"/>`)+`<rect x="${x-3.6}" y="38" width="2.8" height="9" rx="1.4" fill="#FFFFFF"/><rect x="${x+.8}" y="38" width="2.8" height="9" rx="1.4" fill="#FFFFFF"/>`;
  return IA(D(lg('a',C.blue))+sh(32,20,59)+tile('a')+fig(22,false)+`<rect x="31" y="15" width="2" height="34" rx="1" fill="#FFFFFF" opacity=".6"/>`+fig(42,true))},
 '🫧':()=>IA([[24,36,14],[42,22,9],[44,44,7],[16,16,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#E6F6FF" fill-opacity=".55" stroke="#9CD4F4" stroke-width="1.8"/><path d="M${N(x-r*.55)} ${N(y-r*.2)} Q${N(x-r*.5)} ${N(y-r*.6)} ${N(x-r*.1)} ${N(y-r*.65)}" stroke="#FFFFFF" stroke-width="${N(Math.max(1.2,r*.18))}" fill="none" stroke-linecap="round"/>`).join('')),
 '📿':()=>{let s=sh(32,16,59);const cs=['#FF9FC8','#8CC8FF','#FFE066','#8FE08A','#B89AF0'];for(let i=0;i<16;i++){const a=-Math.PI/2+i/16*Math.PI*2;s+=`<circle cx="${N(32+17*Math.cos(a))}" cy="${N(29+17*Math.sin(a))}" r="3.4" fill="${cs[i%5]}"/><circle cx="${N(31+17*Math.cos(a))}" cy="${N(28+17*Math.sin(a))}" r="1" fill="#FFFFFF" opacity=".7"/>`}return IA(s+`<circle cx="32" cy="48" r="5" fill="#FFB054"/><circle cx="30.6" cy="46.6" r="1.4" fill="#FFFFFF" opacity=".7"/>`)},
 '⛪':()=>IA(D(lg('w',C.white),lg('r',C.red))+sh(32,24,59)+`<rect x="12" y="32" width="40" height="24" rx="2" fill="url(#w)"/><path d="M9 33 L32 20 L55 33Z" fill="url(#r)"/><rect x="25" y="12" width="14" height="22" fill="url(#w)"/><path d="M23 13 L32 3 L41 13Z" fill="url(#r)"/>`+
  `<path d="M29 26 Q29 22 32 22 Q35 22 35 26 V29 H29Z" fill="#FFD04A"/><circle cx="32" cy="27" r="1.4" fill="#C8902A"/><path d="M27 56 V46 Q27 41 32 41 Q37 41 37 46 V56Z" fill="#C8925E"/><rect x="16" y="40" width="6" height="7" rx="3" fill="#BFE4FF"/><rect x="42" y="40" width="6" height="7" rx="3" fill="#BFE4FF"/>`),
 '🍝':()=>IA(sh(32,24,58)+`<ellipse cx="32" cy="42" rx="25" ry="10" fill="#F4F4FA"/><ellipse cx="32" cy="40" rx="21" ry="7.6" fill="#FFFFFF"/>`+
  `<path d="M16 40 Q20 30 26 36 Q30 28 34 35 Q38 28 42 35 Q46 30 48 40 Q40 46 32 45 Q22 46 16 40Z" fill="#FFE08A"/><path d="M20 38 q4 -5 8 0 M28 37 q4 -6 8 0 M36 37 q4 -5 8 0 M24 41 q4 -4 8 0 M32 41 q4 -4 8 0" stroke="#F2C860" stroke-width="1.4" fill="none"/>`+
  `<path d="M24 34 Q32 27 40 34 Q36 38 32 37 Q28 38 24 34Z" fill="#FF6A5A"/><circle cx="29" cy="33" r="1.6" fill="#8FE08A"/><circle cx="35" cy="32" r="1.4" fill="#8FE08A"/>`),
 '🥧':()=>IA(sh(32,24,58)+`<path d="M8 38 Q8 50 32 51 Q56 50 56 38Z" fill="#E8B06A"/><ellipse cx="32" cy="37" rx="24" ry="9" fill="#F2C47A"/><ellipse cx="32" cy="36" rx="19.6" ry="6.6" fill="#E8604A"/>`+
  [-12,-4,4,12].map(dx=>`<path d="M${32+dx} 30 L${32+dx-1.4} 42" stroke="#F6D49A" stroke-width="3" stroke-linecap="round"/>`).join('')+`<path d="M15 34 H49 M14 38.6 H50" stroke="#F6D49A" stroke-width="3" stroke-linecap="round"/>`+hl(20,36,3,1.2,0,.4)),
 '🚨':()=>IA(sh(32,18,59)+`<rect x="14" y="44" width="36" height="10" rx="4" fill="#8A84A8"/><path d="M18 45 Q18 22 32 22 Q46 22 46 45Z" fill="#FF6A5A"/><path d="M24 40 Q24 28 32 27" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`+
  `<path d="M32 8 V15 M15 14 L19.4 19 M49 14 L44.6 19 M8 30 H13 M51 30 H56" stroke="#FFD04A" stroke-width="3" stroke-linecap="round"/>`),
 '🚓':()=>IA(D(lg('c',C.white))+sh(32,26,58)+`<path d="M6 44 Q6 36 14 35 L20 26 Q22 24 26 24 H40 Q43 24 45 26 L51 35 Q58 36 58 44 V48 H6Z" fill="url(#c)"/><path d="M6 40 H58 V45 H6Z" fill="#5A72D0"/>`+
  `<path d="M22 34 L25.6 27.6 H31 V34Z M34 34 V27.6 H39 L43 34Z" fill="#BFE4FF"/><rect x="27" y="19" width="10" height="5" rx="2" fill="#FF6A5A"/><rect x="32" y="19" width="5" height="5" rx="2" fill="#5A9AE8"/><circle cx="18" cy="49" r="5.4" fill="#4A4560"/><circle cx="46" cy="49" r="5.4" fill="#4A4560"/><circle cx="18" cy="49" r="2" fill="#D2D2E2"/><circle cx="46" cy="49" r="2" fill="#D2D2E2"/>`),
 '🪖':()=>IA(D(lg('h',S3('#C8DCA0','#9AB870','#76944E')))+sh(32,22,58)+`<path d="M10 42 Q10 16 32 15 Q54 16 54 42Z" fill="url(#h)"/><path d="M6 42 Q32 37 58 42 Q58 47 32 47 Q6 47 6 42Z" fill="#76944E"/>`+hl(22,24,5,2.6,-30,.4)+`<path d="M20 34 Q32 30 44 34" stroke="#C8DCA0" stroke-width="1.6" fill="none" opacity=".7"/>`),
 '⛈️':()=>IA(D(lg('g',C.gray))+`<path d="M12 34 Q8 34 8 28 Q8 21 15 21 Q16 12 26 12 Q33 12 36 18 Q40 14 46 16 Q54 18 53 26 Q58 27 58 31 Q58 34 54 34Z" fill="url(#g)"/>`+
  `<path d="M30 34 L24 46 H31 L27 58 L40 42 H33 L37 34Z" fill="#FFD04A"/><path d="M16 40 l-2 6 M46 40 l-2 6 M52 44 l-2 6" stroke="#8CC8FF" stroke-width="2.4" stroke-linecap="round"/>`),
 '🌩️':()=>IA(D(lg('g',C.gray))+`<path d="M12 34 Q8 34 8 28 Q8 21 15 21 Q16 12 26 12 Q33 12 36 18 Q40 14 46 16 Q54 18 53 26 Q58 27 58 31 Q58 34 54 34Z" fill="url(#g)"/>`+`<path d="M32 34 L25 47 H32 L28 60 L42 42 H35 L39 34Z" fill="#FFD04A"/>`),
 '🌎':()=>IA(D(rg('o',C.blue,.4,.35,.8))+sh(32,18,60)+`<circle cx="32" cy="31" r="22" fill="url(#o)"/><path d="M18 18 Q24 14 28 18 Q30 24 25 27 Q28 33 26 38 Q22 36 21 30 Q15 26 18 18Z M34 30 Q40 28 42 34 Q40 42 36 48 Q32 44 34 38 Q31 34 34 30Z M42 14 Q47 15 49 20 Q45 20 42 14Z" fill="#8FE08A"/>`+hl(24,18,6,3)),
 '🤿':()=>IA(sh(32,22,58)+`<rect x="8" y="22" width="40" height="22" rx="10" fill="#5CCFD0"/><rect x="12" y="25.6" width="15" height="14.6" rx="6" fill="#DDF4FF"/><rect x="29" y="25.6" width="15" height="14.6" rx="6" fill="#DDF4FF"/><path d="M14 28 l4 -1 M31 28 l4 -1" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>`+
  `<path d="M50 50 V14 Q50 8 55 8" stroke="#FFB054" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M50 44 Q50 50 44 50" stroke="#FFB054" stroke-width="4.4" fill="none" stroke-linecap="round"/>`),
 '💞':()=>IA(sh(32,16,59)+`<path d="${heart(24,36,12)}" fill="#F2508A"/><path d="${heart(43,21,9)}" fill="#E0306A"/>`+hl(19,31,2.6,1.6)+hl(39.4,17.6,2,1.2)+`<path d="M11 22 q-4 6 2 10 M55 40 q4 6 -2 10" stroke="#F27AA6" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)};
// 人物：原本半身像的（家人、動作）改成圓潤全身；一家人、兩個人用幾個小人站在一起
const renId=(svg,suf)=>String(svg).replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g,'').replace(/(id="|url\(#)([tkhp])(?=["\)])/g,(m,a,i)=>a+i+suf);
const grp=list=>IA(list.map(([o,x,y,k],i)=>`<g transform="translate(${x} ${y}) scale(${k})">${renId(personFB(o),'_'+i)}</g>`).join(''));
const PEOPLE5={
 '👨':()=>personFB({adult:1,top:'blue',short2:1,hair:'black',pants:'#4A5A8A',collar:1,face:MUS,mouth:MUSM}),
 '👩':()=>personFB({adult:1,top:'pink',long:1,skirt:1,shoe:'#EB7FAE',mouth:LIPS}),
 '👦':()=>personFB({top:'blue',short2:1,shorts:1,pants:'#5A72D0'}),
 '🧒':()=>personFB({top:'yellow',shorts:1,pants:'#5A9AE8'}),
 '🧑':()=>personFB({adult:1,top:'mint',pants:'#6A78B8',collar:1}),
 '👴':()=>personFB({adult:1,top:'brown',hair:'grey',short2:1,glasses:1,pants:'#7A6A8A',collar:1,face:MUS.replace('#5A4A5E','#D8D2E4'),mouth:MUSM,propA:`<path d="M47.6 58.6 V41.6 Q47.6 37.8 50.6 37.8" stroke="#9A6A40" stroke-width="2.2" fill="none" stroke-linecap="round"/>`}),
 '👵':()=>personFB({adult:1,top:'purple',hair:'grey',bun:1,glasses:1,skirt:1,shoe:'#8E70D8'}),
 '👸':()=>personFB({top:'pink',long:1,hair:'gold',skirt:1,shoe:'#EB7FAE',hat:`<path d="M25 11 L26 4.6 L29 8 L32 3.6 L35 8 L38 4.6 L39 11Z" fill="#FFD04A"/><circle cx="32" cy="7.6" r="1.2" fill="#FF8FB8"/>`}),
 '👩‍🦰':()=>personFB({adult:1,top:'teal',long:1,hair:'red',skirt:1,mouth:LIPS}),
 '🧑‍💼':()=>personFB({adult:1,top:'navy',pants:'#3E52A8',outfit:`<path d="M30.6 33.4 L32 36 L33.4 33.4Z M31 36 L32 44 L33 36Z" fill="#FF7A6E"/>`,prop:`<rect x="43" y="44" width="10" height="8" rx="1.6" fill="#9A6A40"/><path d="M46 44 V42.4 H50 V44" stroke="#7A5236" stroke-width="1.2" fill="none"/>`}),
 '💇':()=>personFB({top:'white',outfit:`<path d="M20.6 32 Q32 28 43.4 32 L44 46 Q32 50 20 46Z" fill="#B8E4FF" opacity=".9"/>`,prop:`<g transform="rotate(-30 48 14)"><circle cx="45" cy="18" r="2.4" fill="none" stroke="#8A84A8" stroke-width="1.4"/><circle cx="51" cy="18" r="2.4" fill="none" stroke="#8A84A8" stroke-width="1.4"/><path d="M46 16 L52 6 M50 16 L46 6" stroke="#C8CCDC" stroke-width="1.6" stroke-linecap="round"/></g>`}),
 '🦸':()=>personFB({top:'red',pose:'up',behind:`<path d="M24 30 Q14 50 20 56 L44 56 Q50 50 40 30Z" fill="#5A72D0"/>`,outfit:`<path d="${star(32,40,3.4)}" fill="#FFE066"/>`,pants:'#5A72D0',hat:`<path d="M22.6 18.6 Q32 15.6 41.4 18.6 L41 22 Q32 20 23 22Z" fill="#5A72D0" opacity=".9"/>`}),
 '🤹':()=>personFB({top:'orange',pose:'up',pants:'#8E70D8',prop:`<circle cx="15" cy="6" r="3.4" fill="#FF7A6E"/><circle cx="32" cy="2.6" r="2.6" fill="#8FE08A"/><circle cx="49" cy="6" r="3.4" fill="#5A9AE8"/>`}),
 '🤾':()=>personFB({top:'teal',pose:'raise',pants:'#5A72D0',prop:`<circle cx="51" cy="18" r="4.6" fill="#FFB054"/><path d="M47 17 Q51 20 55 17" stroke="#F08A2E" stroke-width="1" fill="none"/>`}),
 '🙅':()=>personFB({top:'pink',long:1,pose:'x',skirt:1,mouth:ln('M30 25 H34',EY,1.3)}),
 '🙆':()=>personFB({top:'green',long:1,pose:'circle',skirt:1,mouth:`<path d="M29.6 24 Q32 27.6 34.4 24Z" fill="#7A3A4A"/>`}),
 '🙋':()=>personFB({top:'yellow',pony:1,pose:'raise',skirt:1,mouth:`<path d="M29.6 24 Q32 27.6 34.4 24Z" fill="#7A3A4A"/>`}),
 '🙋‍♂️':()=>personFB({top:'blue',short2:1,pose:'raise',pants:'#5A72D0',mouth:`<path d="M29.6 24 Q32 27.6 34.4 24Z" fill="#7A3A4A"/>`}),
 '🙌':()=>personFB({top:'orange',pose:'up',pants:'#5A72D0',mouth:`<path d="M29.6 24 Q32 27.6 34.4 24Z" fill="#7A3A4A"/>`,prop:`<path d="M12 6 l2 3 M52 6 l-2 3 M10 12 h3 M54 12 h-3" stroke="#FFD04A" stroke-width="1.6" stroke-linecap="round"/>`}),
 '🤷':()=>personFB({top:'purple',pose:'shrug',pants:'#6A78B8',mouth:ln('M30 25 Q32 24 34 25.4',EY,1.2)}),
 '🙏':()=>personFB({top:'teal',long:1,pose:'pray',skirt:1,mouth:ln('M30 24.4 Q32 26 34 24.4',EY,1.2)}),
 '🙈':()=>personFB({top:'green',pose:'eyes',pants:'#5A9AE8'}),
 '👪':()=>grp([[{adult:1,top:'blue',short2:1,hair:'black',pants:'#4A5A8A',collar:1,face:MUS,mouth:MUSM},-4.6,3.4,.8],[{adult:1,top:'pink',long:1,skirt:1,mouth:LIPS},20,3.4,.8],[{top:'yellow',twin:1,skirt:1},12.2,23.4,.62]]),
 '👨‍👩‍👧':()=>grp([[{adult:1,top:'blue',short2:1,hair:'black',pants:'#4A5A8A',collar:1,face:MUS,mouth:MUSM},-4.6,3.4,.8],[{adult:1,top:'pink',long:1,skirt:1,mouth:LIPS},20,3.4,.8],[{top:'yellow',twin:1,skirt:1},12.2,23.4,.62]]),
 '👫':()=>grp([[{top:'blue',short2:1,pants:'#5A72D0'},-4,8,.72],[{top:'pink',twin:1,skirt:1},21,8,.72]]),
 '🫂':()=>{const g=grp([[{top:'pink',long:1,skirt:1,pose:'down'},-6,6,.74],[{top:'blue',short2:1,pants:'#5A72D0',pose:'down'},22,6,.74]]);return g.replace(/<\/svg>\s*$/,`<path d="M20 36 Q32 31 42 36" stroke="#8CC8FF" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M44 37 Q32 32 22 37" stroke="#FF9FC8" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="${heart(32,8,4)}" fill="#FF8FB8"/></svg>`)},
 '🤺':()=>personFB({top:'white',pose:'raise',pants:'#D2D2E2',shoe:'#A8A8C0',hat:`<rect x="23" y="14" width="18" height="12" rx="5" fill="#5A5478" opacity=".85"/><path d="M25 17 H39 M25 20 H39 M25 23 H39" stroke="#8A84A8" stroke-width=".8"/>`,prop:`<path d="M49 24 L58 6" stroke="#C8CCDC" stroke-width="1.6" stroke-linecap="round"/><circle cx="48.6" cy="25" r="2" fill="#FFD04A"/>`}),
 '🧍':()=>personFB({top:'orange',short2:1,shorts:1,pants:'#5A72D0'}),
 '🚶':()=>personFB({top:'green',pose:'walk',pants:'#5A72D0',behind:`<path d="M9.6 38 h6 M7.6 44 h7 M10.6 50 h5" stroke="#CFC8EC" stroke-width="2" stroke-linecap="round"/>`}),
 '👅':()=>personFB({top:'yellow',twin:1,skirt:1,mouth:`<path d="M29.4 24 Q32 25.8 34.6 24" stroke="${EY}" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M30.2 24.7 Q30 29.6 32 29.6 Q34 29.6 33.8 24.7 Q32 25.6 30.2 24.7Z" fill="#FF7A8E"/><path d="M32 25.6 V28" stroke="#E8566E" stroke-width=".8" stroke-linecap="round"/>`}),
 '👨‍👧':()=>grp([[{adult:1,top:'blue',short2:1,hair:'black',pants:'#4A5A8A',collar:1,face:MUS,mouth:MUSM},-4,2.4,.84],[{top:'pink',twin:1,skirt:1},23.4,21.6,.64]])};
// 猴子摀耳朵、摀嘴巴（🙉 🙊）：全身，手舉起來
const MKARMS='<path d="M20 40 Q14 46 18 52" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M44 40 Q50 46 46 52" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="18.4" cy="52.6" r="3" fill="url(#k)"/><circle cx="45.6" cy="52.6" r="3" fill="url(#k)"/>';
const monkeyV=w=>()=>{const h=w==='ears'?`<path d="M21 40 Q12 34 15.4 23" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M43 40 Q52 34 48.6 23" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="15.6" cy="22" r="4.6" fill="#E6B088" stroke="#C88A5C" stroke-width=".9"/><circle cx="48.4" cy="22" r="4.6" fill="#E6B088" stroke="#C88A5C" stroke-width=".9"/>`
  :`<path d="M21 40 Q20 34 28.6 30" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M43 40 Q44 34 35.4 30" stroke="#B07E50" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="29" cy="29.8" r="4" fill="#E6B088" stroke="#C88A5C" stroke-width=".9"/><circle cx="35" cy="29.8" r="4" fill="#E6B088" stroke="#C88A5C" stroke-width=".9"/><path d="M29 27.6 v3.4 M35 27.6 v3.4" stroke="#C88A5C" stroke-width=".7" stroke-linecap="round" opacity=".8"/>`;
 return monkeyFB().replace(MKARMS,'').replace(/<\/svg>\s*$/,h+'</svg>')};
const SQ5=()=>beast({c:S3('#F6D2AC','#D89A62','#B87A48'),belly:'#FFF2E0',foot:'#B87A48',
 back:`<path d="M44 54 Q60 52 58 34 Q57 22 46 24 Q52 30 50 38 Q48 46 42 48Z" fill="#D89A62"/><path d="M52 28 Q56 32 55 40" stroke="#F2C08A" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
 earsB:`<path d="M21 17 L20 7 L27 12.6Z M43 17 L44 7 L37 12.6Z" fill="#D89A62"/><path d="M20 7 l-1 -2.6 M44 7 l1 -2.6" stroke="#B87A48" stroke-width="1.6" stroke-linecap="round"/>`,
 mz:`<ellipse cx="32" cy="29.6" rx="5.6" ry="4" fill="#FFF2E0"/><ellipse cx="32" cy="28" rx="1.6" ry="1.2" fill="#7A4A2A"/>`+ln('M32 29.2 V30.4 M32 30.4 Q30.6 31.6 29.6 30.8 M32 30.4 Q33.4 31.6 34.4 30.8',EY,.8),
 x:`<ellipse cx="32" cy="44" rx="3" ry="2.6" fill="#9A5A2A"/><path d="M30 42.6 q2 -2 4 0" stroke="#5CBF6A" stroke-width="1" fill="none"/>`});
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
// 12/16 收尾：只露頭的動物改全身（豬、老鼠、老虎用上一輪畫的全身）；剩下的 emoji 一起登記
Object.keys(AN5).forEach(k=>force(k,AN5[k]));force('🐷',ART['🐖']);force('🐭',ART['🐀']);force('🐯',ART['🐅']);
Object.keys(MORE5).forEach(k=>force(k,MORE5[k]));Object.keys(PEOPLE5).forEach(k=>force(k,PEOPLE5[k]));force('🙉',monkeyV('ears'));force('🙊',monkeyV('mouth'));force('🐿️',SQ5);
// 寫在文字裡的 emoji（🏅 獎狀按鈕、💞 一起玩、選小朋友的 👧👦…）：換成圖，手機上看不到系統 emoji
// 名單、按鈕裡的小圖（約 30px）：頭大一點的全身小孩，女生雙辮子＋蝴蝶結、男生短髮
const chibi=g=>{const hc=HAIRX.brown;let s=D(lg('t',g?C.pink:C.blue),lg('k',C.skin),lg('h',[[0,hc[0]],[1,hc[1]]]))+sh(32,13,61.4);
 s+=`<rect x="26.6" y="47" width="4.6" height="10" rx="2.3" fill="url(#k)"/><rect x="32.8" y="47" width="4.6" height="10" rx="2.3" fill="url(#k)"/>`+(g?'':`<rect x="25.8" y="46" width="6" height="5.6" rx="2" fill="#4A62C0"/><rect x="32.2" y="46" width="6" height="5.6" rx="2" fill="#4A62C0"/>`);
 s+=`<ellipse cx="28.4" cy="58.4" rx="4" ry="2.3" fill="${g?'#EB7FAE':'#6A5A8A'}"/><ellipse cx="35.6" cy="58.4" rx="4" ry="2.3" fill="${g?'#EB7FAE':'#6A5A8A'}"/>`;
 s+=g?`<path d="M25.4 35.4 Q32 33.6 38.6 35.4 L43.4 51 Q32 54.6 20.6 51Z" fill="url(#t)"/>`:`<path d="M23.4 35.6 Q32 33.4 40.6 35.6 L41.6 48.4 Q32 50.4 22.4 48.4Z" fill="url(#t)"/>`;
 s+=`<path d="M25 37 Q21 41 20.4 46" stroke="url(#t)" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M39 37 Q43 41 43.6 46" stroke="url(#t)" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="20.4" cy="46.6" r="2.6" fill="url(#k)"/><circle cx="43.6" cy="46.6" r="2.6" fill="url(#k)"/>`;
 if(g)s+=[15.4,48.6].map(x=>`<circle cx="${x}" cy="27" r="3.6" fill="url(#h)"/><circle cx="${x}" cy="32.6" r="3.3" fill="url(#h)"/><circle cx="${x}" cy="37.8" r="3" fill="url(#h)"/><path d="M${x-4} 40.4 Q${x} 43.4 ${x+4} 40.4 Q${x} 44.6 ${x-4} 40.4Z M${x-4.6} 39.2 L${x} 42 L${x-4.6} 44.8Z M${x+4.6} 39.2 L${x} 42 L${x+4.6} 44.8Z" fill="#F2508A"/>`).join('');
 s+=`<circle cx="32" cy="21.6" r="14.6" fill="url(#k)"/>`;
 s+=g?`<path d="M17.4 23.4 Q16.4 6.4 32 6.4 Q47.6 6.4 46.6 23.4 Q44.4 14 38.4 13.2 Q32.6 17.6 26.4 13.8 Q19.6 15.4 17.4 23.4Z" fill="url(#h)"/><path d="M36 8.4 Q42.6 2 46 7.4 Q42.6 11.4 37 10.4Z M36 8.4 Q35 1.6 30.4 4.4 Q31 9.4 37 10.4Z" fill="#F2508A"/><circle cx="36.6" cy="9.4" r="2" fill="#D8306A"/>`
  :`<path d="M17.6 22.4 Q16.6 5.6 32 5.6 Q47.4 5.6 46.4 22.4 Q45 12.6 39.4 11.8 Q34 15.8 28.4 12 Q21 12.6 17.6 22.4Z" fill="url(#h)"/><path d="M30 6.4 Q32 1.8 36 3.4 Q33 4.4 33.6 6.6Z" fill="url(#h)"/>`;
 s+=dot(26.2,23.4,2.2)+dot(37.8,23.4,2.2)+blush(22,28,2.4,1.5)+blush(42,28,2.4,1.5)+ln('M29.4 28.6 Q32 31 34.6 28.6',EY,1.4)+hl(25,12.4,3.6,1.8,-20,.45);return IA(s)};
const TXI={'👧':()=>chibi(1),'👦':()=>chibi(0),'💞':()=>IA(`<path d="${heart(23.6,40.6,20.4)}" fill="#F2457F"/><path d="${heart(46.4,19,13.4)}" fill="#D62A68"/>`+hl(14.6,31.4,4,2.4,-30,.6)+hl(41.4,12.6,2.8,1.6,-30,.6))};
const TXE=['🏅','💞','👧','👦','🎁','⭐','🌟','✨','🔒','🎉','💎'];const TXRE=new RegExp('('+TXE.join('|')+')\uFE0F?','g');
const swapTxt=root=>{try{if(!root||!root.querySelectorAll)return;const els=[root,...root.querySelectorAll('#wcert,.ph30fr .lb,.pfn,.b31txe')];
 els.forEach(el=>{if(!el.matches||!el.matches('#wcert,.ph30fr .lb,.pfn,.b31txe'))return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const L=[];let n;while(n=w.nextNode()){TXRE.lastIndex=0;if(TXRE.test(n.nodeValue)&&!n.parentElement.closest('svg'))L.push(n)}
  L.forEach(t=>{const fr=document.createDocumentFragment();t.nodeValue.split(TXRE).forEach((part,i)=>{if(!part)return;if(i%2){const sp=document.createElement('span');sp.className='b31ie';sp.setAttribute('aria-hidden','true');sp.className='b31ie b31ie_'+(part==='💞'?'h':part==='👧'?'g':part==='👦'?'b':'o');sp.innerHTML=TXI[part]?uniq0(TXI[part]()):(ICONART[part]||part);fr.appendChild(sp)}else fr.appendChild(document.createTextNode(part))});t.replaceWith(fr)})})}catch(e){console.log('b31 txe',e)}};
try{const st=document.createElement('style');st.id='b31ie';st.textContent='.b31ie{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.28em;margin:0 .12em}.b31ie svg{width:100%;height:100%;display:block}.pfn .b31ie{width:32px;height:32px;vertical-align:middle;margin:-4px 4px -4px 0}.ph30fr .lb .b31ie{width:30px;height:30px;margin:0 4px 0 0;flex:none}.ph30fr .lb{display:inline-flex;align-items:center;white-space:nowrap}';document.head.appendChild(st);
 let q=null;new MutationObserver(ms=>{for(const m of ms)for(const nd of m.addedNodes){if(nd.nodeType!==1)continue;if(nd.matches('#wcert,.ph30fr .lb,.pfn')||nd.querySelector('#wcert,.ph30fr .lb,.pfn')){if(!q)q=new Set();q.add(nd)}else if(nd.nodeType===1&&nd.parentElement&&nd.parentElement.closest('#wcert,.ph30fr .lb,.pfn')){if(!q)q=new Set();q.add(nd.parentElement.closest('#wcert,.ph30fr .lb,.pfn'))}}
  if(q){const Q=q;q=null;Q.forEach(swapTxt)}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){console.log('b31 txe obs',e)}
window.__b31icons={keys:Object.keys(ART),alias:Object.keys(ALIAS31),added,kept,forced,ppl:Object.keys(PPL),dots:Object.keys(DOTS),an5:Object.keys(AN5).concat(['🐷','🐭','🐯','🐿️','🙉','🙊']),people5:Object.keys(PEOPLE5),more5:Object.keys(MORE5),swapTxt,ver:'2026-12-16'};
}catch(e){console.log('n31e1 icons',e)}}).toString()+')()')})();
