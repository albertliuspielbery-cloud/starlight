/* ================= 3.2 火箭「下車走一走」（n32b2_rocket.js）—— 2026-12-22 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 火箭飛行（rocket26）降落後、「抵達○○！」卡片出來之前：主角穿小太空人裝、戴泡泡頭盔（原本的 princess()＋HELMET26，全身）下車走 15～20 秒。
 *   降落的地方跟 2.4 的目的地一樣（月亮、火星、木星、土星、禮物海王星）；木星、土星、海王星沒有地面可以站，停在它們的月亮（木衛二、土衛六、海衛一）。
 *   地上 3 樣東西會發光（月亮、火星從 4 樣裡挑，還沒拿過的先出）；點一樣 → 主角走過去撿起來 → 念一句小知識 → 收進收藏櫃（KEEP29 'space'，「探險」那一格）。
 *   每次一個小驚喜（隨機）：月球車阿圓開過去、嘀嘀在火箭門口揮手、火星塵捲風、土衛六下甲烷雨、海衛一噴泉（第一次到先出這裡專屬的，不跟上一次一樣）；在月亮點主角會輕輕跳很高。
 *   撿完 3 樣（或走了 30 秒）主角揮手、走回火箭，接著出現原本的「抵達○○！」卡片（m9zt 的 __RK24.arrive 照常跑）。
 * 掛勾：包一層 window.__RK24.arrive（m9zt_park24.js 定義）；沒有就不走（照原本）。不改 base。
 * 小知識只講查得到的（出處 dev/a32.txt），不講外星人。台詞 window.__s12data.RK32（lines/RK32_rocket.tsv）。
 * 動畫只有移動、輕晃、淡入淡出；主角不整體放大縮小；lite／reduced-motion 時不晃、不飄，直接走到。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined')return;
const X=window.__s12data||{};const TX=X.RK32||{};const PL=X.RK32PL||{};
const T=k=>TX[k]||'';
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SX=k=>{try{sfx(k)}catch(e){}};
const TN=(f,t,d,ty,v)=>{try{tone(f,t,d,ty,v)}catch(e){}};
const sv2=()=>{try{save2()}catch(e){}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[Math.floor(Math.random()*a.length)];
let uK=0;const uid=p=>(p||'rk32')+(++uK).toString(36)+Math.random().toString(36).slice(2,5);
const kHas=id=>{try{return !!(window.KEEP29&&KEEP29.has('space','rk32_'+id))}catch(e){return false}};
/* ---------- 說話：一次一句，新的蓋掉舊的；回傳念完（最多等 cap 毫秒） ---------- */
function talk(lines,cap){const a=(Array.isArray(lines)?lines:[lines]).filter(Boolean);if(!a.length)return Promise.resolve();
 let p;try{hush();p=Promise.resolve(say(a))}catch(e){p=Promise.resolve()}
 return Promise.race([p,new Promise(r=>setTimeout(r,cap||6000))])}
/* ---------- 圖（全部用程式畫，沒有黑描邊；漸層 id 每次都不一樣） ---------- */
const lg=(id,a,b,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b)=>`<radialGradient id="${id}" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
function rockSVG(a,b,dot){const u=uid('rk');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${rg(u,a,b)}</defs><ellipse cx="32" cy="54" rx="22" ry="4" fill="#000" opacity=".14"/><path d="M10 46 Q8 30 20 22 Q30 14 42 20 Q56 26 55 40 Q54 52 40 54 L22 54 Q11 53 10 46Z" fill="url(#${u})"/>${dot.map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}" fill="${b}" opacity=".55"/><ellipse cx="${x}" cy="${y-r*.25}" rx="${r*.7}" ry="${r*.4}" fill="#FFFFFF" opacity=".18"/>`).join('')}<path d="M20 26 Q26 21 33 22" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg>`}
function iceSVG(a,b,lines){const u=uid('ic');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${rg(u,a,b)}</defs><ellipse cx="32" cy="55" rx="21" ry="4" fill="#000" opacity=".12"/><path d="M12 48 L14 28 L26 14 L44 16 L54 32 L50 50 L30 55Z" fill="url(#${u})"/><path d="M26 14 L30 34 L14 28 M30 34 L54 32 M30 34 L30 55" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".7"/>${lines?`<path d="M16 40 Q26 36 34 42 T50 40" stroke="${lines}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>`:''}<path d="M40 20 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2Z" fill="#FFFFFF"/></svg>`}
function bottleSVG(fill,fill2){const u=uid('bt');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${lg(u,fill,fill2,1)}<linearGradient id="${u}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E8F6FF" stop-opacity=".9"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#CFE8FF" stop-opacity=".85"/></linearGradient></defs><ellipse cx="32" cy="58" rx="15" ry="3" fill="#000" opacity=".14"/><rect x="25" y="6" width="14" height="9" rx="3" fill="#D9A06A"/><path d="M24 16 H40 V22 Q48 26 48 34 V52 Q48 57 43 57 H21 Q16 57 16 52 V34 Q16 26 24 22Z" fill="url(#${u}g)"/><path d="M17 38 H47 V52 Q47 56 43 56 H21 Q17 56 17 52Z" fill="url(#${u})"/><path d="M21 28 Q20 40 21 50" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`}
function photoSVG(inner){const u=uid('ph');return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="${u}"><rect x="11" y="9" width="42" height="36" rx="3"/></clipPath>${lg(u+'f','#FFFFFF','#EEF0F8',1)}</defs><rect x="8" y="7" width="49" height="52" rx="5" fill="#000" opacity=".12" transform="translate(1.5 2)"/><rect x="7" y="5" width="50" height="52" rx="5" fill="url(#${u}f)"/><g clip-path="url(#${u})">${inner(uid('pi'))}</g><path d="M14 51 H36" stroke="#C8CEE4" stroke-width="2.4" stroke-linecap="round"/></svg>`}
const sky=(u,a,b)=>`<defs>${lg(u,a,b,1)}</defs><rect x="0" y="0" width="64" height="64" fill="url(#${u})"/>`;
const PH={
 m_foot:u=>`${sky(u,'#9AA0B6','#6F7590')}<g fill="#575C74"><rect x="22" y="14" width="10" height="20" rx="5"/><rect x="34" y="22" width="10" height="20" rx="5"/></g><g stroke="#8A90A8" stroke-width="1.6"><path d="M23 18 H31 M23 22 H31 M23 26 H31 M23 30 H31 M35 26 H43 M35 30 H43 M35 34 H43 M35 38 H43"/></g>`,
 m_earth:u=>`${sky(u,'#0B0F33','#26206A')}<circle cx="34" cy="22" r="10" fill="#3F8FE8"/><path d="M28 18 Q32 14 36 18 Q34 22 30 22Z M36 25 Q40 23 42 26 Q39 30 36 28Z" fill="#5CC46E"/><path d="M27 15 Q31 12 35 13" stroke="#FFFFFF" stroke-width="2" fill="none" opacity=".8"/><path d="M0 40 Q20 34 40 38 T64 36 V64 H0Z" fill="#A7ABBE"/><circle cx="14" cy="14" r="1" fill="#FFFFFF"/><circle cx="50" cy="12" r="1.2" fill="#FFFFFF"/>`,
 r_volc:u=>`${sky(u,'#F2C79A','#E0A070')}<path d="M0 40 Q16 34 22 26 Q30 20 38 20 Q46 22 52 30 Q58 36 64 38 V64 H0Z" fill="#C2553A"/><ellipse cx="31" cy="21.5" rx="6" ry="1.6" fill="#8A3324"/><path d="M0 44 Q30 38 64 44 V64 H0Z" fill="#A94430"/>`,
 r_devil:u=>`${sky(u,'#F2C79A','#E3A777')}<path d="M0 40 Q30 36 64 40 V64 H0Z" fill="#B84C34"/><g fill="#D9915C" opacity=".85"><ellipse cx="32" cy="14" rx="12" ry="3"/><ellipse cx="31" cy="20" rx="9" ry="2.6"/><ellipse cx="32" cy="26" rx="7" ry="2.3"/><ellipse cx="31" cy="32" rx="5" ry="2"/><ellipse cx="32" cy="37" rx="3.4" ry="1.6"/></g>`,
 e_line:u=>`${sky(u,'#EAF4FF','#C8DDF2')}<g stroke="#B0735A" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"><path d="M-2 14 Q20 20 40 12 T66 18"/><path d="M-2 30 Q16 24 34 32 T66 28"/><path d="M10 46 Q30 38 50 46"/></g><g stroke="#8FB6DA" stroke-width="1.2" fill="none" opacity=".7"><path d="M6 22 L20 26 M40 22 L56 20 M18 38 L30 36"/></g>`,
 e_jup:u=>`${sky(u,'#05081E','#141A44')}<circle cx="34" cy="20" r="15" fill="#E8C49A"/><g fill="#C88656" opacity=".85"><rect x="18" y="12" width="32" height="3"/><rect x="18" y="19" width="32" height="4"/><rect x="18" y="27" width="32" height="2.6"/></g><ellipse cx="40" cy="25" rx="3.4" ry="2" fill="#E46E4A"/><path d="M0 40 Q30 34 64 40 V64 H0Z" fill="#DCEBFA"/><path d="M6 44 Q26 40 46 46" stroke="#B0735A" stroke-width="1.6" fill="none" opacity=".7"/>`,
 t_haze:u=>`${sky(u,'#F2B65E','#C77E3A')}<g fill="#FFD9A0" opacity=".45"><ellipse cx="20" cy="14" rx="22" ry="4"/><ellipse cx="44" cy="22" rx="24" ry="4"/><ellipse cx="24" cy="30" rx="26" ry="4"/></g><path d="M0 40 Q30 36 64 40 V64 H0Z" fill="#9A6230"/>`,
 t_lake:u=>`${sky(u,'#F0B060','#CF8A44')}<path d="M0 34 Q30 30 64 34 V64 H0Z" fill="#9A6230"/><ellipse cx="32" cy="42" rx="24" ry="7" fill="#3E2A3E"/><ellipse cx="26" cy="40" rx="10" ry="1.6" fill="#F2B060" opacity=".45"/>`,
 t_rain:u=>`${sky(u,'#E8A856','#C27A3A')}<path d="M0 36 Q30 32 64 36 V64 H0Z" fill="#8E5A2C"/><ellipse cx="32" cy="44" rx="22" ry="6" fill="#3E2A3E"/><g stroke="#FFE2B0" stroke-width="1.8" stroke-linecap="round" opacity=".85"><path d="M12 8 l-3 8 M26 4 l-3 8 M40 10 l-3 8 M52 6 l-3 8 M18 22 l-3 8 M46 22 l-3 8"/></g><g stroke="#F2C080" stroke-width="1" fill="none" opacity=".6"><ellipse cx="24" cy="44" rx="4" ry="1.2"/><ellipse cx="40" cy="46" rx="3" ry="1"/></g>`,
 n_geyser:u=>`${sky(u,'#060A24','#1A2050')}<path d="M0 42 Q30 38 64 42 V64 H0Z" fill="#E8D6DE"/><path d="M30 42 Q28 30 31 16 Q33 10 35 16 Q38 30 34 42Z" fill="#6A6478" opacity=".85"/><path d="M33 12 Q44 8 54 12" stroke="#6A6478" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/><path d="M36 44 Q46 48 58 46" stroke="#9A8EA0" stroke-width="2" fill="none" opacity=".6"/>`,
 n_nep:u=>`${sky(u,'#040A26','#0E1A50')}<circle cx="32" cy="20" r="14" fill="#3E7AE8"/><path d="M18 16 Q32 12 46 16 M18 25 Q32 21 46 25" stroke="#8EC0FF" stroke-width="2" fill="none" opacity=".7"/><ellipse cx="38" cy="21" rx="3.4" ry="2" fill="#1E3E9A"/><path d="M0 40 Q30 36 64 40 V64 H0Z" fill="#EEDFE6"/><circle cx="8" cy="8" r="1" fill="#FFFFFF"/>`};
const ITEMART={
 m_rock:()=>rockSVG('#C8CBD8','#7C8098',[[24,36,5],[40,32,4],[34,46,3]]),
 m_dust:()=>bottleSVG('#B4B8C8','#8A8EA4'),
 m_foot:()=>photoSVG(PH.m_foot),m_earth:()=>photoSVG(PH.m_earth),
 r_sand:()=>bottleSVG('#E07A50','#B04A2E'),
 r_rock:()=>rockSVG('#E8866A','#A8442E',[[26,38,4],[42,34,3]]),
 r_volc:()=>photoSVG(PH.r_volc),r_devil:()=>photoSVG(PH.r_devil),
 e_ice:()=>iceSVG('#F4FAFF','#A8CCEC','#B0735A'),e_line:()=>photoSVG(PH.e_line),e_jup:()=>photoSVG(PH.e_jup),
 t_haze:()=>photoSVG(PH.t_haze),t_lake:()=>photoSVG(PH.t_lake),t_rain:()=>photoSVG(PH.t_rain),
 n_frost:()=>iceSVG('#FFF6FA','#E2B8CC',''),n_geyser:()=>photoSVG(PH.n_geyser),n_nep:()=>photoSVG(PH.n_nep)};
const itemSVG=id=>{try{return (ITEMART[id]||ITEMART.m_rock)()}catch(e){return ''}};
/* 地面和天空（背景 1000×600，xMidYMax slice；地平線在 60%）；天上的星球另外放，直放也看得到 */
const GROUND={
 moon:{sky:['#070A26','#1C1A52'],g:['#C4C6D6','#8A8EAC'],cr:'#7A7E9A',hill:'#9A9DBA',neb:[[240,130,300,'#7A5CE0'],[640,240,320,'#3F7FE0'],[520,60,240,'#E070B0']],stars:1,deco:'earth'},
 mars:{sky:['#E9B88C','#C98658'],g:['#C9603E','#9C3E28'],cr:'#8E3422',hill:'#D98A62',neb:[[260,90,320,'#FFE2B8'],[700,160,300,'#F2A0A8']],stars:0,deco:''},
 europa:{sky:['#03061A','#11163E'],g:['#EEF6FF','#C6DAEE'],cr:'',lines:'#C08468',hill:'#A9C6E6',neb:[[250,150,320,'#3FA0D8'],[560,90,280,'#8A6CF0']],stars:1,deco:'jupiter'},
 titan:{sky:['#F2B25C','#C47A36'],g:['#A86E38','#7E4E26'],cr:'',lake:1,hill:'#B87C40',neb:[[300,80,320,'#FFD98A'],[700,250,300,'#E88A5A']],stars:0,deco:'haze'},
 triton:{sky:['#03071E','#0E1848'],g:['#F2E4EA','#D2BCCA'],cr:'',streak:'#A794B4',hill:'#D8B4CC',neb:[[280,160,320,'#2FB0B8'],[600,80,300,'#6A6CF0']],stars:1,deco:'neptune'}};
function bgSVG(k){const P=GROUND[k]||GROUND.moon;const u=uid('bg');let s=`<svg class="rk32bgs" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${lg(u+'s',P.sky[0],P.sky[1],1)}${lg(u+'g',P.g[0],P.g[1],1)}</defs><rect width="1000" height="600" fill="url(#${u}s)"/>`;
 if(P.stars){for(let i=0;i<46;i++){const x=(i*211)%1000,y=(i*97)%330,r=.8+((i*7)%5)*.35;s+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#FFFFFF" opacity="${(.45+((i*13)%5)*.1).toFixed(2)}"/>`}}
 // 顏色多一點：有星星的天空加柔柔的彩色星雲；每個地方都有一排遠遠的山
 if(P.neb)P.neb.forEach(([x,y,r,c],i)=>{s+=`<defs><radialGradient id="${u}n${i}"><stop offset="0" stop-color="${c}" stop-opacity=".5"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*.55).toFixed(0)}" fill="url(#${u}n${i})"/>`});
 if(k==='mars')s+=`<path d="M300 372 Q440 356 510 316 Q540 296 562 292 L604 292 Q626 296 656 316 Q730 356 870 372Z" fill="#B4573E"/><ellipse cx="583" cy="293" rx="22" ry="5" fill="#8E3422"/><path d="M536 310 Q556 334 548 366 M634 312 Q620 336 630 366" stroke="#C9704F" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`;
 if(P.hill)s+=`<path d="M0 352 Q70 316 150 338 T330 326 T500 344 T690 322 T860 340 T1000 324 V420 H0Z" fill="${P.hill}" opacity="${k==='mars'?.55:.9}"/>`;
 if(k==='titan')s+=`<g fill="#FFDCA6" opacity=".28"><ellipse cx="300" cy="120" rx="420" ry="26"/><ellipse cx="720" cy="210" rx="420" ry="30"/><ellipse cx="380" cy="300" rx="460" ry="28"/></g>`;
 s+=`<path d="M0 362 Q160 340 330 356 T680 350 T1000 358 V600 H0Z" fill="url(#${u}g)"/>`;
 if(P.cr)[[120,430,70],[420,520,54],[760,450,80],[940,540,46],[600,400,34],[260,560,40]].forEach(([x,y,r])=>{s+=`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.32}" fill="${P.cr}" opacity=".55"/><ellipse cx="${x}" cy="${y-r*.06}" rx="${r*.78}" ry="${r*.22}" fill="${P.g[1]}" opacity=".7"/><path d="M${x-r} ${y} Q${x} ${y+r*.42} ${x+r} ${y}" stroke="#FFFFFF" stroke-width="3" fill="none" opacity=".25"/>`});
 if(k==='mars')[[200,470,18],[520,430,12],[860,500,22],[700,560,14]].forEach(([x,y,r])=>{s+=`<ellipse cx="${x}" cy="${y}" rx="${r*1.4}" ry="${r}" fill="#8E3422" opacity=".8"/><ellipse cx="${x-r*.3}" cy="${y-r*.3}" rx="${r*.6}" ry="${r*.3}" fill="#E88A66" opacity=".6"/>`});
 if(P.lines)['M-20 420 Q240 390 480 430 T1020 410','M-20 500 Q300 470 560 510 T1020 490','M120 580 Q420 540 720 580'].forEach(d=>{s+=`<path d="${d}" stroke="${P.lines}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`});
 if(P.lake)s+=`<ellipse cx="720" cy="470" rx="260" ry="46" fill="#3A2638"/><ellipse cx="660" cy="458" rx="120" ry="8" fill="#F2B060" opacity=".35"/>`;
 if(P.streak)[[300,420],[560,480],[820,430],[160,540]].forEach(([x,y])=>{s+=`<path d="M${x} ${y} q60 -6 130 4" stroke="${P.streak}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".45"/>`});
 return s+'</svg>'}
function decoSVG(k){const P=GROUND[k]||GROUND.moon;const u=uid('dc');
 if(P.deco==='earth')return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${rg(u,'#7FC8FF','#2A62C8')}</defs><circle cx="50" cy="50" r="40" fill="url(#${u})"/><path d="M30 34 Q42 22 54 32 Q50 44 38 46Z M58 58 Q70 52 76 62 Q68 74 58 68Z" fill="#5CC46E"/><path d="M22 52 Q40 46 60 50" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/></svg>`;
 if(P.deco==='jupiter')return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${rg(u,'#FBE6C4','#D69A66')}<clipPath id="${u}c"><circle cx="50" cy="50" r="44"/></clipPath></defs><circle cx="50" cy="50" r="44" fill="url(#${u})"/><g clip-path="url(#${u}c)" opacity=".8"><rect x="0" y="28" width="100" height="7" fill="#C88656"/><rect x="0" y="46" width="100" height="9" fill="#D8A070"/><rect x="0" y="64" width="100" height="6" fill="#C07A4E"/></g><ellipse cx="64" cy="60" rx="9" ry="5" fill="#E46E4A"/></svg>`;
 if(P.deco==='neptune')return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs>${rg(u,'#A8DEFF','#2C5AD0')}</defs><circle cx="50" cy="50" r="40" fill="url(#${u})"/><path d="M14 42 Q50 34 86 42 M14 60 Q50 52 86 60" stroke="#BFE2FF" stroke-width="4" fill="none" opacity=".6"/><ellipse cx="62" cy="50" rx="8" ry="5" fill="#1E3E9A"/></svg>`;
 return ''}
function rocketSVG(){const u=uid('rkt');return `<svg viewBox="0 0 80 150" aria-hidden="true"><defs>${lg(u,'#D5D8EE','#FFFFFF')}<linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9CDE6"/><stop offset=".45" stop-color="#FFFFFF"/><stop offset="1" stop-color="#B9BEDE"/></linearGradient></defs>
 <ellipse cx="40" cy="146" rx="30" ry="4" fill="#000" opacity=".16"/><path d="M18 108 Q4 122 6 140 L20 132Z M62 108 Q76 122 74 140 L60 132Z" fill="#F0745A"/><path d="M14 134 L10 146 M66 134 L70 146" stroke="#9AA2C2" stroke-width="4" stroke-linecap="round"/>
 <path d="M18 136 V50 Q18 18 40 6 Q62 18 62 50 V136Z" fill="url(#${u}b)"/><path d="M22 30 Q30 12 40 6 Q50 12 58 30 Q40 25 22 30Z" fill="#FF6F6F"/>
 <circle cx="40" cy="54" r="11" fill="#E57A4E"/><circle cx="40" cy="54" r="8" fill="#7FD0FF"/><path d="M35 50 Q38 47 42 47" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/>
 <rect x="30" y="86" width="20" height="40" rx="9" fill="#DDE2F2"/><rect x="33" y="89" width="14" height="34" rx="7" fill="#C6CCE6"/><circle cx="44" cy="106" r="1.8" fill="#9AA2C2"/><rect x="18" y="128" width="44" height="7" fill="#6FA8E8"/></svg>`}
/* 主角：小太空人裝＋泡泡頭盔（拿掉皇冠、手上的東西，才戴得下頭盔） */
function heroSVG(){try{const boy=window.HERO==='prince';const L=Object.assign({},S.look,{head:'',prop:'',back:'',neck:''});
 const suit=boy?(typeof BFIT!=='undefined'&&BFIT.b_space26?'b_space26':(typeof BFIT!=='undefined'&&BFIT.b_astro?'b_astro':'')):((typeof ITEM!=='undefined'&&ITEM.dress26)?'dress26':'');if(suit)L.dress=suit;
 let s=princess(L);const j=s.lastIndexOf('</svg>');let had=false;try{had=typeof __s4helmet==='function'&&__s4helmet()}catch(e){}if(j>0&&!had&&typeof HELMET26==='function')s=s.slice(0,j)+`<g class="rk32hm">${HELMET26(60,44,42,[])}</g>`+s.slice(j);return s}catch(e){try{return princess(S.look)}catch(_){return ''}}}
/* ---------- 每一樣東西撿起來都有會動的反應（沙子灑下來、噴泉噴高高、腳印一步一步出現…）；只有小東西和背景在動，音效用現有的 tone ---------- */
const dot=(c,r)=>`<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="${r||8}" fill="${c}"/><circle cx="7.4" cy="7.2" r="${((r||8)*.3).toFixed(1)}" fill="#FFFFFF" opacity=".55"/></svg>`;
const cloudP=c=>`<svg viewBox="0 0 60 36"><g fill="${c}"><circle cx="18" cy="21" r="12"/><circle cx="32" cy="15" r="13"/><circle cx="45" cy="22" r="11"/></g></svg>`;
const FLAKE=c=>`<svg viewBox="0 0 24 24"><g stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M12 2 V22 M3.4 7 L20.6 17 M20.6 7 L3.4 17"/></g></svg>`;
const STARP=c=>`<svg viewBox="0 0 24 24"><path d="M12 1 Q13 10 23 12 Q13 14 12 23 Q11 14 1 12 Q11 10 12 1Z" fill="${c}"/></svg>`;
const PRINT=c=>`<svg viewBox="0 0 24 40"><ellipse cx="12" cy="13" rx="8" ry="11" fill="${c}"/><ellipse cx="12" cy="32" rx="6.4" ry="6.4" fill="${c}"/><path d="M6 10 H18 M6 15 H18" stroke="#FFFFFF" stroke-width="1.6" opacity=".45"/></svg>`;
// 小碎片：x,y 最後的位置，m 中間的高度（都是東西寬度的 %），d 晚多久、t 多久、w 寬度 %
const bit=(svg,o)=>`<i class="rk32b" style="--x:${(o.x/100).toFixed(2)};--y:${(o.y/100).toFixed(2)};--m:${(o.m/100).toFixed(2)};--r:${o.r|0}deg;width:${o.w||18}%;left:${o.l==null?50:o.l}%;top:${o.tp==null?50:o.tp}%;animation-delay:${(o.d||0).toFixed(2)}s;animation-duration:${(o.t||1.4).toFixed(2)}s">${svg}</i>`;
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');const rr=(a,b)=>a+Math.random()*(b-a);
const ups=(f,n,st,ty)=>{for(let i=0;i<n;i++)TN(f*Math.pow(2,i*2/12),i*(st||.1),.12,ty||'triangle',.05)},downs=(f,n,st)=>{for(let i=0;i<n;i++)TN(f*Math.pow(2,-i*2/12),i*(st||.09),.1,'sine',.045)};
const FX={
 m_rock:()=>{ups(262,4,.12);return many(7,i=>bit(rockSVG('#C8CBD8','#7C8098',[]),{x:(i-3)*130,y:60,m:-420-rr(0,160),w:rr(22,38),d:i*.05,t:2.4,r:rr(-200,200)}))},
 m_dust:()=>{downs(523,5,.14);return many(14,i=>bit(dot(i%3?'#D6D9E6':'#FFFFFF',7),{x:rr(-320,320),y:rr(-420,-140),m:rr(-260,-80),w:rr(10,22),d:i*.06,t:2.3}))},
 m_foot:()=>{many(6,i=>{TN(196,.18*i,.09,'sine',.09);return ''});return many(6,i=>`<i class="rk32st" style="left:${-40-i*62}%;bottom:${i%2?2:18}%;animation-delay:${(i*.18).toFixed(2)}s">${PRINT('rgba(70,74,100,.75)')}</i>`)},
 m_earth:el=>{zap(el);ups(392,5,.12);return ''},
 r_sand:()=>{downs(880,8,.07);return many(26,i=>bit(dot(['#F0906A','#D9603C','#FFB08A'][i%3],7),{x:rr(-90,90),y:rr(90,130),m:rr(-60,10),l:rr(30,70),tp:-20,w:rr(6,12),d:i*.045,t:1}))},
 r_rock:()=>{TN(140,0,.2,'triangle',.09);downs(440,5,.1);return many(6,i=>bit(rockSVG('#E8866A','#A8442E',[]),{x:rr(-130,130),y:70,m:-120,w:rr(18,28),d:i*.03,t:.9}))+many(16,i=>bit(dot('#E8A07C',7),{x:rr(300,760),y:rr(-220,0),m:rr(-140,-20),w:rr(9,18),d:.5+i*.05,t:1.8}))},
 r_volc:()=>{ups(262,7,.11);return `<i class="rk32mt"><svg viewBox="0 0 100 100"><path d="M4 98 Q26 78 38 34 Q42 26 50 26 Q58 26 62 34 Q74 78 96 98Z" fill="#D9704E"/><ellipse cx="50" cy="28" rx="12" ry="3.4" fill="#8E3422"/><path d="M34 60 Q42 66 40 88 M64 58 Q58 70 62 90" stroke="#F0A080" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></svg></i>${bit(STARP('#FFE27A'),{x:0,y:-250,m:-230,w:60,d:.8,t:1.7})}`},
 r_devil:()=>{for(let i=0;i<7;i++)TN(180+i*26,i*.13,.26,'sine',.04);return `<i class="rk32md"><svg viewBox="0 0 60 120"><g fill="#E8A47A" stroke="#FFE2C0" stroke-width="1.6">${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${30+(i%2?4:-4)}" cy="${12+i*15}" rx="${27-i*3.4}" ry="${6.4-i*.5}" opacity="${(.95-i*.05).toFixed(2)}"/>`).join('')}</g></svg></i>`},
 e_ice:()=>{[1568,2093,1760,2349,2637].forEach((f,i)=>TN(f,i*.11,.14,'sine',.045));return many(8,i=>bit(iceSVG('#F4FAFF','#A8CCEC',''),{x:Math.cos(i*.8)*230,y:Math.sin(i*.8)*70-60,m:-190,w:rr(20,34),d:i*.05,t:1.5,r:rr(-160,160)}))+many(6,i=>bit(STARP('#FFFFFF'),{x:rr(-240,240),y:rr(-240,-30),m:-90,w:26,d:.3+i*.12,t:1.2}))},
 e_line:()=>{ups(659,6,.16,'sine');return `<i class="rk32ln"><svg viewBox="0 0 600 160"><g fill="none" stroke="#C9764E" stroke-width="7" stroke-linecap="round"><path pathLength="100" d="M10 40 Q150 6 300 44 T590 30"/><path pathLength="100" style="animation-delay:.35s" d="M20 130 Q170 90 330 124 T585 96"/><path pathLength="100" style="animation-delay:.7s" d="M120 12 Q210 80 360 88 T500 150"/></g></svg></i>`},
 e_jup:el=>{zap(el);[196,247,294,392].forEach((f,i)=>TN(f,i*.16,.3,'sine',.07));return ''},
 t_haze:()=>{TN(220,0,1,'sine',.04);TN(277,.3,1,'sine',.04);return many(7,i=>bit(cloudP(i%2?'#FFE2AE':'#FFD08A'),{x:(i%2?1:-1)*rr(260,520),y:rr(-240,40),m:rr(-160,0),w:rr(90,150),d:i*.12,t:2.5}))},
 t_lake:()=>{[392,494,587].forEach((f,i)=>TN(f,i*.28,.3,'sine',.06));return many(4,i=>`<i class="rk32rp" style="animation-delay:${(i*.36).toFixed(2)}s"></i>`)+bit(dot('#5A3E5A',8),{x:0,y:40,m:-160,w:24,d:0,t:.7})},
 t_rain:()=>{for(let i=0;i<9;i++)TN(900+Math.random()*700,i*.16,.07,'sine',.045);return many(12,i=>bit('<svg viewBox="0 0 20 30"><path d="M10 1 Q19 15 18 20 Q17 28 10 28 Q3 28 2 20 Q1 15 10 1Z" fill="#FFE2B0"/><path d="M6 18 Q6 23 9 25" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',{x:-40,y:90,m:-220,l:rr(-210,310),tp:-330,w:rr(18,28),d:i*.13,t:1.9}))},
 n_frost:()=>{[1319,1568,1976,2637].forEach((f,i)=>TN(f,i*.15,.2,'sine',.045));return many(9,i=>bit(FLAKE(i%2?'#FFFFFF':'#BFE2FF'),{x:rr(-300,300),y:rr(-330,-60),m:rr(-200,-60),w:rr(24,44),d:i*.09,t:2.2,r:rr(-140,140)}))},
 n_geyser:()=>{TN(150,0,.5,'sine',.07);ups(262,8,.07,'sine');const g=uid('gx');return `<i class="rk32gx"><svg viewBox="0 0 60 200" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="${g}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#A79ECC"/><stop offset="1" stop-color="#F1EDFF"/></linearGradient></defs><path d="M22 198 Q16 120 20 60 Q8 40 14 22 Q22 4 31 10 Q44 2 48 22 Q54 42 40 60 Q44 120 38 198Z" fill="url(#${g})"/></svg></i>`+many(12,i=>bit(dot(i%2?'#FFFFFF':'#D8D0F4',7),{x:rr(-260,260),y:rr(-120,60),m:rr(-520,-380),tp:0,w:rr(10,18),d:.3+i*.06,t:1.8}))},
 n_nep:el=>{zap(el);[523,622,784,932].forEach((f,i)=>TN(f,i*.15,.25,'sine',.05));return many(6,i=>bit('<svg viewBox="0 0 80 12"><path d="M4 6 Q24 0 42 6 T76 6" stroke="#BFE2FF" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',{x:rr(320,640),y:rr(-300,-60),m:rr(-220,-60),l:rr(-140,40),w:90,d:i*.15,t:1.6}))}};
function zap(el){try{const d=el.querySelector('.rk32deco');if(!d)return;d.classList.remove('zap');void d.offsetWidth;d.classList.add('zap');d.insertAdjacentHTML('beforeend',many(7,i=>`<i class="rk32tw" style="left:${50+Math.cos(i*.9)*58}%;top:${50+Math.sin(i*.9)*58}%;animation-delay:${(i*.12).toFixed(2)}s">${STARP('#FFF3B0')}</i>`));setTimeout(()=>{d.classList.remove('zap');d.querySelectorAll('.rk32tw').forEach(x=>x.remove())},2800)}catch(e){}}
function react(el,b,id){try{const f=FX[id];if(!f)return;if(RM()){ups(523,2);return}const h=f(el);if(!h)return;const d=document.createElement('div');d.className='rk32fx';d.dataset.k=id;d.style.left=b.style.left;d.style.bottom=b.style.bottom;d.innerHTML=h;el.appendChild(d);setTimeout(()=>d.remove(),3400)}catch(e){console.log('rk32 fx',e)}}
/* ---------- 下車走一走 ---------- */
let busyWalk=false;
function walk(k){return new Promise(done=>{
 const P=PL[k]||PL.moon;const g=P.g||'moon';const live=()=>{try{return S.screen==='rocket26'}catch(e){return false}};
 if(!live()||busyWalk)return done();busyWalk=true;const rm=RM();
 const ST=(V2.rk32&&typeof V2.rk32==='object')?V2.rk32:(V2.rk32={n:0});ST.n=(ST.n|0)+1;sv2();
 const fresh=P.items.filter(x=>!kHas(x[0])),old=P.items.filter(x=>kHas(x[0]));const pick3=shuf(fresh).concat(shuf(old)).slice(0,3);
 const port=innerHeight>innerWidth*1.2;const HX0=port?27:17;const xs=shuf(port?[[50,0],[69,0],[87,0]]:[[36,0],[60,0],[84,0]]).map(([x])=>x+(Math.random()*6-3));
 const el=document.createElement('div');el.className='rk32 g-'+g+(rm?' calm':'')+(port?' port':'');
 el.innerHTML=`<div class="rk32bg">${bgSVG(g)}</div><div class="rk32deco d-${(GROUND[g]||{}).deco||''}">${decoSVG(g)}</div><div class="rk32sur"></div><div class="rk32fp"></div>
  <div class="rk32rk">${rocketSVG()}</div>
  ${pick3.map((it,i)=>`<button class="rk32it" data-id="${it[0]}" style="left:${xs[i].toFixed(1)}%;bottom:${(port?[9,18,27][i]+Math.random()*3:10+Math.random()*13).toFixed(1)}%" aria-label="${esc(it[1])}"><i class="rk32glow"></i>${itemSVG(it[0])}</button>`).join('')}
  <div class="rk32hero" style="left:${HX0}%"><div class="rk32hb"><div class="rk32hf">${heroSVG()}</div></div></div>
  <div class="rk32top"><button class="btn2 small rk32back">${esc(T('RK32_back'))}</button><div class="rk32bag" aria-label="撿到的東西">${pick3.map(()=>'<i></i>').join('')}</div></div>
  <div class="rk32cap" aria-live="polite"></div>`;
 document.body.appendChild(el);
 const hero=el.querySelector('.rk32hero'),hb=el.querySelector('.rk32hb'),hf=el.querySelector('.rk32hf'),fp=el.querySelector('.rk32fp'),cap=el.querySelector('.rk32cap'),bag=el.querySelector('.rk32bag'),sur=el.querySelector('.rk32sur');
 const size=()=>{const W=el.clientWidth||innerWidth,H=el.clientHeight||innerHeight;const hh=Math.round(Math.min(H*.36,W*(H>W*1.2?.33:.44)*172/120));el.style.setProperty('--hh',hh+'px');el.style.setProperty('--is',Math.round(Math.max(64,Math.min(104,Math.min(W,H)*.14)))+'px')};size();
 const onR=()=>size();addEventListener('resize',onR);
 let hx=HX0,ended=false,got=0,idle=Date.now(),queue=null,walking=false,hopped=false;const t0=Date.now();const timers=[];const later=(f,ms)=>{const t=setTimeout(()=>{if(!ended)f()},ms);timers.push(t);return t};
 let talkingUntil=0,tkN=0,lastTalk=null;const talkBusy=()=>Date.now()<talkingUntil;
 const tk=(l,c)=>{const my=++tkN;talkingUntil=Date.now()+Math.min(c||6000,5500);return talk(l,c).then(()=>{if(my===tkN)talkingUntil=0})};
 let takeN=0,pendS=null;
 const sayS=key=>{if(!talkBusy())tk([T(key)],4500);else pendS={key,t:Date.now()+7000}};
 const flushS=async()=>{const q=pendS;pendS=null;if(q&&Date.now()<q.t&&!ended)await tk([T(q.key)],4500)};
 const caption=(b,t)=>{cap.innerHTML=b?`<b>${esc(b)}</b>${t?`<span>${esc(t)}</span>`:''}`:'';cap.classList.toggle('on',!!b)};
 // 走到 x（%）：移動 left；走路時輕輕上下；月亮、火星、土衛六留下腳印
 function walkTo(x,mx){return new Promise(res=>{x=Math.max(10,Math.min(92,x));const dx=x-hx;if(Math.abs(dx)<1)return res();hf.classList.toggle('flip',dx<0);
  const sec=rm?.25:Math.max(.5,Math.min(mx||1.6,Math.abs(dx)/30));hero.style.transitionDuration=sec+'s';hero.style.left=x+'%';hx=x;walking=true;hb.classList.add('walk');TN(330,0,.06,'sine',.05);
  let fpT=0;if(/moon|mars|titan/.test(g)&&!rm){fpT=setInterval(()=>{try{const r=hero.getBoundingClientRect(),R=el.getBoundingClientRect();const f=document.createElement('i');f.className='rk32f'+(g==='mars'?' fade':'');f.style.left=((r.left+r.width/2-R.left)/R.width*100).toFixed(1)+'%';fp.appendChild(f);if(fp.children.length>40)fp.firstChild.remove()}catch(e){}},230)}
  setTimeout(()=>{clearInterval(fpT);walking=false;hb.classList.remove('walk');res()},sec*1000+40)})}
 async function take(b){if(ended)return;if(b.classList.contains('got'))return;if(walking){queue=b;return}idle=Date.now();const my=++takeN;const id=b.dataset.id;const it=pick3.find(x=>x[0]===id);if(!it)return;b.classList.add('got');SX('pop');
  const bx=parseFloat(b.style.left)||50;await walkTo(bx+(bx>hx?-8:8));if(ended)return;
  hb.classList.add('dip');setTimeout(()=>hb.classList.remove('dip'),420);react(el,b,id);
  // 飛進右上角的袋子
  try{const slot=bag.children[got];const r1=b.getBoundingClientRect(),r2=slot.getBoundingClientRect();b.style.transform=`translate(calc(-50% + ${Math.round(r2.left+r2.width/2-(r1.left+r1.width/2))}px),${Math.round(r2.top+r2.height/2-(r1.top+r1.height/2))}px)`;b.classList.add('fly');
   setTimeout(()=>{slot.innerHTML=itemSVG(id);slot.classList.add('on');b.remove();try{burstEl(slot,14)}catch(e){}SX('gem')},rm?60:620)}catch(e){b.remove()}
  got++;let nw='';try{nw=window.KEEP29?KEEP29.add('space','rk32_'+id,{name:it[1],svg:itemSVG(id)}):''}catch(e){}
  caption(it[1],T('RK32_f_'+id));
  // 都撿到了：不等話說完，馬上揮揮手回火箭（3 秒內離開），小知識邊走邊說完，抵達卡片的話再接著說
  if(got>=pick3.length){lastTalk=tk([T('RK32_f_'+id)],7000);finish(false,true);return}
  await tk([T('RK32_f_'+id),...(nw==='new'&&got===1?[{pause:200},T('RK32_keep')]:[])],7000);if(ended||my!==takeN)return;await flushS();if(ended||my!==takeN)return;
  idle=Date.now();if(queue){const q=queue;queue=null;if(q.isConnected&&!q.classList.contains('got'))take(q)}}
 el.querySelectorAll('.rk32it').forEach(b=>b.onclick=e=>{e.stopPropagation();take(b)});
 // 點主角：跳一下（月亮跳得又高又慢）
 hero.onclick=e=>{e.stopPropagation();if(ended||walking||hb.classList.contains('hop'))return;idle=Date.now();hb.classList.remove('dip');hb.classList.add('hop');TN(523,0,.12,'sine',.07);TN(784,.14,.2,'sine',.06);
  setTimeout(()=>hb.classList.remove('hop'),g==='moon'?1700:950);if(g==='moon'&&!hopped){hopped=true;caption('',null);tk([T('RK32_hop')],5000)}};
 // 點空地：主角走過去
 el.addEventListener('click',e=>{if(ended||e.target.closest('button')||e.target.closest('.rk32hero')||e.target.closest('.rk32sv'))return;const R=el.getBoundingClientRect();if(e.clientY<R.top+R.height*.55)return;idle=Date.now();walkTo((e.clientX-R.left)/R.width*100)});
 el.querySelector('.rk32back').onclick=e=>{e.stopPropagation();SX('pop');finish(true)};
 // 小驚喜（每次一個，隨機）
 const SUR={
  rover(){const v=document.createElement('button');v.className='rk32sv rk32rv';v.setAttribute('aria-label','阿圓');v.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${(window.CH26&&CH26.rover)?CH26.rover.f():''}</svg>`;sur.appendChild(v);
   requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('go')));TN(988,0,.08,'square',.03);TN(988,.16,.08,'square',.03);sayS('RK32_rover');
   v.onclick=e=>{e.stopPropagation();idle=Date.now();v.classList.remove('bop');void v.offsetWidth;v.classList.add('bop');TN(988,0,.08,'square',.04);TN(1319,.12,.1,'square',.04)};setTimeout(()=>v.remove(),11000)},
  robot(){const v=document.createElement('button');v.className='rk32sv rk32rb';v.setAttribute('aria-label','嘀嘀');v.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true">${(window.CH26&&CH26.robot)?CH26.robot.f():''}</svg>`;sur.appendChild(v);
   requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('on')));TN(1047,0,.1,'sine',.05);TN(1568,.12,.12,'sine',.05);sayS('RK32_robot');
   v.onclick=e=>{e.stopPropagation();idle=Date.now();v.classList.remove('bop');void v.offsetWidth;v.classList.add('bop');TN(1175,0,.1,'sine',.05)};setTimeout(()=>{v.classList.remove('on');setTimeout(()=>v.remove(),600)},6500)},
  devil(){const v=document.createElement('div');v.className='rk32dv';v.innerHTML=`<svg viewBox="0 0 60 120" aria-hidden="true"><path d="M4 10 Q30 0 56 10 L36 108 Q30 114 24 108Z" fill="#B8623E" opacity=".38"/><g fill="#C97A50" stroke="#F6CFA4" stroke-width="1.4">${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${30+(i%2?3:-3)}" cy="${10+i*15}" rx="${26-i*3.2}" ry="${6-i*.5}" opacity="${(.75-i*.06).toFixed(2)}"/>`).join('')}</g></svg>`;sur.appendChild(v);
   requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('go')));for(let i=0;i<6;i++)TN(160+i*20,i*.15,.3,'sine',.03);sayS('RK32_devil');setTimeout(()=>v.remove(),9000)},
  rain(){const v=document.createElement('div');v.className='rk32rn';sur.appendChild(v);requestAnimationFrame(()=>v.classList.add('on'));for(let i=0;i<8;i++)TN(1400+Math.random()*600,i*.2,.05,'sine',.02);sayS('RK32_rain');setTimeout(()=>{v.classList.remove('on');setTimeout(()=>v.remove(),900)},6500)},
  geyser(){const v=document.createElement('div');v.className='rk32gy';const gy=uid('gy');v.innerHTML=`<svg viewBox="0 0 60 160" aria-hidden="true"><defs><linearGradient id="${gy}" x1="0" y1="1" x2=".3" y2="0"><stop offset="0" stop-color="#8F86AC"/><stop offset=".6" stop-color="#B9B0D2"/><stop offset="1" stop-color="#DAD4EC" stop-opacity=".35"/></linearGradient></defs><ellipse cx="30" cy="155" rx="20" ry="5" fill="#8F86AC" opacity=".5"/><path d="M22 156 Q19 96 23 52 Q25 26 42 16 L60 6 V26 L50 31 Q39 37 37 56 Q41 104 38 156 Q30 160 22 156Z" fill="url(#${gy})"/><g fill="#FFFFFF" opacity=".85"><circle cx="16" cy="70" r="2"/><circle cx="45" cy="84" r="2.4"/><circle cx="14" cy="112" r="1.8"/><circle cx="47" cy="122" r="1.8"/><circle cx="30" cy="40" r="2"/></g></svg>`;sur.appendChild(v);
   requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add('on')));TN(220,0,.5,'sine',.04);TN(180,.3,.6,'sine',.03);sayS('RK32_geyser');setTimeout(()=>{v.classList.remove('on');setTimeout(()=>v.remove(),900)},6000)}};
 const SU=P.sur&&P.sur.length?P.sur:['robot'];ST.seen=ST.seen&&typeof ST.seen==='object'?ST.seen:{};const pool=SU.filter(x=>x!==ST.last);
 const surK=window.__rk32forceSur||(!ST.seen[k]&&SU[0]!==ST.last?SU[0]:pk(pool.length?pool:SU));ST.seen[k]=(ST.seen[k]|0)+1;ST.last=surK;sv2();
 later(()=>{const f=()=>{if(ended)return;try{SUR[surK]()}catch(e){console.log('rk32 sur',e)}};f()},rm?3000:3800+Math.random()*2600);
 // 停太久：發光提示；走了 30 秒還沒撿完，也回火箭（沒撿的下次還在）
 const tick=setInterval(()=>{if(ended||!live()){if(!live())finish(true);return}
  if(Date.now()-t0>30000&&!walking){finish();return}
  if(Date.now()-idle>7000&&!walking&&el.querySelector('.rk32it:not(.got)')){idle=Date.now();el.querySelectorAll('.rk32it:not(.got)').forEach(b=>{b.classList.remove('hint');void b.offsetWidth;b.classList.add('hint')});tk([T('RK32_tap')],4000)}},500);
 async function finish(quick,all){if(ended)return;ended=true;clearInterval(tick);timers.forEach(clearTimeout);
  if(!quick&&live()){if(!all){caption('',null);lastTalk=tk([T('RK32_bye')],3500)}hb.classList.add('wave');await new Promise(r=>setTimeout(r,rm?300:all?620:1000));hb.classList.remove('wave');await walkTo(port?16:13,1.1);hero.classList.add('in');await new Promise(r=>setTimeout(r,rm?100:300))}
  removeEventListener('resize',onR);el.classList.add('out');setTimeout(()=>{el.remove();busyWalk=false;done(quick?null:lastTalk)},rm?0:260)}
 window.__rk32auto=()=>{const b=el.querySelector('.rk32it:not(.got)');if(b)b.click()};window.__rk32state=()=>({k,g,items:pick3.map(x=>x[0]),got,ended,sur:surK,hx});
 // 開場：講一句就能點（不用等念完）
 const first=P.at?[T(P.at),{pause:200}]:[];caption(P.n||'',P.at?T(P.at):T('RK32_hi'));tk([...first,T('RK32_hi')],9000).then(()=>flushS());talkingUntil=Date.now()+(P.at?7000:3500);
})}
/* ---------- 接到火箭：抵達卡片出來前先下車走一走 ---------- */
function hook(){const R=window.__RK24;if(!R||typeof R.arrive!=='function'||R.arrive.__rk32)return false;const _a=R.arrive;
 R.arrive=function(ov,n,sayR0,T0){const self=this,args=arguments;try{
  const root=document.querySelector('.dball.r26');const k=(root&&root.dataset.p24)||'moon';
  if(!PL[k]||!ov||!ov.parentNode||window.__rk32off)return _a.apply(self,args);
  const par=ov.parentNode,nx=ov.nextSibling;ov.remove();try{hush()}catch(e){}
  walk(k).then(pt=>{try{if(S.screen!=='rocket26')return;if(nx&&nx.parentNode===par)par.insertBefore(ov,nx);else par.appendChild(ov);
   // 抵達卡片馬上出來，聲音等剛剛那一句說完再接（最多等 6 秒）；卡片已經關掉就不說
   if(pt){const _s=say,_h=hush;const w=Promise.race([pt,new Promise(r=>setTimeout(r,6000))]);try{say=q=>w.then(()=>ov.isConnected&&S.screen==='rocket26'?_s(q):undefined);hush=()=>{};_a.apply(self,args)}finally{say=_s;hush=_h}return}
   _a.apply(self,args)}catch(e){console.log('rk32 back',e)}});
  return}catch(e){console.log('rk32 hook',e);return _a.apply(self,args)}};
 R.arrive.__rk32=1;return true}
if(!hook()){let n=0;const iv=setInterval(()=>{if(hook()||++n>40)clearInterval(iv)},500)}
window.__RK32={walk,itemSVG,heroSVG,PL,FX};
const st=document.createElement('style');st.id='n32b2-css';st.textContent=`
.rk32{position:fixed;inset:0;z-index:72;overflow:hidden;background:#0B0F33;touch-action:manipulation;-webkit-user-select:none;user-select:none;animation:rk32in .35s ease-out}
.rk32.out{opacity:0;transition:opacity .3s}@keyframes rk32in{from{opacity:0}to{opacity:1}}
.rk32bg,.rk32bg svg{position:absolute;inset:0;width:100%;height:100%}
.rk32deco{position:absolute;pointer-events:none}.rk32deco svg{width:100%;height:100%}
.rk32deco.d-earth{right:12%;top:9%;width:min(15vw,15vh)}.rk32deco.d-jupiter{right:9%;top:calc(max(10px,env(safe-area-inset-top)) + 70px);width:min(34vw,30vh)}.rk32deco.d-neptune{right:10%;top:8%;width:min(20vw,20vh)}
.rk32.port .rk32deco.d-earth{top:27%;right:12%;width:22vw}.rk32.port .rk32deco.d-neptune{top:26%;right:12%;width:26vw}.rk32.port .rk32deco.d-jupiter{top:25%;right:8%;width:44vw}.rk32.port .rk32rk{left:-5%}
.rk32rk{position:absolute;left:2%;bottom:7%;height:calc(var(--hh) * 1.18);aspect-ratio:80/150}.rk32rk svg{width:100%;height:100%}
.rk32hero{position:absolute;bottom:8%;height:var(--hh);aspect-ratio:120/172;transform:translateX(-50%);transition:left 1s linear;cursor:pointer;z-index:4}
.rk32hero.in{opacity:0;transition:left .4s linear,opacity .4s}
.rk32hb,.rk32hf{width:100%;height:100%}.rk32hf svg{width:100%;height:100%;display:block}.rk32hf.flip{transform:scaleX(-1)}
.rk32hb.walk{animation:rk32bob .46s ease-in-out infinite}.g-moon .rk32hb.walk{animation-duration:.7s}
@keyframes rk32bob{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-4%) rotate(-2deg)}75%{transform:translateY(-4%) rotate(2deg)}}
.rk32hb.dip{transform:translateY(5%) rotate(4deg);transition:transform .2s}
.rk32hb.hop{animation:rk32hop .9s ease-in-out}.g-moon .rk32hb.hop{animation:rk32hopm 1.6s cubic-bezier(.3,.6,.4,1)}
@keyframes rk32hop{0%,100%{transform:translateY(0)}45%,55%{transform:translateY(-22%)}}
@keyframes rk32hopm{0%,100%{transform:translateY(0)}40%,60%{transform:translateY(-55%)}}
.rk32hb.wave{animation:rk32wave .65s ease-in-out 2}@keyframes rk32wave{0%,100%{transform:rotate(0)}30%{transform:rotate(-5deg)}70%{transform:rotate(5deg)}}
.rk32it{position:absolute;width:var(--is);height:var(--is);min-width:56px;min-height:56px;transform:translate(-50%,0);border:none;background:none;padding:0;cursor:pointer;z-index:5;transition:transform .6s cubic-bezier(.4,-.2,.6,1),opacity .6s}
.rk32it svg{position:relative;width:100%;height:100%;display:block;filter:drop-shadow(0 0 6px rgba(255,240,170,.9))}
.rk32glow{position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(circle,rgba(255,246,190,.85),rgba(255,226,122,.35) 45%,rgba(255,226,122,0) 70%);animation:rk32gl 1.3s ease-in-out infinite alternate}
@keyframes rk32gl{from{opacity:.45}to{opacity:1}}.rk32it.hint .rk32glow{animation:rk32gl .35s ease-in-out 6 alternate}
.rk32it.got .rk32glow{opacity:0;animation:none}.rk32it.fly{opacity:.2}
.rk32fp{position:absolute;inset:0;pointer-events:none}.rk32f{position:absolute;bottom:7.6%;width:10px;height:5px;border-radius:50%;background:rgba(40,30,60,.35);transform:translateX(-50%)}.rk32f.fade{animation:rk32fd 4s forwards}@keyframes rk32fd{to{opacity:0}}
.g-titan .rk32f{background:rgba(60,30,10,.35)}
.rk32top{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));z-index:6;pointer-events:none}
.rk32top>*{pointer-events:auto}.rk32back{min-height:46px;min-width:96px;font-size:17px}
.rk32bag{display:flex;gap:6px;padding:6px 8px;border-radius:18px;background:rgba(255,255,255,.88);box-shadow:0 3px 0 rgba(60,40,120,.25)}
.rk32bag i{width:48px;height:48px;border-radius:12px;background:rgba(120,110,170,.18);display:flex}.rk32bag i.on{background:rgba(255,226,122,.45)}.rk32bag i svg{width:100%;height:100%}
.rk32cap{position:absolute;left:0;right:0;margin:0 auto;width:fit-content;top:calc(max(10px,env(safe-area-inset-top)) + 66px);max-width:min(88vw,640px);padding:8px 16px;border-radius:16px;background:rgba(255,255,255,.93);color:#3A2A5A;font-size:clamp(16px,2.2vw,20px);line-height:1.4;text-align:center;opacity:0;transition:opacity .3s;z-index:5;pointer-events:none}
.rk32cap.on{opacity:1}.rk32cap b{display:block;color:#6A3FD0}
.rk32sur{position:absolute;inset:0;pointer-events:none;z-index:2}.rk32sur>*{pointer-events:auto}
.rk32rv{position:absolute;bottom:27%;left:108%;width:calc(var(--is) * 1.5);aspect-ratio:1;border:none;background:none;padding:0;transition:left 9s linear;cursor:pointer}.rk32rv.go{left:-22%}.rk32rv svg,.rk32rb svg{width:100%;height:100%}
.rk32rv.bop svg,.rk32rb.bop svg{animation:rk32bop .5s ease-out}@keyframes rk32bop{0%,100%{transform:translateY(0)}40%{transform:translateY(-18%)}}
.rk32rb{position:absolute;left:calc(2% + var(--hh) * .6);bottom:7%;width:calc(var(--is) * 1.25);aspect-ratio:1;border:none;background:none;padding:0;opacity:0;transform:translateY(30%);transition:opacity .5s,transform .5s;cursor:pointer}
.rk32rb.on{opacity:1;transform:translateY(0)}.rk32rb.on svg{animation:rk32wave .8s ease-in-out 3 .5s}
.rk32dv{position:absolute;bottom:25%;left:105%;width:calc(var(--is) * 1.9);aspect-ratio:60/120;transition:left 7s linear;pointer-events:none}.rk32dv.go{left:-20%}.rk32dv svg{width:100%;height:100%;animation:rk32sw .4s ease-in-out infinite alternate}@keyframes rk32sw{from{transform:skewX(-6deg)}to{transform:skewX(6deg)}}
.rk32rn{position:absolute;inset:0;opacity:0;transition:opacity .8s;pointer-events:none;background:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27150%27%20height=%27160%27%3E%3Cg%20stroke=%27%23FFE9C2%27%20stroke-width=%272.4%27%20stroke-linecap=%27round%27%20opacity=%27.8%27%3E%3Cpath%20d=%27M14%2010%20l-5%2018%27/%3E%3Cpath%20d=%27M52%2034%20l-6%2022%27/%3E%3Cpath%20d=%27M92%204%20l-4%2016%27/%3E%3Cpath%20d=%27M120%2062%20l-5%2020%27/%3E%3Cpath%20d=%27M30%2078%20l-5%2020%27/%3E%3Cpath%20d=%27M76%2096%20l-5%2018%27/%3E%3Cpath%20d=%27M134%20118%20l-4%2016%27/%3E%3Cpath%20d=%27M8%20132%20l-5%2018%27/%3E%3C/g%3E%3C/svg%3E);background-size:150px 160px;animation:rk32rn .7s linear infinite}.rk32rn.on{opacity:1}@keyframes rk32rn{to{background-position:0 160px}}
.rk32gy{position:absolute;left:44%;bottom:33%;width:calc(var(--is) * 1.25);aspect-ratio:60/160;clip-path:inset(100% 0 0 0);transition:clip-path 1.2s ease-out,opacity .8s;pointer-events:none}.rk32gy.on{clip-path:inset(0 0 0 0)}.rk32gy svg{width:100%;height:100%}
.rk32fx{position:absolute;width:var(--is);height:var(--is);transform:translate(-50%,0);z-index:3;pointer-events:none}.rk32fx i{position:absolute;display:block}.rk32fx i svg{width:100%;height:auto;display:block;overflow:visible}
.rk32b{opacity:0;animation:rk32pt 1.4s ease-out both;transform:translate(-50%,-50%)}
.rk32fx .rk32b{margin:0}@keyframes rk32pt{0%{opacity:0;translate:0 0;rotate:0deg}12%{opacity:1}50%{translate:calc(var(--is)*var(--x)*.5) calc(var(--is)*var(--m));opacity:1}80%{opacity:1}100%{translate:calc(var(--is)*var(--x)) calc(var(--is)*var(--y));rotate:var(--r);opacity:0}}
.rk32st{width:22%;opacity:0;rotate:90deg;animation:rk32stp 2.9s linear both}@keyframes rk32stp{0%{opacity:0}4%,80%{opacity:1}100%{opacity:0}}
.rk32mt{left:-90%;bottom:0;width:280%;clip-path:inset(100% 0 0 0);animation:rk32mt 2.8s ease-out both}@keyframes rk32mt{0%{clip-path:inset(100% 0 0 0);opacity:1}40%,82%{clip-path:inset(0 0 0 0);opacity:1}100%{clip-path:inset(0 0 0 0);opacity:0}}
.rk32md{left:0;bottom:0;width:100%;animation:rk32mdv 2.9s ease-in-out both}.rk32md svg{animation:rk32sw .32s ease-in-out infinite alternate}@keyframes rk32mdv{0%{translate:0 40%;opacity:0}14%{translate:0 0;opacity:1}50%{translate:180% -20%}80%{opacity:1}100%{translate:420% -10%;opacity:0}}
.rk32ln{left:-230%;bottom:-18%;width:560%}.rk32ln path{stroke-dasharray:100;stroke-dashoffset:100;animation:rk32lnd 1.1s ease-in-out forwards}.rk32ln{animation:rk32out 3.1s linear both}@keyframes rk32lnd{to{stroke-dashoffset:0}}@keyframes rk32out{0%,82%{opacity:1}100%{opacity:0}}
.rk32rp{left:-60%;bottom:-6%;width:220%;height:52%;border-radius:50%;box-shadow:inset 0 0 0 4px #FFE2B0;opacity:0;animation:rk32rpl 1.9s ease-out both}@keyframes rk32rpl{0%{scale:.12;opacity:0}20%{opacity:1}100%{scale:1.5;opacity:0}}
.rk32gx{left:-30%;bottom:0;width:160%;clip-path:inset(100% -40% 0 -40%);animation:rk32gx 2.7s ease-out both}@keyframes rk32gx{0%{clip-path:inset(100% -40% 0 -40%);opacity:1}35%{clip-path:inset(0 -40% 0 -40%)}50%{clip-path:inset(8% -40% 0 -40%)}65%,80%{clip-path:inset(0 -40% 0 -40%);opacity:1}100%{clip-path:inset(0 -40% 0 -40%);opacity:0}}
.rk32deco.zap>svg{animation:rk32zp 1.3s ease-in-out 2}@keyframes rk32zp{0%,100%{translate:0 0;filter:none}50%{translate:0 -7%;filter:brightness(1.18) drop-shadow(0 0 16px #FFF3B0)}}.rk32tw{position:absolute;width:20%;aspect-ratio:1;transform:translate(-50%,-50%);opacity:0;animation:rk32twk 1.1s ease-in-out 2}.rk32tw svg{width:100%;height:100%}@keyframes rk32twk{50%{opacity:1}}
.rk32.calm *{animation:none!important;transition-duration:.01s!important}
@media (orientation:landscape) and (max-height:500px){.rk32 .rk32deco.d-earth,.rk32 .rk32deco.d-neptune,.rk32 .rk32deco.d-jupiter{top:70px;right:max(2.5%,env(safe-area-inset-right));width:min(13vw,26vh)}.rk32bag i{width:40px;height:40px}.rk32cap{top:58px;max-width:calc(100vw - 26vw - 60px);font-size:15px;padding:5px 12px}.rk32back{min-height:44px;font-size:15px}}
@media (orientation:portrait) and (max-width:520px){.rk32cap{font-size:15px}.rk32bag i{width:42px;height:42px}}
@media (prefers-reduced-motion:reduce){.rk32 *{animation:none!important}}`;document.head.appendChild(st);
}catch(e){console.log('n32b2',e);window.__rk32err=String(e&&e.stack||e)}}).toString()+')()')})();
