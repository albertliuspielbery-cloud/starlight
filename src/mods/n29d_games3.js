/* ================= 2.9 小遊戲變化（n29d_games3.js，GC29）—— 2026-12-05 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 挖化石、小小郵差、回收分類、英文動一動、王子舞會、星光舞台、腳踏車小路、世界大拼圖：大圖示開始選單（選玩法）、會動的背景（雲、鳥、蝴蝶、路人小動物）、
 * 每局隨機「小客人」事件、玩完給這個遊戲自己的收集品（KEEP29）。原本的玩法都保留，只包 SCREENS.*、不改別人的檔。
 * 寵物：恐龍、小飛龍、星星龍「吼」張嘴（補 PET28.DEF.mouth）；有正面中間格的寵物那格放大一點。
 * 說明見 dev/gc29.txt；新台詞 lines/GC29.tsv（沒錄音前只出字幕）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const GC=window.GC29=window.GC29||{v:{},last:{}};
let UQ=0;const uid=p=>(p||'gc')+(++UQ).toString(36)+Math.random().toString(36).slice(2,5);
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.38,cy=.32)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const hi=(x,y,rx,ry,r=-30,o=.7)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${r} ${x} ${y})"/>`;
const rnd=(a,b)=>a+Math.random()*(b-a);const pk=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sayS=parts=>{try{return say(parts)}catch(e){return Promise.resolve()}};
const AN_OK=k=>{try{return !!AN[k]}catch(e){return false}};

/* ---------- 1. 小圖示（收集品、選單卡用；64×64） ---------- */
const IC={
 sun:()=>{const g=uid('su');return `<defs>${rg(g,'#FFF3A0','#FFB820')}</defs>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="30" y="4" width="4" height="10" rx="2" fill="#FFC93C" transform="rotate(${a} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="15" fill="url(#${g})"/>${hi(26,26,5,3)}<circle cx="27" cy="31" r="1.6" fill="#7A4A2A"/><circle cx="37" cy="31" r="1.6" fill="#7A4A2A"/><path d="M28 37 Q32 40 36 37" stroke="#7A4A2A" stroke-width="1.6" fill="none" stroke-linecap="round"/>`},
 umbrella:()=>{const g=uid('um');return `<defs>${lg(g,'#FF9EC4','#E8608E')}</defs><path d="M8 32 Q10 10 32 9 Q54 10 56 32 Q50 27 44 32 Q38 27 32 32 Q26 27 20 32 Q14 27 8 32Z" fill="url(#${g})"/><path d="M32 9 V48 Q32 55 26 54" stroke="#8A6AB8" stroke-width="3" fill="none" stroke-linecap="round"/>${hi(20,18,6,2.6)}${[14,24,40,50].map(x=>`<path d="M${x} 44 l-2 5" stroke="#7CC4F0" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`},
 box:()=>{const g=uid('bx');return `<defs>${lg(g,'#F6CF96','#D9A05A')}</defs><path d="M10 22 L32 12 L54 22 V46 L32 56 L10 46Z" fill="url(#${g})"/><path d="M10 22 L32 32 L54 22 M32 32 V56" stroke="#C08446" stroke-width="1.6" fill="none"/><path d="M21 17 L43 27 V35" stroke="#FFF3DA" stroke-width="5" fill="none" opacity=".85"/><path d="M40 40 l3 -2 l3 2 l-3 2Z" fill="#E8608E"/>${hi(20,30,4,2,-20,.5)}`},
 heart:()=>{const g=uid('ht');return `<defs>${rg(g,'#FFB8D0','#F0608E')}</defs><path d="M32 54 Q8 38 10 22 Q12 10 24 11 Q30 12 32 19 Q34 12 40 11 Q52 10 54 22 Q56 38 32 54Z" fill="url(#${g})"/>${hi(21,20,5,3)}`},
 flower:()=>{const g=uid('fl');return `<defs>${rg(g,'#FFE680','#FFB020')}</defs>${[0,72,144,216,288].map(a=>`<ellipse cx="32" cy="18" rx="8" ry="11" fill="#FF9EC4" transform="rotate(${a} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="8" fill="url(#${g})"/>${hi(29,29,3,2)}`},
 star:()=>{const g=uid('sr');return `<defs>${rg(g,'#FFF3A0','#FFB820')}</defs><path d="M32 6 L39 23 L57 24 L43 36 L48 54 L32 44 L16 54 L21 36 L7 24 L25 23Z" fill="url(#${g})" stroke-linejoin="round"/>${hi(26,22,5,2.6)}`},
 moon:()=>{const g=uid('mo');return `<defs>${rg(g,'#FFF6C8','#F6D060')}</defs><path d="M40 8 Q20 12 18 32 Q20 52 40 56 Q26 46 26 32 Q26 18 40 8Z" fill="url(#${g})"/>${[[46,18],[50,34],[44,46]].map(([x,y])=>`<path d="M${x} ${y-4} l1.2 3 l3 1 l-3 1 l-1.2 3 l-1.2 -3 l-3 -1 l3 -1Z" fill="#FFE680"/>`).join('')}`},
 tree:()=>{const g=uid('tr');return `<defs>${rg(g,'#9BE07A','#3FA45A')}</defs><rect x="28" y="38" width="8" height="18" rx="3" fill="#A8744A"/><circle cx="32" cy="26" r="18" fill="url(#${g})"/><circle cx="24" cy="22" r="3" fill="#FF8FA8"/><circle cx="40" cy="30" r="3" fill="#FF8FA8"/>${hi(25,16,6,3)}`},
 shell:()=>{const g=uid('sh');return `<defs>${lg(g,'#FFE6EE','#F7A8BE')}</defs><path d="M32 54 L10 28 Q12 10 32 8 Q52 10 54 28Z" fill="url(#${g})"/>${[-16,-8,0,8,16].map(x=>`<path d="M32 52 L${32+x} 12" stroke="#E98AA6" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('')}${hi(22,20,5,3)}`},
 apple:()=>{const g=uid('ap');return `<defs>${rg(g,'#FF9A8A','#E0403A')}</defs><path d="M32 18 Q22 10 14 20 Q8 34 18 48 Q26 58 32 52 Q38 58 46 48 Q56 34 50 20 Q42 10 32 18Z" fill="url(#${g})"/><path d="M32 18 Q32 10 36 6" stroke="#7A5030" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M34 12 Q42 6 46 12 Q40 16 34 12Z" fill="#6CC06A"/>${hi(22,26,5,3)}`},
 book:()=>{const g=uid('bk');return `<defs>${lg(g,'#9AD0FF','#5A9AE8')}</defs><path d="M8 16 Q20 12 32 18 V54 Q20 48 8 52Z" fill="url(#${g})"/><path d="M56 16 Q44 12 32 18 V54 Q44 48 56 52Z" fill="#FFB8D0"/><path d="M14 24 Q20 22 26 25 M14 32 Q20 30 26 33 M38 25 Q44 22 50 24 M38 33 Q44 30 50 32" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85"/>`},
 bottle:()=>{const g=uid('bt');return `<defs>${lg(g,'#C8F0FF','#6CC4E8',1,0)}</defs><rect x="26" y="6" width="12" height="8" rx="2" fill="#3FA45A"/><path d="M26 14 H38 Q38 20 44 24 V52 Q44 58 38 58 H26 Q20 58 20 52 V24 Q26 20 26 14Z" fill="url(#${g})" opacity=".95"/><rect x="20" y="32" width="24" height="12" fill="#FFF3DA" opacity=".9"/><path d="M26 38 l6 -4 l6 4 l-6 4Z" fill="#3FA45A"/>${hi(25,26,2,6,0)}`},
 leaf:()=>{const g=uid('lf');return `<defs>${lg(g,'#B8F08A','#4FB860')}</defs><path d="M12 52 Q10 20 50 10 Q56 44 22 52Z" fill="url(#${g})"/><path d="M14 50 Q30 34 46 16" stroke="#2F8A48" stroke-width="2.2" fill="none" stroke-linecap="round"/>${hi(30,24,6,2.6,-40)}`},
 fan:()=>{const g=uid('fa');return `<defs>${lg(g,'#FFD0E4','#F08AB8')}</defs><path d="M32 50 L8 22 Q32 2 56 22Z" fill="url(#${g})"/>${[-18,-9,0,9,18].map(x=>`<path d="M32 50 L${32+x} 12" stroke="#fff" stroke-width="1.6" opacity=".8"/>`).join('')}<circle cx="32" cy="50" r="4" fill="#FFC93C"/><path d="M14 22 Q32 8 50 22" stroke="#FFC93C" stroke-width="2.4" fill="none"/>`},
 crown:()=>{const g=uid('cr');return `<defs>${lg(g,'#FFF0A0','#F0B020')}</defs><path d="M8 46 L12 18 L24 32 L32 12 L40 32 L52 18 L56 46Z" fill="url(#${g})"/><rect x="8" y="44" width="48" height="8" rx="3" fill="#F0B020"/>${[[20,48,'#FF8FA8'],[32,48,'#7CC4F0'],[44,48,'#9BE07A']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('')}${[[12,18],[32,12],[52,18]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#FF8FA8"/>`).join('')}${hi(22,30,4,2)}`},
 flowercrown:()=>`<path d="M8 36 Q32 52 56 36" stroke="#6CC06A" stroke-width="4" fill="none" stroke-linecap="round"/>${[[10,34,'#FF9EC4'],[21,42,'#FFE680'],[32,45,'#B8A0FF'],[43,42,'#FF9EC4'],[54,34,'#FFE680']].map(([x,y,c])=>`<g>${[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-5}" r="4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="3" fill="#fff"/></g>`).join('')}`,
 mic:()=>{const g=uid('mi');return `<defs>${rg(g,'#FFE6F2','#C8A0E8')}</defs><path d="M28 34 L24 58 Q32 62 40 58 L36 34Z" fill="#8A6AB8"/><circle cx="32" cy="22" r="14" fill="url(#${g})"/><path d="M20 20 H44 M21 26 H43" stroke="#fff" stroke-width="1.6" opacity=".7"/>${hi(26,15,5,2.6)}<path d="M50 10 l1.4 3.4 l3.4 1.4 l-3.4 1.4 l-1.4 3.4 l-1.4 -3.4 l-3.4 -1.4 l3.4 -1.4Z" fill="#FFC93C"/>`},
 ticket:()=>{const g=uid('tk');return `<defs>${lg(g,'#FFE680','#FFB020',1,0)}</defs><path d="M6 18 H58 V28 Q52 32 58 36 V46 H6 V36 Q12 32 6 28Z" fill="url(#${g})"/><path d="M20 18 V46" stroke="#fff" stroke-width="2" stroke-dasharray="3 3"/><path d="M38 24 l2.6 5.4 l6 .8 l-4.4 4.2 l1 6 l-5.2 -2.8 l-5.2 2.8 l1 -6 l-4.4 -4.2 l6 -.8Z" fill="#FF8FA8"/>`},
 light:()=>{const g=uid('lt');return `<defs>${lg(g,'#FFF6C8','rgba(255,246,200,0)')}</defs><path d="M24 20 L6 58 H58 L40 20Z" fill="url(#${g})" opacity=".8"/><rect x="20" y="8" width="24" height="14" rx="5" fill="#8A6AB8"/><circle cx="32" cy="22" r="6" fill="#FFF3A0"/>`},
 bell:()=>{const g=uid('bl');return `<defs>${rg(g,'#FFF0A0','#E8A820')}</defs><path d="M14 44 Q16 18 32 16 Q48 18 50 44Z" fill="url(#${g})"/><rect x="10" y="42" width="44" height="7" rx="3.5" fill="#E8A820"/><circle cx="32" cy="52" r="4" fill="#C88010"/><circle cx="32" cy="13" r="3.4" fill="#E8A820"/>${hi(24,26,4,6,10)}`},
 helmet:()=>{const g=uid('hm');return `<defs>${lg(g,'#9AD8FF','#4F8FE8')}</defs><path d="M8 40 Q8 14 32 12 Q56 14 56 40Z" fill="url(#${g})"/><path d="M20 15 L22 38 M32 12 V40 M44 15 L42 38" stroke="#fff" stroke-width="2.4" opacity=".55"/><rect x="6" y="38" width="52" height="6" rx="3" fill="#3A70C8"/><path d="M14 44 Q16 54 24 54" stroke="#3A70C8" stroke-width="2.4" fill="none"/>${hi(20,22,5,3)}`},
 flag:()=>`<path d="M16 8 V58" stroke="#8A6A4A" stroke-width="3.4" stroke-linecap="round"/><path d="M18 10 Q30 6 38 12 Q46 18 56 12 V34 Q46 40 38 34 Q30 28 18 32Z" fill="#FF8FA8"/><path d="M18 18 Q30 14 38 20 Q46 26 56 20" stroke="#FFE680" stroke-width="3" fill="none"/>`,
 bike:()=>`<circle cx="16" cy="42" r="11" fill="none" stroke="#4F8FE8" stroke-width="4"/><circle cx="48" cy="42" r="11" fill="none" stroke="#4F8FE8" stroke-width="4"/><path d="M16 42 L26 26 H42 L48 42 M26 26 L32 42 L42 26 M24 20 H32" stroke="#FF6FA0" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="42" r="3" fill="#FFC93C"/>`,
 rainbow:()=>`${['#FF8FA8','#FFC93C','#9BE07A','#7CC4F0','#B8A0FF'].map((c,i)=>`<path d="M${8+i*4} 48 A${24-i*4} ${24-i*4} 0 0 1 ${56-i*4} 48" stroke="${c}" stroke-width="4.4" fill="none"/>`).join('')}<ellipse cx="12" cy="50" rx="8" ry="5" fill="#fff"/><ellipse cx="52" cy="50" rx="8" ry="5" fill="#fff"/>`,
 ammonite:()=>{const g=uid('am');return `<defs>${rg(g,'#F4DCB0','#C89A5A')}</defs><circle cx="32" cy="32" r="24" fill="url(#${g})"/><path d="M32 32 m0 -4 a4 4 0 1 1 -4 4 a8 8 0 1 1 8 8 a12 12 0 1 1 -12 -12 a16 16 0 1 1 16 16 a20 20 0 1 1 -20 -20" stroke="#9A6A3A" stroke-width="2.2" fill="none" stroke-linecap="round"/>${hi(22,20,6,3)}`},
 tooth:()=>{const g=uid('to');return `<defs>${lg(g,'#FFFDF4','#E8D8B0')}</defs><path d="M20 10 Q32 4 44 10 Q46 30 36 56 Q32 60 28 56 Q18 30 20 10Z" fill="url(#${g})"/><path d="M24 14 Q32 10 40 14" stroke="#D8C090" stroke-width="2" fill="none"/>${hi(27,22,3,7,0)}`},
 foot:()=>{const g=uid('ft');return `<defs>${rg(g,'#E8C890','#B08040')}</defs><ellipse cx="32" cy="40" rx="12" ry="14" fill="url(#${g})"/><ellipse cx="18" cy="20" rx="5" ry="9" fill="#B08040" transform="rotate(-24 18 20)"/><ellipse cx="32" cy="14" rx="5" ry="10" fill="#B08040"/><ellipse cx="46" cy="20" rx="5" ry="9" fill="#B08040" transform="rotate(24 46 20)"/>`},
 shellfossil:()=>{const g=uid('sf');return `<defs>${lg(g,'#E8D4B0','#B8946A')}</defs><path d="M32 56 Q8 46 10 26 Q14 8 32 8 Q50 8 54 26 Q56 46 32 56Z" fill="url(#${g})"/>${[-14,-7,0,7,14].map(x=>`<path d="M32 54 Q${32+x*1.3} 30 ${32+x} 10" stroke="#8A6A40" stroke-width="1.8" fill="none" opacity=".7"/>`).join('')}`},
 globe:()=>{const g=uid('gl');return `<defs>${rg(g,'#A8DCFF','#4F8FE8')}</defs><circle cx="32" cy="32" r="24" fill="url(#${g})"/><path d="M18 20 Q26 16 30 22 Q28 30 20 30 Q14 26 18 20Z M36 30 Q46 26 50 34 Q48 46 40 48 Q34 42 36 30Z M24 40 Q30 40 30 46 Q26 50 22 46Z" fill="#8AD47A"/>${hi(22,18,6,3)}`},
 piece:()=>{const g=uid('pc');return `<defs>${lg(g,'#FFD0E4','#B8A0FF')}</defs><path d="M12 18 H26 Q24 8 32 8 Q40 8 38 18 H52 V32 Q62 30 62 38 Q62 46 52 44 V56 H12 V44 Q22 46 22 38 Q22 30 12 32Z" fill="url(#${g})"/>${hi(20,26,5,3)}`},
 note:()=>`<path d="M24 46 V14 L50 8 V40" stroke="#8A6AB8" stroke-width="4" fill="none" stroke-linejoin="round"/><ellipse cx="18" cy="46" rx="8" ry="6" fill="#8A6AB8"/><ellipse cx="44" cy="40" rx="8" ry="6" fill="#8A6AB8"/>`,
 pigeon:()=>{const g=uid('pg');return `<defs>${rg(g,'#E8ECF6','#A8B0C8')}</defs><ellipse cx="34" cy="38" rx="20" ry="14" fill="url(#${g})"/><circle cx="20" cy="24" r="10" fill="#C8D0E4"/><path d="M10 24 l-6 2 l6 2Z" fill="#FFB020"/><circle cx="18" cy="22" r="1.8" fill="#2A2266"/><path d="M30 34 Q44 24 52 32 Q44 40 30 38Z" fill="#B8C0D8"/><rect x="34" y="40" width="14" height="10" rx="1.6" fill="#fff"/><path d="M34 40 l7 5 l7 -5" stroke="#FF8FA8" stroke-width="1.4" fill="none"/>`},
};
const icon=(k,sz)=>`<svg viewBox="0 0 64 64"${sz?` width="${sz}" height="${sz}"`:''} aria-hidden="true">${(IC[k]||IC.star)()}</svg>`;
// 收集品外框：郵票（鋸齒邊）、徽章（圓）、小卡（圓角）
const frame=(kind,bg,inner)=>{const g=uid('fr');
 if(kind==='stamp'){const per=[];for(let i=0;i<9;i++){const p=8+i*10.5;per.push(`<circle cx="${p}" cy="4" r="3.2"/><circle cx="${p}" cy="96" r="3.2"/><circle cx="4" cy="${p}" r="3.2"/><circle cx="96" cy="${p}" r="3.2"/>`)}
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>${lg(g,'#FFFFFF','#F4EEFF')}<mask id="${g}m"><rect width="100" height="100" fill="#fff"/><g fill="#000">${per.join('')}</g></mask></defs><rect x="2" y="2" width="96" height="96" rx="4" fill="url(#${g})" mask="url(#${g}m)"/><rect x="12" y="12" width="76" height="76" rx="6" fill="${bg}"/><g transform="translate(18 16) scale(1)">${inner}</g><text x="50" y="86" text-anchor="middle" font-size="9" fill="#fff" opacity=".9" style="font:800 9px var(--latin)">STAR POST</text></svg>`}
 if(kind==='badge')return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>${rg(g,'#FFFFFF',bg)}</defs><circle cx="50" cy="50" r="46" fill="${bg}"/><circle cx="50" cy="50" r="40" fill="url(#${g})"/><circle cx="50" cy="50" r="40" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="4 4" opacity=".8"/><g transform="translate(18 18)">${inner}</g>${hi(30,24,10,5,-30,.45)}</svg>`;
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs>${lg(g,'#FFFFFF',bg)}</defs><rect x="6" y="6" width="88" height="88" rx="18" fill="url(#${g})"/><rect x="6" y="6" width="88" height="88" rx="18" fill="none" stroke="${bg}" stroke-width="4"/><g transform="translate(18 16)">${inner}</g></svg>`};
const KART=(kind,bg,ic)=>()=>frame(kind,bg,`<svg width="64" height="64" viewBox="0 0 64 64">${(IC[ic]||IC.star)()}</svg>`);
// 每個遊戲的收集品：[id, 名字, 外框, 底色, 圖示]
const KEEPS={
 stamp:[['st_sun','晴天郵票','stamp','#7CC4F0','sun'],['st_rain','雨傘郵票','stamp','#9AA8E8','umbrella'],['st_box','包裹郵票','stamp','#F0B870','box'],['st_pigeon','鴿子郵票','stamp','#8AD4B0','pigeon'],['st_flower','小花郵票','stamp','#FFB0CC','flower'],['st_heart','愛心郵票','stamp','#B8A0FF','heart']],
 recycle:[['rc_park','公園小樹徽章','badge','#6CC06A','tree'],['rc_beach','海邊貝殼徽章','badge','#6CC4E8','shell'],['rc_kitchen','廚房蘋果徽章','badge','#F08A7A','apple'],['rc_school','教室小書徽章','badge','#8A9AE8','book'],['rc_bottle','回收瓶子徽章','badge','#4FB8A8','bottle'],['rc_leaf','綠葉徽章','badge','#8AC860','leaf']],
 dance:[['dc_fan','舞會小扇子','card','#F08AB8','fan'],['dc_flower','花園花冠','card','#8AC860','flowercrown'],['dc_moon','星空月亮髮夾','card','#8A7AE0','moon'],['dc_crown','舞會小皇冠','card','#F0B020','crown'],['dc_note','華爾滋音符','card','#B8A0FF','note']],
 stage:[['sg_mic','閃亮麥克風','card','#C8A0E8','mic'],['sg_ticket','舞台入場券','card','#FFB020','ticket'],['sg_light','舞台燈','card','#8A6AB8','light'],['sg_star','明星星星','card','#FFC93C','star'],['sg_rainbow','彩虹舞台','card','#7CC4F0','rainbow']],
 bike:[['bk_sun','晴天騎車貼紙','badge','#FFC93C','sun'],['bk_rain','雨天騎車貼紙','badge','#7CA8E8','umbrella'],['bk_moon','傍晚騎車貼紙','badge','#9A7AD8','moon'],['bk_bell','腳踏車鈴鐺','badge','#E8A820','bell'],['bk_helmet','安全帽貼紙','badge','#4F8FE8','helmet'],['bk_bike','小腳踏車貼紙','badge','#FF8FA8','bike']],
 fossil:[['fs_ammonite','菊石','card','#C89A5A','ammonite'],['fs_tooth','恐龍牙齒','card','#D8C090','tooth'],['fs_foot','恐龍腳印','card','#B08040','foot'],['fs_shell','貝殼化石','card','#B8946A','shellfossil']],
 puzzle:[['pz_globe','小地球','badge','#4F8FE8','globe'],['pz_piece','彩色拼圖片','badge','#B8A0FF','piece'],['pz_flag','小旗子','badge','#FF8FA8','flag'],['pz_rainbow','彩虹','badge','#7CC4F0','rainbow']],
 english:[['en_star','英文小星星','card','#FFC93C','star'],['en_note','英文音符','card','#B8A0FF','note'],['en_heart','英文愛心','card','#FF8FA8','heart'],['en_sun','英文太陽','card','#FFB020','sun'],['en_rainbow','英文彩虹','card','#7CC4F0','rainbow']],
};
GC.KEEPS=KEEPS;GC.icon=icon;
GC.keepArt=(cat,id)=>{const r=(KEEPS[cat]||[]).find(x=>x[0]===id);return r?KART(r[2],r[3],r[4])():''};
// 給收集品：先給這次玩法的那一個；已經有了就給還沒有的；全部都有就回 have
GC.give=(cat,want)=>{const L=KEEPS[cat]||[];if(!L.length)return null;const has=id=>{try{return !!(window.KEEP29&&KEEP29.has(cat,id))}catch(e){return false}};
 let r=L.find(x=>x[0]===want&&!has(x[0]))||shuf(L.filter(x=>!has(x[0])))[0]||L.find(x=>x[0]===want)||pk(L);
 const svg=KART(r[2],r[3],r[4])();let st='';try{st=window.KEEP29?KEEP29.add(cat,r[0],{name:r[1],svg}):'none'}catch(e){console.log('gc29 keep',e)}
 return {id:r[0],name:r[1],svg,st}};
// 結束卡：等「再玩一次」出現，在卡片上加收集品
GC.watchEnd=(game,cat,want,live)=>{let done=0;const t=setInterval(()=>{try{
  if(!live()||done){clearInterval(t);return}
  const b=[...document.querySelectorAll('#screen button, .overlay button')].find(x=>/^\s*再(玩|跳|挖|拼|騎)一次/.test(x.textContent||'')&&x.offsetParent);if(!b)return;
  const card=b.closest('.card')||b.closest('.ch5mc')||b.parentElement;if(!card||card.querySelector('.gc9got'))return;done=1;clearInterval(t);
  const g=GC.give(cat,typeof want==='function'?want():want);if(!g)return;
  const row=card.querySelector('.row')||b.parentElement;const d=document.createElement('div');d.className='gc9got'+(g.st==='new'?' new':'');
  d.innerHTML=`<span class="gc9gi">${g.svg}</span><span class="gc9gt"><small>${g.st==='new'?'收藏櫃新收藏':'收藏櫃'}</small><b>${g.name}</b></span>`;
  if(getComputedStyle(card).position==='static')card.style.position='relative';card.appendChild(d);if(g.st==='new'){try{sfx('gem')}catch(e){}setTimeout(()=>{if(live())sayS(['放進我的家的收藏櫃囉！'])},2600)}
 }catch(e){console.log('gc29 end',e);clearInterval(t)}},400)};

/* ---------- 2. 會動的背景 ---------- */
// spec：{cloud:n, bird:n, fly:[動物...], walk:[動物...], firefly:n, star:n, rain:1, petal:n, leaf:n, balloon:n, bubble:n, snow:n}
const CLOUD=(w)=>{const g=uid('cl');return `<svg viewBox="0 0 120 50" aria-hidden="true"><defs>${lg(g,'#FFFFFF','#E8F0FF')}</defs><path d="M14 44 Q2 44 4 34 Q6 24 18 26 Q20 10 38 12 Q48 2 62 10 Q78 4 86 18 Q104 14 108 30 Q118 34 112 44Z" fill="url(#${g})" opacity="${w||.95}"/></svg>`};
GC.amb=(host,spec,opt={})=>{if(!host)return null;const old=host.querySelector(':scope > .gc9amb');if(old)old.remove();
 const L=document.createElement('div');L.className='gc9amb'+(calm()?' still':'')+(opt.cls?' '+opt.cls:'');L.setAttribute('aria-hidden','true');let h='';
 const n=k=>spec[k]|0;
 for(let i=0;i<n('cloud');i++)h+=`<i class="gc9mv gc9cl" style="--y:${rnd(2,22).toFixed(1)}%;--d:${rnd(50,80).toFixed(0)}s;--dl:-${rnd(0,60).toFixed(0)}s;--w:${rnd(11,19).toFixed(0)}%"><b>${CLOUD(rnd(.75,.95).toFixed(2))}</b></i>`;
 (spec.fly||[]).forEach((k,i)=>{if(!AN_OK(k))return;h+=`<i class="gc9mv gc9fly" style="--y:${rnd(6,30).toFixed(1)}%;--d:${rnd(16,26).toFixed(0)}s;--dl:-${rnd(0,20).toFixed(0)}s;--w:${(k==='butterfly'||k==='bee'||k==='ladybug'?5.5:7).toFixed(1)}%"><b class="gc9bob">${animal(k)}</b></i>`});
 (spec.walk||[]).forEach((k,i)=>{if(!AN_OK(k))return;const dir=i%2?'l':'r';h+=`<i class="gc9mv gc9walk ${dir}" style="--y:${(opt.ground||86)+rnd(-3,3)}%;--d:${rnd(26,40).toFixed(0)}s;--dl:-${rnd(0,30).toFixed(0)}s;--w:${(opt.walkW||9)}%"><b class="gc9hop">${animal(k)}</b></i>`});
 for(let i=0;i<n('firefly');i++)h+=`<i class="gc9ff" style="left:${rnd(4,96).toFixed(1)}%;top:${rnd(20,80).toFixed(1)}%;--d:${rnd(3,6).toFixed(1)}s;--dl:-${rnd(0,5).toFixed(1)}s"></i>`;
 for(let i=0;i<n('star');i++)h+=`<i class="gc9st" style="left:${rnd(2,98).toFixed(1)}%;top:${rnd(2,40).toFixed(1)}%;--d:${rnd(1.6,3.6).toFixed(1)}s;--dl:-${rnd(0,3).toFixed(1)}s;--s:${rnd(5,11).toFixed(0)}px"></i>`;
 if(spec.shoot)h+=`<i class="gc9shoot"></i>`;
 for(let i=0;i<n('petal');i++)h+=`<i class="gc9fall gc9pt" style="left:${rnd(0,98).toFixed(1)}%;--d:${rnd(7,12).toFixed(1)}s;--dl:-${rnd(0,12).toFixed(1)}s;--c:${pk(['#FFB0CC','#FFD0E4','#FFE680','#FFFFFF'])}"></i>`;
 for(let i=0;i<n('leaf');i++)h+=`<i class="gc9fall gc9lf" style="left:${rnd(0,98).toFixed(1)}%;--d:${rnd(8,13).toFixed(1)}s;--dl:-${rnd(0,13).toFixed(1)}s;--c:${pk(['#9BE07A','#F6C25A','#F0A060','#8AD47A'])}"></i>`;
 for(let i=0;i<n('snow');i++)h+=`<i class="gc9fall gc9sn" style="left:${rnd(0,98).toFixed(1)}%;--d:${rnd(6,11).toFixed(1)}s;--dl:-${rnd(0,11).toFixed(1)}s"></i>`;
 for(let i=0;i<n('balloon');i++)h+=`<i class="gc9bal" style="left:${rnd(4,94).toFixed(1)}%;--d:${rnd(14,22).toFixed(0)}s;--dl:-${rnd(0,20).toFixed(0)}s;--c:${pk(['#FF8FA8','#FFC93C','#7CC4F0','#9BE07A','#B8A0FF'])}"></i>`;
 for(let i=0;i<n('bubble');i++)h+=`<i class="gc9bub" style="left:${rnd(4,94).toFixed(1)}%;--d:${rnd(6,10).toFixed(1)}s;--dl:-${rnd(0,9).toFixed(1)}s;--s:${rnd(8,18).toFixed(0)}px"></i>`;
 if(spec.rain)h+=`<i class="gc9rain"></i><i class="gc9rain b"></i>`;
 L.innerHTML=h;
 const ref=opt.after?host.querySelector(opt.after):null;if(ref&&ref.nextSibling)host.insertBefore(L,ref.nextSibling);else if(ref)host.appendChild(L);else host.insertBefore(L,host.firstChild);
 return L};

/* ---------- 3. 小客人事件（每局隨機一次：小動物走進來，身上有星星，點牠就開心跳、星星飛出來） ---------- */
GC.guest=(host,live,opt={})=>{if(!host)return;const who=pk((opt.who||['bunny','hedgehog','duck','squirrel','kitten','dog']).filter(AN_OK));if(!who)return;
 const t0=rnd(opt.min||9000,opt.max||22000);setTimeout(()=>{try{if(!live()||!host.isConnected)return;
  const g=document.createElement('button');g.className='gc9guest'+(calm()?' still':'');g.setAttribute('aria-label','小客人');g.style.setProperty('--y',(opt.y||84)+'%');g.style.setProperty('--w',(opt.w||12)+'%');g.style.setProperty('--end',(opt.end||6)+'%');
  g.innerHTML=`<span class="gc9gb">${animal(who)}</span><span class="gc9gs">${icon(opt.gift||'star')}</span>`;host.appendChild(g);
  let tapped=0;g.onclick=e=>{e.stopPropagation();if(tapped)return;tapped=1;g.classList.add('yay');try{sfx('ding22')}catch(_){}try{burstEl(g,18)}catch(_){}
   sayS([pk(['小客人好開心！','謝謝你跟我打招呼！','小客人說：你好！'])]);setTimeout(()=>{g.classList.add('out')},1600);setTimeout(()=>g.remove(),4200)};
  setTimeout(()=>{if(!tapped)g.classList.add('out')},opt.stay||9000);setTimeout(()=>{if(g.isConnected)g.remove()},(opt.stay||9000)+3200);
 }catch(e){console.log('gc29 guest',e)}},t0)};

/* ---------- 4. 大圖示開始選單 ---------- */
// GC.menu({game,title,sub,host,cards:[{v,name,pic,line}],onPick,bg})
GC.menu=o=>{const host=o.host||document.getElementById('screen');
 const last=GC.last[o.game];let def=o.cards.find(c=>c.v!==last)||o.cards[0];if(o.def)def=o.cards.find(c=>c.v===o.def)||def;
 const html=`<div class="ch5menu gc9menu" id="gc9menu"><div class="ch5mc gc9mc">
  <div class="ch5mh"><span class="ch5mi">${o.icon||''}</span><div><b>${o.title}</b><small>${o.sub||'要玩哪一種呢？'}</small></div></div>
  <div class="gc9row n${o.cards.length}">${o.cards.map(c=>`<button class="ch5opt gc9opt${c.v===def.v?' sel':''}" data-v="${c.v}" aria-label="${c.name}"><span class="gc9pic">${c.pic}</span><b>${c.name}</b></button>`).join('')}</div>
  <button class="btn ch5go gc9go" id="gc9go">出發！</button></div></div>`;
 let wrap;if(o.into){o.into.insertAdjacentHTML('beforeend',html);wrap=o.into.querySelector('#gc9menu')}
 else{host.innerHTML=`<div class="dball gc9m ${o.cls||''}"><div class="phead"><button class="btn2 small p88back" id="gc9back">回遊樂園</button><h2 class="gtitle">${o.title}</h2><span class="phsp"></span></div><div class="gc9stage" id="gc9stage">${o.bg||''}</div>${html}</div>`;
  wrap=host.querySelector('#gc9menu');const bk=host.querySelector('#gc9back');if(bk)bk.onclick=()=>{try{hush()}catch(e){}go(o.back||'park')};
  if(o.amb)GC.amb(host.querySelector('#gc9stage'),o.amb,{after:'svg'})}
 let cur=def.v;const opts=[...wrap.querySelectorAll('.gc9opt')];
 opts.forEach(b=>b.onclick=()=>{cur=b.dataset.v;opts.forEach(x=>x.classList.toggle('sel',x===b));try{sfx('pop')}catch(e){}const c=o.cards.find(x=>x.v===cur);try{hush()}catch(e){}if(c&&c.line)sayS([c.line])});
 wrap.querySelector('#gc9go').onclick=()=>{try{hush()}catch(e){}try{sfx('pop')}catch(e){}GC.last[o.game]=cur;GC.v[o.game]=cur;if(o.into)wrap.remove();o.onPick(cur)};
 sayS([o.ask||'要玩哪一種呢？']);return wrap};
// 預覽用的小場景圖（選單卡上）
const PIC=(sky1,sky2,ground,extra)=>{const g=uid('pc'),h=uid('pg');return `<svg viewBox="0 0 120 80" aria-hidden="true"><defs>${lg(g,sky1,sky2)}${lg(h,ground[0],ground[1])}</defs><rect width="120" height="80" rx="10" fill="url(#${g})"/><path d="M0 56 Q30 46 60 54 Q90 62 120 50 V80 H0Z" fill="url(#${h})"/>${extra||''}</svg>`};
GC.PIC=PIC;

/* ---------- 5. 大場景（800×400；給郵差、腳踏車選單、回收公園加細節） ---------- */
const house=(x,y,w,c,roof,lit)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${w*.8}" rx="4" fill="${c}"/><path d="M${x-6} ${y+2} L${x+w/2} ${y-w*.5} L${x+w+6} ${y+2}Z" fill="${roof}"/><rect x="${x+w*.14}" y="${y+w*.18}" width="${w*.24}" height="${w*.22}" rx="3" fill="${lit?'#FFE9A0':'#BFE6FF'}"/><rect x="${x+w*.62}" y="${y+w*.18}" width="${w*.24}" height="${w*.22}" rx="3" fill="${lit?'#FFE9A0':'#BFE6FF'}"/><rect x="${x+w*.38}" y="${y+w*.44}" width="${w*.24}" height="${w*.36}" rx="${w*.1}" fill="#B07A4A"/></g>`;
const treeS=(x,y,s,c1,c2)=>{const g=uid('tg');return `<g><defs>${rg(g,c1||'#A8E880',c2||'#4FA85A')}</defs><rect x="${x-3*s}" y="${y}" width="${6*s}" height="${22*s}" rx="${2*s}" fill="#A8744A"/><circle cx="${x}" cy="${y-4*s}" r="${18*s}" fill="url(#${g})"/>${hi(x-6*s,y-12*s,6*s,3*s,-30,.5)}</g>`};
const flowerS=(x,y,c)=>`<g>${[0,72,144,216,288].map(a=>`<circle cx="${x}" cy="${y-4}" r="3.2" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="2.4" fill="#FFE680"/></g>`;
const bushS=(x,y,s)=>{const g=uid('bs');return `<g><defs>${rg(g,'#9BE07A','#4FA85A')}</defs><ellipse cx="${x}" cy="${y}" rx="${30*s}" ry="${16*s}" fill="url(#${g})"/>${flowerS(x-12*s,y-6*s,'#FF9EC4')}${flowerS(x+10*s,y-9*s,'#FFFFFF')}</g>`};
const bench=(x,y)=>`<g><rect x="${x}" y="${y}" width="70" height="8" rx="3" fill="#C8884A"/><rect x="${x}" y="${y-18}" width="70" height="7" rx="3" fill="#D89A5A"/><rect x="${x+6}" y="${y+6}" width="5" height="16" fill="#7A5A4A"/><rect x="${x+59}" y="${y+6}" width="5" height="16" fill="#7A5A4A"/></g>`;
const lamp=(x,y,on)=>`<g><rect x="${x-2.5}" y="${y}" width="5" height="70" rx="2" fill="#5A6A8A"/><circle cx="${x}" cy="${y}" r="9" fill="${on?'#FFF0A0':'#E8F0FF'}"/>${on?`<circle cx="${x}" cy="${y}" r="22" fill="#FFF0A0" opacity=".25"/>`:''}</g>`;
GC.scene=(kind)=>{const g=uid('sk'),h=uid('gr'),r=uid('rd');
 const T={day:['#7CCBFF','#D8F2FF','#9BE07A','#5FBF62'],dusk:['#FF9E7A','#FFD6A0','#8ACB6A','#4E9F58'],rain:['#9AB0D0','#D4E0EE','#8FC88A','#5A9F62'],night:['#2A2A6A','#5A4A9A','#3E7A5A','#2A5A48']}[kind]||['#7CCBFF','#D8F2FF','#9BE07A','#5FBF62'];
 const lit=kind==='dusk'||kind==='night';
 return `<defs>${lg(g,T[0],T[1])}${lg(h,T[2],T[3])}${lg(r,'#F4E2C4','#E0C69C')}</defs><rect width="800" height="400" fill="url(#${g})"/>
 ${kind==='day'?`<circle cx="690" cy="70" r="40" fill="#FFE680"/><circle cx="690" cy="70" r="56" fill="#FFF3A0" opacity=".35"/>`:kind==='dusk'?`<circle cx="640" cy="170" r="46" fill="#FFD06A" opacity=".9"/>`:kind==='night'?`<path d="M650 50 Q620 60 622 90 Q630 118 660 116 Q636 104 638 82 Q640 60 650 50Z" fill="#FFF3B0"/>`:''}
 <path d="M0 230 Q120 170 260 210 Q400 160 540 205 Q680 170 800 200 V400 H0Z" fill="${T[2]}" opacity=".7"/>
 ${house(60,170,70,'#FFE6D0','#E88A7A',lit)}${house(190,182,60,'#E0F0FF','#7A9AE8',lit)}${house(520,176,66,'#FFF3C8','#8AC86A',lit)}${house(660,168,74,'#F4E0FF','#C08AE0',lit)}
 ${treeS(160,215,1.1)}${treeS(330,205,1.3)}${treeS(470,212,1)}${treeS(760,210,1.2)}
 <path d="M0 262 Q200 248 400 258 Q600 268 800 254 V400 H0Z" fill="url(#${h})"/>
 <path d="M300 400 Q340 320 400 262 Q460 320 500 400Z" fill="url(#${r})" opacity=".95"/>
 ${bushS(120,300,1)}${bushS(690,306,1.1)}${bench(560,320)}${lamp(260,250,lit)}${lamp(540,250,lit)}
 ${[[40,340,'#FF9EC4'],[80,360,'#FFE680'],[200,350,'#B8A0FF'],[620,370,'#FF9EC4'],[740,350,'#FFFFFF'],[770,380,'#FFE680']].map(([x,y,c])=>flowerS(x,y,c)).join('')}`};
// 公園細節（疊在回收分類原本背景的前面一層，下緣）
GC.parkFront=()=>`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${treeS(40,300,1.4,'#8AE070','#3F9A4A')}${treeS(770,296,1.5,'#8AE070','#3F9A4A')}<path d="M0 392 Q400 376 800 392 V400 H0Z" fill="#7CCB5A"/>${bushS(70,380,1.2)}${bushS(760,384,1.3)}${bench(600,350)}${lamp(560,300,false)}${[[150,388,'#FF9EC4'],[190,394,'#FFE680'],[230,386,'#B8A0FF'],[700,394,'#FF9EC4'],[460,396,'#FFFFFF']].map(([x,y,c])=>flowerS(x,y,c)).join('')}</svg>`;

/* ---------- 6. 共用 CSS ---------- */
const css=`
.gc9amb{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.gc9mv{position:absolute;left:0;top:var(--y);width:100%;height:0;animation:gc9x var(--d) linear infinite;animation-delay:var(--dl)}
.gc9mv>b{position:absolute;left:0;top:0;width:var(--w);display:block}
.gc9mv>b svg{width:100%;height:auto;display:block}
.gc9walk>b{transform:translateY(-100%)}
.gc9walk.l{animation-name:gc9xl}.gc9walk.l>b svg{transform:scaleX(-1)}
@keyframes gc9x{from{transform:translateX(-22%)}to{transform:translateX(100%)}}
@keyframes gc9xl{from{transform:translateX(100%)}to{transform:translateX(-22%)}}
.gc9bob{animation:gc9bob 1.4s ease-in-out infinite}
@keyframes gc9bob{0%,100%{translate:0 0}50%{translate:0 -10px}}
.gc9hop{animation:gc9hop .62s ease-in-out infinite}
@keyframes gc9hop{0%,100%{translate:0 0;rotate:0deg}25%{translate:0 -4px;rotate:-3deg}75%{translate:0 -4px;rotate:3deg}}
.gc9ff{position:absolute;width:9px;height:9px;border-radius:50%;background:#FFF6A0;box-shadow:0 0 10px 4px rgba(255,240,140,.7);animation:gc9ff var(--d) ease-in-out infinite;animation-delay:var(--dl)}
@keyframes gc9ff{0%,100%{opacity:.15;translate:0 0}50%{opacity:1;translate:14px -18px}}
.gc9st{position:absolute;width:var(--s);height:var(--s);background:#FFF6C8;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:gc9tw var(--d) ease-in-out infinite;animation-delay:var(--dl)}
@keyframes gc9tw{0%,100%{opacity:.25}50%{opacity:1}}
.gc9shoot{position:absolute;left:10%;top:8%;width:90px;height:3px;border-radius:3px;background:linear-gradient(90deg,rgba(255,255,255,0),#FFF6C8);transform:rotate(18deg);opacity:0;animation:gc9sh 7s ease-in 2s infinite}
@keyframes gc9sh{0%{opacity:0;translate:0 0}4%{opacity:1}14%{opacity:0;translate:420px 140px}100%{opacity:0;translate:420px 140px}}
.gc9fall{position:absolute;top:-6%;width:12px;height:10px;background:var(--c,#FFB0CC);border-radius:60% 10% 60% 10%;animation:gc9fall var(--d) linear infinite;animation-delay:var(--dl)}
.gc9sn{background:#fff;border-radius:50%;width:9px;height:9px;opacity:.9}
@keyframes gc9fall{from{transform:translateY(0) rotate(0)}to{transform:translateY(115cqh) rotate(540deg)}}
.gc9amb{container-type:size}
.gc9bal{position:absolute;bottom:-14%;width:26px;height:32px;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 35% 30%,#fff 0 12%,var(--c) 40%);animation:gc9up var(--d) linear infinite;animation-delay:var(--dl)}
.gc9bal::after{content:'';position:absolute;left:50%;top:100%;width:1.5px;height:26px;background:rgba(90,80,140,.5)}
@keyframes gc9up{from{transform:translateY(0)}to{transform:translateY(-130cqh)}}
.gc9bub{position:absolute;bottom:-5%;width:var(--s);height:var(--s);border-radius:50%;border:2px solid rgba(255,255,255,.8);background:rgba(255,255,255,.18);animation:gc9up var(--d) ease-in infinite;animation-delay:var(--dl)}
.gc9rain{position:absolute;inset:-20% 0 0 0;background-image:repeating-linear-gradient(105deg,rgba(255,255,255,0) 0 22px,rgba(220,235,255,.75) 22px 24px,rgba(255,255,255,0) 24px 60px);background-size:120px 120px;animation:gc9rain .9s linear infinite;opacity:.7}
.gc9rain.b{background-size:170px 170px;animation-duration:1.3s;opacity:.45}
@keyframes gc9rain{from{background-position:0 0}to{background-position:-32px 120px}}
.gc9amb.still *,.gc9amb.still{animation:none!important}
.gc9amb.still .gc9mv{transform:translateX(calc(var(--dl) * -1%))}
.gc9amb.still .gc9rain{opacity:.35}
body.lite .gc9amb *{animation:none!important}
@media (prefers-reduced-motion: reduce){.gc9amb *{animation:none!important}.gc9guest{transition:none!important}}
.gc9guest{position:absolute;left:auto;right:-14%;top:var(--y);width:var(--w);min-width:64px;transform:translateY(-100%);z-index:4;border:0;background:none;padding:0;cursor:pointer;animation:gc9gin 2.4s ease-out forwards}
.gc9guest .gc9gb{display:block;animation:gc9hop .62s ease-in-out 4}
.gc9guest .gc9gb svg{width:100%;height:auto;display:block}
.gc9guest .gc9gs{position:absolute;right:-12%;top:-22%;width:46%;filter:drop-shadow(0 0 6px rgba(255,220,80,.9));animation:gc9tw 1.4s ease-in-out infinite}
.gc9guest .gc9gs svg{width:100%;height:auto;display:block}
.gc9guest.yay .gc9gb{animation:gc9yay .5s ease-in-out 3}
.gc9guest.yay .gc9gs{animation:gc9gsf 1s ease-out forwards}
.gc9guest.out{animation:gc9gout 2.6s ease-in forwards}
.gc9guest.still{animation:none;right:var(--end,4%)}.gc9guest.still.out{display:none}
@keyframes gc9gin{from{right:-14%}to{right:var(--end,6%)}}
@keyframes gc9gout{from{right:var(--end,6%)}to{right:-20%}}
@keyframes gc9yay{0%,100%{translate:0 0}50%{translate:0 -16px}}
@keyframes gc9gsf{to{translate:0 -60px;opacity:0}}
.gc9m{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;box-sizing:border-box}
.gc9menu .ch5mi{width:60px;height:60px;flex:none;display:inline-block}.gc9menu .ch5mi svg{width:100%;height:100%;display:block}
.gc9menu .ch5mh{display:flex;align-items:center;gap:10px}.gc9menu .ch5mh b{font-size:24px}
.gc9stage{position:relative;flex:1;min-height:200px;border-radius:24px;overflow:hidden;margin:4px 0 0}
.gc9stage>svg{position:absolute;inset:0;width:100%;height:100%}
.gc9menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,16,60,.42);z-index:6;padding:12px;box-sizing:border-box}
.gc9menu .gc9mc{max-width:min(760px,96vw)!important;width:100%;padding:16px 18px!important;box-sizing:border-box;max-height:100%;overflow:auto}
.gc9menu .ch5mh div{display:flex;flex-direction:column}
.gc9row{display:flex;gap:12px;justify-content:center;margin:10px 0 4px}
.gc9opt{flex:1 1 0;min-width:0;max-width:230px;min-height:120px;padding:8px 6px 10px!important;gap:6px}
.gc9opt .gc9pic{display:block;width:100%;max-width:190px}
.gc9opt .gc9pic svg{width:100%;height:auto;display:block;border-radius:12px}
.gc9opt b{font-size:22px!important;line-height:1.15}
.gc9go{margin:12px auto 0!important;display:block!important}
@media (max-width:560px){.gc9row{gap:8px}.gc9opt b{font-size:17px!important}.gc9opt{min-height:96px}}
@media (max-height:460px){.gc9opt .gc9pic{max-width:84px}.gc9opt{min-height:0!important;padding:4px!important}.gc9opt b{font-size:16px!important}.gc9row{margin:2px 0}.gc9go{min-height:46px!important;margin-top:4px!important}.gc9menu .ch5mh small,.gc9mcw .ch5mh small{display:none}.gc9mcw .ch5mh .ch5mi{width:40px;height:40px}.gc9mcw .ch5lab{margin:2px 0!important}}
.gc9got{position:absolute;top:10px;right:10px;z-index:3;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 6px 8px;border-radius:18px;background:rgba(255,246,218,.97);color:#3A2A55;width:118px;box-sizing:border-box;text-align:center;animation:gc9gotin .5s ease-out both}
@keyframes gc9gotin{from{opacity:0;translate:0 -10px}to{opacity:1;translate:0 0}}
.gc9got .gc9gi{width:64px;height:64px;flex:none}.gc9got .gc9gi svg{width:100%;height:100%}
.gc9got .gc9gt{display:flex;flex-direction:column;text-align:center}.gc9got small{font-size:14px;color:#6A5A8A;line-height:1.2}.gc9got b{font-size:16px;color:#3A2A55;line-height:1.2}
.gc9got.new{box-shadow:0 0 0 3px #FFC24D,0 0 16px rgba(255,194,77,.6)}
@media (max-width:560px){.gc9got{width:96px;top:6px;right:6px}.gc9got .gc9gi{width:46px;height:46px}.gc9got small{font-size:14px}.gc9got b{font-size:14px}}
`;
GC.css=x=>{const s=document.createElement('style');s.textContent=x;document.head.appendChild(s)};GC.css(css);
GC.ready=1;
}catch(e){console.log('n29d core',e)}}).toString()+')()')})();

/* ======== 郵差、回收分類、王子舞會 ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const GC=window.GC29;if(!GC||!GC.ready||typeof SCREENS==='undefined')return;
const icon=GC.icon,PIC=GC.PIC;const sayS=p=>{try{return say(p)}catch(e){return Promise.resolve()}};
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const dusk29=()=>{try{if(window.TOD36&&TOD36.phase)return TOD36.phase()==='dusk'}catch(e){}const h=new Date().getHours();return h>=16&&h<18};
const sunPic=()=>PIC('#7CCBFF','#D8F2FF',['#9BE07A','#5FBF62'],`<circle cx="96" cy="18" r="10" fill="#FFE680"/><rect x="22" y="34" width="26" height="20" rx="2" fill="#FFE6D0"/><path d="M19 35 L35 22 L51 35Z" fill="#E88A7A"/><rect x="31" y="44" width="8" height="10" rx="3" fill="#4F8FE8"/><g transform="translate(64 30) scale(.4)">${GC.icon?'':''}<rect x="0" y="0" width="60" height="40" rx="5" fill="#fff"/><path d="M2 2 L30 22 L58 2" stroke="#C8D2E8" stroke-width="3" fill="none"/><circle cx="46" cy="26" r="9" fill="#FF8FA8"/></g>`);
const rainPic=()=>PIC('#9AB0D0','#D4E0EE',['#8FC88A','#5A9F62'],`${[10,26,42,58,74,90,106].map((x,i)=>`<path d="M${x} ${6+i%3*6} l-3 8" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`).join('')}<g transform="translate(36 14) scale(.75)">${'<path d="M8 32 Q10 10 32 9 Q54 10 56 32 Q50 27 44 32 Q38 27 32 32 Q26 27 20 32 Q14 27 8 32Z" fill="#FF9EC4"/><path d="M32 9 V48 Q32 55 26 54" stroke="#8A6AB8" stroke-width="3" fill="none" stroke-linecap="round"/>'}</g>`);
const boxPic=()=>PIC('#FFD6A0','#FFF3DA',['#9BE07A','#5FBF62'],`<g transform="translate(34 8) scale(.8)"><path d="M10 22 L32 12 L54 22 V46 L32 56 L10 46Z" fill="#E8B878"/><path d="M10 22 L32 32 L54 22 M32 32 V56" stroke="#C08446" stroke-width="1.6" fill="none"/><path d="M21 17 L43 27 V35" stroke="#FFF3DA" stroke-width="5" fill="none"/></g>`);

/* ---- 小小郵差 ---- */
const UMB=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M4 30 Q6 6 32 5 Q58 6 60 30 Q53 25 46 30 Q39 25 32 30 Q25 25 18 30 Q11 25 4 30Z" fill="#FF9EC4"/><path d="M14 14 Q22 8 30 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M32 6 V60" stroke="#8A6AB8" stroke-width="2.6" stroke-linecap="round"/></svg>`;
if(SCREENS.postgame){const _p=SCREENS.postgame;SCREENS.postgame=function(){
 if(GC.goPP){GC.goPP=0;const r=_p.apply(this,arguments);try{ppPost()}catch(e){console.log('gc29 pp',e)}return r}
 const day=dusk29()?'dusk':'day';
 GC.menu({game:'postgame',title:'小小郵差',icon:icon('pigeon'),cards:[{v:'sun',name:'晴天送信',pic:sunPic(),line:'晴天送信'},{v:'rain',name:'下雨天送信',pic:rainPic(),line:'下雨天送信，記得撐傘！'},{v:'box',name:'送包裹',pic:boxPic(),line:'幫大家送包裹！'}],
  bg:`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${GC.scene(day)}</svg>`,amb:{cloud:3,fly:['bird','butterfly']},
  onPick:()=>{GC.goPP=1;SCREENS.postgame()}})};}
function ppPost(){const v=GC.v.postgame||'sun';const tok=S.screen;const live=()=>S.screen==='postgame'&&document.contains(sc);
 const root=document.querySelector('.postgame'),sc=document.querySelector('.ppscene');if(!root||!sc)return;root.classList.add('gc9pp','gc9pp-'+v);
 const bg=sc.querySelector('svg.bg');const kind=v==='rain'?'rain':(dusk29()?'dusk':'day');if(bg)bg.innerHTML=GC.scene(kind);
 GC.amb(sc,v==='rain'?{cloud:4,rain:1,walk:['duck']}:{cloud:3,fly:['bird','butterfly'],walk:['bunny']},{after:'svg.bg',ground:97,walkW:8});
 if(v==='rain'){const me=sc.querySelector('.ppme');if(me&&!me.querySelector('.gc9umb')){const u=document.createElement('span');u.className='gc9umb';u.innerHTML=UMB;me.appendChild(u)}}
 GC.guest(sc,live,{who:v==='rain'?['duck','frog','turtle']:['kitten','dog','hedgehog','squirrel'],gift:v==='box'?'box':'heart',y:96,w:10,end:30});
 GC.watchEnd('postgame','stamp',{sun:'st_sun',rain:'st_rain',box:'st_box'}[v],()=>S.screen==='postgame')}
GC.css(`
.gc9pp .ppscene{overflow:hidden}
.gc9umb{position:absolute;left:50%;top:-34%;width:92%;transform:translateX(-50%);pointer-events:none}
.gc9umb svg{width:100%;height:auto;display:block}
.gc9pp-box #ppletter svg>rect:nth-of-type(1){fill:#7A4A1A}
.gc9pp-box #ppletter svg>rect:nth-of-type(2){fill:#F0C88A;stroke:#C08446}
.gc9pp-box #ppletter svg>path:nth-of-type(1){stroke:#FFF3DA;stroke-width:10}
.gc9pp-box #ppletter svg>path:nth-of-type(2){stroke:#E0B070}
`);

/* ---- 回收分類：先選地方（公園、海邊、廚房、教室） ---- */
const RCC={park:['公園','#7CCBFF','#D8F2FF',['#9BE07A','#5FBF62'],'tree',{cloud:3,fly:['bird','butterfly'],walk:['dog','squirrel'],leaf:4},'rc_park'],
 beach:['海邊','#7CD4FF','#E0F6FF',['#FFE6A8','#F0CC80'],'shell',{cloud:3,fly:['tern','bird'],walk:['crab','turtle']},'rc_beach'],
 kitchen:['廚房','#FFF3DA','#FFE6CF',['#F4D8B0','#E8C090'],'apple',{bubble:6,walk:['kitten']},'rc_kitchen'],
 school:['教室','#E0F0FF','#FFF6EA',['#E8D4B0','#D0B890'],'book',{fly:['butterfly'],walk:['mouse'],petal:3},'rc_school']};
if(SCREENS.recyclesort){const _r=SCREENS.recyclesort;SCREENS.recyclesort=function(){
 if(GC.goRC){GC.goRC=0;window.__rc24scene=GC.v.recyclesort;let r;try{r=_r.apply(this,arguments)}finally{window.__rc24scene=undefined}try{rcPost()}catch(e){console.log('gc29 rc',e)}return r}
 GC.menu({game:'recyclesort',title:'回收分類小幫手',icon:icon('bottle'),ask:'今天要去哪裡做回收呢？',sub:'今天要去哪裡做回收呢？',
  cards:Object.entries(RCC).map(([k,c])=>({v:k,name:c[0],line:c[0],pic:PIC(c[1],c[2],c[3],`<g transform="translate(42 14) scale(.56)">${'<svg viewBox="0 0 64 64" width="64" height="64">'+icon(c[4]).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg>'}</g>`)})),
  bg:`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${GC.scene('day')}</svg>`,amb:{cloud:3,fly:['bird']},
  onPick:()=>{GC.goRC=1;SCREENS.recyclesort()}})};}
function rcPost(){const v=GC.v.recyclesort||'park',c=RCC[v];const sc=document.getElementById('rcscene');if(!sc)return;const live=()=>S.screen==='recyclesort'&&document.contains(sc);
 const rt=sc.closest('.rcsort');if(rt)rt.classList.add('gc9rcs','gc9rcs-'+v);
 if(v==='beach'){const f=document.createElement('div');f.className='gc9rcf gc9beach';f.setAttribute('aria-hidden','true');f.innerHTML=beachFront();const bg=sc.querySelector('.p24rcbg');if(bg)bg.after(f);else sc.insertBefore(f,sc.firstChild)}
 if(v==='park'){const f=document.createElement('div');f.className='gc9rcf';f.setAttribute('aria-hidden','true');f.innerHTML=GC.parkFront();const bg=sc.querySelector('.p24rcbg');if(bg)bg.after(f);else sc.insertBefore(f,sc.firstChild)}
 const L=GC.amb(sc,c[5],{after:(v==='park'||v==='beach')?'.gc9rcf':'.p24rcbg',ground:94,walkW:9});if(L)L.classList.add('gc9rca');
 GC.guest(sc,live,{who:v==='beach'?['crab','turtle','duck']:v==='kitchen'?['kitten','mouse','hedgehog']:['bunny','hedgehog','squirrel','duck'],gift:'leaf',y:96,w:11,end:32});
 GC.watchEnd('recyclesort','recycle',c[6],()=>S.screen==='recyclesort')}
const beachFront=()=>{const g='bf'+Math.random().toString(36).slice(2,7);const shell=(x,y,c,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 8 L-9 -2 Q-8 -10 0 -10 Q8 -10 9 -2Z" fill="${c}"/><path d="M0 7 L-4 -8 M0 7 L0 -9 M0 7 L4 -8" stroke="#fff" stroke-width="1.2" opacity=".7"/></g>`;
 return `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="${g}u" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FF8FA8"/><stop offset=".5" stop-color="#FFF3DA"/><stop offset="1" stop-color="#FF8FA8"/></linearGradient><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE6A8"/><stop offset="1" stop-color="#F6CC7A"/></linearGradient></defs>
 <g class="gc9boat"><path d="M600 168 H660 L650 180 H610Z" fill="#E8604A"/><path d="M628 168 V132 L652 164Z" fill="#FFFFFF"/><path d="M626 168 V136 L606 164Z" fill="#FFE680"/></g>
 <g class="gc9foam"><path d="M-40 236 Q0 226 40 236 T120 236 T200 236 T280 236 T360 236 T440 236 T520 236 T600 236 T680 236 T760 236 T840 236 T920 236 V246 H-40Z" fill="#FFFFFF" opacity=".85"/></g>
 <g class="gc9foam b"><path d="M-40 258 Q0 250 40 258 T120 258 T200 258 T280 258 T360 258 T440 258 T520 258 T600 258 T680 258 T760 258 T840 258 T920 258 V264 H-40Z" fill="#E8F8FF" opacity=".8"/></g>
 <path d="M0 300 Q200 288 400 296 Q600 304 800 292 V400 H0Z" fill="url(#${g}s)"/>
 <g><path d="M660 380 L682 232" stroke="#8A6A4A" stroke-width="5" stroke-linecap="round"/><path d="M610 250 Q682 196 754 236 Q720 230 700 240 Q684 228 666 240 Q646 232 610 250Z" fill="url(#${g}u)"/><path d="M610 250 Q682 196 754 236" stroke="#E8607A" stroke-width="2" fill="none"/></g>
 <g><path d="M130 380 V350 H190 V380Z" fill="#F0C880"/><path d="M140 350 V332 H180 V350Z" fill="#F0C880"/><rect x="134" y="342" width="8" height="8" fill="#E8B868"/><rect x="178" y="342" width="8" height="8" fill="#E8B868"/><path d="M160 332 V316 L174 322 L160 326" stroke="#8A6A4A" stroke-width="2" fill="#FF8FA8"/></g>
 ${shell(250,372,'#FFC0D4',-20)}${shell(420,388,'#FFE0B0',15)}${shell(560,368,'#C8E8FF',-8)}${shell(80,392,'#FFD0E0',30)}${shell(730,390,'#FFE680',-25)}
 <circle cx="340" cy="384" r="5" fill="#FFF3E0"/><circle cx="352" cy="390" r="3" fill="#FFE0C8"/><path d="M480 360 l6 -12 l6 12 l-6 -4Z" fill="#FF9A8A"/></svg>`};
GC.css(`.gc9rcs .p24rcbg rect[x="-400"]{opacity:.08}.gc9rcs-park .p24rcbg svg,.gc9rcs-beach .p24rcbg svg{filter:saturate(1.35)}
.gc9boat{animation:gc9boat 6s ease-in-out infinite;transform-box:fill-box}.gc9foam{animation:gc9foam 5s ease-in-out infinite}.gc9foam.b{animation-duration:7s;animation-direction:reverse}
@keyframes gc9boat{0%,100%{translate:0 0}50%{translate:-30px 3px}}@keyframes gc9foam{0%,100%{translate:0 0}50%{translate:-40px 2px}}
body.lite .gc9boat,body.lite .gc9foam{animation:none}@media (prefers-reduced-motion:reduce){.gc9boat,.gc9foam{animation:none}}`);
GC.css(`.rcsort .gc9rcf{position:absolute;inset:0;z-index:-1;border-radius:22px;overflow:hidden;pointer-events:none}.rcsort .gc9rcf svg{width:100%;height:100%;display:block}
.rcsort .gc9rca{border-radius:22px;z-index:-1}`);

/* ---- 王子舞會：城堡舞廳／花園舞會／星空舞會 ---- */
const gardenBG=()=>{const g='gd'+Math.random().toString(36).slice(2,7),h=g+'h';return `<svg class="gc9dbg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB89A"/><stop offset=".6" stop-color="#FFE0B8"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ACB6A"/><stop offset="1" stop-color="#4E9F58"/></linearGradient></defs>
 <rect width="800" height="400" fill="url(#${g})"/><circle cx="400" cy="210" r="70" fill="#FFE6A0" opacity=".8"/>
 <path d="M0 250 Q200 220 400 240 Q600 220 800 250 V400 H0Z" fill="url(#${h})"/>
 ${[60,180,620,740].map(x=>`<ellipse cx="${x}" cy="250" rx="70" ry="44" fill="#5FAF62"/>`).join('')}
 <path d="M250 330 V170 Q250 90 400 90 Q550 90 550 170 V330" stroke="#6CC06A" stroke-width="18" fill="none"/>
 ${Array.from({length:14},(_,i)=>{const a=Math.PI*(i/13);const x=400-150*Math.cos(a),y=170-80*Math.sin(a);return `<circle cx="${x}" cy="${i===0||i===13?y+80:y}" r="9" fill="${['#FF9EC4','#FFFFFF','#FFE680'][i%3]}"/>`}).join('')}
 ${[100,220,580,700].map((x,i)=>`<g><rect x="${x-3}" y="236" width="6" height="70" fill="#7A6A5A"/><path d="M${x-12} 236 H${x+12} L${x+8} 214 H${x-8}Z" fill="#FFE9A0"/><circle cx="${x}" cy="226" r="20" fill="#FFF0A0" opacity=".3"/></g>`).join('')}
 <ellipse cx="400" cy="370" rx="260" ry="26" fill="#F4E2C4" opacity=".8"/></svg>`};
const starBG=()=>{const g='sd'+Math.random().toString(36).slice(2,7),h=g+'h';return `<svg class="gc9dbg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A2A7A"/><stop offset="1" stop-color="#7A5AB8"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C8B8F0"/><stop offset="1" stop-color="#8A7AC8"/></linearGradient></defs>
 <rect width="800" height="400" fill="url(#${g})"/><path d="M640 50 Q606 62 608 96 Q616 128 650 126 Q624 112 626 88 Q628 64 640 50Z" fill="#FFF3B0"/>
 <path d="M60 300 V200 L80 170 L100 200 V230 H140 V190 L160 160 L180 190 V300Z" fill="#4A3A8A" opacity=".8"/><path d="M640 300 V210 L660 180 L680 210 V240 H720 V200 L740 170 L760 200 V300Z" fill="#4A3A8A" opacity=".8"/>
 ${[[70,215],[160,205],[650,225],[740,215]].map(([x,y])=>`<rect x="${x-4}" y="${y}" width="8" height="12" rx="3" fill="#FFE9A0"/>`).join('')}
 <path d="M0 290 Q400 260 800 290 V400 H0Z" fill="url(#${h})"/>
 <ellipse cx="400" cy="350" rx="280" ry="30" fill="#E8E0FF" opacity=".55"/>
 ${Array.from({length:12},(_,i)=>`<rect x="${40+i*64}" y="282" width="10" height="28" rx="4" fill="#F4EEFF" opacity=".8"/>`).join('')}<rect x="0" y="276" width="800" height="9" fill="#F4EEFF" opacity=".85"/></svg>`};
const hallPic=()=>PIC('#FFE0F0','#FFF6FA',['#F0D8B8','#D8B890'],`<path d="M20 56 V24 Q60 4 100 24 V56" stroke="#E8B0D0" stroke-width="5" fill="none"/><circle cx="60" cy="16" r="6" fill="#FFE680"/><g transform="translate(46 26) scale(.45)"><path d="M32 50 L8 22 Q32 2 56 22Z" fill="#F08AB8"/></g>`);
const gardenPic=()=>PIC('#FFB89A','#FFE0B8',['#8ACB6A','#4E9F58'],`<path d="M34 60 V34 Q34 14 60 14 Q86 14 86 34 V60" stroke="#6CC06A" stroke-width="5" fill="none"/>${[[36,30,'#FF9EC4'],[44,18,'#fff'],[60,14,'#FFE680'],[76,18,'#FF9EC4'],[84,30,'#fff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')}`);
const starPic=()=>PIC('#2A2A7A','#7A5AB8',['#C8B8F0','#8A7AC8'],`<path d="M92 10 Q82 14 82 24 Q86 34 96 33 Q88 29 88 22 Q88 15 92 10Z" fill="#FFF3B0"/>${[[16,14],[34,26],[52,10],[70,30],[106,40],[24,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#FFF6C8"/>`).join('')}`);
const DC={hall:['城堡舞廳',hallPic,'dc_fan',{petal:6,star:0}],garden:['花園舞會',gardenPic,'dc_flower',{fly:['butterfly','butterfly'],firefly:6,petal:5}],star:['星空舞會',starPic,'dc_moon',{star:22,shoot:1,firefly:4}]};
if(SCREENS.dance){const _d=SCREENS.dance;SCREENS.dance=function(){
 if(GC.goDC||S.from==='finale'){const fin=!GC.goDC;GC.goDC=0;if(fin)GC.v.dance='hall';const r=_d.apply(this,arguments);try{dcPost()}catch(e){console.log('gc29 dc',e)}return r}
 GC.menu({game:'dance',title:'王子舞會',icon:icon('crown'),cards:Object.entries(DC).map(([k,c])=>({v:k,name:c[0],pic:c[1](),line:c[0]})),
  bg:starBG().replace('class="gc9dbg" ',''),amb:{star:16,shoot:1},
  onPick:()=>{GC.goDC=1;SCREENS.dance()}})};}
function dcPost(){const v=GC.v.dance||'hall',c=DC[v];const fl=document.getElementById('dfloor');if(!fl)return;const live=()=>S.screen==='dance'&&document.contains(fl);
 const root=fl.closest('.dball');if(root)root.classList.add('gc9dc','gc9dc-'+v);
 const bg=fl.querySelector('svg.bg');if(v!=='hall'){const w=document.createElement('div');w.className='gc9dbgw';w.innerHTML=v==='garden'?gardenBG():starBG();if(bg)bg.after(w);else fl.insertBefore(w,fl.firstChild)}
 GC.amb(fl,c[3],{after:v==='hall'?'svg.bg':'.gc9dbgw',ground:96});
 GC.guest(fl,live,{who:v==='star'?['owl','bunny','kitten']:['bunny','squirrel','hedgehog','duck'],gift:v==='star'?'star':'flower',y:96,w:12,min:12000,max:30000});
 GC.watchEnd('dance','dance',c[2],()=>S.screen==='dance')}
GC.css(`
.gc9dc .gc9dbgw{position:absolute;inset:0;pointer-events:none}.gc9dc .gc9dbgw svg{width:100%;height:100%;display:block}
.gc9dc-garden .dbub{background:radial-gradient(circle at 50% 40%,#FFFFFF 0 55%,#FFE0EE 56%)!important;box-shadow:0 0 0 5px #FFB0CC,0 0 0 9px #FFF3A0,0 4px 0 rgba(60,40,90,.3)!important}
.gc9dc-star .dbub{background:radial-gradient(circle at 50% 40%,#FFFFFF 0 55%,#EEE8FF 56%)!important;box-shadow:0 0 0 5px #B8A0FF,0 0 18px 6px rgba(255,240,160,.75)!important}
.gc9dc-star .dlights,.gc9dc-garden .dlights{opacity:.35}
.gc9dc-garden .dbub>span,.gc9dc-star .dbub>span{display:inline-block;animation:gc9bob2 2.4s ease-in-out infinite}
@keyframes gc9bob2{0%,100%{translate:0 0}50%{translate:0 -4px}}
body.lite .gc9dc .dbub>span{animation:none}@media (prefers-reduced-motion:reduce){.gc9dc .dbub>span{animation:none}}
`);
}catch(e){console.log('n29d g1',e)}}).toString()+')()')})();

/* ======== 星光舞台、腳踏車小路、挖化石、世界大拼圖、英文動一動 ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const GC=window.GC29;if(!GC||!GC.ready||typeof SCREENS==='undefined')return;
const icon=GC.icon,PIC=GC.PIC;const sayS=p=>{try{return say(p)}catch(e){return Promise.resolve()}};
const rnd=(a,b)=>a+Math.random()*(b-a),pk=a=>a[Math.floor(Math.random()*a.length)];
const icIn=(k,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${icon(k).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g>`;

/* ---- 星光舞台：晚上星空／白天野餐／彩虹派對 ---- */
const ISV={night:['星空舞台',()=>PIC('#2A2A7A','#7A5AB8',['#8A6AB8','#5A4A9A'],`${[[16,12],[40,24],[66,10],[92,22],[108,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#FFF6C8"/>`).join('')}${icIn('mic',48,22,.4)}`),'sg_star',{star:20,shoot:1,firefly:5},'idn'],
 day:['白天舞台',()=>PIC('#7CCBFF','#D8F2FF',['#9BE07A','#5FBF62'],`<circle cx="98" cy="16" r="9" fill="#FFE680"/>${icIn('ticket',40,20,.5)}`),'sg_ticket',{cloud:3,fly:['bird','butterfly'],balloon:5},'idd'],
 rainbow:['彩虹派對',()=>PIC('#FFD0E4','#FFF3DA',['#B8A0FF','#8A7AC8'],`${icIn('rainbow',36,8,.75)}`),'sg_rainbow',{balloon:7,petal:8},'idr']};
if(SCREENS.idolstage){const _i=SCREENS.idolstage;SCREENS.idolstage=function(){
 if(GC.goIS){GC.goIS=0;const r=_i.apply(this,arguments);try{isPost()}catch(e){console.log('gc29 is',e)}return r}
 GC.menu({game:'idolstage',title:'星光舞台',icon:icon('mic'),cards:Object.entries(ISV).map(([k,c])=>({v:k,name:c[0],pic:c[1](),line:c[0]})),
  bg:`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${GC.scene('night')}</svg>`,amb:{star:18,shoot:1},
  onPick:()=>{GC.goIS=1;SCREENS.idolstage()}})};}
function isPost(){const v=GC.v.idolstage||'night',c=ISV[v];const sc=document.getElementById('iscene');if(!sc)return;const live=()=>S.screen==='idolstage'&&document.contains(sc);
 const root=sc.closest('.idolst');if(root)root.classList.add('gc9is','gc9is-'+v);
 if(v!=='night'){const t=document.createElement('div');t.className='gc9istint';t.setAttribute('aria-hidden','true');const bg=sc.querySelector('.ibg');if(bg)bg.after(t);if(v==='rainbow'){const rb=document.createElement('div');rb.className='gc9israin';rb.setAttribute('aria-hidden','true');rb.innerHTML=`<svg viewBox="0 0 800 240" preserveAspectRatio="none">${['#FF8FA8','#FFC93C','#9BE07A','#7CC4F0','#B8A0FF'].map((c,i)=>`<path d="M${-40+i*18} 240 A${440-i*18} ${230-i*16} 0 0 1 ${840-i*18} 240" stroke="${c}" stroke-width="16" fill="none"/>`).join('')}</svg>`;t.after(rb)}}
 GC.amb(sc,c[3],{after:v==='night'?'.ibg':v==='rainbow'?'.gc9israin':'.gc9istint',ground:96});
 GC.watchEnd('idolstage','stage',c[2],()=>S.screen==='idolstage')}
GC.css(`.gc9is .gc9istint{position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light}
.gc9is-day .gc9istint,.gc9is-rainbow .gc9istint{background:linear-gradient(180deg,#9AD8FF,#D8F2FF 45%,rgba(216,242,255,0) 62%);mix-blend-mode:lighten;opacity:1}
.gc9is-rainbow .gc9istint{background:linear-gradient(180deg,#FFD0E4,#FFF3DA 45%,rgba(255,243,218,0) 62%)}
.gc9israin{position:absolute;left:0;right:0;top:0;height:60%;pointer-events:none;opacity:.75}.gc9israin svg{width:100%;height:100%}
`);

/* ---- 腳踏車小路：晴天／下雨天／傍晚（選單加一排大圖卡；選單後面換成明亮的公園） ---- */
const BKV={sun:['晴天',()=>PIC('#7CCBFF','#D8F2FF',['#9BE07A','#5FBF62'],`<circle cx="96" cy="16" r="9" fill="#FFE680"/>${icIn('bike',40,24,.6)}`),'bk_sun',{cloud:3,fly:['bird','butterfly']},'day'],
 rain:['下雨天',()=>PIC('#9AB0D0','#D4E0EE',['#8FC88A','#5A9F62'],`${icIn('umbrella',40,6,.65)}`),'bk_rain',{cloud:3,rain:1},'rain'],
 dusk:['傍晚',()=>PIC('#FF9E7A','#FFD6A0',['#8ACB6A','#4E9F58'],`<circle cx="60" cy="40" r="12" fill="#FFD06A"/>${icIn('bike',40,26,.6)}`),'bk_moon',{firefly:8,fly:['bird']},'dusk']};
if(SCREENS.bike8){const _b=SCREENS.bike8;SCREENS.bike8=function(){const r=_b.apply(this,arguments);try{bkPost()}catch(e){console.log('gc29 bk',e)}return r}}
function bkPost(){const host=document.querySelector('.bk8');const menu=document.getElementById('bk8menu'),st=document.getElementById('bk8st');if(!host||!menu||!st)return;const live=()=>S.screen==='bike8'&&document.contains(st);
 // 選單後面：明亮的公園（原本是暗綠色一片）
 const pv=document.createElement('div');pv.className='gc9bkpv';pv.setAttribute('aria-hidden','true');pv.innerHTML=`<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">${GC.scene('day')}</svg>`;st.appendChild(pv);
 const amb0=GC.amb(pv,{cloud:3,fly:['bird','butterfly'],walk:['dog','bunny']},{after:'svg',ground:96,walkW:8});
 // 選單：一排大圖卡選天氣
 const mc=menu.querySelector('.ch5mc'),mh=mc&&mc.querySelector('.ch5mh');if(!mc)return;
 let cur=Object.keys(BKV).find(k=>k!==GC.last.bike8)||'sun';
 const row=document.createElement('div');row.innerHTML=`<div class="ch5lab">今天騎車的天氣</div><div class="gc9row n3" id="gc9bkw">${Object.entries(BKV).map(([k,c])=>`<button class="ch5opt gc9opt${k===cur?' sel':''}" data-v="${k}" aria-label="${c[0]}"><span class="gc9pic">${c[1]()}</span><b>${c[0]}</b></button>`).join('')}</div>`;
 if(mh)mh.after(...row.childNodes);else mc.prepend(...row.childNodes);mc.classList.add('gc9mcw');
 const opts=[...mc.querySelectorAll('#gc9bkw .gc9opt')];opts.forEach(b=>b.onclick=()=>{cur=b.dataset.v;opts.forEach(x=>x.classList.toggle('sel',x===b));try{sfx('pop');hush()}catch(e){}sayS([BKV[cur][0]])});
 const go=document.getElementById('bk8start');if(go)go.addEventListener('click',()=>{GC.last.bike8=cur;GC.v.bike8=cur;const v=BKV[cur];pv.remove();
  host.classList.add('gc9bk','gc9bk-'+cur);
  if(cur!=='sun'){const t=document.createElement('div');t.className='gc9bktint';t.setAttribute('aria-hidden','true');st.insertBefore(t,st.querySelector('#bk8hud'))}
  const L=GC.amb(st,v[3],{after:'#bk8map',ground:96});
  setTimeout(()=>{const hb=st.querySelector('.bk8helm');if(hb&&!hb.querySelector('.gc9hbg')){hb.classList.add('gc9hb');hb.insertAdjacentHTML('afterbegin',`<svg class="gc9hbg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${GC.scene(v[4])}</svg><div class="gc9hspot" aria-hidden="true"></div>`);if(cur==='rain')GC.amb(hb,{rain:1},{after:'.gc9hspot'})}},0);
  GC.watchEnd('bike8','bike',v[2],()=>S.screen==='bike8')},true)}
GC.css(`.gc9bkpv{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:0}.gc9bkpv>svg{position:absolute;inset:0;width:100%;height:100%}
.bk8menu{z-index:6}.gc9mcw{max-width:min(720px,96vw)!important}
.gc9bk .gc9amb{z-index:2}
.gc9hb{overflow:hidden}.gc9hb>.gc9hbg{position:absolute;inset:0;width:100%;height:100%;filter:blur(2px) saturate(1.05)}
.gc9hb .gc9hspot{position:absolute;left:50%;top:50%;width:min(76vh,70%);aspect-ratio:1;transform:translate(-50%,-56%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.85) 0 55%,rgba(255,255,255,0) 71%)}
.gc9hb .bk8hf{translate:0 -9%}
.gc9hb .bk8stool{background:linear-gradient(180deg,#E8C08A,#C8975A)!important;border-radius:14px;box-shadow:0 6px 0 #A87A48}
.gc9hb .gc9amb{z-index:1}
.gc9hb .bk8hw.off{top:66%;animation:gc9hop2 2.2s ease-in-out infinite}
@keyframes gc9hop2{0%,60%,100%{translate:0 0}70%{translate:-6px -14px}80%{translate:0 0}88%{translate:-3px -6px}}
body.lite .gc9hb .bk8hw.off{animation:none}@media (prefers-reduced-motion:reduce){.gc9hb .bk8hw.off{animation:none}}
.gc9bk .gc9bktint{position:absolute;inset:0;pointer-events:none;z-index:1;border-radius:inherit}
.gc9bk-rain .gc9bktint{background:rgba(70,90,140,.18)}
.gc9bk-dusk .gc9bktint{background:linear-gradient(180deg,rgba(255,140,90,.28),rgba(255,200,120,.12));mix-blend-mode:multiply}`);

/* ---- 挖化石：土層加細節（分層、小石頭、樹根、草邊）、會動的背景、小客人 ---- */
const FSK={valley:'fs_tooth',forest:'fs_foot',beach:'fs_shell'};
function soilDetail(cv){try{const cx=cv.getContext('2d');cx.save();cx.setTransform(cv.width/600,0,0,cv.height/340,0,0);cx.globalCompositeOperation='source-atop';
 // 分層：深淺交錯的波浪帶
 const bands=[[52,'rgba(255,244,220,.35)'],[110,'rgba(170,90,50,.2)'],[170,'rgba(255,236,200,.28)'],[228,'rgba(120,80,60,.24)'],[288,'rgba(90,50,20,.3)']];
 bands.forEach(([y,c],i)=>{cx.fillStyle=c;cx.beginPath();cx.moveTo(0,y);for(let x=0;x<=600;x+=40)cx.quadraticCurveTo(x+20,y+(i%2?10:-10)+rnd(-4,4),x+40,y);cx.lineTo(600,y+34);for(let x=600;x>=0;x-=40)cx.quadraticCurveTo(x-20,y+34+(i%2?-8:8),x-40,y+34);cx.closePath();cx.fill()});
 // 小石頭（有亮點）
 for(let i=0;i<34;i++){const x=rnd(14,586),y=rnd(30,326),rx=rnd(3,8),ry=rx*rnd(.6,.85);cx.globalAlpha=.85;cx.fillStyle=pk(['#B8A08A','#C8B4A0','#A89078','#D8C4AC','#9A8AA0']);cx.beginPath();cx.ellipse(x,y,rx,ry,rnd(0,3),0,7);cx.fill();cx.fillStyle='rgba(255,255,255,.6)';cx.beginPath();cx.ellipse(x-rx*.3,y-ry*.35,rx*.3,ry*.22,0,0,7);cx.fill()}
 // 樹根（上面往下長）
 cx.globalAlpha=.55;cx.strokeStyle='#8A5A3A';cx.lineCap='round';for(let i=0;i<6;i++){let x=rnd(30,570),y=6;cx.lineWidth=rnd(2,3.4);cx.beginPath();cx.moveTo(x,y);for(let k=0;k<4;k++){const nx=x+rnd(-14,14),ny=y+rnd(10,18);cx.quadraticCurveTo(x+rnd(-8,8),(y+ny)/2,nx,ny);x=nx;y=ny}cx.stroke()}
 // 小貝殼、小葉子痕跡
 cx.globalAlpha=.5;for(let i=0;i<5;i++){const x=rnd(30,570),y=rnd(70,320);cx.strokeStyle='#8A6A40';cx.lineWidth=1.4;cx.beginPath();cx.arc(x,y,6,Math.PI,0);cx.stroke();for(let k=-2;k<=2;k++){cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+k*2.6,y-5.5);cx.stroke()}}
 // 石頭裡的化石輪廓（菊石、葉子、小魚骨）
 cx.globalAlpha=.42;cx.strokeStyle='#7A5A36';cx.lineWidth=2;
 const am=(x,y,r)=>{cx.beginPath();for(let t=0;t<16;t+=.2){const rr=r*t/16;cx.lineTo(x+rr*Math.cos(t),y+rr*Math.sin(t))}cx.stroke();cx.beginPath();cx.arc(x,y,r,0,7);cx.stroke()};
 const lf=(x,y,a)=>{cx.save();cx.translate(x,y);cx.rotate(a);cx.beginPath();cx.ellipse(0,0,16,7,0,0,7);cx.stroke();cx.beginPath();cx.moveTo(-16,0);cx.lineTo(16,0);for(let k=-10;k<=10;k+=5){cx.moveTo(k,0);cx.lineTo(k+5,-5);cx.moveTo(k,0);cx.lineTo(k+5,5)}cx.stroke();cx.restore()};
 const fish=(x,y)=>{cx.beginPath();cx.moveTo(x-16,y);cx.lineTo(x+14,y);for(let k=-10;k<=8;k+=6){cx.moveTo(x+k,y-6);cx.lineTo(x+k,y+6)}cx.moveTo(x+14,y);cx.arc(x+18,y,4,Math.PI,3*Math.PI);cx.moveTo(x-16,y);cx.lineTo(x-22,y-6);cx.moveTo(x-16,y);cx.lineTo(x-22,y+6);cx.stroke()};
 const spots=[[rnd(40,170),rnd(90,300)],[rnd(230,370),rnd(90,300)],[rnd(430,560),rnd(90,300)]];
 am(spots[0][0],spots[0][1],13);lf(spots[1][0],spots[1][1],rnd(-.6,.6));fish(spots[2][0],spots[2][1]);
 // 上緣草邊
 cx.globalAlpha=1;cx.fillStyle='#7CC46A';cx.beginPath();cx.moveTo(0,0);cx.lineTo(600,0);cx.lineTo(600,10);for(let x=600;x>=0;x-=12)cx.quadraticCurveTo(x-6,rnd(14,22),x-12,10);cx.closePath();cx.fill();
 cx.fillStyle='#9BE07A';for(let x=6;x<600;x+=rnd(14,26)){cx.beginPath();cx.moveTo(x-4,10);cx.quadraticCurveTo(x,-2,x+4,10);cx.fill()}
 // 草上的小花、露出一角的骨頭
 for(let i=0;i<9;i++){const x=rnd(16,584),c=pk(['#FF9EC4','#FFFFFF','#FFE680','#B8A0FF']);cx.fillStyle=c;for(let a=0;a<5;a++){cx.beginPath();cx.arc(x+Math.cos(a*1.257)*3,6+Math.sin(a*1.257)*3,2.4,0,7);cx.fill()}cx.fillStyle='#FFD040';cx.beginPath();cx.arc(x,6,1.8,0,7);cx.fill()}
 {const bx=rnd(140,460),by=24;cx.save();cx.translate(bx,by);cx.rotate(rnd(-.3,.3));cx.fillStyle='#FFF6E4';cx.strokeStyle='#D8C4A0';cx.lineWidth=1.4;cx.beginPath();cx.roundRect?cx.roundRect(-16,-4,32,8,4):cx.rect(-16,-4,32,8);cx.fill();cx.stroke();[[-16,-4],[-16,4],[16,-4],[16,4]].forEach(([x,y])=>{cx.beginPath();cx.arc(x,y,5,0,7);cx.fill();cx.stroke()});cx.restore()}
 cx.restore()}catch(e){console.log('gc29 soil',e)}}
// 挖的時候碎土飛出來
function dirt(board){if(board.__gc9d)return;board.__gc9d=1;let down=0,last=0;const col=()=>pk(['#C8A06A','#E0BA80','#A87A50','#F2D6A4']);
 board.addEventListener('pointerdown',()=>{down=1},{passive:true});addEventListener('pointerup',()=>{down=0},{passive:true});
 board.addEventListener('pointermove',e=>{if(!down||calm2())return;const n=performance.now();if(n-last<55)return;last=n;if(board.querySelectorAll('.gc9dirt').length>24)return;
  const r=board.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;for(let i=0;i<3;i++){const d=document.createElement('i');d.className='gc9dirt';d.style.left=x+'px';d.style.top=y+'px';d.style.background=col();d.style.setProperty('--dx',rnd(-40,40).toFixed(0)+'px');d.style.setProperty('--dy',rnd(-46,-14).toFixed(0)+'px');board.appendChild(d);setTimeout(()=>d.remove(),720)}},{passive:true})}
const calm2=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const TOOLBOX=`<svg viewBox="0 0 120 90" aria-hidden="true"><defs><linearGradient id="gc9tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A6A"/><stop offset="1" stop-color="#D8504A"/></linearGradient></defs><path d="M44 30 V20 Q44 14 50 14 H70 Q76 14 76 20 V30" stroke="#8A6A8A" stroke-width="5" fill="none"/><rect x="10" y="30" width="100" height="54" rx="8" fill="url(#gc9tb)"/><rect x="10" y="44" width="100" height="6" fill="#B8403A"/><rect x="52" y="40" width="16" height="14" rx="3" fill="#FFD060"/><path d="M84 30 L98 6" stroke="#9AA0B8" stroke-width="6" stroke-linecap="round"/><path d="M22 30 L30 10 L38 30" fill="#F2C890"/><ellipse cx="34" cy="38" rx="10" ry="3" fill="#fff" opacity=".35"/></svg>`;
const DINOM=`<svg viewBox="0 0 120 100" aria-hidden="true"><defs><radialGradient id="gc9dm" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#9BE07A"/><stop offset="1" stop-color="#5FB060"/></radialGradient></defs><rect x="18" y="86" width="84" height="10" rx="5" fill="#C8A06A"/><path d="M28 60 Q14 64 8 54 Q18 58 30 52Z" fill="#5FB060"/><ellipse cx="54" cy="62" rx="28" ry="18" fill="url(#gc9dm)"/><path d="M74 54 Q80 30 86 22 L96 26 Q90 40 84 60Z" fill="#6FCF8A"/><ellipse cx="94" cy="22" rx="13" ry="10" fill="#6FCF8A"/><circle cx="97" cy="19" r="2.2" fill="#3A2A5C"/><circle cx="97.8" cy="18.2" r=".8" fill="#fff"/><path d="M98 26 Q102 28 105 25" stroke="#2F7A4E" stroke-width="1.6" fill="none" stroke-linecap="round"/><rect x="38" y="74" width="9" height="13" rx="4" fill="#5FB060"/><rect x="62" y="74" width="9" height="13" rx="4" fill="#5FB060"/>${[36,48,60].map(x=>`<path d="M${x-6} 47 L${x} 37 L${x+6} 47Z" fill="#F6A04A"/>`).join('')}<ellipse cx="46" cy="54" rx="9" ry="4" fill="#fff" opacity=".35"/></svg>`;
if(SCREENS.fossil26){const _f=SCREENS.fossil26;SCREENS.fossil26=function(){const r=_f.apply(this,arguments);try{fsPost()}catch(e){console.log('gc29 fs',e)}return r}}
function fsPost(){const cv=document.getElementById('f26sand'),bw=document.getElementById('f26bw'),root=document.querySelector('.f26');if(!cv||!root)return;const live=()=>S.screen==='fossil26'&&document.contains(cv);
 const cx=cv.getContext('2d');if(!cx.__gc9){cx.__gc9=1;const _cr=cx.clearRect;cx.clearRect=function(x,y,w,h){const r=_cr.apply(this,arguments);if(x===0&&y===0&&w===600&&h===340)setTimeout(()=>{if(live()){soilDetail(cv);setTimeout(()=>{try{if(live()&&GC.fsJunk)GC.fsJunk()}catch(e){console.log('gc29 junk',e)}},400)}},0);return r}}
 root.classList.add('gc9fs');GC.amb(root,{fly:['butterfly','bird'],leaf:3},{after:'.phead'});
 const bd=document.getElementById('f26board');if(bd)dirt(bd);
 if(!root.querySelector('.gc9fsdec')){root.insertAdjacentHTML('beforeend',`<div class="gc9fsdec tb" aria-hidden="true">${TOOLBOX}</div><div class="gc9fsdec dm" aria-hidden="true">${DINOM}</div>`)}
 let site='valley';const go=document.getElementById('f26go');
 if(go)go.addEventListener('click',()=>{const s=document.querySelector('#p23sites .f26opt.sel');site=s?s.dataset.k:'valley';GC.v.fossil26=site;
  },true);
 GC.watchEnd('fossil26','fossil',()=>FSK[GC.v.fossil26]||'fs_ammonite',()=>S.screen==='fossil26')}
GC.css(`.gc9fs{position:relative}.gc9fs>.gc9amb{z-index:0}.gc9fs .f26bw{position:relative}.gc9fs .f26board{position:relative}
.gc9dirt{position:absolute;width:7px;height:6px;border-radius:40%;pointer-events:none;z-index:5;animation:gc9dirt .7s ease-out forwards}
@keyframes gc9dirt{0%{translate:0 0;opacity:1}55%{translate:var(--dx) var(--dy);opacity:1}100%{translate:calc(var(--dx)*1.3) calc(var(--dy) + 40px);opacity:0}}
.gc9fsdec{position:absolute;bottom:.5%;pointer-events:none;z-index:0}.gc9fsdec svg{width:100%;height:auto;display:block}
.gc9fsdec.tb{left:1.5%;width:min(12%,130px)}.gc9fsdec.dm{left:63%;width:min(10%,110px)}
@media (max-aspect-ratio:1/1),(max-height:460px){.gc9fsdec{display:none}}`);

/* ---- 世界大拼圖：海上小動物游來游去、雲飄、小客人 ---- */
if(SCREENS.puzzle9){const _z=SCREENS.puzzle9;SCREENS.puzzle9=function(){const r=_z.apply(this,arguments);try{pzPost()}catch(e){console.log('gc29 pz',e)}return r}}
const exploreRoom=()=>{const u='er'+Math.random().toString(36).slice(2,7);
 return `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E0"/><stop offset="1" stop-color="#FFE8C8"/></linearGradient><linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8BC88"/><stop offset="1" stop-color="#D09A60"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CCBFF"/><stop offset="1" stop-color="#D8F2FF"/></linearGradient><radialGradient id="${u}g" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#A8DCFF"/><stop offset="1" stop-color="#4F8FE8"/></radialGradient></defs>
 <rect width="800" height="450" fill="url(#${u}w)"/><rect y="330" width="800" height="120" fill="url(#${u}f)"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*110} 330 L${i*110-60} 450" stroke="#C88A50" stroke-width="2" opacity=".4"/>`).join('')}
 <path d="M0 40 Q100 70 200 40 Q300 70 400 40 Q500 70 600 40 Q700 70 800 40" stroke="#C8A0E8" stroke-width="2" fill="none"/>${Array.from({length:16},(_,i)=>`<path d="M${i*50+10} ${48+(i%2?8:0)} l12 0 l-6 14Z" fill="${['#FF8FA8','#FFC93C','#7CC4F0','#9BE07A'][i%4]}"/>`).join('')}
 <rect x="40" y="90" width="150" height="120" rx="10" fill="#fff"/><rect x="50" y="100" width="130" height="100" rx="6" fill="url(#${u}s)"/><path d="M115 100 V200 M50 150 H180" stroke="#fff" stroke-width="6"/><ellipse cx="90" cy="130" rx="22" ry="9" fill="#fff"/><circle cx="160" cy="118" r="10" fill="#FFE680"/>
 <rect x="240" y="80" width="330" height="190" rx="12" fill="#8A6A4A"/><rect x="250" y="90" width="310" height="170" rx="8" fill="#9AD8F8"/>
 <path d="M280 130 Q300 110 330 118 Q350 134 336 150 Q310 160 290 150Z M300 175 Q318 170 326 190 Q322 222 306 230 Q296 206 300 175Z M380 116 Q400 104 420 116 Q414 132 396 134Z M384 142 Q410 138 420 160 Q414 196 398 204 Q382 180 384 142Z M430 112 Q480 100 520 120 Q530 148 500 156 Q470 150 440 140Z M490 196 Q512 188 526 204 Q520 222 500 220Z M330 246 Q400 238 470 246 Q400 256 330 246Z" fill="#8AD47A"/>
 <path d="M488 150 l2 5 l5 0 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3 l5 0Z" fill="#FF6F8A"/>
 <rect x="620" y="120" width="140" height="210" rx="6" fill="#B88A5A"/>${[150,210,270].map(y=>`<rect x="628" y="${y}" width="124" height="6" fill="#8A6A4A"/>`).join('')}
 ${[[634,124,'#FF8FA8'],[650,130,'#7CC4F0'],[664,122,'#FFC93C'],[690,128,'#9BE07A'],[704,124,'#B8A0FF'],[636,184,'#7CC4F0'],[652,180,'#FFC93C'],[676,186,'#FF8FA8'],[640,244,'#9BE07A'],[660,238,'#B8A0FF'],[700,240,'#FF8FA8']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="12" height="${150-y%60}" rx="2" fill="${c}" transform="translate(0 0)" />`).join('').replace(/height="(\d+)"/g,(m,h)=>'height="'+Math.min(26,Math.max(20,+h%30+20))+'"')}
 <rect x="300" y="300" width="220" height="16" rx="6" fill="#C8884A"/><rect x="316" y="316" width="10" height="60" fill="#A87040"/><rect x="494" y="316" width="10" height="60" fill="#A87040"/>
 <rect x="400" y="290" width="20" height="12" rx="3" fill="#8A6AB8"/><path d="M410 290 V250" stroke="#8A6AB8" stroke-width="4"/><circle cx="410" cy="240" r="36" fill="url(#${u}g)"/><path d="M392 222 Q404 214 412 226 Q406 238 394 234Z M418 240 Q432 236 438 250 Q430 262 420 258Z" fill="#8AD47A"/><ellipse cx="398" cy="222" rx="9" ry="5" fill="#fff" opacity=".5"/>
 <g transform="translate(60 250)"><rect x="0" y="40" width="44" height="40" rx="6" fill="#E88A6A"/><path d="M22 40 Q6 20 14 6 Q22 18 22 40 Q26 14 38 8 Q40 26 22 40Z" fill="#5FBF62"/></g>
 <g transform="translate(560 300)"><path d="M0 30 H60 L54 50 H6Z" fill="#7A9AE8"/><circle cx="18" cy="22" r="9" fill="#FFE680"/><path d="M34 30 L44 8 L52 30Z" fill="#FF8FA8"/></g></svg>`};
function pzPost(){const stg=document.getElementById('pz9st'),root=document.querySelector('.pz9');if(!stg||!root)return;const live=()=>S.screen==='puzzle9'&&document.contains(stg);
 // 難度卡加大圖
 const P={easy:PIC('#A8DCFF','#E0F4FF',['#7CB8F0','#4F8FE8'],`${icIn('piece',44,10,.5)}`),mid:PIC('#A8DCFF','#E0F4FF',['#7CB8F0','#4F8FE8'],`${icIn('globe',44,8,.52)}`),hard:PIC('#A8DCFF','#E0F4FF',['#7CB8F0','#4F8FE8'],`${icIn('flag',44,8,.52)}`)};
 document.querySelectorAll('#pz9diffs .ch5opt').forEach(b=>{if(P[b.dataset.v]&&!b.querySelector('.gc9pic')){b.classList.add('gc9opt');b.insertAdjacentHTML('afterbegin',`<span class="gc9pic">${P[b.dataset.v]}</span>`)}});
 const mc=document.querySelector('#pz9menu .ch5mc');if(mc)mc.classList.add('gc9mcw');
 root.classList.add('gc9pz');
 const pv=document.createElement('div');pv.className='gc9pzpv';pv.setAttribute('aria-hidden','true');pv.innerHTML=exploreRoom();stg.appendChild(pv);GC.amb(pv,{cloud:0,fly:['butterfly']},{after:'svg'});
 const st=document.getElementById('pz9start');if(st)st.addEventListener('click',()=>{pv.remove();const d=document.querySelector('#pz9diffs .ch5opt.sel');GC.v.puzzle9=d?d.dataset.v:'mid';
  setTimeout(()=>{if(!live())return;GC.amb(stg,{cloud:3,fly:['bird','tern']},{cls:'gc9pza'});
   const sea=document.createElement('div');sea.className='gc9amb gc9sea';sea.setAttribute('aria-hidden','true');
   sea.innerHTML=['fish','dolphin','turtle','fish'].filter(k=>{try{return !!AN[k]}catch(e){return false}}).map((k,i)=>`<i class="gc9mv gc9walk ${i%2?'l':'r'}" style="--y:${[38,72,88,58][i]}%;--d:${(30+i*7)}s;--dl:-${(i*9)}s;--w:6%"><b class="gc9bob">${animal(k)}</b></i>`).join('');
   if(document.body.classList.contains('lite')||matchMedia('(prefers-reduced-motion: reduce)').matches)sea.classList.add('still');stg.appendChild(sea)},600);
  },true);
 GC.watchEnd('puzzle9','puzzle',()=>({easy:'pz_piece',mid:'pz_globe',hard:'pz_flag'})[GC.v.puzzle9]||'pz_rainbow',()=>S.screen==='puzzle9')}
GC.css(`.gc9pzpv{position:absolute;inset:0;z-index:5;overflow:hidden;border-radius:inherit}.gc9pzpv>svg{position:absolute;inset:0;width:100%;height:100%}
.gc9pz .pz9menu{background:rgba(20,16,60,.25)!important}
.gc9pz .pz9st{position:relative}.gc9pz .gc9sea{z-index:0;opacity:.85}.gc9pz .gc9pza{z-index:0}
#pz9diffs .gc9opt .gc9pic{max-width:150px}`);

/* ---- 英文動一動：每局換地方和小老師、背景會動、小客人、收集品 ---- */
const EAD=[['candy','kitten','en_heart',{petal:5,balloon:3}],['forest','bunny','en_sun',{fly:['butterfly','bird'],leaf:4}],['rainbow','bear','en_rainbow',{cloud:3,balloon:4}],['garden','owl','en_note',{fly:['butterfly','bee'],petal:4}],['lake','duck','en_star',{firefly:6,star:10}]];
let eaPick=null;
if(SCREENS.stage){const _s=SCREENS.stage;SCREENS.stage=function(){let ea=false;try{ea=S.pmode&&S.pmode.k==='eact'&&Array.isArray(LEVELS)&&LEVELS[0]&&LEVELS[0].decor==='candy'&&/英文動一動/.test(LEVELS[0].name||'')}catch(e){}
 if(ea&&S.q===0){eaPick=pk(EAD.filter(x=>!eaPick||x[0]!==eaPick[0]));try{LEVELS[0].decor=eaPick[0];if(AN[eaPick[1]])LEVELS[0].helper=eaPick[1]}catch(e){}}
 else if(ea&&eaPick){try{LEVELS[0].decor=eaPick[0];if(AN[eaPick[1]])LEVELS[0].helper=eaPick[1]}catch(e){}}
 const r=_s.apply(this,arguments);
 try{if(S.pmode&&S.pmode.k==='eact'&&eaPick){const stg=document.querySelector('#screen .stage');if(stg&&!stg.querySelector(':scope > .gc9amb')){GC.amb(stg,eaPick[3],{after:'svg.decor'});const live=()=>S.screen==='stage'&&document.contains(stg);GC.watchEnd('eact','english',eaPick[2],()=>document.contains(stg))}}}catch(e){console.log('gc29 ea',e)}
 return r}}
// 選單：每級卡片只留大圖＋一行字
if(SCREENS.eact){const _e=SCREENS.eact;SCREENS.eact=function(){const r=_e.apply(this,arguments);try{const w=document.querySelector('#screen .eact');if(w){w.classList.add('gc9ea');w.querySelectorAll('.eacard b').forEach(b=>{b.textContent=b.textContent.replace(/[・·]/,' ')})}}catch(e){}return r}}
GC.css(`.gc9ea .ealv{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(200px,42vw),1fr));gap:14px;align-items:stretch}
.gc9ea .eacard{flex-direction:column;justify-content:center;text-align:center;padding:12px 10px}
.gc9ea .eacard .pp{width:auto;height:clamp(110px,22vh,170px)}.gc9ea .eacard .tx{display:flex;flex-direction:column;align-items:center}
.gc9ea .eacard .en{display:none!important}.gc9ea .eacard b{font-size:clamp(18px,2.6vw,24px)!important;white-space:nowrap}
@media (max-width:560px){.gc9ea .eacard .pp{height:clamp(80px,14vh,120px)}.gc9ea .eacard b{white-space:normal}}`);
// 練習畫面（看我做、一起做）也加會動的背景
new MutationObserver(()=>{try{const e=document.querySelector('#screen .stage.eals');if(e&&!e.querySelector(':scope > .gc9amb'))GC.amb(e,{cloud:2,fly:['butterfly'],petal:4},{after:'svg.decor'})}catch(_){}}).observe(document.getElementById('screen'),{childList:true});
}catch(e){console.log('n29d g2',e)}}).toString()+')()')})();

/* ======== 寵物：「吼」張嘴、正面中間格放大 ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const P=window.PET28;if(!P||!P.DEF)return;const D=P.DEF;
// 吼的嘴（原圖座標；n28f 會畫在頭群組裡跟著頭動）
const M={dino:[105.5,46.5,4.6,3.6],dragon:[104.5,49,4.4,3.4],stardrake:[60,59.5,5.2,4.2]};
Object.keys(M).forEach(k=>{if(D[k]&&!D[k].mouth)D[k].mouth=M[k]});
// 正面中間格：比側面看起來小，以腳底為中心放大（只放大「那一格的圖」，不是動畫）
const sc=(f,s,x,y)=>u=>`<g transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})">${f(u)}</g>`;
const FS={dino:1.18,dragon:1.16,unicorn:1.1,swan:1.12,dolphin:1.1};
Object.keys(FS).forEach(k=>{const d=D[k];if(!d||typeof d.front!=='function'||d.__gc9f)return;d.__gc9f=1;d.front=sc(d.front,FS[k],d.cx||50,d.ground||96)});
}catch(e){console.log('n29d pet',e)}}).toString()+')()')})();

/* ======== 2.9 追加：每個遊戲真的玩法變化（隨機出現、沒有輸、不扣分） ======== */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const GC=window.GC29;if(!GC||!GC.ready||typeof SCREENS==='undefined')return;
const icon=GC.icon;const sayS=p=>{try{return say(p)}catch(e){return Promise.resolve()}};
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const ding=()=>{try{sfx('ding22')}catch(e){}},pop=()=>{try{sfx('pop')}catch(e){}};
const shake=el=>{try{sfx('wrong')}catch(e){}el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')};

/* ---- 郵差：信被雨淋濕要先擦一擦；有一家沒人在家，改放信箱 ---- */
function ppEvents(){const L=document.getElementById('ppletter'),hs=document.getElementById('pphouses');if(!L||!hs)return;
 const live=()=>S.screen==='postgame'&&document.contains(L);
 const done=()=>document.querySelectorAll('#ppnotes i.on').length;
 const N=document.querySelectorAll('#ppnotes i').length||6;
 const rNH=ri(1,Math.max(1,N-2));let rW=ri(0,N-1);if(rW===rNH)rW=(rW+2)%N;const wetOn=GC.v.postgame==='rain'||Math.random()<.5;
 let nhDone=0,wet=0,wetRound=-1;
 // 濕掉的信
 new MutationObserver(()=>{if(!live()||!wetOn||wetRound>=0)return;if(done()!==rW||L.style.visibility==='hidden')return;wetRound=rW;wet=2;
  const w=document.createElement('span');w.className='gc9wet';w.innerHTML='<i></i><i></i><i></i><i></i><i></i>';L.appendChild(w);
  setTimeout(()=>{if(live()&&wet)sayS(['哎呀！信被雨淋濕了，看不清楚。',{pause:300},'點一點信，把它擦乾淨！'])},1600)}).observe(L,{childList:true});
 L.addEventListener('click',e=>{if(!wet)return;wet--;const w=L.querySelector('.gc9wet');pop();
  if(wet>0){e.stopImmediatePropagation();e.preventDefault();if(w)w.classList.add('half');return}
  if(w)w.remove();ding();sayS(['擦乾淨了！'])},true);
 // 沒人在家：放信箱
 hs.addEventListener('click',e=>{const b=e.target.closest('.pph');if(!b||b.disabled)return;
  if(wet){e.stopImmediatePropagation();e.preventDefault();shake(L);sayS(['先把信擦乾淨喔！']);return}
  if(nhDone||done()!==rNH||b.dataset.k!==L.dataset.k)return;
  e.stopImmediatePropagation();e.preventDefault();nhDone=1;pop();
  b.classList.add('gc9away');const mb=document.createElement('span');mb.className='gc9mbox';mb.setAttribute('role','button');mb.setAttribute('aria-label','信箱');b.appendChild(mb);
  sayS(['叮咚～沒有人在家耶！',{pause:300},'把信放進信箱吧！']);
  mb.addEventListener('click',ev=>{ev.stopPropagation();mb.remove();b.classList.remove('gc9away');ding();nhDone=2;b.click()},{once:true})},true)}
GC.css(`#ppletter{position:relative}
.gc9wet{position:absolute;inset:0;border-radius:10px;background:rgba(150,175,210,.55);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);pointer-events:none;transition:opacity .3s}
.gc9wet.half{opacity:.5}.gc9wet i{position:absolute;width:12px;height:16px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:rgba(255,255,255,.75)}
.gc9wet i:nth-child(1){left:12%;top:18%}.gc9wet i:nth-child(2){left:40%;top:52%}.gc9wet i:nth-child(3){left:66%;top:22%}.gc9wet i:nth-child(4){left:80%;top:60%}.gc9wet i:nth-child(5){left:24%;top:70%}
.pph{position:relative}.pph.gc9away .ppdoor{opacity:.75}
.gc9mbox{position:absolute;left:58%;top:62%;width:34%;height:26%;min-width:44px;min-height:44px;border-radius:12px;box-shadow:0 0 0 4px #FFE27A,0 0 18px 6px rgba(255,226,122,.85);animation:gc9tw 1.1s ease-in-out infinite;cursor:pointer}`);
if(SCREENS.postgame){const _p=SCREENS.postgame;SCREENS.postgame=function(){const r=_p.apply(this,arguments);try{if(document.getElementById('pphouses'))ppEvents()}catch(e){console.log('gc29 ppev',e)}return r}}

/* ---- 王子舞會：中途王子邀你換舞步（選一個，兩人一起跳） ---- */
const STEPS=[['dm-spin','轉圈圈','star'],['dm-hop','跳一跳','note'],['dm-sway','搖一搖','heart']];
function dcEvents(){const dq=document.getElementById('dq'),fl=document.getElementById('dfloor'),pair=document.getElementById('dpair');if(!dq||!fl||!pair)return;
 const live=()=>S.screen==='dance'&&document.contains(dq);const rD=ri(2,5);let shown=0;
 new MutationObserver(()=>{if(!live())return;const on=document.querySelectorAll('#dnotes i.on').length;
  const old=fl.querySelector('.gc9step');if(old&&dq.querySelector('.dbub'))old.remove();
  if(shown||on!==rD||!dq.querySelector('.dtip'))return;shown=1;
  const p=document.createElement('div');p.className='gc9step';p.innerHTML=`<b>換舞步！</b>${STEPS.map(s=>`<button data-m="${s[0]}" aria-label="${s[1]}">${icon(s[2])}<span>${s[1]}</span></button>`).join('')}`;fl.appendChild(p);
  sayS(['王子說：我們換個舞步吧！']);
  p.querySelectorAll('button').forEach(b=>b.onclick=()=>{ding();pair.className='dpair '+b.dataset.m;try{burstEl(pair,16)}catch(e){}p.remove();sayS([`一起${b.querySelector('span').textContent}！`])});
  setTimeout(()=>{if(p.isConnected)p.remove()},9000)}).observe(dq,{childList:true})}
GC.css(`.gc9step{position:absolute;left:50%;top:8px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:22px;background:rgba(42,34,102,.88);border:2px solid #FFD98A;z-index:6}
.gc9step b{color:#FFE6A8;font-size:18px;white-space:nowrap}.gc9step button{display:flex;flex-direction:column;align-items:center;min-width:64px;min-height:64px;padding:4px 6px;border:0;border-radius:16px;background:#fff;color:#3A2A55;font-size:16px}
.gc9step button svg{width:36px;height:36px}@media (max-width:560px){.gc9step b{display:none}.gc9step button{min-width:56px;min-height:56px;font-size:14px}}`);
if(SCREENS.dance){const _d=SCREENS.dance;SCREENS.dance=function(){const r=_d.apply(this,arguments);try{if(document.getElementById('dq'))dcEvents()}catch(e){console.log('gc29 dcev',e)}return r}}

/* ---- 星光舞台：觀眾請你來一場燈光秀（點三盞燈） ---- */
function isEvents(){const sc=document.getElementById('iscene');if(!sc)return;const live=()=>S.screen==='idolstage'&&document.contains(sc);const root=sc.closest('.idolst');
 setTimeout(()=>{if(!live())return;const C=[['#FF8FC8','粉紅'],['#7FD0FF','藍色'],['#FFD24D','金色']];
  const w=document.createElement('div');w.className='gc9lshow';w.innerHTML=`<span class="gc9ls">${icon('light')}</span>`+C.map(c=>`<button style="--c:${c[0]}" aria-label="${c[1]}燈"><i></i></button>`).join('');sc.appendChild(w);
  sayS(['觀眾說：來一場燈光秀！點亮燈光！']);let n=0;
  w.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(b.classList.contains('on'))return;b.classList.add('on');n++;ding();try{root.style.setProperty('--lc',C[i][0]);burstEl(b,14)}catch(e){}
   if(n===3){setTimeout(()=>w.remove(),900);sayS(['哇！好漂亮的燈光秀！'])}});
  setTimeout(()=>{if(w.isConnected)w.remove()},14000)},rnd(22000,38000))}
GC.css(`.gc9lshow{position:absolute;left:50%;top:6%;transform:translateX(-50%);display:flex;gap:12px;align-items:center;z-index:8;padding:6px 12px;border-radius:24px;background:rgba(42,34,102,.7)}
.gc9lshow .gc9ls svg{width:40px;height:40px}.gc9lshow button{width:60px;height:60px;border-radius:50%;border:3px solid #fff;background:rgba(255,255,255,.25);padding:0}
.gc9lshow button i{display:block;width:60%;height:60%;margin:auto;border-radius:50%;background:var(--c);opacity:.5}
.gc9lshow button.on i{opacity:1;box-shadow:0 0 16px 8px var(--c)}`);
if(SCREENS.idolstage){const _i=SCREENS.idolstage;SCREENS.idolstage=function(){const r=_i.apply(this,arguments);try{if(document.getElementById('iscene'))isEvents()}catch(e){console.log('gc29 isev',e)}return r}}

/* ---- 挖化石：挖到不是化石的東西（瓶蓋、石頭、鈕扣），點一下放旁邊 ---- */
const JUNK={cap:['瓶蓋',`<circle cx="0" cy="0" r="13" fill="#E8604A"/>${Array.from({length:12},(_,i)=>`<circle cx="${(13*Math.cos(i*.524)).toFixed(1)}" cy="${(13*Math.sin(i*.524)).toFixed(1)}" r="2.2" fill="#E8604A"/>`).join('')}<circle cx="0" cy="0" r="8" fill="#F28A72"/><ellipse cx="-4" cy="-5" rx="4" ry="2" fill="#fff" opacity=".6"/>`],
 stone:['圓圓的石頭',`<ellipse cx="0" cy="0" rx="17" ry="12" fill="#A8A0B8"/><ellipse cx="-5" cy="-5" rx="6" ry="3" fill="#fff" opacity=".5"/><path d="M-6 4 Q2 8 10 2" stroke="#8A8298" stroke-width="1.6" fill="none"/>`],
 button:['一顆鈕扣',`<circle cx="0" cy="0" r="12" fill="#7CC4F0"/><circle cx="0" cy="0" r="9" fill="none" stroke="#5AA0D8" stroke-width="1.4"/>${[[-3,-3],[3,-3],[-3,3],[3,3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#2F6AA8"/>`).join('')}<ellipse cx="-4" cy="-6" rx="3" ry="1.6" fill="#fff" opacity=".6"/>`]};
function fsJunk(){const sv=document.getElementById('f26sv'),cv=document.getElementById('f26sand'),bd=document.getElementById('f26board');if(!sv||!cv||!bd)return;
 const live=()=>S.screen==='fossil26'&&document.contains(cv);
 bd.querySelectorAll('.gc9junk').forEach(x=>x.remove());sv.querySelectorAll('.gc9jk').forEach(x=>x.remove());
 const ks=Object.keys(JUNK).sort(()=>Math.random()-.5).slice(0,2);
 const pos=[[rnd(50,150),rnd(250,310)],[rnd(450,550),rnd(250,310)]];
 ks.forEach((k,i)=>{const [x,y]=pos[i];sv.insertAdjacentHTML('afterbegin',`<g class="gc9jk" transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${JUNK[k][1]}</g>`);
  const b=document.createElement('button');b.className='gc9junk';b.setAttribute('aria-label',JUNK[k][0]);b.style.left=(x/6)+'%';b.style.top=(y/3.4)+'%';bd.appendChild(b);
  const ctx=cv.getContext('2d');const t=setInterval(()=>{if(!live()||!b.isConnected){clearInterval(t);return}
   try{const px=ctx.getImageData(Math.round(x*cv.width/600),Math.round(y*cv.height/340),1,1).data;if(px[3]<60){clearInterval(t);b.classList.add('on')}}catch(e){clearInterval(t)}},600);
  b.onclick=()=>{if(!b.classList.contains('on'))return;ding();const g=sv.querySelector(`.gc9jk:nth-of-type(1)`);b.remove();
   [...sv.querySelectorAll('.gc9jk')].forEach(el=>{const tr=el.getAttribute('transform')||'';if(tr.includes(`translate(${x.toFixed(0)} `))el.classList.add('gone')});
   sayS([`這不是化石，是${JUNK[k][0]}！`,{pause:300},'先放旁邊。'])}})}
GC.css(`.gc9junk{position:absolute;width:13%;aspect-ratio:1;min-width:44px;transform:translate(-50%,-50%);border:0;background:none;border-radius:50%;pointer-events:none;z-index:4}
.gc9junk.on{pointer-events:auto;box-shadow:0 0 0 3px rgba(255,226,122,.9),0 0 14px 4px rgba(255,226,122,.7);animation:gc9tw 1.2s ease-in-out infinite}
.gc9jk{transition:opacity .5s}.gc9jk.gone{opacity:0}`);
GC.fsJunk=fsJunk;


/* ---- 英文動一動：「老師說」(Teacher says) ---- */
const TS=[['Jump!','跳一跳','e_jump'],['Clap your hands!','拍拍手','e_clap'],['Wave!','揮揮手','e_wave'],['Turn around!','轉一圈','e_spin'],['Hands up!','舉高手','e_up'],['Stomp your feet!','跺跺腳','e_stomp']];
function teacherSays(){const host=document.getElementById('screen');const my=(GC.tsTok=(GC.tsTok||0)+1);const live=()=>GC.tsTok===my&&S.screen==='eact'&&document.contains(stage);
 const N=6;const order=[];const nNo=2+ri(0,1);for(let i=0;i<N;i++)order.push(i<N-nNo);order.sort(()=>Math.random()-.5);if(!order[0]){const j=order.indexOf(true);order[0]=true;order[j]=false}
 host.innerHTML=`<div class="dball gc9ts"><div class="phead"><button class="btn2 small p88back" id="gc9tsback">回英文動一動</button><h2 class="gtitle">老師說</h2><span class="phsp"></span></div>
  <div class="gc9tsst" id="gc9tsst"><div class="gc9tst">${animal('owl')}</div><div class="gc9tsb" id="gc9tsb"></div><div class="gc9tsme" id="gc9tsme">${princess(S.look)}</div></div>
  <div class="dnotes" id="gc9tsn">${Array.from({length:N},(_,k)=>`<i data-k="${k}">★</i>`).join('')}</div>
  <div class="gc9tsbtn"><button class="gc9do" id="gc9do">${icon('star')}<b>照著做</b></button><button class="gc9no" id="gc9no">${icon('heart')}<b>不動</b></button></div></div>`;
 const stage=host.querySelector('#gc9tsst');GC.amb(stage,{cloud:2,fly:['butterfly'],petal:4},{});
 host.querySelector('#gc9tsback').onclick=()=>{GC.tsTok++;try{hush()}catch(e){}SCREENS.eact()};
 const bub=host.querySelector('#gc9tsb'),me=host.querySelector('#gc9tsme'),bDo=host.querySelector('#gc9do'),bNo=host.querySelector('#gc9no');
 (async()=>{await Promise.race([sayS(['老師說的遊戲！',{pause:300},'聽到 Teacher says，才跟著做。',{pause:300},'沒有聽到，就站好不動！']),new Promise(r=>setTimeout(r,9000))]);if(!live())return;
  let last=-1;
  for(let r=0;r<N;r++){let a;do{a=ri(0,TS.length-1)}while(a===last);last=a;const t=TS[a],ts=order[r];
   bub.innerHTML=`${ts?'<b class="ts">Teacher says,</b> ':''}<b>${t[0]}</b><small>${ts?'老師說：':''}${t[1]}</small>`;bub.classList.remove('in');void bub.offsetWidth;bub.classList.add('in');
   const q=ts?[{en:'Teacher says,'},{pause:120},{en:t[0]}]:[{en:t[0]}];sayS(q);bDo.classList.remove('hintglow');bNo.classList.remove('hintglow');
   let miss=0;await new Promise(res=>{bub.onclick=()=>sayS(q);
    const pickIt=isDo=>{if(!live())return res();if(isDo===ts){ding();(isDo?bDo:bNo).classList.add('ok');setTimeout(()=>(isDo?bDo:bNo).classList.remove('ok'),700);
      if(isDo){me.classList.remove('hop');void me.offsetWidth;me.classList.add('hop')}
      sayS([isDo?'做得好！':'對！老師沒有說，不用動！']);bDo.onclick=bNo.onclick=null;setTimeout(res,1500)}
     else{miss++;shake(isDo?bDo:bNo);sayS([ts?'老師有說 Teacher says，要跟著做喔！':'老師沒有說 Teacher says，站好不動喔！']);if(miss>=2)(ts?bDo:bNo).classList.add('hintglow')}};
    bDo.onclick=()=>pickIt(true);bNo.onclick=()=>pickIt(false)});
   if(!live())return;const nt=host.querySelector(`#gc9tsn i[data-k="${r}"]`);if(nt)nt.classList.add('on')}
  try{confetti()}catch(e){}
  const ov=overlay(host.querySelector('.gc9ts'),`<div class="card"><div class="face big">${princess(S.look)}</div><h2>老師說，你都聽懂了！</h2><div class="row"><button class="btn" id="gc9tsag">再玩一次</button><button class="btn2" id="gc9tsout">回英文動一動</button></div></div>`);
  sayS(['老師說，你都聽懂了！']);GC.watchEnd('eact','english','en_simon',()=>S.screen==='eact');
  ov.querySelector('#gc9tsag').onclick=()=>{ov.remove();teacherSays()};ov.querySelector('#gc9tsout').onclick=()=>{ov.remove();GC.tsTok++;SCREENS.eact()}})()}
try{GC.KEEPS.english.push(['en_simon','老師說小卡','card','#8AD4B0','note'])}catch(e){}
if(SCREENS.eact){const _e=SCREENS.eact;SCREENS.eact=function(){const r=_e.apply(this,arguments);try{const g=document.querySelector('#screen .eact .ealv');if(g&&!g.querySelector('.gc9tscard')){
  const b=document.createElement('button');b.className='eacard gc9tscard';b.innerHTML=`<span class="pp">${animal('owl')}</span><span class="tx"><b>老師說</b></span>`;
  b.onclick=()=>{pop();try{hush()}catch(e){}teacherSays()};g.appendChild(b)}}catch(e){console.log('gc29 ts card',e)}return r}}
GC.css(`.gc9ts{position:relative}.gc9tsst{position:relative;flex:1;min-height:0;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#BFE6FF,#E8F8FF 60%,#BDEB9A 61%,#8ED27A);border:2px solid var(--goldline,#FFD98A)}
.gc9tst{position:absolute;left:4%;bottom:6%;width:min(22%,170px)}.gc9tst svg{width:100%;height:auto}
.gc9tsme{position:absolute;right:6%;bottom:4%;height:78%}.gc9tsme svg{height:100%;width:auto}.gc9tsme.hop{animation:gc9yay .45s ease-in-out 2}
.gc9tsb{z-index:2;position:absolute;left:50%;top:8%;transform:translateX(-50%);background:#fff;border-radius:22px;padding:10px 18px;text-align:center;color:#3A2A55;box-shadow:0 4px 0 rgba(42,34,102,.25);max-width:80%;cursor:pointer}
.gc9tsb:empty{display:none}.gc9tsb b{font-family:var(--latin);font-weight:800;font-size:clamp(22px,4vw,36px)}.gc9tsb b.ts{color:#E8608E}.gc9tsb small{display:block;font-size:18px;color:#6A5A8A}
.gc9tsbtn{display:flex;gap:16px;justify-content:center;padding:4px 0 8px}.gc9tsbtn button{display:flex;align-items:center;gap:8px;min-height:72px;min-width:150px;padding:6px 18px;border-radius:24px;border:3px solid #fff;font-size:22px;color:#3A2A55;box-shadow:0 4px 0 rgba(16,10,56,.4)}
.gc9tsbtn button svg{width:44px;height:44px}.gc9do{background:#FFF0A0}.gc9no{background:#E8F0FF}.gc9tsbtn button.ok{box-shadow:0 0 0 4px #6FE3A8,0 4px 0 rgba(16,10,56,.4)}
.gc9tscard .pp svg{height:100%;width:auto}
@media (max-width:560px){.gc9tsbtn button{min-width:120px;font-size:18px;min-height:64px}.gc9tsb small{font-size:15px}}
@media (max-aspect-ratio:1/1){.gc9tsme{height:50%;right:50%;transform:translateX(50%)}.gc9tst{width:24%}.gc9tsb{max-width:92%}}
body.lite .gc9tsme.hop{animation:none}@media (prefers-reduced-motion:reduce){.gc9tsme.hop{animation:none}}`);
}catch(e){console.log('n29d g3',e)}}).toString()+')()')})();
