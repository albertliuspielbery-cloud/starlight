// 2.9 W29 舊問題小修（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室；圖由 Claude 繪製）
// 1. 第 33 章故事小段（媽媽說湯快好了）：畫面上只有主角，補畫媽媽（圓潤全身，跟 n25h 客人同一種畫法），頭像也用媽媽。
// 2. 第 44 章保育員阿森：故事小段原本退回成一般台灣黑熊（沒有帽子、沒有制服），補 G25BODY.keeper44：黑熊圓潤全身＋卡其圓邊帽、短袖制服、綠色名牌。
// 3. 手機橫放（高度 ≤500）：小客人明信片正面圖框照 2:1 整張顯示（原本 object-fit:cover 只看到中間一塊）。
// 不改別人的檔案；全部是包一層或補 CSS，沒有 n25h／n27f 時照舊。
(function(G){try{
const N=v=>(+v).toFixed(1);let UID=0;const uid=p=>'w29'+p+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const lg=(id,a,b,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const EYE='#3A2A5C';
const eye=(x,y,r=2.3)=>`<g class="blink" style="transform-origin:${N(x)}px ${N(y)}px"><ellipse cx="${N(x)}" cy="${N(y)}" rx="${N(r)}" ry="${N(r*1.2)}" fill="${EYE}"/><circle cx="${N(x+r*.38)}" cy="${N(y-r*.45)}" r="${N(r*.42)}" fill="#fff"/></g>`;
const blush=(x,y)=>`<ellipse cx="${N(x)}" cy="${N(y)}" rx="3.2" ry="1.9" fill="#FF8FAB" opacity=".55"/>`;
// ---------- 1. 媽媽（圓潤全身，viewBox 0 0 100 100，腳底 y≈94） ----------
function momSVG(pose){const u=uid('m');const wave=pose==='wave';const SK='#FFE4D4';
 // 大人：頭小一點（約全身 1/4）、身體和腿長；低馬尾；圍裙；比主角高
 const arm=(x0,y0,x1,y1)=>`<path d="M${x0} ${y0} L${x1} ${y1}" stroke="#F48DB0" stroke-width="6" stroke-linecap="round"/><path d="M${N(x0+(x1-x0)*.45)} ${N(y0+(y1-y0)*.45)} L${x1} ${y1}" stroke="${SK}" stroke-width="4.6" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="3.2" fill="${SK}"/><circle cx="${N(x1-1)}" cy="${N(y1-1)}" r=".9" fill="#fff" opacity=".7"/>`;
 let d=`<defs>${lg(u+'d','#FFB8CF','#EC78A0')}${lg(u+'h','#8A5A3E','#5E3826')}${lg(u+'s','#FFF0E6','#FFDCC8')}${lg(u+'a','#FFFDF8','#FFEEDC')}${lg(u+'l','#FFE4D4','#F6D2BE')}</defs>`;
 d+=`<ellipse cx="50" cy="95.4" rx="15" ry="2.6" fill="#3A2A5A" opacity=".16"/>`;
 // 低馬尾（頭後面，垂到右肩後）
 d+=`<path d="M58 20 Q66 24 66 33 Q66 41 61 44 Q63 36 59 30Z" fill="url(#${u}h)"/>`;
 // 腿、鞋
 d+=`<path d="M45.4 78L45.46 90.4" stroke="url(#${u}l)" stroke-width="4.6" stroke-linecap="round"/><path d="M54.6 78L54.54 90.4" stroke="url(#${u}l)" stroke-width="4.6" stroke-linecap="round"/>
 <ellipse cx="44.4" cy="92.2" rx="4.8" ry="2.8" fill="#C95C86"/><ellipse cx="55.6" cy="92.2" rx="4.8" ry="2.8" fill="#C95C86"/><ellipse cx="43" cy="91.2" rx="1.6" ry=".8" fill="#fff" opacity=".55"/><ellipse cx="54.2" cy="91.2" rx="1.6" ry=".8" fill="#fff" opacity=".55"/>`;
 // 後面的手
 d+=arm(39,36,34,58);if(!wave)d+=arm(61,36,66,58);
 // 洋裝：上身＋長裙
 d+=`<path d="M41 32 Q50 29.6 59 32 Q62.6 34 62.4 40 L61 54 Q67 66 69 80 Q50 85 31 80 Q33 66 39 54 L37.6 40 Q37.4 34 41 32Z" fill="url(#${u}d)"/>
 <path d="M38 62 Q35.4 70 34.4 77" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".4"/><path d="M40 54 Q50 56.4 60 54" stroke="#D9628E" stroke-width="1.4" fill="none" opacity=".6"/>`;
 // 圍裙（掛脖子的帶子＋腰帶＋愛心口袋）
 d+=`<path d="M45.4 30.6 L44 39 M54.6 30.6 L56 39" stroke="#FFF7EE" stroke-width="1.6" fill="none"/>
 <path d="M43.4 39 Q50 37.6 56.6 39 L57.6 53 Q62 64 62.4 76 Q50 79.6 37.6 76 Q38 64 42.4 53Z" fill="url(#${u}a)"/>
 <path d="M38.6 53.6 Q50 56 61.4 53.6" stroke="#FFC2D6" stroke-width="2" fill="none" stroke-linecap="round"/>
 <path d="M50 68.6 C47.2 66.6 47 64 48.6 63.4 Q49.6 63 50 64.2 Q50.4 63 51.4 63.4 C53 64 52.8 66.6 50 68.6Z" fill="#FF9DBC"/>`;
 // 肩膀小泡泡袖
 d+=`<ellipse cx="39.4" cy="35" rx="4" ry="3.6" fill="#F48DB0"/><ellipse cx="60.6" cy="35" rx="4" ry="3.6" fill="#F48DB0"/><circle cx="38.4" cy="34" r="1.1" fill="#fff" opacity=".45"/>`;
 if(wave)d+=arm(61,36,70,20)+`<g opacity=".75"><path d="M74 14 Q77.6 18 76 23" stroke="#FFC24D" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>`;
 // 脖子、頭
 d+=`<rect x="47.8" y="26" width="4.4" height="5.4" rx="1.8" fill="#FFD9C4"/><ellipse cx="50" cy="17.6" rx="10.6" ry="11.2" fill="url(#${u}s)"/>`;
 // 前面的頭髮：側分瀏海，往後梳到馬尾，耳邊一點點
 d+=`<path d="M39.2 19 Q38.4 6 50 5.6 Q61.6 6 60.8 19 Q60 13.6 56.6 11.2 Q50.6 14.4 43.6 13 Q40.6 15 39.2 19Z" fill="url(#${u}h)"/>
 <path d="M39.4 17 Q38.6 22 39.8 25 Q41.2 23 41 19Z" fill="url(#${u}h)"/><path d="M60.6 17 Q61.4 22 60.2 25 Q58.8 23 59 19Z" fill="url(#${u}h)"/>
 <path d="M44 8.4 Q48 6.8 52.4 7" stroke="#B88466" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".85"/>
 <circle cx="60.4" cy="22" r="1.9" fill="#FF9DBC"/><circle cx="59.9" cy="21.5" r=".6" fill="#fff" opacity=".7"/>`;
 // 臉（大人：眼睛小一點、位置低一點）
 d+=eye(45.8,19.4,1.7)+eye(54.2,19.4,1.7)+`<ellipse cx="42.6" cy="22.8" rx="2.2" ry="1.3" fill="#FF8FAB" opacity=".55"/><ellipse cx="57.4" cy="22.8" rx="2.2" ry="1.3" fill="#FF8FAB" opacity=".55"/><path d="M48.2 23.8 Q50 25.2 51.8 23.8" stroke="#C0587A" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
 return `<svg viewBox="0 0 100 100" aria-hidden="true" class="g25body w29mom">${d}</svg>`}
function momHead(){const s=momSVG('stand');return s.replace('viewBox="0 0 100 100"','viewBox="34 3 32 32"')}
// ---------- 2. 黑熊保育員阿森（圓潤全身） ----------
function keeperSVG(pose){const GB=G.G25BODY&&G.G25BODY.blackbear;if(typeof GB!=='function')return '';let s=GB(pose==='wave'?'wave':'stand');if(!s||!/<svg/.test(s))return '';
 const u=uid('k');const k1='#D8BE84',k2='#B89A5E';
 const shirt=`<defs>${lg(u+'k','#E2CA92','#C9AA6A')}${lg(u+'h','#E4CC94','#C4A466')}</defs>
 <path d="M38 52.6 Q31 57 29.4 66 Q29 74 30.6 80 Q50 86 69.4 80 Q71 74 70.6 66 Q69 57 62 52.6 L56 54.6 L50 66 L44 54.6Z" fill="url(#${u}k)"/>
 <path d="M44 54.6 L50 66 L56 54.6 Q50 57 44 54.6Z" fill="#FFF3DA"/>
 <path d="M44 54.6 L47.4 63 M56 54.6 L52.6 63" stroke="${k2}" stroke-width="1" fill="none" stroke-linecap="round"/>
 <rect x="35.6" y="63" width="7.4" height="6.4" rx="1.6" fill="${k2}" opacity=".55"/><rect x="57" y="63" width="7.4" height="6.4" rx="1.6" fill="${k2}" opacity=".55"/>
 <path d="M30.6 77.6 Q50 83 69.4 77.6" stroke="#8A6A3A" stroke-width="2.4" fill="none"/>
 <circle cx="33.6" cy="56.6" r="5.4" fill="url(#${u}k)"/><circle cx="66.4" cy="56.6" r="5.4" fill="url(#${u}k)"/>
 <path d="M45.4 56 L48.4 70 M54.6 56 L51.6 70" stroke="#3EA05A" stroke-width="1.3"/><rect x="45.6" y="69" width="8.8" height="9" rx="1.8" fill="#FFFFFF"/><path d="M50 71.6 Q47 74.6 50 76.8 Q53 74.6 50 71.6Z" fill="#5AB86A"/>
 <path d="M33 64 Q32 70 33 75" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".35"/>`;
 // 圓邊帽：戴在頭頂、兩隻耳朵中間（黑熊頭中心約 (50,34)）
 const hat=`<path d="M36.6 15.4 Q37 4.6 50 4 Q63 4.6 63.4 15.4Z" fill="url(#${u}h)"/><path d="M27 15.6 Q50 9.6 73 15.6 Q74 19.6 50 19.4 Q26 19.6 27 15.6Z" fill="${k2}"/>
 <path d="M36.8 12.6 Q50 9.6 63.2 12.6" stroke="#8A6A3A" stroke-width="2.2" fill="none"/><path d="M41 7.6 Q45 5.6 50 5.4" stroke="#F6E8C4" stroke-width="1.5" fill="none" stroke-linecap="round"/>
 <path d="M59 10.4 Q62 7 64.6 9.4 Q63 12 59 10.4Z" fill="#5AB86A"/>`;
 // 制服蓋在身體上、頭的下面；帽子在最上面
 if(s.includes('<g class="g25head"'))s=s.replace('<g class="g25head"',shirt+'<g class="g25head"');else s=s.replace(/<\/svg>\s*$/,shirt+'</svg>');
 return s.replace(/<\/svg>\s*$/,hat+'</svg>')}
G.W29ART={momSVG,momHead,keeperSVG};
function regBodies(){try{const B=G.G25BODY;if(!B)return false;if(!B.keeper44)B.keeper44=function(p){try{return keeperSVG(p)}catch(e){return ''}};if(!B.mom29)B.mom29=function(p){try{return momSVG(p)}catch(e){return ''}};return true}catch(e){return false}}
regBodies();
// ---------- 第 33 章故事小段：補媽媽 ----------
const C33=32;   // ST27.NEW 的章是 0 起算
function addMom(list){try{const T=G.ST27&&G.ST27.NEW&&G.ST27.NEW[C33];if(!T||!list)return list;
 list.forEach(p=>{if(!p||typeof p.t!=='string'||!p.scene||T.indexOf(p.t)<0)return;const a=p.scene.querySelector&&p.scene.querySelector('.actors');if(!a||a.querySelector('.st27fr'))return;
  const sp=document.createElement('span');sp.className='bob st27fr w29momfr';sp.innerHTML=momSVG('stand').replace('viewBox="0 0 100 100"','viewBox="24 0 52 100"');a.appendChild(sp)})}catch(e){console.log('w29 mom',e)}return list}
let tries=0;
function hook(){const ST26=G.ST26;if(!ST26||!ST26.__s27){if(tries++<40)setTimeout(hook,50);return}if(ST26.__w29)return;ST26.__w29=1;regBodies();
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 if(_plan)ST26.plan=function(r){const q=_plan.apply(this,arguments);try{if(q&&q.c===C33)(q.segs||[]).forEach(s=>addMom(s.pages))}catch(e){}return q};
 if(_list)ST26.list=function(mode,c){const o=_list.apply(this,arguments);try{if(o&&o.list&&c===C33)addMom(o.list)}catch(e){}return o};
 ST26.avatar=function(t){try{if(/^媽媽說：/.test(String(t||'')))return {h:momHead(),n:'媽媽'}}catch(e){}return _av?_av.apply(this,arguments):null}}
setTimeout(hook,0);
// ---------- 3. 手機橫放：明信片正面整張看得到 ----------
try{const css=document.createElement('style');css.id='w29fix';css.textContent=`
@media (max-height:500px) and (min-aspect-ratio:1/1){
 .v25s .v25pnl>.v25pc.front{aspect-ratio:auto;width:min(calc(min(57vh,222px)*2 + 200px),calc(100vw - 190px));max-width:calc(100vw - 190px);height:min(57vh,222px);max-height:none;grid-template-columns:calc(min(57vh,222px)*2) minmax(160px,210px)}
 .v25s .v25pnl>.v25pc.front .v25pci img{object-fit:contain}
 .v25s .v25pnl>.v25pc.front .v25pct{padding:8px 10px 6px;gap:3px;overflow:hidden}
 .v25s .v25pnl>.v25pc.front .v25pct p{font-size:16px;line-height:1.35}
 .v25s .v25pnl>.v25pc.front .v25pct .v25sig{font-size:16px!important}
}
.scene .actors>.st27fr.w29momfr{height:138%!important}
.scene .actors>.w29momfr>svg{height:100%;width:auto}
`;document.head.appendChild(css)}catch(e){}
}catch(e){console.log('n29f_fix',e)}})(window);

// ---------- 4. 答案卡圖示補畫（2.9）：題庫裡還是手機 emoji 的答案卡（清單 qa/v29/w29/emo_missing.json），照 n26h／n27h 做法登記進 ICONART ----------
// 64×64、平塗加柔和漸層、白色亮點、沒有黑色描邊、圓潤可愛；已經有的鍵不蓋掉；FE0F 兩種寫法都登記；每次讀都換一組唯一的漸層 id。
// 不畫真實品牌、標誌；醫生、救護不用十字；數字鍵帽用同一款樣式。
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
const ART={};
// ===== 臉 =====
ART['😃']=()=>face({e:'big',m:'grin'});
ART['😐']=()=>face({e:'dot',m:'flat',nb:1});
ART['😉']=()=>face({e:'wink',m:'smile',x:`<path d="${star(50,14,4)}" fill="#FFD04A"/>`});
ART['😟']=()=>face({e:'worried',m:'frown'});
ART['😛']=()=>face({e:'dot',m:'tongue'});
ART['😂']=()=>face({e:'happy',m:'grin',x:`<path d="M15 31 Q11 38 14 41 Q17 41 17 37Z" fill="#8CD0FF"/><path d="M49 31 Q53 38 50 41 Q47 41 47 37Z" fill="#8CD0FF"/>`});
ART['😶']=()=>face({e:'dot',m:'none'});
ART['🫥']=()=>IA(D(rg('f',C.yellow))+sh(32,20,60)+`<circle cx="32" cy="33" r="23" fill="url(#f)" opacity=".35"/><circle cx="32" cy="33" r="22" fill="none" stroke="#F2BE2E" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round"/>`+dot(24,30)+dot(40,30)+ln('M26 43 H38',EY,2,.6));
ART['😣']=()=>face({e:'tight',m:'wavy'});
ART['😖']=()=>face({e:'x',m:'wavy'});
ART['😮‍💨']=()=>face({e:'closed',m:'blow',x:`<path d="M38 44 Q46 42 50 45 Q54 48 58 45" stroke="#CFE6FF" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M40 48 Q47 47 52 50" stroke="#CFE6FF" stroke-width="2.4" fill="none" stroke-linecap="round"/>`});
ART['🥶']=()=>face({c:'blue',e:'worried',m:'teeth',x:`<path d="M18 13 L20 19 L22 13Z M27 10 L29 17 L31 10Z M36 10 L38 16 L40 10Z" fill="#fff" opacity=".85"/>`});
ART['🥵']=()=>face({c:'red',e:'closed',m:'tongue',x:`<path d="M50 20 Q54 27 51 30 Q48 30 48 26Z" fill="#8CD0FF"/><path d="M14 22 Q11 27 13.6 29 Q16 29 16 26Z" fill="#8CD0FF"/>`});
ART['🤑']=()=>face({e:'coin',m:'grin'});
ART['🤪']=()=>face({e:'zany',m:'tongue'});
ART['🤧']=()=>face({e:'closed',m:'none',x:`<path d="M30 40 Q36 36 46 38 Q50 44 44 50 Q36 52 31 47Z" fill="#fff"/><path d="M34 42 Q40 40 44 42" stroke="#DDE6F6" stroke-width="1.4" fill="none"/>`});
ART['🤡']=()=>face({c:'white',e:'dot',m:'grin',nb:1,back:`<circle cx="11" cy="26" r="7" fill="#FF9FC8"/><circle cx="53" cy="26" r="7" fill="#8CC8FF"/>`,x:`<circle cx="32" cy="36" r="4" fill="#FF7A6E"/><circle cx="30.8" cy="34.8" r="1.2" fill="#fff"/>`+blush(18,39,3.6,2.6)+blush(46,39,3.6,2.6)});
ART['🤠']=()=>face({e:'dot',m:'smile',x:`<path d="M6 17 Q32 23 58 17 Q56 23 32 23 Q8 23 6 17Z" fill="#C8925E"/><path d="M18 18 Q18 4 32 5 Q46 4 46 18Z" fill="#B07A48"/><path d="M18.6 15 Q32 18 45.4 15" stroke="#FFB054" stroke-width="2.4" fill="none"/>`});
ART['🙊']=()=>IA(D(rg('m',C.brown),lg('k',C.skin))+sh(32,20,60)+`<circle cx="10" cy="30" r="7" fill="#C8925E"/><circle cx="54" cy="30" r="7" fill="#C8925E"/><circle cx="32" cy="32" r="22" fill="url(#m)"/><path d="M14 34 Q14 20 24 21 Q32 24 40 21 Q50 20 50 34 Q50 52 32 52 Q14 52 14 34Z" fill="url(#k)"/>`+dot(25,30)+dot(39,30)+`<path d="M20 40 Q32 34 44 40 Q44 48 32 50 Q20 48 20 40Z" fill="#C8925E"/>`+hl(23,40,3,1.6,-10,.4));
ART['👾']=()=>IA(D(lg('g',C.purple))+sh(32,20,59)+`<path d="M14 30 Q14 14 32 14 Q50 14 50 30 V48 L45 43 L40 48 L35 43 L32 46 L29 43 L24 48 L19 43 L14 48Z" fill="url(#g)"/><path d="M18 18 L12 9 M46 18 L52 9" stroke="#B89AF0" stroke-width="3.4" stroke-linecap="round"/><circle cx="12" cy="9" r="3" fill="#FF9FC8"/><circle cx="52" cy="9" r="3" fill="#FF9FC8"/>`+dot(25,29,3)+dot(39,29,3)+ln('M28 37 Q32 40 36 37')+hl(21,20,4,2));
ART['🐻‍❄️']=()=>IA(D(rg('w',C.white,.4,.3,.8))+sh(32,20,60)+`<circle cx="15" cy="16" r="7" fill="#F2F0FA"/><circle cx="49" cy="16" r="7" fill="#F2F0FA"/><circle cx="15" cy="16" r="3.4" fill="#E2DCEE"/><circle cx="49" cy="16" r="3.4" fill="#E2DCEE"/><circle cx="32" cy="34" r="22" fill="url(#w)"/><ellipse cx="32" cy="42" rx="9" ry="7" fill="#fff"/><ellipse cx="32" cy="38.6" rx="3.6" ry="2.6" fill="#3A2A5C"/>`+dot(24,31)+dot(40,31)+ln('M29 44 Q32 46.4 35 44')+blush(18,38)+blush(46,38));
// ===== 人 =====
ART['👩‍🏫']=()=>person({long:1,top:'purple',behind:`<rect x="38" y="6" width="22" height="16" rx="3" fill="#5CBF6A"/><path d="M42 12 H54 M42 16 H50" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,prop:`<path d="M48 50 L58 26" stroke="#C8925E" stroke-width="2.4" stroke-linecap="round"/>`});
ART['🧑‍🍳']=()=>person({top:'white',hat:`<path d="M20 16 Q16 6 24 6 Q26 1 32 2 Q38 1 40 6 Q48 6 44 16Z" fill="#fff"/><rect x="20" y="13" width="24" height="5" rx="2" fill="#F0ECFA"/>`,outfit:`<circle cx="32" cy="48" r="1.6" fill="#B89AF0"/><circle cx="32" cy="54" r="1.6" fill="#B89AF0"/>`});
ART['👩‍🍳']=()=>person({long:1,top:'white',hat:`<path d="M20 16 Q16 6 24 6 Q26 1 32 2 Q38 1 40 6 Q48 6 44 16Z" fill="#fff"/><rect x="20" y="13" width="24" height="5" rx="2" fill="#F0ECFA"/>`,outfit:`<path d="M24 46 H40 V60 H24Z" fill="#FFB8CF" opacity=".8"/>`});
ART['🧑‍🔧']=()=>person({top:'navy',hat:`<path d="M18 19 Q18 8 32 8 Q46 8 46 19Z" fill="#FFB054"/><path d="M42 18 Q50 18 52 20 H42Z" fill="#F08A2E"/>`,prop:`<g transform="rotate(-35 50 46)"><rect x="47.6" y="38" width="4.8" height="18" rx="2.4" fill="#C8CCDC"/><path d="M44 36 Q44 30 50 30 Q56 30 56 36 L53 38 H47Z" fill="#C8CCDC"/><rect x="48.6" y="31" width="2.8" height="5" fill="#fff"/></g>`});
ART['🧑‍🚒']=()=>person({top:'red',outfit:`<path d="M17 52 H47" stroke="#FFE066" stroke-width="3"/>`,hat:`<path d="M15 21 Q15 6 32 6 Q49 6 49 21 Q52 22 52 24 H12 Q12 22 15 21Z" fill="#FF7A6E"/><path d="M27 9 H37 V17 H27Z" fill="#FFE066"/><path d="M${star(32,13,3).slice(1)}" fill="#F08A2E"/>`});
ART['🧑‍🌾']=()=>person({top:'green',outfit:`<path d="M24 44 V60 M40 44 V60" stroke="#5A9AE8" stroke-width="3"/>`,hat:`<ellipse cx="32" cy="16" rx="21" ry="5" fill="#F6CF7A"/><path d="M21 15 Q21 5 32 5 Q43 5 43 15Z" fill="#F2C060"/><path d="M21.4 12.6 Q32 15 42.6 12.6" stroke="#FF7A6E" stroke-width="2" fill="none"/>`,prop:`<path d="M52 60 V30" stroke="#C8925E" stroke-width="2.4" stroke-linecap="round"/><path d="M48 30 Q52 22 56 30" fill="#8FE08A"/>`});
ART['🧑‍⚕️']=()=>person({top:'white',outfit:`<path d="M24 42 Q22 52 28 54 M40 42 Q42 52 36 54" stroke="#5A9AE8" stroke-width="2" fill="none"/><circle cx="32" cy="55" r="3" fill="#8CC8FF"/>`,hat:'',hair:'black'});
ART['👩‍🚀']=()=>IA(D(lg('t',C.white),lg('k',C.skin),rg('v',S3('#E6F4FF','#A8D6FF','#6AA8E8'),.35,.3,.8))+sh(32,18,60)+`<path d="M14 60 Q14 42 32 40 Q50 42 50 60Z" fill="url(#t)"/><rect x="26" y="46" width="12" height="8" rx="2" fill="#8CC8FF"/><circle cx="32" cy="24" r="18" fill="#fff"/><circle cx="32" cy="25" r="13.6" fill="url(#k)"/><path d="M19 23 Q20 12 32 12 Q44 12 45 23 Q41 16 32 17 Q23 16 19 23Z" fill="#9A6A4A"/>`+dot(27,26,1.9)+dot(37,26,1.9)+blush(23,30,2.4,1.5)+blush(41,30,2.4,1.5)+ln('M29.4 31.4 Q32 33.6 34.6 31.4',EY,1.5)+`<circle cx="32" cy="24" r="18" fill="url(#v)" opacity=".28"/>`+hl(22,14,5,2.4,-30,.8));
ART['🦸']=()=>person({top:'blue',behind:`<path d="M16 44 Q8 54 10 62 H54 Q56 54 48 44Z" fill="#FF7A6E"/>`,outfit:`<path d="${star(32,51,5.4)}" fill="#FFE066"/>`,hat:`<path d="M19 24 Q32 28 45 24 V28 Q32 31 19 28Z" fill="#B89AF0" opacity=".9"/>`});
ART['👨‍👧']=()=>IA(D(lg('a',C.navy),lg('b',C.pink),lg('k',C.skin))+sh(32,24,60)+`<path d="M6 60 Q6 38 22 36 Q38 38 38 60Z" fill="url(#a)"/><circle cx="22" cy="22" r="12" fill="url(#k)"/><path d="M10 22 Q10 9 22 9 Q34 9 34 22 Q30 15 22 15 Q14 15 10 22Z" fill="#5A4A5E"/>`+dot(18,23,1.7)+dot(26,23,1.7)+ln('M19.6 28 Q22 30 24.4 28',EY,1.4)+`<path d="M36 60 Q36 46 47 45 Q58 46 58 60Z" fill="url(#b)"/><circle cx="47" cy="36" r="9" fill="url(#k)"/><path d="M38 37 Q37 26 47 26 Q57 26 56 37 Q53 31 47 32 Q41 31 38 37Z" fill="#9A6A4A"/><circle cx="38" cy="34" r="3" fill="#9A6A4A"/><circle cx="56" cy="34" r="3" fill="#9A6A4A"/>`+dot(44,37,1.4)+dot(50,37,1.4)+blush(41.6,40,1.8,1.1)+blush(52.4,40,1.8,1.1)+`<path d="M36 50 L34 48" stroke="#FFE4D4" stroke-width="4" stroke-linecap="round"/>`);
ART['🤹']=()=>person({top:'orange',behind:`<circle cx="14" cy="9" r="5" fill="#FF7A6E"/><circle cx="32" cy="4.6" r="4.4" fill="#8FE08A"/><circle cx="50" cy="9" r="5" fill="#8CC8FF"/>`,prop:`<path d="M10 46 L8 38 M54 46 L56 38" stroke="#FFE4D4" stroke-width="4.4" stroke-linecap="round"/>`});
ART['🤾']=()=>person({top:'mint',prop:`<path d="M48 44 L56 28" stroke="#FFE4D4" stroke-width="4.4" stroke-linecap="round"/><circle cx="54" cy="16" r="7" fill="#FFB054"/><path d="M48 14 Q54 18 60 14" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>`+ln('M42 10 L46 13 M44 20 L48 20',EY,1.4,.5)});
ART['🧎']=()=>IA(D(lg('t',C.blue),lg('p',C.navy),lg('k',C.skin))+sh(32,20,60)+`<path d="M20 56 Q18 46 26 44 L40 46 Q46 48 46 56Z" fill="url(#p)"/><path d="M22 58 H34" stroke="#5A72D0" stroke-width="6" stroke-linecap="round"/><path d="M20 46 Q20 32 32 30 Q44 32 44 46Z" fill="url(#t)"/><circle cx="32" cy="20" r="11" fill="url(#k)"/><path d="M21 20 Q21 8 32 8 Q43 8 43 20 Q39 13 32 14 Q25 13 21 20Z" fill="#9A6A4A"/>`+dot(28,22,1.6)+dot(36,22,1.6)+ln('M30 26.6 Q32 28 34 26.6',EY,1.3));
ART['🤺']=()=>person({top:'white',hat:`<path d="M18 27 Q17 11 32 11 Q47 11 46 27 Q46 37 32 38 Q18 37 18 27Z" fill="#E6E4F0" opacity=".55"/>`,prop:`<path d="M46 48 L60 30" stroke="#C8CCDC" stroke-width="2.2" stroke-linecap="round"/><circle cx="60" cy="30" r="2" fill="#FF9FC8"/><ellipse cx="46" cy="48" rx="4" ry="2" fill="#B89AF0" transform="rotate(-50 46 48)"/>`});
ART['💇']=()=>person({long:1,top:'pink',behind:`<rect x="2" y="38" width="10" height="20" rx="3" fill="#fff" opacity=".0"/>`,prop:`<g transform="translate(50 14) rotate(30)"><circle cx="-3" cy="8" r="3.2" fill="none" stroke="#B89AF0" stroke-width="2"/><circle cx="3" cy="8" r="3.2" fill="none" stroke="#B89AF0" stroke-width="2"/><path d="M-1.6 5.6 L3 -8 M1.6 5.6 L-3 -8" stroke="#C8CCDC" stroke-width="2" stroke-linecap="round"/></g>`});
ART['🏋️']=()=>person({top:'red',prop:`<path d="M14 40 L12 22 M50 40 L52 22" stroke="#FFE4D4" stroke-width="4.4" stroke-linecap="round"/><path d="M4 20 H60" stroke="#8A84A8" stroke-width="3" stroke-linecap="round"/><rect x="2" y="13" width="6" height="14" rx="2" fill="#5A5478"/><rect x="56" y="13" width="6" height="14" rx="2" fill="#5A5478"/>`});
// ===== 手 =====
const fist=`<path d="M18 22 Q18 16 24 16 H40 Q46 16 46 22 V40 Q46 50 36 50 H28 Q18 50 18 40Z" fill="url(#hd)"/>`;
ART['🤜']=()=>hand(fist+ln('M24 22 V30 M30 21 V30 M36 21 V30',`#E8B8A6`,2)+`<path d="M46 26 Q52 26 52 32 Q52 36 46 36" fill="url(#hd)"/>`+hl(23,20,3,1.6,0)+ln('M52 14 L58 10 M54 22 L61 22',`#FFB054`,2.2));
ART['👎']=()=>hand(`<g transform="rotate(180 32 32)">${fist}<path d="M24 16 Q24 4 30 4 Q34 4 33 10 L32 16Z" fill="url(#hd)"/></g>`+ln('M26 42 V36 M32 43 V36 M38 43 V36',`#E8B8A6`,2));
ART['🤙']=()=>hand(`<path d="M20 24 Q20 18 26 18 H38 Q44 18 44 24 V40 Q44 50 34 50 H30 Q20 50 20 40Z" fill="url(#hd)"/><path d="M42 26 Q50 18 54 12 Q58 12 56 18 Q52 26 44 32Z" fill="url(#hd)"/><path d="M22 36 Q12 40 10 46 Q12 50 16 47 Q20 43 24 42Z" fill="url(#hd)"/>`+ln('M26 26 H38 M26 32 H38',`#E8B8A6`,1.8)+hl(26,22,3,1.4,0));
ART['💅']=()=>hand(`<path d="M16 58 L22 36 Q24 30 28 32 L28 18 Q28 13 32 13 Q36 13 36 18 V30 Q40 28 42 32 L46 58Z" fill="url(#hd)"/><rect x="29.6" y="13.6" width="4.8" height="6" rx="2.4" fill="#FF7FB0"/>`+`<rect x="48" y="30" width="10" height="14" rx="3" fill="#FF9FC8"/><rect x="50.6" y="24" width="4.8" height="7" rx="1.4" fill="#B89AF0"/>`+hl(31,16,1.2,.8,0,.8));
ART['🤳']=()=>IA(D(lg('hd',C.skin),lg('ph',C.purple))+sh(32,18,60)+phone(`<circle cx="32" cy="27" r="6" fill="#FFE4D4"/><path d="M26 27 Q26 20 32 20 Q38 20 38 27 Q35 23 32 24 Q29 23 26 27Z" fill="#9A6A4A"/><path d="M24 44 Q24 35 32 34 Q40 35 40 44Z" fill="#FF9FC8"/>`)+`<path d="M14 40 Q20 38 22 44 L20 54 Q14 54 12 48Z" fill="url(#hd)"/>`);
// ===== 符號 =====
const WA=(d,w=5)=>`<path d="${d}" stroke="#fff" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
ART['⬅️']=()=>arrowT('blue',WA('M42 31 H22 M30 22 L21 31 L30 40'));
ART['➡️']=()=>arrowT('blue',WA('M22 31 H42 M34 22 L43 31 L34 40'));
ART['↩️']=()=>arrowT('mint',WA('M24 22 L17 29 L24 36 M18 29 H36 Q46 29 46 38 Q46 46 36 46 H30'));
ART['🔙']=()=>arrowT('purple',WA('M44 31 H22 M29 23 L21 31 L29 39'));
ART['🔝']=()=>arrowT('pink',WA('M32 44 V20 M23 28 L32 19 L41 28')+`<path d="M20 47 H44" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
ART['🔀']=()=>arrowT('teal',WA('M16 23 H24 Q32 23 36 31 Q40 39 48 39 M16 39 H24 Q28 39 30 36 M38 26 Q40 23 48 23 M44 18 L49 23 L44 28 M44 34 L49 39 L44 44',3.6));
ART['🔃']=()=>arrowT('blue',WA('M21 26 Q24 16 34 16 Q44 17 45 27 M45 27 L40 22 M45 27 L49 22 M43 37 Q40 46 30 46 Q20 45 19 35 M19 35 L15 40 M19 35 L24 40',3.6));
ART['🆘']=()=>arrowT('red',`<text x="32" y="38.6" text-anchor="middle" font-size="17" font-family="'Baloo 2',sans-serif" font-weight="800" fill="#fff">SOS</text>`);
ART['🆕']=()=>arrowT('blue',`<text x="32" y="38.6" text-anchor="middle" font-size="16" font-family="'Baloo 2',sans-serif" font-weight="800" fill="#fff">NEW</text>`);
ART['📶']=()=>arrowT('orange',`<rect x="17" y="38" width="6" height="8" rx="2" fill="#fff"/><rect x="25.6" y="31" width="6" height="15" rx="2" fill="#fff"/><rect x="34.2" y="24" width="6" height="22" rx="2" fill="#fff"/><rect x="42.8" y="17" width="6" height="29" rx="2" fill="#fff"/>`);
ART['📴']=()=>arrowT('orange',`<rect x="25" y="15" width="14" height="25" rx="3.6" fill="#fff"/><rect x="27.6" y="18.6" width="8.8" height="15" rx="1.6" fill="#FFB054"/><path d="M20 46 H44" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`);
ART['📵']=()=>IA(D(lg('ph',C.blue))+sh(32,18,59)+phone()+NO);
ART['❓']=()=>IA(D(lg('q',C.red))+sh(32,12,59)+`<path d="M20 22 Q20 9 32 9 Q45 9 45 21 Q45 29 37 33 Q34 35 34 40 V42 H28 V39 Q28 31 34 28 Q38 26 38 21 Q38 16 32 16 Q27 16 27 22Z" fill="url(#q)"/><circle cx="31" cy="50" r="4.6" fill="url(#q)"/>`+hl(25,14,3,1.6));
ART['⭕']=()=>IA(D(lg('r',C.red))+sh(32,18,59)+`<circle cx="32" cy="31" r="18" fill="none" stroke="url(#r)" stroke-width="8"/>`+hl(22,18,4,2));
ART['🔶']=()=>IA(D(lg('o',C.orange,1,1))+sh(32,16,59)+`<path d="M32 8 L54 31 L32 54 L10 31Z" fill="url(#o)"/>`+hl(25,22,4,2,-45));
ART['🟧']=()=>sqr('orange');ART['⬜']=()=>IA(D(lg('s',C.white,1,1))+sh(32,20,59)+`<rect x="9" y="8" width="46" height="46" rx="11" fill="#E2D8F6"/><rect x="11" y="10" width="42" height="42" rx="9" fill="url(#s)"/>`+hl(20,17,6,3,-20));
ART['🔵']=()=>disc('blue');ART['🟠']=()=>disc('orange');ART['🟣']=()=>disc('purple');
ART['💢']=()=>IA(D(lg('r',C.red,1,1))+sh(32,16,59)+[[0,0],[1,0],[0,1],[1,1]].map(([i,j])=>{const x=i?36:14,y=j?33:11,sx=i?-1:1,sy=j?-1:1;return `<path d="M${x+(i?14:0)} ${y+(j?14:0)} Q${x+7} ${y+7} ${x+(i?0:14)} ${y+(j?0:14)}" stroke="url(#r)" stroke-width="6" fill="none" stroke-linecap="round" transform="translate(${-sx*2} ${-sy*2})"/>`}).join(''));
ART['💬']=()=>IA(D(lg('b',C.white))+sh(32,20,59)+`<path d="M12 14 H52 Q57 14 57 19 V38 Q57 43 52 43 H28 L18 52 L20 43 H12 Q7 43 7 38 V19 Q7 14 12 14Z" fill="url(#b)"/><circle cx="22" cy="29" r="3" fill="#B89AF0"/><circle cx="32" cy="29" r="3" fill="#B89AF0"/><circle cx="42" cy="29" r="3" fill="#B89AF0"/>`+hl(16,19,5,2,0,.8));
ART['🗯️']=()=>IA(D(lg('b',C.white))+sh(32,20,59)+`<path d="M10 16 L20 20 L24 10 L32 18 L40 8 L42 20 L54 16 L50 28 L58 34 L48 38 L50 48 L38 42 L34 52 L28 42 L16 48 L18 38 L6 34 L14 28Z" fill="url(#b)"/><path d="M26 26 L38 34 M38 26 L26 34" stroke="#FF7A6E" stroke-width="3.6" stroke-linecap="round"/>`);
ART['♨️']=()=>IA(D(lg('w',C.red))+sh(32,20,59)+`<path d="M10 40 Q10 54 32 54 Q54 54 54 40 Q54 34 46 33 Q50 38 44 42 Q32 48 20 42 Q14 38 18 33 Q10 34 10 40Z" fill="url(#w)"/>`+['M22 32 Q16 24 22 18 Q28 12 22 6','M32 34 Q26 26 32 20 Q38 14 32 8','M42 32 Q36 24 42 18 Q48 12 42 6'].map(d=>`<path d="${d}" stroke="url(#w)" stroke-width="4" fill="none" stroke-linecap="round"/>`).join(''));
ART['🔇']=()=>speaker(`<path d="M40 24 L52 40 M52 24 L40 40" stroke="#FF6F6F" stroke-width="4" stroke-linecap="round"/>`);
ART['🔉']=()=>speaker(`<path d="M39 25 Q44 32 39 39" stroke="#B89AF0" stroke-width="3.4" fill="none" stroke-linecap="round"/>`);
ART['🔕']=()=>IA(D(lg('g',C.gold))+sh(32,18,59)+`<path d="M32 9 Q45 9 45 26 V38 L50 45 H14 L19 38 V26 Q19 9 32 9Z" fill="url(#g)"/><circle cx="32" cy="49" r="4.4" fill="#E89E22"/>`+hl(25,16,3,1.6)+NO);
ART['🔒']=()=>lockI(false);ART['🔓']=()=>lockI(true);
ART['🔐']=()=>lockI(false,`<g transform="translate(46 44) rotate(40)"><circle cx="0" cy="-8" r="5" fill="none" stroke="#B89AF0" stroke-width="3"/><path d="M0 -3 V10 M0 6 H4 M0 10 H3.4" stroke="#B89AF0" stroke-width="3" stroke-linecap="round"/></g>`);
ART['🤍']=()=>IA(D(lg('h',C.white,1,1))+sh(32,18,59)+`<path d="${heart(32,32,19)}" fill="#E2D8F6"/><path d="${heart(32,32,17)}" fill="url(#h)"/>`+hl(23,22,4,2.4,-35,.9));
ART['💝']=()=>IA(D(lg('h',C.pink,1,1))+sh(32,18,59)+`<path d="${heart(32,32,17)}" fill="url(#h)"/><path d="M32 17 V50 M15 30 Q32 36 49 30" stroke="#FFE066" stroke-width="3.4" fill="none"/><path d="M32 17 Q24 6 20 12 Q22 18 32 17 Q40 6 44 12 Q42 18 32 17Z" fill="#FFE066"/>`+hl(22,25,3,2,-35,.7));
ART['🌟']=()=>IA(D(rg('g',C.gold,.45,.4,.7))+sh(32,16,59)+`<circle cx="32" cy="31" r="22" fill="#FFF4B8" opacity=".45"/><path d="${star(32,31,19)}" fill="url(#g)"/><path d="${spark(52,12,4)}" fill="#FFE066"/><path d="${spark(12,48,3)}" fill="#FFE066"/>`+hl(27,22,3,1.8));
// ===== 東西 =====
const G1=(id,c,x2=0,y2=1)=>lg(id,C[c],x2,y2);
ART['⛏️']=()=>IA(D(G1('w','brown'),G1('m','gray'))+sh(32,18,59)+`<path d="M18 54 L42 18" stroke="url(#w)" stroke-width="6" stroke-linecap="round"/><path d="M22 14 Q40 4 58 22 Q46 14 40 18 Q32 12 22 14Z" fill="url(#m)"/>`+hl(32,11,4,1.6,15));
ART['🪓']=()=>IA(D(G1('w','brown'),G1('m','gray'))+sh(32,18,59)+`<path d="M24 56 L38 12" stroke="url(#w)" stroke-width="6" stroke-linecap="round"/><path d="M34 14 Q50 8 54 22 Q50 30 38 28Z" fill="url(#m)"/>`+hl(44,16,3,1.6));
ART['☄️']=()=>IA(D(lg('t',[[0,'#FFE066',0],[1,'#FFB054']],1,1),rg('c',C.orange))+`<path d="M6 8 L40 34 L30 44Z" fill="url(#t)" opacity=".8"/><circle cx="40" cy="40" r="13" fill="url(#c)"/><circle cx="36" cy="38" r="3" fill="#F08A2E" opacity=".6"/><circle cx="44" cy="44" r="2" fill="#F08A2E" opacity=".6"/>`+hl(35,34,3,1.6));
ART['🚏']=()=>IA(D(G1('p','gray'),G1('s','blue'))+sh(32,12,59)+`<rect x="30" y="20" width="4" height="38" rx="2" fill="url(#p)"/><circle cx="32" cy="18" r="13" fill="url(#s)"/><rect x="24" y="12" width="16" height="10" rx="3" fill="#fff"/><circle cx="27" cy="23" r="1.6" fill="#fff"/><circle cx="37" cy="23" r="1.6" fill="#fff"/>`);
ART['👜']=()=>IA(D(G1('b','pink'))+sh(32,20,59)+`<path d="M22 24 Q22 10 32 10 Q42 10 42 24" stroke="#EB7FAE" stroke-width="3.4" fill="none"/><path d="M12 26 H52 L48 54 H16Z" fill="url(#b)"/><rect x="28" y="30" width="8" height="5" rx="2" fill="#FFE066"/>`+hl(18,31,3,1.6));
ART['🛰️']=()=>IA(D(G1('b','gold'),G1('p','blue',1,0))+`<rect x="4" y="22" width="18" height="12" rx="2" fill="url(#p)" transform="rotate(-30 13 28)"/><rect x="42" y="30" width="18" height="12" rx="2" fill="url(#p)" transform="rotate(-30 51 36)"/><path d="M20 30 L44 34" stroke="#C8CCDC" stroke-width="2"/><rect x="24" y="22" width="16" height="20" rx="4" fill="url(#b)" transform="rotate(-30 32 32)"/><path d="M38 20 L44 12" stroke="#C8CCDC" stroke-width="2"/><circle cx="45" cy="11" r="2.6" fill="#FF9FC8"/>`);
ART['📎']=()=>IA(D(G1('c','gray',1,1))+sh(32,10,59)+`<path d="M26 44 V18 Q26 10 33 10 Q40 10 40 18 V44 Q40 54 32 54 Q22 54 22 44 V22 M34 20 V42" stroke="url(#c)" stroke-width="3.6" fill="none" stroke-linecap="round"/>`);
ART['🧭']=()=>IA(D(G1('g','gold'),G1('f','white'))+sh(32,18,59)+`<circle cx="32" cy="31" r="22" fill="url(#g)"/><circle cx="32" cy="31" r="17" fill="url(#f)"/><path d="M32 15 L36 31 L32 34 L28 31Z" fill="#FF7A6E"/><path d="M32 47 L28 31 L32 28 L36 31Z" fill="#8CC8FF"/><circle cx="32" cy="31" r="2.4" fill="#fff"/>`+hl(23,20,4,2));
ART['🪰']=()=>IA(D(G1('b','dark'))+`<ellipse cx="22" cy="24" rx="10" ry="6" fill="#DFF0FF" opacity=".85" transform="rotate(-30 22 24)"/><ellipse cx="42" cy="24" rx="10" ry="6" fill="#DFF0FF" opacity=".85" transform="rotate(30 42 24)"/><ellipse cx="32" cy="38" rx="9" ry="12" fill="url(#b)"/><circle cx="32" cy="24" r="7" fill="#5A5478"/><circle cx="28.6" cy="22" r="2.6" fill="#FF8A80"/><circle cx="35.4" cy="22" r="2.6" fill="#FF8A80"/>`+hl(28,34,2,3,0,.35));
ART['🦟']=()=>IA(D(G1('b','gray'))+`<ellipse cx="22" cy="26" rx="11" ry="5" fill="#DFF0FF" opacity=".85" transform="rotate(-20 22 26)"/><ellipse cx="42" cy="26" rx="11" ry="5" fill="#DFF0FF" opacity=".85" transform="rotate(20 42 26)"/><path d="M26 40 L16 54 M38 40 L48 54 M30 42 L26 56 M34 42 L38 56" stroke="#8A84A8" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="32" cy="36" rx="5" ry="11" fill="url(#b)"/><circle cx="32" cy="22" r="5" fill="#8A84A8"/><path d="M32 22 L22 12" stroke="#8A84A8" stroke-width="1.6" stroke-linecap="round"/>`+dot(30,21,1.4)+dot(34.4,21,1.4));
ART['🌉']=()=>IA(D(G1('s','blue'),G1('b','red'))+`<rect x="4" y="8" width="56" height="48" rx="12" fill="url(#s)"/><path d="M4 44 Q32 36 60 44 V56 H4Z" fill="#5A9AE8" opacity=".6"/><rect x="14" y="16" width="5" height="26" fill="url(#b)"/><rect x="45" y="16" width="5" height="26" fill="url(#b)"/><path d="M4 34 H60" stroke="#E8564E" stroke-width="4"/><path d="M4 18 Q16 34 32 28 Q48 34 60 18" stroke="#FF7A6E" stroke-width="2" fill="none"/>`);
ART['🪂']=()=>IA(D(lg('c',[[0,'#FF9FC8'],[.5,'#FFE066'],[1,'#8CC8FF']],1,0))+`<path d="M6 26 Q8 6 32 6 Q56 6 58 26 Q52 22 45 26 Q39 22 32 26 Q25 22 19 26 Q12 22 6 26Z" fill="url(#c)"/><path d="M7 26 L28 46 M57 26 L36 46 M32 26 V44" stroke="#C8CCDC" stroke-width="1.4"/><rect x="25" y="44" width="14" height="12" rx="4" fill="#B89AF0"/><circle cx="32" cy="50" r="3" fill="#BFE4FF"/>`+hl(16,13,4,1.6,-20,.7));
ART['🌌']=()=>IA(D(lg('n',[[0,'#3E3A78'],[1,'#7A5CE0']],1,1),lg('m',[[0,'#fff',0],[.5,'#E6DCFF',.9],[1,'#fff',0]],1,1))+`<rect x="6" y="6" width="52" height="52" rx="12" fill="url(#n)"/><path d="M6 46 Q32 30 58 14 L58 26 Q32 40 10 58 L6 58Z" fill="url(#m)" opacity=".75"/>`+[[16,16,3],[46,40,2.6],[24,30,2],[50,20,2],[14,46,2]].map(([x,y,r])=>`<path d="${spark(x,y,r)}" fill="#FFE066"/>`).join(''));
ART['🕊️']=()=>IA(D(G1('b','white'))+sh(32,18,59)+`<path d="M10 30 Q20 12 34 26 Q30 8 46 6 Q44 22 38 30 Q48 32 56 26 Q54 40 38 44 Q28 48 18 42 Q12 38 10 30Z" fill="url(#b)"/><path d="M52 27 L60 24 L54 31Z" fill="#FFB054"/>`+dot(48,29,1.4)+ln('M24 34 Q30 38 36 36','#D2D2E2',1.6));
ART['🖨️']=()=>IA(D(G1('b','gray'))+sh(32,22,59)+`<rect x="18" y="8" width="28" height="16" rx="2" fill="#fff"/><rect x="8" y="20" width="48" height="24" rx="7" fill="url(#b)"/><rect x="18" y="38" width="28" height="18" rx="2" fill="#fff"/><path d="M23 44 H41 M23 49 H36" stroke="#B89AF0" stroke-width="2" stroke-linecap="round"/><circle cx="48" cy="28" r="2.4" fill="#8FE08A"/>`+hl(15,24,4,1.6,0));
ART['💸']=()=>IA(D(G1('m','green',1,1))+`<path d="M14 26 Q4 16 8 10 Q16 14 18 24Z M50 26 Q60 16 56 10 Q48 14 46 24Z" fill="#fff" opacity=".9"/><rect x="12" y="22" width="40" height="24" rx="5" fill="url(#m)" transform="rotate(-8 32 34)"/><circle cx="32" cy="34" r="6" fill="#D8F8C0"/><circle cx="32" cy="34" r="3" fill="#5CBF6A"/>`+ln('M10 52 L16 48 M48 52 L54 50','#8FE08A',2));
ART['🎣']=()=>IA(D(G1('r','brown'))+`<path d="M8 56 Q30 30 50 8" stroke="url(#r)" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M50 8 Q56 20 54 40" stroke="#C8CCDC" stroke-width="1.2" fill="none"/><path d="M54 40 Q54 46 50 46 Q47 46 48 43" stroke="#8A84A8" stroke-width="1.6" fill="none"/><circle cx="16" cy="48" r="4" fill="#C8CCDC"/><circle cx="54" cy="30" r="3" fill="#FF7A6E"/>`);
ART['🪣']=()=>IA(D(G1('b','blue'))+sh(32,18,59)+`<path d="M14 22 Q32 2 50 22" stroke="#8A84A8" stroke-width="2.6" fill="none"/><path d="M12 22 H52 L47 54 Q32 58 17 54Z" fill="url(#b)"/><ellipse cx="32" cy="22" rx="20" ry="4" fill="#BFE4FF"/>`+hl(19,32,3,6,0,.4));
ART['🪧']=()=>IA(D(G1('w','brown'),G1('s','mint'))+sh(32,12,59)+`<rect x="29.6" y="28" width="4.8" height="30" rx="2" fill="url(#w)"/><rect x="8" y="10" width="48" height="24" rx="6" fill="url(#s)"/><path d="M18 22 H40 M34 16 L41 22 L34 28" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
ART['💐']=()=>IA(D(G1('p','mint'))+sh(32,14,59)+`<path d="M22 34 L32 58 L42 34Z" fill="url(#p)"/><path d="M22 34 L32 44 L42 34" fill="#44BCA8" opacity=".5"/>`+[[22,24,'#FF9FC8'],[32,18,'#FFE066'],[42,24,'#B89AF0'],[27,32,'#FF7A6E'],[37,31,'#8CC8FF']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<circle cx="${N(x+4*Math.cos(a*Math.PI/180))}" cy="${N(y+4*Math.sin(a*Math.PI/180))}" r="3.6" fill="${c}"/>`).join('')+`<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join(''));
ART['🌦️']=()=>IA(D(rg('s',C.gold),G1('c','white'))+`<circle cx="22" cy="20" r="11" fill="url(#s)"/><path d="M18 40 Q12 40 12 34 Q12 27 20 28 Q22 20 31 20 Q40 20 42 28 Q52 27 52 35 Q52 42 44 42 H20Z" fill="url(#c)"/>`+[22,32,42].map(x=>`<path d="M${x} 46 Q${x-2} 51 ${x} 53 Q${x+2} 51 ${x} 46Z" fill="#8CC8FF"/>`).join(''));
ART['⛅']=()=>IA(D(rg('s',C.gold),G1('c','white'))+sh(32,20,59)+`<circle cx="38" cy="22" r="13" fill="url(#s)"/><path d="M14 48 Q6 48 6 41 Q6 33 15 34 Q17 25 27 25 Q37 25 39 33 Q50 32 50 41 Q50 48 42 48Z" fill="url(#c)"/>`+hl(20,35,4,1.6,0,.8));
ART['☔']=()=>IA(D(G1('u','purple',1,0))+`<path d="M8 30 Q8 10 32 10 Q56 10 56 30 Q50 26 44 30 Q38 26 32 30 Q26 26 20 30 Q14 26 8 30Z" fill="url(#u)"/><path d="M32 30 V50 Q32 56 26 56 Q22 56 22 52" stroke="#8A84A8" stroke-width="3" fill="none" stroke-linecap="round"/>`+[[12,40],[48,42],[54,52],[14,52]].map(([x,y])=>`<path d="M${x} ${y} Q${x-2} ${y+4} ${x} ${y+6} Q${x+2} ${y+4} ${x} ${y}Z" fill="#8CC8FF"/>`).join(''));
ART['⛱️']=()=>IA(D(lg('u',[[0,'#FF9FC8'],[.5,'#FFF6C0'],[1,'#8CC8FF']],1,0))+sh(32,24,59)+`<path d="M6 30 Q14 8 40 10 Q58 14 60 30Z" fill="url(#u)"/><path d="M34 12 L22 58" stroke="#8A84A8" stroke-width="2.6" stroke-linecap="round"/><path d="M4 58 Q32 50 60 58" fill="#FFE0B0"/>`);
ART['🥔']=()=>IA(D(G1('p','brown',1,1))+sh(32,20,59)+`<path d="M12 34 Q10 18 28 14 Q46 10 52 26 Q58 42 40 50 Q18 56 12 34Z" fill="url(#p)"/>`+[[22,26],[38,22],[42,38],[26,42]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#9A6A40" opacity=".6"/>`).join('')+hl(24,20,5,2.4));
ART['🍲']=()=>IA(D(G1('p','red'),G1('s','orange'))+sh(32,24,59)+`<path d="M18 16 Q14 10 18 6 M32 14 Q28 8 32 4 M46 16 Q42 10 46 6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="32" cy="26" rx="24" ry="6" fill="url(#s)"/><circle cx="22" cy="25" r="3" fill="#8FE08A"/><circle cx="34" cy="24" r="3" fill="#FFE066"/><circle cx="42" cy="27" r="2.6" fill="#FF9FC8"/><path d="M8 27 Q8 52 32 52 Q56 52 56 27Z" fill="url(#p)"/><rect x="2" y="30" width="8" height="5" rx="2.4" fill="#E8564E"/><rect x="54" y="30" width="8" height="5" rx="2.4" fill="#E8564E"/>`+hl(16,36,3,5,0,.4));
ART['🛷']=()=>IA(D(G1('s','red'))+sh(32,24,59)+`<rect x="10" y="26" width="42" height="10" rx="4" fill="url(#s)"/><path d="M14 36 V44 M46 36 V44" stroke="#C8925E" stroke-width="3"/><path d="M6 44 H50 Q58 44 58 36" stroke="#C8CCDC" stroke-width="3.4" fill="none" stroke-linecap="round"/>`+hl(18,29,4,1.4,0));
ART['🧢']=()=>IA(D(G1('c','blue'))+sh(32,22,59)+`<path d="M10 38 Q10 14 32 14 Q50 14 52 34Z" fill="url(#c)"/><path d="M40 34 Q56 32 62 40 Q50 44 38 40Z" fill="#5A9AE8"/><circle cx="32" cy="14" r="2.6" fill="#5A9AE8"/>`+hl(22,22,4,2));
ART['🔑']=()=>IA(D(G1('k','gold',1,1))+sh(32,18,59)+`<circle cx="20" cy="22" r="11" fill="url(#k)"/><circle cx="20" cy="22" r="4" fill="#fff"/><path d="M28 30 L50 52 M42 44 L48 38 M47 49 L52 44" stroke="url(#k)" stroke-width="5" stroke-linecap="round"/>`+hl(15,16,3,1.6));
ART['🦪']=()=>IA(D(G1('s','purple'),rg('p',C.white))+sh(32,22,59)+`<path d="M8 36 Q8 20 32 18 Q56 20 56 36 Q32 30 8 36Z" fill="url(#s)" opacity=".75"/><path d="M8 36 Q32 30 56 36 Q54 52 32 54 Q10 52 8 36Z" fill="url(#s)"/><circle cx="32" cy="40" r="6" fill="url(#p)"/>`+hl(30,38,1.8,1,0,.9));
ART['🗼']=()=>IA(D(G1('t','red'))+sh(32,18,59)+`<path d="M32 4 L42 56 H36 L32 34 L28 56 H22Z" fill="url(#t)"/><path d="M26 22 H38 M24 38 H40" stroke="#fff" stroke-width="3"/><path d="M32 2 V8" stroke="#FF7A6E" stroke-width="2"/>`);
ART['🛤️']=()=>IA(D(G1('g','green'))+`<rect x="6" y="6" width="52" height="52" rx="12" fill="url(#g)"/>`+[14,24,34,44].map(y=>`<rect x="14" y="${y}" width="36" height="4" rx="2" fill="#C8925E"/>`).join('')+`<path d="M24 6 L20 58 M40 6 L44 58" stroke="#A8A8C0" stroke-width="3.4"/>`);
ART['🛸']=()=>IA(D(G1('b','gray'),rg('d',S3('#E6F4FF','#A8D6FF','#6AA8E8')))+`<path d="M12 50 L20 42 M52 50 L44 42" stroke="#FFE066" stroke-width="2" opacity=".7"/><circle cx="32" cy="26" r="12" fill="url(#d)"/><ellipse cx="32" cy="34" rx="26" ry="8" fill="url(#b)"/>`+[14,24,32,40,50].map((x,i)=>`<circle cx="${x}" cy="${i%4?36:34}" r="2" fill="${['#FF9FC8','#FFE066','#8FE08A','#FFE066','#FF9FC8'][i]}"/>`).join('')+hl(27,20,3,1.6));
ART['🏢']=()=>IA(D(G1('a','blue'),G1('b','purple'))+sh(32,24,59)+`<rect x="8" y="20" width="22" height="38" rx="3" fill="url(#b)"/><rect x="28" y="6" width="26" height="52" rx="3" fill="url(#a)"/>`+[10,18,26,34,42].map(y=>`<rect x="33" y="${y+2}" width="5" height="4" rx="1" fill="#fff" opacity=".8"/><rect x="44" y="${y+2}" width="5" height="4" rx="1" fill="#fff" opacity=".8"/>`).join('')+[26,34,42].map(y=>`<rect x="12" y="${y}" width="5" height="4" rx="1" fill="#fff" opacity=".8"/><rect x="21" y="${y}" width="5" height="4" rx="1" fill="#fff" opacity=".8"/>`).join(''));
ART['🛫']=()=>IA(D(G1('p','white',1,0))+sh(32,24,59)+`<g transform="rotate(-20 32 32)"><path d="M6 32 Q6 28 12 28 H48 Q58 28 58 32 Q58 36 48 36 H12 Q6 36 6 32Z" fill="url(#p)"/><path d="M26 30 L36 12 H42 L36 30Z M26 34 L36 50 H42 L36 34Z" fill="#8CC8FF"/><path d="M8 30 L6 22 H11 L16 28Z" fill="#FF9FC8"/>`+[22,28,44].map(x=>`<circle cx="${x+10}" cy="31" r="1.4" fill="#8CC8FF"/>`).join('')+`</g>`);
ART['🍧']=()=>IA(D(G1('c','blue'),lg('i',[[0,'#FFFFFF'],[.5,'#FFD4E6'],[1,'#FF9FC8']]))+sh(32,18,59)+`<path d="M14 18 Q14 6 32 6 Q50 6 50 18 Q52 30 32 32 Q12 30 14 18Z" fill="url(#i)"/><path d="M10 30 H54 L46 54 H18Z" fill="url(#c)"/><circle cx="36" cy="12" r="3" fill="#FF7A6E"/>`+hl(24,13,4,2,-20,.8));
ART['💄']=()=>IA(D(G1('c','gold'),G1('l','pink'))+sh(32,10,59)+`<path d="M25 26 V12 Q25 6 32 4 Q39 6 39 14 V26Z" fill="url(#l)"/><rect x="22" y="24" width="20" height="10" rx="2" fill="url(#c)"/><rect x="22" y="34" width="20" height="22" rx="3" fill="#B89AF0"/>`+hl(28,12,1.6,4,0,.6));
ART['🗾']=()=>IA(D(G1('l','green',1,1))+`<rect x="4" y="4" width="56" height="56" rx="12" fill="#D4ECFF"/><path d="M44 8 Q52 8 50 16 Q46 18 42 14Z M40 18 Q46 22 42 30 Q36 38 30 40 Q22 44 16 48 Q12 46 16 42 Q24 36 30 30 Q36 24 40 18Z M14 50 Q18 50 18 54 Q14 56 12 53Z M22 48 Q26 48 25 51 Q22 52 21 50Z" fill="url(#l)"/>`);
ART['🌮']=()=>IA(D(G1('t','yellow'))+sh(32,22,59)+`<path d="M8 46 Q8 18 32 18 Q56 18 56 46Z" fill="url(#t)"/><path d="M12 40 Q14 24 32 22 Q50 24 52 40" stroke="#8FE08A" stroke-width="5" fill="none"/><path d="M16 42 Q20 30 32 28 Q44 30 48 42" stroke="#FF7A6E" stroke-width="4" fill="none"/>`+hl(20,28,3,1.6));
ART['🗽']=()=>IA(D(G1('s','mint'))+sh(32,16,59)+`<path d="M22 58 V40 Q22 30 32 30 Q42 30 42 40 V58Z" fill="url(#s)"/><circle cx="32" cy="24" r="8" fill="url(#s)"/><path d="M23 18 L20 12 M28 16 L27 9 M32 15 V8 M36 16 L37 9 M41 18 L44 12" stroke="#7EE0C8" stroke-width="2.4" stroke-linecap="round"/><path d="M42 34 L48 14" stroke="#7EE0C8" stroke-width="4" stroke-linecap="round"/><path d="M45 12 Q48 4 51 12Z" fill="#FFB054"/><rect x="24" y="40" width="7" height="9" rx="1" fill="#44BCA8"/>`+dot(29.6,24,1.3)+dot(34.4,24,1.3));
ART['🫐']=()=>IA(D(rg('b',C.navy))+sh(32,20,59)+[[22,36],[42,36],[32,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="url(#b)"/><path d="M${x-3} ${y-8} L${x} ${y-5} L${x+3} ${y-8}" stroke="#3E52A8" stroke-width="1.6" fill="none"/>`+hl(x-5,y-2,2.4,1.4)).join(''));
ART['🍄']=()=>IA(D(G1('c','brown'),G1('s','white'))+sh(32,18,59)+`<path d="M24 34 Q22 52 26 56 H38 Q42 52 40 34Z" fill="url(#s)"/><path d="M6 34 Q8 10 32 10 Q56 10 58 34 Q32 40 6 34Z" fill="url(#c)"/>`+hl(22,18,6,2.4));
ART['🔎']=()=>IA(D(G1('h','purple'),rg('g',S3('#FFFFFF','#DFF0FF','#A8D6FF')))+sh(32,18,59)+`<path d="M38 38 L54 54" stroke="url(#h)" stroke-width="8" stroke-linecap="round"/><circle cx="26" cy="26" r="17" fill="#B89AF0"/><circle cx="26" cy="26" r="12.6" fill="url(#g)"/>`+hl(21,20,4,2,-40,.9));
ART['🔬']=()=>IA(D(G1('m','purple'))+sh(32,22,59)+`<rect x="12" y="50" width="40" height="6" rx="3" fill="url(#m)"/><path d="M40 50 Q50 40 42 26" stroke="#B89AF0" stroke-width="5" fill="none"/><rect x="22" y="8" width="10" height="30" rx="4" fill="url(#m)" transform="rotate(-25 27 23)"/><rect x="18" y="40" width="22" height="4" rx="2" fill="#C8CCDC"/>`+hl(25,14,1.6,4,-25,.6));
ART['🖌️']=()=>IA(D(G1('w','brown'))+`<path d="M52 8 L30 34" stroke="url(#w)" stroke-width="6" stroke-linecap="round"/><rect x="24" y="31" width="10" height="8" rx="2" fill="#C8CCDC" transform="rotate(40 29 35)"/><path d="M26 38 Q14 40 10 54 Q24 54 30 44Z" fill="#FF9FC8"/>`);
ART['🚸']=()=>IA(D(G1('y','red'))+sh(32,22,59)+`<path d="M32 6 Q35 6 37 9.6 L58 48 Q60 54 54 54 H10 Q4 54 6 48 L27 9.6 Q29 6 32 6Z" fill="url(#y)"/><path d="M32 16 L50 48 H14Z" fill="#fff"/><circle cx="28" cy="29" r="2.6" fill="#3E3A58"/><circle cx="37" cy="31" r="2.3" fill="#3E3A58"/><path d="M28 32 V39 L25 45 M28 39 L31 45 M37 34 V40 L35 45 M37 40 L39.6 45" stroke="#3E3A58" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
ART['⛽']=()=>IA(D(G1('p','green'))+sh(32,18,59)+`<rect x="12" y="10" width="28" height="46" rx="5" fill="url(#p)"/><rect x="17" y="16" width="18" height="12" rx="2" fill="#fff"/><path d="M40 22 H46 Q50 22 50 26 V42 Q50 46 46 46" stroke="#5CBF6A" stroke-width="3" fill="none" stroke-linecap="round"/>`+hl(17,36,2,5,0,.35));
ART['🛹']=()=>IA(D(G1('b','orange',1,0))+sh(32,24,59)+`<path d="M6 34 Q6 28 12 30 H52 Q58 28 58 34 Q56 38 52 38 H12 Q8 38 6 34Z" fill="url(#b)"/><circle cx="17" cy="46" r="5" fill="#B89AF0"/><circle cx="47" cy="46" r="5" fill="#B89AF0"/><rect x="14" y="37" width="6" height="5" fill="#C8CCDC"/><rect x="44" y="37" width="6" height="5" fill="#C8CCDC"/>`);
ART['💎']=()=>IA(D(lg('g',S3('#E6F8FF','#8CD8FF','#5AA8E8'),1,1))+sh(32,18,59)+`<path d="M12 22 L22 10 H42 L52 22 L32 54Z" fill="url(#g)"/><path d="M12 22 H52 M22 10 L26 22 L32 54 L38 22 L42 10" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/>`+hl(22,16,3,1.4,0,.9));
ART['🏀']=()=>IA(D(rg('b',C.orange))+sh(32,18,59)+`<circle cx="32" cy="31" r="21" fill="url(#b)"/><path d="M11 31 H53 M32 10 V52 M17 16 Q26 31 17 46 M47 16 Q38 31 47 46" stroke="#C86A2A" stroke-width="1.6" fill="none"/>`+hl(23,21,4,2));
ART['👠']=()=>IA(D(G1('s','red',1,0))+sh(32,24,59)+`<path d="M8 44 Q8 36 16 36 Q28 36 38 26 Q44 20 50 26 L52 52 H46 L44 40 Q34 52 22 52 H12 Q8 52 8 44Z" fill="url(#s)"/>`+hl(18,40,4,1.6,0));
ART['🩴']=()=>IA(D(G1('s','mint'))+sh(32,14,59)+`<path d="M20 14 Q32 2 44 14 Q48 32 44 50 Q32 60 20 50 Q16 32 20 14Z" fill="url(#s)"/><path d="M22 28 Q32 16 42 28 M32 16 V22" stroke="#FF9FC8" stroke-width="3.4" fill="none" stroke-linecap="round"/>`);
ART['🐆']=()=>IA(D(rg('f',C.yellow))+sh(32,20,60)+`<circle cx="14" cy="16" r="6" fill="#F2BE2E"/><circle cx="50" cy="16" r="6" fill="#F2BE2E"/><circle cx="32" cy="33" r="22" fill="url(#f)"/>`+[[18,24],[46,24],[14,36],[50,36],[26,16],[38,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#9A6A40" opacity=".7"/>`).join('')+dot(25,31)+dot(39,31)+`<path d="M24 34 Q22 40 24 44 M40 34 Q42 40 40 44" stroke="#9A6A40" stroke-width="1.6" fill="none" opacity=".7"/><ellipse cx="32" cy="41" rx="3" ry="2" fill="#7A3A4A"/>`+ln('M29 45 Q32 47 35 45'));
ART['🎺']=()=>IA(D(G1('g','gold',1,1))+`<path d="M8 28 H34 L52 16 V44 L34 34 H8Z" fill="url(#g)"/><rect x="16" y="20" width="4" height="9" rx="1" fill="#E89E22"/><rect x="23" y="20" width="4" height="9" rx="1" fill="#E89E22"/><ellipse cx="52" cy="30" rx="4" ry="14" fill="#FFE066"/>`+hl(20,30,4,1.2,0));
ART['🏎️']=()=>IA(D(G1('c','red',1,0))+sh(32,26,59)+`<path d="M4 40 Q6 32 16 32 L26 24 H38 L46 32 H54 Q60 34 60 40 V44 H4Z" fill="url(#c)"/><path d="M28 26 H36 L40 32 H26Z" fill="#BFE4FF"/><circle cx="16" cy="46" r="6" fill="#5A5478"/><circle cx="48" cy="46" r="6" fill="#5A5478"/><circle cx="16" cy="46" r="2.4" fill="#C8CCDC"/><circle cx="48" cy="46" r="2.4" fill="#C8CCDC"/>`+ln('M2 30 H10 M4 24 H12','#FFB054',2));
ART['🎠']=()=>IA(D(G1('r','pink'),G1('h','white'))+sh(32,22,59)+`<path d="M6 18 L32 4 L58 18Z" fill="url(#r)"/><path d="M32 18 V58" stroke="#FFD04A" stroke-width="3"/><path d="M14 40 Q14 30 24 32 L36 32 Q44 30 46 24 Q52 26 50 34 Q46 44 36 44 H22 Q14 44 14 40Z" fill="url(#h)"/><path d="M18 44 L16 52 M42 42 L44 52" stroke="#F6F4FF" stroke-width="3.4" stroke-linecap="round"/><path d="M44 22 Q38 22 38 30" stroke="#FF9FC8" stroke-width="3" fill="none"/>`+dot(47,28,1.3));
ART['🥗']=()=>IA(D(G1('b','white'))+sh(32,24,59)+`<circle cx="20" cy="26" r="8" fill="#8FE08A"/><circle cx="32" cy="22" r="8" fill="#5CBF6A"/><circle cx="44" cy="26" r="8" fill="#8FE08A"/><circle cx="26" cy="30" r="4" fill="#FF7A6E"/><circle cx="40" cy="30" r="4" fill="#FFB054"/><path d="M6 32 H58 Q56 54 32 54 Q8 54 6 32Z" fill="url(#b)"/>`+hl(16,40,3,4,0,.6));
ART['🕐']=()=>IA(D(G1('c','blue'),G1('f','white'))+sh(32,18,59)+`<circle cx="32" cy="31" r="22" fill="url(#c)"/><circle cx="32" cy="31" r="17" fill="url(#f)"/><path d="M32 31 V18 M32 31 L38 21" stroke="#5A5478" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="31" r="2" fill="#FF7A6E"/>`+[0,90,180,270].map(a=>`<circle cx="${N(32+14*Math.sin(a*Math.PI/180))}" cy="${N(31-14*Math.cos(a*Math.PI/180))}" r="1.4" fill="#B89AF0"/>`).join(''));
ART['🧵']=()=>IA(D(G1('w','brown'),G1('t','pink',1,0))+sh(32,16,59)+`<rect x="16" y="8" width="32" height="6" rx="3" fill="url(#w)"/><rect x="16" y="48" width="32" height="6" rx="3" fill="url(#w)"/><rect x="20" y="14" width="24" height="34" fill="url(#t)"/>`+[18,24,30,36,42].map(y=>`<path d="M20 ${y} L44 ${y+3}" stroke="#EB7FAE" stroke-width="1.2"/>`).join('')+`<path d="M44 40 Q56 44 54 56" stroke="#FF9FC8" stroke-width="1.6" fill="none"/>`);
ART['🥭']=()=>IA(D(lg('m',[[0,'#FFE066'],[.6,'#FFB054'],[1,'#FF7A6E']],1,1))+sh(32,18,59)+`<path d="M14 36 Q12 14 34 12 Q52 12 52 30 Q52 52 32 52 Q16 52 14 36Z" fill="url(#m)"/><path d="M34 12 Q40 4 48 6 Q44 12 34 12Z" fill="#5CBF6A"/>`+hl(24,22,5,2.6));
ART['🥀']=()=>IA(D(G1('p','purple'))+sh(32,14,59)+`<path d="M32 58 V30 Q32 18 44 16" stroke="#8FBF7A" stroke-width="3" fill="none"/><path d="M32 42 Q24 38 20 44 Q26 48 32 44" fill="#A8C890"/><path d="M38 14 Q44 8 50 12 Q52 20 46 24 Q40 26 38 20Z" fill="url(#p)"/><path d="M44 26 Q46 32 44 34" stroke="#B89AF0" stroke-width="3" stroke-linecap="round" fill="none"/>`);
ART['🐣']=()=>IA(D(rg('c',C.yellow),G1('e','white'))+sh(32,20,59)+`<circle cx="32" cy="28" r="15" fill="url(#c)"/>`+dot(27,26,2)+dot(37,26,2)+`<path d="M30 31 L34 31 L32 34Z" fill="#FFB054"/>`+blush(24,31,2.4,1.4)+blush(40,31,2.4,1.4)+`<path d="M12 36 L18 32 L24 38 L32 32 L40 38 L46 32 L52 36 Q52 56 32 56 Q12 56 12 36Z" fill="url(#e)"/>`);
ART['🕸️']=()=>IA(`<g stroke="#B8B4D0" stroke-width="1.6" fill="none">`+[0,45,90,135].map(a=>`<path d="M${N(32-26*Math.cos(a*Math.PI/180))} ${N(32-26*Math.sin(a*Math.PI/180))} L${N(32+26*Math.cos(a*Math.PI/180))} ${N(32+26*Math.sin(a*Math.PI/180))}"/>`).join('')+[8,15,22].map(r=>`<path d="${Array.from({length:9},(_,i)=>{const a=i*45*Math.PI/180;return (i?'L':'M')+N(32+r*Math.cos(a))+' '+N(32+r*Math.sin(a))}).join(' ')}"/>`).join('')+`</g><circle cx="44" cy="22" r="4" fill="#8A84A8"/>`+dot(43,21,1)+dot(45.6,21,1));
ART['🪱']=()=>IA(D(G1('w','pink',1,0))+sh(32,22,59)+`<path d="M8 44 Q16 30 26 42 Q36 54 44 40 Q50 30 56 36" stroke="url(#w)" stroke-width="8" fill="none" stroke-linecap="round"/>`+dot(55,34,1.6)+blush(52,38,1.8,1.1));
ART['🥊']=()=>IA(D(G1('g','red',1,1))+sh(32,18,59)+`<path d="M16 30 Q14 10 32 10 Q50 10 50 28 Q50 42 40 44 H22 Q16 42 16 30Z" fill="url(#g)"/><path d="M16 32 Q8 30 10 22 Q14 18 18 22" fill="#E8564E"/><rect x="22" y="44" width="20" height="12" rx="3" fill="#fff"/>`+hl(26,17,5,2.4));
ART['💍']=()=>IA(D(G1('r','gold',1,1),lg('g',S3('#E6F8FF','#8CD8FF','#5AA8E8'),1,1))+sh(32,16,59)+`<circle cx="32" cy="38" r="15" fill="none" stroke="url(#r)" stroke-width="5"/><path d="M24 20 L28 12 H36 L40 20 L32 28Z" fill="url(#g)"/>`+hl(29,15,2,1,0,.9));
ART['⚔️']=()=>IA(D(G1('b','gray',1,1))+sh(32,20,59)+[0,1].map(i=>`<g transform="${i?'translate(64 0) scale(-1 1)':''}"><path d="M10 8 L42 40" stroke="url(#b)" stroke-width="5" stroke-linecap="round"/><path d="M36 46 L48 34" stroke="#FFB054" stroke-width="4" stroke-linecap="round"/><path d="M44 44 L52 52" stroke="#B89AF0" stroke-width="5" stroke-linecap="round"/></g>`).join(''));
ART['🥜']=()=>IA(D(G1('p','brown',1,1))+sh(32,14,59)+`<path d="M32 6 Q44 6 44 18 Q44 26 40 30 Q44 34 44 42 Q44 56 32 56 Q20 56 20 42 Q20 34 24 30 Q20 26 20 18 Q20 6 32 6Z" fill="url(#p)"/>`+[14,22,38,46].map(y=>`<path d="M25 ${y} H39" stroke="#9A6A40" stroke-width="1" opacity=".5"/>`).join('')+hl(27,12,3,1.6));
ART['🍁']=()=>IA(D(G1('l','red',1,1))+`<path d="M32 4 L36 16 L44 10 L42 22 L54 20 L46 30 L56 36 L42 38 L44 48 L34 42 L33 58 H31 L30 42 L20 48 L22 38 L8 36 L18 30 L10 20 L22 22 L20 10 L28 16Z" fill="url(#l)"/>`);
ART['🍮']=()=>IA(D(G1('p','yellow'))+sh(32,22,59)+`<path d="M18 22 Q18 16 32 16 Q46 16 46 22 L52 48 Q32 54 12 48Z" fill="url(#p)"/><path d="M18 22 Q18 14 32 14 Q46 14 46 22 Q44 28 38 26 Q32 30 26 26 Q20 28 18 22Z" fill="#B0703A"/><ellipse cx="32" cy="50" rx="24" ry="5" fill="#D2D2E2"/>`+hl(22,32,2.4,5,0,.5));
ART['🔌']=()=>IA(D(G1('p','gray'))+`<path d="M32 40 V50 Q32 58 24 58 H10" stroke="#8A84A8" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M26 6 V16 M38 6 V16" stroke="#C8925E" stroke-width="3.4" stroke-linecap="round"/><path d="M18 16 H46 V30 Q46 40 32 40 Q18 40 18 30Z" fill="url(#p)"/>`+hl(24,22,3,1.6));
ART['🛠️']=()=>IA(D(G1('w','brown'),G1('m','gray'))+sh(32,20,59)+`<path d="M14 52 L44 22" stroke="url(#w)" stroke-width="5" stroke-linecap="round"/><path d="M36 12 L52 28 L46 34 L30 18Z" fill="url(#m)"/><path d="M50 52 L22 24" stroke="#A8A8C0" stroke-width="5" stroke-linecap="round"/><path d="M14 22 Q10 14 18 10 L22 16 L26 14 L24 8 Q32 10 28 20Z" fill="#A8A8C0"/>`);
ART['🛵']=()=>IA(D(G1('b','green',1,0))+sh(32,24,59)+`<path d="M14 44 Q14 34 26 34 H38 L42 18 H48" stroke="#5CBF6A" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 44 Q12 32 26 32 H36 Q44 32 48 44Z" fill="url(#b)"/><rect x="20" y="26" width="14" height="5" rx="2.4" fill="#8A6A40"/><circle cx="14" cy="47" r="6" fill="#5A5478"/><circle cx="48" cy="47" r="6" fill="#5A5478"/><circle cx="14" cy="47" r="2.4" fill="#C8CCDC"/><circle cx="48" cy="47" r="2.4" fill="#C8CCDC"/><circle cx="50" cy="20" r="2.6" fill="#FFE066"/>`);
const car=(c,top)=>IA(D(G1('c',c,1,0))+sh(32,26,59)+`<path d="M6 42 Q6 32 14 32 L20 20 Q22 16 26 16 H38 Q42 16 44 20 L50 32 Q58 32 58 42 V46 H6Z" fill="url(#c)"/><path d="M22 22 H31 V31 H18Z M34 22 H42 L46 31 H34Z" fill="#BFE4FF"/><circle cx="18" cy="47" r="6" fill="#5A5478"/><circle cx="46" cy="47" r="6" fill="#5A5478"/><circle cx="18" cy="47" r="2.4" fill="#C8CCDC"/><circle cx="46" cy="47" r="2.4" fill="#C8CCDC"/>`+hl(12,36,3,1.4,0)+(top||''));
ART['🚕']=()=>car('yellow',`<rect x="26" y="10" width="12" height="6" rx="2" fill="#FFB054"/>`);
ART['🚙']=()=>car('blue',`<rect x="22" y="12" width="20" height="3" rx="1.5" fill="#5A9AE8"/>`);
ART['🚦']=()=>IA(D(G1('b','dark'))+sh(32,10,59)+`<rect x="30" y="44" width="4" height="14" fill="#8A84A8"/><rect x="21" y="4" width="22" height="42" rx="8" fill="url(#b)"/><circle cx="32" cy="14" r="5" fill="#FF7A6E"/><circle cx="32" cy="25" r="5" fill="#FFE066"/><circle cx="32" cy="36" r="5" fill="#8FE08A"/>`);
ART['🎴']=()=>IA(D(G1('a','purple',1,1),G1('b','pink',1,1))+sh(32,20,59)+`<rect x="10" y="12" width="26" height="38" rx="5" fill="url(#a)" transform="rotate(-12 23 31)"/><rect x="26" y="10" width="26" height="38" rx="5" fill="url(#b)" transform="rotate(10 39 29)"/><path d="${star(40,29,7)}" fill="#fff" opacity=".9"/>`);
ART['🍴']=()=>IA(D(G1('m','gray'))+sh(32,18,59)+`<path d="M20 8 V22 Q20 28 24 28 Q28 28 28 22 V8 M24 8 V56" stroke="url(#m)" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M40 56 V8 Q48 14 48 28 Q48 34 40 34" fill="url(#m)"/>`);
ART['🍿']=()=>IA(D(lg('b',[[0,'#FF7A6E'],[1,'#E8564E']],1,0))+sh(32,18,59)+[[20,16],[30,10],[40,14],[25,22],[36,20],[46,22],[16,24]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#FFF6E0"/><circle cx="${x-1.6}" cy="${y-1.6}" r="1.8" fill="#FFE066"/>`).join('')+`<path d="M12 26 H52 L46 56 H18Z" fill="#fff"/><path d="M18 26 L22 56 M30 26 L30 56 M42 26 L38 56" stroke="#FF7A6E" stroke-width="4"/>`);
ART['🎧']=()=>IA(D(G1('h','purple'))+sh(32,20,59)+`<path d="M12 40 V30 Q12 10 32 10 Q52 10 52 30 V40" stroke="url(#h)" stroke-width="5" fill="none"/><rect x="8" y="32" width="12" height="20" rx="5" fill="url(#h)"/><rect x="44" y="32" width="12" height="20" rx="5" fill="url(#h)"/><circle cx="14" cy="42" r="3" fill="#FF9FC8"/><circle cx="50" cy="42" r="3" fill="#FF9FC8"/>`);
ART['🛼']=()=>IA(D(G1('s','pink',1,0))+sh(32,24,59)+`<path d="M14 10 H32 V30 Q48 30 52 40 V44 H12 V14Z" fill="url(#s)"/><path d="M14 18 H28 M14 24 H28" stroke="#fff" stroke-width="2" opacity=".8"/><rect x="10" y="44" width="44" height="4" rx="2" fill="#B89AF0"/><circle cx="18" cy="52" r="5" fill="#FFE066"/><circle cx="46" cy="52" r="5" fill="#FFE066"/>`);
ART['📡']=()=>IA(D(G1('d','gray',1,1))+sh(32,18,59)+`<path d="M30 40 L24 56 H42 L36 40" fill="#A8A8C0"/><path d="M10 14 Q14 42 44 44 Z" fill="url(#d)"/><path d="M26 30 L44 14" stroke="#8A84A8" stroke-width="2"/><circle cx="45" cy="13" r="3" fill="#FF9FC8"/>`+ln('M50 6 Q56 10 56 18 M48 2 Q60 8 60 20','#FFB054',1.6));
ART['✉️']=()=>IA(D(G1('e','white'))+sh(32,22,59)+`<rect x="8" y="14" width="48" height="34" rx="6" fill="url(#e)"/><path d="M10 17 L32 34 L54 17" stroke="#C8B8F0" stroke-width="2.4" fill="none" stroke-linejoin="round"/><path d="${heart(32,38,4)}" fill="#FF9FC8"/>`);
ART['📻']=()=>IA(D(G1('r','orange'))+sh(32,22,59)+`<path d="M14 22 L44 8" stroke="#8A84A8" stroke-width="2" stroke-linecap="round"/><rect x="6" y="20" width="52" height="34" rx="8" fill="url(#r)"/><circle cx="22" cy="37" r="9" fill="#FFF0D8"/><circle cx="22" cy="37" r="4" fill="#F08A2E" opacity=".5"/><rect x="36" y="28" width="16" height="6" rx="2" fill="#FFF0D8"/><circle cx="40" cy="44" r="3" fill="#FFF0D8"/><circle cx="48" cy="44" r="3" fill="#FFF0D8"/>`);
ART['🎆']=()=>IA(`<rect x="4" y="4" width="56" height="56" rx="12" fill="#4A3A8A"/>`+[[22,22,'#FF9FC8',12],[44,30,'#FFE066',10],[28,44,'#8CC8FF',8]].map(([x,y,c,r])=>Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<path d="M${N(x+r*.35*Math.cos(a))} ${N(y+r*.35*Math.sin(a))} L${N(x+r*Math.cos(a))} ${N(y+r*Math.sin(a))}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`}).join('')+`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join(''));
ART['🐈']=()=>IA(D(G1('c','orange'))+sh(32,22,59)+`<path d="M46 46 Q58 46 56 30" stroke="#F08A2E" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="16" ry="11" fill="url(#c)"/><path d="M14 22 L16 8 L24 16 Q28 14 32 16 L40 8 L42 22 Q44 34 28 34 Q12 34 14 22Z" fill="url(#c)"/>`+dot(22,23,1.8)+dot(34,23,1.8)+`<path d="M27 27 L29 29 L31 27" stroke="${EY}" stroke-width="1.4" fill="none"/>`+blush(18,27,2.2,1.4)+blush(38,27,2.2,1.4));
ART['🚡']=()=>IA(D(G1('c','red'))+sh(32,14,59)+`<path d="M2 10 L62 4" stroke="#8A84A8" stroke-width="2"/><path d="M32 7 V20" stroke="#8A84A8" stroke-width="2.4"/><rect x="16" y="20" width="32" height="30" rx="7" fill="url(#c)"/><rect x="20" y="25" width="10" height="10" rx="2" fill="#BFE4FF"/><rect x="34" y="25" width="10" height="10" rx="2" fill="#BFE4FF"/>`);
ART['🏭']=()=>IA(D(G1('f','gray'))+sh(32,26,59)+`<path d="M8 6 Q14 2 18 8 Q24 6 22 12" stroke="#D2D2E2" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="10" y="14" width="8" height="24" fill="#A8A8C0"/><path d="M6 56 V30 L20 38 V30 L34 38 V30 L48 38 V22 H58 V56Z" fill="url(#f)"/><rect x="14" y="44" width="8" height="6" rx="1" fill="#FFE066"/><rect x="28" y="44" width="8" height="6" rx="1" fill="#FFE066"/><rect x="42" y="44" width="8" height="6" rx="1" fill="#FFE066"/>`);
ART['🦣']=()=>IA(D(G1('m','brown'))+sh(32,24,59)+`<ellipse cx="34" cy="34" rx="22" ry="16" fill="url(#m)"/><circle cx="18" cy="28" r="12" fill="url(#m)"/><path d="M10 34 Q6 46 12 54" stroke="#9A6A40" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M14 38 Q18 50 28 46" stroke="#FFF6E0" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="22" y="44" width="7" height="12" rx="3" fill="#9A6A40"/><rect x="42" y="44" width="7" height="12" rx="3" fill="#9A6A40"/>`+dot(16,26,1.8));
ART['🚁']=()=>IA(D(G1('h','blue',1,0))+sh(32,22,59)+`<path d="M8 10 H52" stroke="#8A84A8" stroke-width="3" stroke-linecap="round"/><path d="M30 10 V18" stroke="#8A84A8" stroke-width="2.4"/><path d="M12 32 Q12 18 28 18 H36 Q46 18 46 30 V36 Q46 42 38 42 H20 Q12 42 12 32Z" fill="url(#h)"/><path d="M44 28 H58 L60 22" stroke="#5A9AE8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M18 30 Q18 22 26 22 H30 V32 H18Z" fill="#BFE4FF"/><path d="M16 50 H44 M22 42 V50 M38 42 V50" stroke="#8A84A8" stroke-width="2.4" stroke-linecap="round"/>`);
ART['💼']=()=>IA(D(G1('b','brown'))+sh(32,22,59)+`<path d="M24 18 V12 Q24 9 27 9 H37 Q40 9 40 12 V18" stroke="#9A6A40" stroke-width="3" fill="none"/><rect x="8" y="18" width="48" height="34" rx="6" fill="url(#b)"/><path d="M8 32 H56" stroke="#9A6A40" stroke-width="1.6"/><rect x="28" y="29" width="8" height="6" rx="1.6" fill="#FFD04A"/>`+hl(14,23,4,1.6,0));
const chart=(up)=>IA(D(G1('b','white'))+sh(32,22,59)+`<rect x="8" y="8" width="48" height="46" rx="7" fill="url(#b)"/><path d="M14 14 V48 H50" stroke="#D2D2E2" stroke-width="2" fill="none"/><path d="${up?'M16 42 L26 32 L34 36 L46 18':'M16 18 L26 28 L34 24 L46 42'}" stroke="${up?'#5CBF6A':'#FF7A6E'}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${up?'M40 17 L47 17 L47 24':'M40 43 L47 43 L47 36'}" stroke="${up?'#5CBF6A':'#FF7A6E'}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
ART['📈']=()=>chart(1);ART['📉']=()=>chart(0);
ART['🏦']=()=>IA(D(G1('b','white'),G1('r','blue'))+sh(32,24,59)+`<path d="M6 22 L32 8 L58 22Z" fill="url(#r)"/><rect x="8" y="22" width="48" height="4" fill="#C8D6F0"/>`+[14,24,34,44].map(x=>`<rect x="${x}" y="28" width="6" height="20" rx="2" fill="url(#b)"/>`).join('')+`<rect x="6" y="48" width="52" height="6" rx="2" fill="#C8D6F0"/><circle cx="32" cy="17" r="3" fill="#FFE066"/>`);
ART['🎯']=()=>IA(sh(32,18,59)+[[22,'#FF7A6E'],[16,'#fff'],[10,'#FF7A6E'],[4,'#fff']].map(([r,c])=>`<circle cx="32" cy="31" r="${r}" fill="${c}"/>`).join('')+`<path d="M32 31 L52 11" stroke="#B89AF0" stroke-width="3" stroke-linecap="round"/><path d="M50 7 L56 13 L52 15 L48 11Z" fill="#8FE08A"/>`);
ART['🌪️']=()=>IA(D(G1('t','gray'))+[[8,52,8],[12,42,14],[18,30,20],[24,20,24],[30,12,28]].map(([y2,yy,w],i)=>`<ellipse cx="${32+i*1.4}" cy="${N(56-i*10)}" rx="${N(w*.8+6)}" ry="4" fill="url(#t)" opacity="${N(.95-i*.08)}"/>`).join(''));
ART['🎪']=()=>IA(D(G1('r','red'))+sh(32,24,59)+`<path d="M32 4 L58 26 H6Z" fill="url(#r)"/><path d="M32 4 L24 26 M32 4 L40 26" stroke="#fff" stroke-width="3"/><rect x="8" y="26" width="48" height="28" rx="3" fill="#fff"/><path d="M14 26 V54 M26 26 V54 M38 26 V54 M50 26 V54" stroke="#FF9FC8" stroke-width="4"/><path d="M26 54 Q32 38 38 54Z" fill="#8A6AD8"/><path d="M32 4 V-2" stroke="#8A84A8" stroke-width="1.4"/>`);
ART['🥾']=()=>IA(D(G1('b','brown',1,0))+sh(32,24,59)+`<path d="M14 8 H32 V30 Q48 32 54 40 Q56 46 52 48 H12 Q10 30 14 8Z" fill="url(#b)"/><path d="M18 14 H28 M18 20 H28 M18 26 H28" stroke="#FFE066" stroke-width="2"/><rect x="10" y="48" width="46" height="6" rx="3" fill="#5A5478"/>`);
ART['🌺']=()=>IA(D(rg('p',C.pink,.5,.5,.6))+sh(32,18,59)+[0,72,144,216,288].map(a=>`<ellipse cx="${N(32+12*Math.cos((a-90)*Math.PI/180))}" cy="${N(31+12*Math.sin((a-90)*Math.PI/180))}" rx="11" ry="9" fill="url(#p)" transform="rotate(${a} ${N(32+12*Math.cos((a-90)*Math.PI/180))} ${N(31+12*Math.sin((a-90)*Math.PI/180))})"/>`).join('')+`<circle cx="32" cy="31" r="5" fill="#FF7FB0"/><path d="M32 31 L44 20" stroke="#FFE066" stroke-width="2"/><circle cx="44" cy="20" r="2.4" fill="#FFE066"/>`);
ART['🪞']=()=>IA(D(G1('f','gold'),lg('g',S3('#FFFFFF','#DFF0FF','#A8D6FF'),1,1))+sh(32,16,59)+`<rect x="28" y="44" width="8" height="12" rx="3" fill="url(#f)"/><ellipse cx="32" cy="26" rx="18" ry="22" fill="url(#f)"/><ellipse cx="32" cy="26" rx="14" ry="18" fill="url(#g)"/><path d="M24 18 L30 12 M24 26 L36 14" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`);
ART['🔖']=()=>IA(D(G1('b','pink'))+sh(32,14,59)+`<path d="M20 6 H44 V56 L32 46 L20 56Z" fill="url(#b)"/><path d="${star(32,22,5)}" fill="#fff"/>`);
ART['📐']=()=>IA(D(G1('r','yellow',1,1))+sh(32,22,59)+`<path d="M8 54 L8 8 L54 54Z" fill="url(#r)"/><path d="M16 46 V30 L32 46Z" fill="#FFFDF0"/>`+[16,24,32,40].map(y=>`<path d="M8 ${y} H13" stroke="#E89E22" stroke-width="1.6"/>`).join(''));
ART['🩹']=()=>IA(D(G1('b','orange',1,0))+sh(32,22,59)+`<rect x="6" y="22" width="52" height="20" rx="10" fill="url(#b)" transform="rotate(-25 32 32)"/><rect x="22" y="24" width="20" height="16" rx="3" fill="#FFE8D0" transform="rotate(-25 32 32)"/>`+[[28,30],[34,28],[30,35],[36,33]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="#F0B080"/>`).join(''));
ART['📮']=()=>IA(D(G1('p','red'))+sh(32,16,59)+`<rect x="16" y="10" width="32" height="44" rx="8" fill="url(#p)"/><rect x="21" y="20" width="22" height="4" rx="2" fill="#7A3A4A"/><path d="${heart(32,36,5)}" fill="#fff" opacity=".85"/>`+hl(22,14,4,1.6,0));
ART['🦩']=()=>IA(D(G1('f','pink'))+sh(32,10,59)+`<path d="M34 44 V58 M34 50 L26 46" stroke="#EB7FAE" stroke-width="2.4" stroke-linecap="round" fill="none"/><ellipse cx="34" cy="36" rx="14" ry="10" fill="url(#f)"/><path d="M42 30 Q48 18 40 12 Q34 8 30 14" stroke="#FF9FC8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="31" cy="14" r="5" fill="#FF9FC8"/><path d="M26 14 Q22 18 24 22 L28 16Z" fill="#5A5478"/>`+dot(32,13,1.2));
ART['🐍']=()=>IA(D(G1('s','green',1,0))+sh(32,24,59)+`<path d="M8 48 Q20 56 30 46 Q40 36 50 44" stroke="url(#s)" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M50 44 Q58 50 56 36 Q54 24 44 24" stroke="url(#s)" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="42" cy="22" r="9" fill="#8FE08A"/>`+dot(39,20,1.8)+dot(46,20,1.8)+blush(37,25,2,1.2)+`<path d="M42 31 V35 L40 37 M42 35 L44 37" stroke="#FF7A6E" stroke-width="1.2" fill="none"/>`);
ART['🚤']=()=>IA(D(G1('b','white',1,0))+`<path d="M2 50 Q32 44 62 50 V58 H2Z" fill="#8CC8FF" opacity=".7"/><path d="M6 36 H58 L50 48 H14Z" fill="url(#b)"/><path d="M6 36 H58 L56 40 H8Z" fill="#FF7A6E"/><path d="M22 36 L28 24 H40 L42 36Z" fill="#BFE4FF"/>`+ln('M4 52 Q10 49 16 52','#fff',2));
ART['🧈']=()=>IA(D(G1('b','yellow',1,1))+sh(32,24,59)+`<ellipse cx="32" cy="46" rx="26" ry="8" fill="#F4F4FA"/><path d="M14 30 L36 22 L52 30 V40 L30 48 L14 40Z" fill="url(#b)"/><path d="M14 30 L30 38 L52 30" stroke="#FFF6C0" stroke-width="1.6" fill="none"/>`+hl(32,27,4,1.4,-15,.8));
ART['🔖']=ART['🔖'];
// 數字鍵帽（統一樣式）
['0','1','2','3','4','5','6','7','8','9'].forEach(n=>{ART[n+'️⃣']=()=>keycap(n)});ART['🔟']=()=>keycap('10');
ART['🐊']=()=>IA(D(G1('c','green',1,0))+sh(32,26,59)+`<path d="M48 40 Q60 44 62 52 Q54 50 46 46Z" fill="#5CBF6A"/><path d="M4 34 Q4 26 14 26 H40 Q50 26 52 34 Q52 46 40 46 H14 Q4 46 4 34Z" fill="url(#c)"/><path d="M14 26 Q16 18 22 20 Q26 16 30 22" fill="#8FE08A"/>`+dot(20,22,1.8)+`<path d="M6 36 H30" stroke="#44A060" stroke-width="1.4"/><path d="M10 36 L12 39 L14 36 M18 36 L20 39 L22 36" fill="#fff"/><rect x="16" y="44" width="6" height="8" rx="3" fill="#5CBF6A"/><rect x="36" y="44" width="6" height="8" rx="3" fill="#5CBF6A"/>`+[30,38,44].map(x=>`<circle cx="${x}" cy="30" r="1.6" fill="#44A060" opacity=".7"/>`).join(''));
// ---- 登記 ----
let UQ=0;
const uniq0=s=>{s=String(s==null?'':s);if(s.indexOf('id="')<0)return s;const ids=new Set();s.replace(/\sid="([^"]+)"/g,(m,i)=>{ids.add(i);return m});if(!ids.size)return s;
 const n='_w29'+(++UQ).toString(36);return s.replace(/(\sid="|url\(#|href="#)([^")\s]+)/g,(m,a,i)=>ids.has(i)?a+i+n:m)};
const added=[],kept=[];
const has=k=>{try{return !!Object.getOwnPropertyDescriptor(ICONART,k)}catch(e){return false}};
const def1=(k,get)=>{if(has(k)){kept.push(k);return}let ov=null;
 try{Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return ov!=null?ov:uniq0(get())}catch(e){return ov||''}},set(v){ov=v}});added.push(k)}catch(e){console.log('w29 icon',k,e)}};
const put=(k,get)=>{def1(k,get);const k2=k.replace(/️/g,'');if(k2!==k)def1(k2,get);else if(!/️/.test(k)&&/^[☀-➿⬀-⯿←-⇿⌀-⏿]$/.test(k))def1(k+'️',get)};
Object.keys(ART).forEach(k=>{if(typeof ART[k]==='function')put(k,ART[k])});
window.__w29icons={keys:Object.keys(ART),added,kept,ver:'2026-12-05'};
}catch(e){console.log('n29f icons',e)}}).toString()+')()')})();
