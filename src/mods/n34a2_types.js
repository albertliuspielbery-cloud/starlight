/* ================= 3.3 第十三季新題型（n34a2_types.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * friend33 看耳朵猜心情：① 看樣子猜心情（三個表情）② 選怎麼做（三張卡）→ 朋友的樣子跟著變　friend33:71～75
 * cal33    日曆：date 今天幾月幾日星期幾｜bday 把朵朵的生日圈起來｜day 昨天／明天是哪一天｜fair 圈義賣會的日子，再數還要等幾天｜auto
 * score33  計分板：tally 十個一疊數分數｜big 哪一班分數多｜rank 第幾名｜auto
 * shop33   小小商店（一百元以內）：pay 放剛剛好的錢｜change 找錢｜extra 老闆多找了要還｜auto（一般整十，困難到個位；第 75 章用愛心幣）
 * lift33   兩個人一起搬：table 桌子（跟朵朵）｜books 書箱（跟山羊爺爺），左右輪流點
 * more33   多幾個、怎麼分一樣多：more33:8|5｜share｜auto（內容稿第 72 章的數學，五種以外多的一個小題型）
 * ear32    加兩組：an（ㄢ／ㄤ）、tone（聲調：買賣、湯糖、眼睛眼鏡）；all 在第 75 章是五組輪流
 * zpic31   三、四個字的詞用這裡的大卡片（好朋友、說到做到…）
 * quest33  第 10 關大冒險：借 quest31 的畫面
 * 一定開心結束：答錯彈回來再試，第二次給發光提示；沒有扣分、沒有倒數。動畫只用移動、淡入、亮光（人物不放大縮小）。
 * 圖：B33 的 ART33 有就用，沒有用 A33 的退路圖；場景用 CHBG（C33）。參數說明 dev/a33.txt。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined'||!window.__s13data)return;
const X=window.__s13data;const T13=X.T13||{},CAP=X.T13CAP||{},FR=X.FR33||{},FEEL=X.FEEL||{},ZY=X.ZY||{},WK=X.WEEK13||[],MO=X.MONTH13||{},SHOP=X.SHOP33||{},TONE=X.TONE33||[],EAR=X.EAR33||{},EARM=X.EARM33||{},TONEM=X.TONEM||{};
const U=()=>window.__s11t||{};
const T=k=>T13[k]||'',C=k=>CAP[k]||'';
const byD=(e,m,h)=>S.diff==='easy'?e:S.diff==='hard'?h:m;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const LOG=p=>{try{if(window.__s7log)p.forEach(x=>{if(typeof x==='string'&&x.trim())__s7log.push(x)})}catch(e){}return p};
const clean=p=>p.filter(x=>x!=null&&x!=='');
const SAY=p=>{try{return say(LOG(clean(p)))}catch(e){return Promise.resolve()}};
const P=(html,parts,sp)=>setPrompt(html,LOG(clean(parts)),sp);
const PS=(text,parts)=>{try{return petSay(text,LOG(clean(parts||[text])))}catch(e){}};
const OK=(el,parts,ex)=>right(el,LOG(clean([praise(),{pause:250},...parts])),ex||0);
const _=(n)=>({pause:n||300});
const W=el=>{try{wrong(el)}catch(e){}};
const ding=el=>{try{sfx('ding22')}catch(e){}if(el)el.classList.add('s11ok')};
const glowEl=el=>{try{glow(el)}catch(e){}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const later=(f,ms)=>{const sc=S.screen,q=S.q;setTimeout(()=>{if(S.screen===sc&&S.q===q&&!S.lock)f()},RM()?Math.min(ms,250):ms)};
const pickNot=(list,last)=>{let s,g=0;do{s=pick(list)}while(s===last&&list.length>1&&g++<12);return s};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const CHN=()=>(S.ch|0)+1;
const CUR=()=>{const c=CHN();if(c>=71&&c<=75)return c;return Math.min(75,Math.max(71,S.chDone|0))};
const FULL=type=>{try{const c=String(S.qs&&S.qs[S.q]||'');if(c.startsWith(type+':')||c===type)return c;
 if(c.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+c.slice(4));if(e&&String(e.t).startsWith(type+':'))return String(e.t)}}catch(e){}return type+':auto'};
const ARG=type=>FULL(type).slice(type.length+1)||'auto';
const begin=()=>{S.__auto=null;S.ans=null;S.revKey=null;S.hint=null;S.miss=0};
const vh=k=>{try{return typeof voHas==='function'&&voHas(k)}catch(e){return false}};
const ZW=w=>vh('z1|'+w)?{zh:w,slow:1}:w;
const icn=e=>{try{const f=U().icn;if(typeof f==='function')return f(e)}catch(_){}try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const inner=s=>String(s||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=s=>(String(s||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const nest=(s,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h||w}" viewBox="${vbOf(s)}">${inner(s)}</svg>`;
let gk=0;const gid=()=>'s13t'+(++gk).toString(36)+Math.random().toString(36).slice(2,5);
const spk=()=>`<button class="s11spk s13spk" aria-label="再聽一次">${icn('🔊')}</button>`;
const tn=(f,l,g)=>{try{tone(f,0,l||.1,'triangle',g||.07)}catch(e){}};
const heroSVG=()=>{try{return princess(S.look)}catch(e){return ''}};
const isP=()=>innerWidth<innerHeight,isS=()=>innerHeight<=500&&innerWidth>innerHeight;
/* 朋友（B33 的 ART33.friend → A33 退路 → 圓潤全身） */
const FBK={moon73a:'kitten',moon73b:'duck',moon73c:'bear'};
const fr=(k,o)=>{o=o||{};try{const f=window.__s13friendSVG;if(typeof f==='function'){const s=f(k,o);if(s&&s.length>60)return s}}catch(e){console.log('fr33',e)}
 k=FBK[k]||k;try{const s=window.roundBody&&window.roundBody(k,o.pose==='wave'||o.pose==='happy'?'wave':'stand');if(s)return s}catch(e){}try{const a=animal(k);return /^\s*<svg/.test(a)?a:`<svg viewBox="0 0 100 100">${a}</svg>`}catch(e){return ''}};
const bgOf=(k,cls)=>{let s='';try{s=CHBG[k]?CHBG[k](800,400):''}catch(e){console.log('bg33',k,e)}return `<svg class="${cls||'s13bg'}" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${s}</svg>`};
// 可以重複叫的「不連續重複」抽籤（同一章同一題型，抽完一輪才重來）
const Q0={};const draw=(key,list)=>{let q=Q0[key];if(!q||!q.length){q=shuffle(list.slice());if(Q0[key+'_l']!=null&&q.length>1&&q[0]===Q0[key+'_l'])q.push(q.shift());Q0[key]=q}const v=q.shift();Q0[key+'_l']=v;return v};

/* ---------- 0. 小圖：十三種心情的圓臉、頭上的心情小圖、聲音的線、嘴巴鏡子、錢 ---------- */
const FC={害羞:['#FFE3B8','#FFC98A'],難過:['#D6E6FF','#A9C8F5'],開心:['#FFF0A8','#FFD24D'],生氣:['#FFC9BE','#FF9A88'],好奇:['#D8F3DE','#A5DFB4'],緊張:['#E4DCFF','#BFAEF2'],害怕:['#DCE6F2','#B4C6DE'],不舒服:['#DDF0C8','#B5D694'],著急:['#FFE0C2','#FFB987'],很累:['#E8E2F4','#C6BADF'],很痛:['#FFD3DC','#FFA6B8'],很認真:['#D2EEFF','#9AD2F6'],想睡覺:['#D9DCF8','#AFB6EE']};
const face=(f)=>{const g=gid(),c=FC[f]||FC.開心;const eye=(x,y,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3A2A4A"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.36}" fill="#fff"/>`;
 const L=(d,w=4,col='#3A2A4A')=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 const drop=(x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -8 Q7 2 6 6 Q4 11 0 11 Q-4 11 -6 6 Q-7 2 0 -8Z" fill="#6FB8F5"/>`;
 const ck=(a=.75)=>`<ellipse cx="27" cy="60" rx="8" ry="5" fill="#FF8FA8" opacity="${a}"/><ellipse cx="73" cy="60" rx="8" ry="5" fill="#FF8FA8" opacity="${a}"/>`;
 const B={
  害羞:L('M31 50 Q36 45 41 50')+L('M59 50 Q64 45 69 50')+ck(1)+L('M24 57 l4 6 M30 57 l4 6 M68 57 l4 6 M74 57 l4 6',2,'#E8607A')+L('M45 68 Q50 72 55 68'),
  難過:eye(36,50)+eye(64,50)+L('M28 40 Q34 34 42 38')+L('M72 40 Q66 34 58 38')+L('M40 74 Q50 64 60 74')+drop(29,64,.95),
  開心:L('M29 50 Q36 41 43 50')+L('M57 50 Q64 41 71 50')+ck()+'<path d="M36 61 Q50 82 64 61 Q50 66 36 61Z" fill="#C8405A"/>',
  生氣:eye(36,52)+eye(64,52)+L('M27 38 L43 46',5)+L('M73 38 L57 46',5)+L('M40 72 Q50 65 60 72')+'<path d="M78 16 q8 1 6 9 M90 22 q-1 8 -9 6" stroke="#E8453A" stroke-width="4" fill="none" stroke-linecap="round"/>',
  好奇:eye(36,50,6.4)+eye(64,50,6.4)+L('M28 38 Q36 32 43 37')+L('M57 34 Q65 28 72 34')+'<ellipse cx="50" cy="69" rx="5" ry="6" fill="#C8405A"/>',
  緊張:eye(36,51,4.2)+eye(64,51,4.2)+L('M28 42 Q35 36 42 41')+L('M72 42 Q65 36 58 41')+L('M37 70 q4 -5 8 0 t8 0 t8 0',3.6)+drop(80,34,1)+drop(20,32,.8),
  害怕:'<circle cx="35" cy="50" r="9" fill="#fff"/><circle cx="65" cy="50" r="9" fill="#fff"/>'+eye(35,51,3.4)+eye(65,51,3.4)+L('M26 37 Q33 31 41 36')+L('M74 37 Q67 31 59 36')+'<ellipse cx="50" cy="71" rx="9" ry="6.4" fill="#7A4A8A"/>'+L('M12 44 q-4 5 0 10 M88 44 q4 5 0 10',3,'#7A90B8'),
  不舒服:L('M30 46 L42 53 M42 46 L30 53')+L('M58 46 L70 53 M70 46 L58 53')+L('M38 72 q6 -6 12 0 t12 0',3.6)+'<path d="M76 24 q9 -4 9 4 q-1 7 -8 5 q-4 -3 0 -5" stroke="#6A9A4A" stroke-width="3" fill="none" stroke-linecap="round"/>',
  著急:eye(36,50)+eye(64,50)+L('M27 40 Q34 38 41 42')+L('M73 40 Q66 38 59 42')+'<ellipse cx="50" cy="70" rx="8" ry="6" fill="#C8405A"/>'+drop(82,40,.9)+L('M10 30 h8 M8 40 h7',3,'#E88A3A'),
  很累:L('M30 51 H42')+L('M58 51 H70')+L('M29 44 Q36 41 43 45',2.6)+L('M57 45 Q64 41 71 44',2.6)+'<ellipse cx="50" cy="69" rx="7" ry="5" fill="#A8607A"/>'+drop(77,38,1.05),
  很痛:L('M30 45 L41 50 L30 55')+L('M70 45 L59 50 L70 55')+L('M38 71 Q50 62 62 71 L58 75 Q50 69 42 75Z',2.6)+drop(27,66,.8)+drop(73,66,.8),
  很認真:eye(36,50,5.6)+eye(64,50,5.6)+L('M28 39 H43')+L('M57 39 H72')+L('M42 69 H58')+'<path d="M84 18 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" fill="#FFB020"/>',
  想睡覺:L('M29 51 Q36 57 43 51')+L('M57 51 Q64 57 71 51')+'<ellipse cx="50" cy="69" rx="6" ry="4.6" fill="#7A5A9A"/><circle cx="66" cy="66" r="7" fill="#fff" opacity=".7"/><circle cx="80" cy="30" r="4" fill="#fff" opacity=".9"/><circle cx="88" cy="20" r="5.4" fill="#fff" opacity=".9"/>'};
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient></defs><circle cx="50" cy="54" r="42" fill="url(#${g})"/><ellipse cx="36" cy="26" rx="12" ry="6" fill="#fff" opacity=".45" transform="rotate(-22 36 26)"/>${B[f]||B.開心}</svg>`};
// 頭旁邊的想法泡泡（只用圖，不印字）
const MARK={生氣:'<path d="M30 30 q-9 0 -9 -8 q0 -9 10 -8 q4 -9 14 -5 q11 -2 11 7 q9 2 6 10 q-3 7 -11 5 q-5 6 -11 2 q-6 4 -10 -3Z" fill="#8A6A8A"/><path d="M42 36 L34 48 H42 L37 58" stroke="#FFB020" stroke-width="4.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
 難過:'<path d="M36 14 Q50 32 47 42 Q44 52 36 52 Q28 52 25 42 Q22 32 36 14Z" fill="#6FB8F5"/><ellipse cx="31" cy="38" rx="3" ry="6" fill="#fff" opacity=".6"/>',
 緊張:'<path d="M26 20 q6 9 5 13 q-2 5 -5 5 q-4 0 -6 -5 q0 -4 6 -13Z" fill="#7FC0F5"/><path d="M44 24 q8 12 7 17 q-2 7 -7 7 q-5 0 -7 -7 q0 -5 7 -17Z" fill="#6FB0F0"/><path d="M12 54 q5 -6 10 0 t10 0 t10 0 t10 0" stroke="#9A86E0" stroke-width="3.6" fill="none" stroke-linecap="round"/>',
 害怕:'<path d="M12 22 q6 -8 12 0 t12 0 t12 0 M12 36 q6 -8 12 0 t12 0 t12 0 M12 50 q6 -8 12 0 t12 0 t12 0" stroke="#7A90C8" stroke-width="4.4" fill="none" stroke-linecap="round"/>',
 不舒服:'<path d="M36 36 q0 -8 8 -7 q10 3 7 14 q-6 12 -20 8 q-14 -7 -9 -22 q7 -14 24 -11" stroke="#7FA85A" stroke-width="4.6" fill="none" stroke-linecap="round"/>',
 著急:'<path d="M14 24 H28 M10 36 H26 M14 48 H28" stroke="#F0903A" stroke-width="4.6" stroke-linecap="round"/><path d="M44 18 q9 14 8 20 q-2 8 -8 8 q-6 0 -8 -8 q0 -6 8 -20Z" fill="#6FB8F5"/>',
 很累:'<path d="M26 16 q8 12 7 17 q-2 7 -7 7 q-5 0 -7 -7 q0 -5 7 -17Z" fill="#7FC0F5"/><path d="M38 44 q10 -4 14 4 q8 0 6 8 q-3 5 -10 4 h-10 q-8 -1 -7 -8 q1 -7 7 -8Z" fill="#D8D0EC"/>',
 很痛:'<path d="M34 10 L39 26 L55 20 L45 33 L58 42 L42 43 L43 58 L33 46 L21 56 L24 41 L9 38 L23 31 L15 17 L29 24Z" fill="#FF8A6A"/><path d="M34 24 L36 33 L45 32 L38 38 L41 46 L33 41 L26 46 L28 38 L21 33 L30 33Z" fill="#FFE27A"/>',
 很認真:'<path d="M34 10 L40 26 L57 32 L40 38 L34 54 L28 38 L11 32 L28 26Z" fill="#FFC93D"/><path d="M52 46 l2.6 6 6 2.6 -6 2.6 -2.6 6 -2.6 -6 -6 -2.6 6 -2.6Z" fill="#FFDF7A"/>'};
const bubble=m=>MARK[m]?`<span class="s13mk"><svg viewBox="0 0 90 90" aria-hidden="true"><ellipse cx="50" cy="38" rx="38" ry="34" fill="#fff"/><circle cx="20" cy="72" r="7" fill="#fff"/><circle cx="8" cy="84" r="4" fill="#fff"/><g transform="translate(15 3)">${MARK[m]}</g></svg></span>`:'';
const MIRROR=sym=>{if(!/[ㄢㄤ]/.test(sym)){try{return window.__s12t.MIRROR(sym)}catch(e){return ''}}const g=gid(),an=sym==='ㄢ';
 return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D8ECFF"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="#B8D8F8"/><circle cx="50" cy="50" r="40" fill="url(#${g})"/><circle cx="50" cy="54" r="30" fill="#FFE4D4"/>
 ${[40,60].map(x=>`<circle cx="${x}" cy="42" r="3" fill="#2A1A14"/><circle cx="${x+1}" cy="41" r="1" fill="#fff"/>`).join('')}<path d="M50 38 Q47 45 50 48 Q53 45 50 38Z" fill="#F2B8A0"/>
 ${an?'<path d="M31 60 Q50 58 69 60 Q66 76 50 77 Q34 76 31 60Z" fill="#B83A58"/><path d="M35 60.6 Q50 59.4 65 60.6 L63 64.4 Q50 63 37 64.4Z" fill="#fff"/><path d="M39 75 Q42 68 51 65.4 Q58 66 60 73.6 Q50 79 39 75Z" fill="#FF93A6"/><path d="M73 72 Q76 62 70 56" stroke="#FF9A3D" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M66 58.6 L70 55 L74 58.8" stroke="#FF9A3D" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
  :'<ellipse cx="50" cy="66" rx="15" ry="15.6" fill="#B83A58"/><path d="M39 57 Q50 50 61 57 L59.4 60 Q50 56 40.6 60Z" fill="#fff"/><ellipse cx="50" cy="75" rx="10.6" ry="5.6" fill="#FF93A6"/>'+[0,1,2].map(i=>`<path d="M${68+i*6} ${58-i*2} q5 6 0 ${12+i*3}" stroke="#7A9AE8" stroke-width="2.8" fill="none" stroke-linecap="round" opacity="${1-i*.22}"/>`).join('')}
 <ellipse cx="34" cy="55" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><ellipse cx="66" cy="55" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><path d="M28 24 Q36 18 44 22" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/></svg>`};
// 聲音的線：一聲平平的、二聲往上、三聲先下再上、四聲往下
const TLINE=t=>`<svg viewBox="0 0 80 46" aria-hidden="true"><rect x="1" y="1" width="78" height="44" rx="12" fill="#FFF3F0"/><path d="${t===1?'M14 14 H62':t===2?'M14 35 L62 11':t===3?'M12 17 Q32 46 44 32 L64 11':'M14 10 L62 36'}" stroke="#E8505A" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${t===3?12:14}" cy="${[0,14,35,17,10][t]}" r="5.4" fill="#FFB020"/></svg>`;
const HEARTC=v=>{const c={1:['#FFC9D6','#F08AA6'],5:['#E6DAFF','#A98AE8'],10:['#FFDF9A','#F0A83A'],50:['#BFEBD2','#4FB98A']}[v]||['#FFC9D6','#F08AA6'],g=gid();return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${g}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient></defs><path d="M50 92 C14 68 5 47 9 29 C14 9 39 7 50 26 C61 7 86 9 91 29 C95 47 86 68 50 92Z" fill="url(#${g})"/><path d="M50 80 C24 62 17 46 20 33 C24 19 41 19 50 35 C59 19 76 19 80 33 C83 46 76 62 50 80Z" fill="none" stroke="#fff" stroke-width="2.6" opacity=".75"/><text x="50" y="60" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="${v>=10?32:36}" fill="#5A3A2A">${v}</text></svg>`};
const coin=(v,fair)=>{if(fair)return HEARTC(v);try{return coinSVG(v).replace(/ style="width:[^"]*"/,'')}catch(e){return HEARTC(v)}};

/* ---------- 1. 看耳朵猜心情，再選怎麼做 friend33 ---------- */
function bFriend(play,sp){begin();const a=ARG('friend33');const ch=FR[a]?a:FR[String(CHN())]?String(CHN()):String(CUR());const L=FR[ch]||[];if(!L.length)return BUILD.quiz(play,sp,'');
 const x=L[draw('fr'+ch,L.map((z,i)=>i))];const ear=!!x.ear;let step=1;
 const nOp=byD(2,3,3);const f0=x.f[0],o0=x.o[0][1];
 const fs=shuffle([x.f[0],...shuffle(x.f.slice(1)).slice(0,nOp-1)]),os=shuffle([x.o[0],...shuffle(x.o.slice(1)).slice(0,nOp-1)]);
 const q1=T(ear?'S13T_fr_ear':'S13T_fr_face');
 play.innerHTML=`<div class="s13fr s11x"><div class="s13frl"><div class="s13frsc">${bgOf(x.bg)}<span class="s13frf">${fr(x.who,{pose:x.pose,ear:x.ear})}${x.mark?bubble(x.mark):''}</span></div><p class="s13frt">${esc(x.s)}</p></div><div class="s13fro s13f1">${fs.map(f=>`<button class="s13fb" data-v="${esc(f)}"><span>${face(f)}</span><b>${esc(f)}</b></button>`).join('')}</div></div>`;
 const box=$('.s13fro',play),fig=$('.s13frf',play);let bs=$$('.s13fb',box);
 P(esc(C('S13C_fr1')),[x.s,_(250),q1,_(200),...fs.flatMap(f=>[f,_(120)])],sp);
 const act=(k,o)=>{fig.innerHTML=fr(x.who,{pose:x.p2||'happy',ear:x.e2||x.ear});fig.classList.add('s13hop')};
 const two=()=>{if(step!==1.5)return;step=2;S.miss=0;box.className='s13fro s13f2';
  box.innerHTML=os.map((o,i)=>`<button class="s13fa" data-v="${esc(o[1])}" style="--dl:${(i*.08).toFixed(2)}s"><span>${icn(o[0])}</span><b>${esc(o[1])}</b></button>`).join('');bs=$$('.s13fa',box);
  P(esc(C('S13C_fr2')),[T('S13T_fr_do'),_(200),...os.flatMap(o=>[o[1],_(180)])],true);
  bs.forEach(b=>b.onclick=()=>{if(S.lock||step!==2)return;if(b.dataset.v!==o0){W(b);return}step=3;act();OK(b,[x.a])});
  try{const f=U().fitPlay;if(f)f(play)}catch(e){}};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||step!==1)return;if(b.dataset.v!==f0){W(b);return}step=1.5;ding(b);bs.forEach(y=>{if(y!==b)y.classList.add('s13dim')});SAY([FEEL[f0]||f0]);later(two,1900)});
 S.hint=m=>{if(step===1){if(m===1)PS(T(ear?'S13T_fr_hear':'S13T_fr_hface'));else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.v===f0))}}
  else if(step===2){if(m===1)PS(T('S13T_fr_hdo'));else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.v===o0))}}};
 S.__auto=()=>{if(step===1)bs.find(b=>b.dataset.v===f0).click();let g=0;const iv=setInterval(()=>{if(step===2){clearInterval(iv);bs.find(b=>b.dataset.v===o0).click()}else if(++g>80||!play.isConnected)clearInterval(iv)},100)}}

/* ---------- 2. 日曆 cal33 ---------- */
const MON={12:[2,31],1:[4,31],2:[1,28],3:[1,31],4:[4,30]};   // [第一天星期幾（0＝日）, 幾天]：每個月五排放得下
const BDAY=18;   // 朵朵的生日：十二月十八日，每次都一樣（一月不出：跟十二月的星期接不上）
const MPIC={12:'🎄',1:'⛄',2:'🧧',3:'🌷',4:'🦋'};
const wdOf=(m,d)=>(MON[m][0]+d-1)%7;
const dSay=(m,d)=>[MO[m]||m+'月',`${d}日`];
// 畫面矮的時候（手機橫放、小手機）只露出三個星期（一定有今天和要找的那一天），格子才點得到
const calHTML=(m,today,foc)=>{const [st,n]=MON[m];const cells=[];let w0=0,w1=5;if(innerHeight<700){const ws=[today].concat(foc||[]).filter(Boolean).map(d=>Math.floor((st+d-1)/7));const a=Math.min(...ws),b=Math.max(...ws),L=Math.ceil((st+n)/7);w0=Math.max(0,Math.min(L-3,a-(b-a<2&&a>0?1:0)));w1=w0+3}
 const inW=i=>{const w=Math.floor(i/7);return w>=w0&&w<w1};for(let i=0;i<st;i++)if(inW(i))cells.push('<i class="s13cx"></i>');for(let d=1;d<=n;d++){if(!inW(st+d-1))continue;const w=wdOf(m,d);cells.push(`<button class="s13cd${w===0||w===6?' we':''}${d===today?' td':''}" data-d="${d}" aria-label="${d}日">${d===today?`<em>${STAR}</em>`:''}<b>${d}</b></button>`)}
 return `<div class="s13cal"><div class="s13calh"><span>${icn(MPIC[m])}</span><b>${m}月</b></div><div class="s13calg">${['日','一','二','三','四','五','六'].map((t,i)=>`<i class="s13cw${i===0||i===6?' we':''}">${t}</i>`).join('')}${cells.join('')}</div></div>`};
const STAR='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2 L25.4 13.6 L38 15.2 L28.8 24 L31 36.6 L20 30.4 L9 36.6 L11.2 24 L2 15.2 L14.6 13.6Z" fill="#FFD24D"/></svg>';
const RING='<svg class="s13ring" viewBox="0 0 60 60" aria-hidden="true"><path d="M31 5 C48 4 57 17 55 32 C53 48 40 57 26 54 C11 51 3 39 6 25 C9 12 20 5 36 8" stroke="#FF5A7A" stroke-width="5" fill="none" stroke-linecap="round" pathLength="100"/></svg>';
function bCal(play,sp){begin();let a=ARG('cal33');if(!['date','bday','day','fair'].includes(a))a=pick(CHN()===75||CUR()>=75&&Math.random()<.4?['date','day','fair']:['date','day','bday']);
 const m=a==='bday'?12:a==='fair'?pick([3,4]):CHN()===71?pick([12,2]):CHN()===75?pick([3,4]):pick([12,2,3,4]);const N=MON[m][1];
 if(a==='date'){const d=rnd(2,N-1),w=wdOf(m,d);const ops=[[m,d,w],[m,d,(w+pick([1,2,5,6]))%7]];let d2;do{d2=Math.max(1,Math.min(N,d+pick([-7,7,-1,1,10,-10])))}while(d2===d);ops.push([m,d2,w]);const os=shuffle(ops.slice(0,byD(2,3,3)));
  const say3=o=>[...dSay(o[0],o[1]),WK[o[2]]];
  P(esc(C('S13C_cal_q')),[T('S13T_cal_q')],sp);
  play.innerHTML=`<div class="s13cw0 s11x">${calHTML(m,d)}<div class="s13cops">${os.map((o,i)=>`<button class="s13co" data-i="${i}"><b>${o[0]}月${o[1]}日</b><small>${WK[o[2]]}</small></button>`).join('')}</div></div>`;
  const bs=$$('.s13co',play),good=()=>bs.find(b=>os[+b.dataset.i]===ops[0]);
  bs.forEach(b=>b.onclick=()=>{if(S.lock)return;const o=os[+b.dataset.i];if(o!==ops[0]){W(b);return}OK(b,[T('S13T_cal_is'),...say3(o)])});
  $$('.s13cd',play).forEach(c=>c.onclick=()=>{if(S.lock)return;tn(620,.07);SAY([String(+c.dataset.d)])});
  S.hint=k=>{if(k===1){PS(T('S13T_cal_h'));const c=$('.s13cd.td',play);if(c)c.classList.add('s13see')}else{PS(T('S13T_glow'));glowEl(good())}};S.__auto=()=>good().click();return}
 if(a==='day'){const yes=Math.random()<.5;let d;do{d=rnd(3,N-2)}while(wdOf(m,d)===(yes?0:6));const w=yes?d-1:d+1;   // 今天是星期日不問昨天、星期六不問明天（答案會跑到上一排、下一排）
  P(esc(yes?'昨天是哪一天？':'明天是哪一天？'),[T(yes?'S13T_cal_y':'S13T_cal_t')],sp);
  play.innerHTML=`<div class="s13cw0 s13one s11x">${calHTML(m,d,[w])}</div>`;const cs=$$('.s13cd',play);const good=()=>cs.find(c=>+c.dataset.d===w);
  cs.forEach(c=>c.onclick=()=>{if(S.lock)return;const v=+c.dataset.d;if(v!==w){if(v===d){tn(620,.07);SAY([T('S13T_cal_is'),...dSay(m,d)]);return}W(c);return}c.insertAdjacentHTML('beforeend',RING);OK(c,[T(yes?'S13T_cal_yok':'S13T_cal_tok'),...dSay(m,w),WK[wdOf(m,w)]])});
  S.hint=k=>{if(k===1)PS(T(yes?'S13T_cal_yh':'S13T_cal_th'));else{PS(T('S13T_glow'));glowEl(good())}};S.__auto=()=>good().click();return}
 // bday／fair：圈起來（fair 再數還要等幾天）
 const fair=a==='fair';let t0=0,d;if(fair){do{d=rnd(8,N-1)}while(![0,6].includes(wdOf(m,d)));t0=d-rnd(2,byD(3,4,6))}else d=BDAY;
 const Dt=[T(fair?'S13T_cal_f':'S13T_cal_b'),...dSay(m,d)];
 P(`<b class="kw">${m}月${d}日</b>${fair?'是義賣會':'是朵朵的生日'}`,[...Dt,_(200),T('S13T_cal_circ')],sp);
 play.innerHTML=`<div class="s13cw0 s11x"><div class="s13cnote"><span class="s13cnp">${fair?booth():`${fr('donkey71',{pose:'happy',ear:'up'})}<i>${icn('🎂')}</i>`}</span><b>${m}月${d}日</b></div>${calHTML(m,fair?t0:0,[d])}</div>`;
 const cs=$$('.s13cd',play);const good=()=>cs.find(c=>+c.dataset.d===d);let done=false;let nb=null;
 const ask=()=>{const n=d-t0;for(let i=t0+1;i<=d;i++){const c=cs.find(y=>+y.dataset.d===i);if(c)c.classList.add('s13dy')}
  const ops=shuffle([n,n+1,n-1].filter(v=>v>0));const nt=$('.s13cnote',play);nt.innerHTML=`<b class="s13cq">?</b><div class="s13nbk">${ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('')}</div>`;nb=$$('.s11numb',nt);S.miss=0;
  P('還要等幾天？',[T('S13T_cal_left')],true);
  nb.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==n){W(b);return}OK(b,[`還要等${n}天！`])});
  try{const f=U().fitPlay;if(f)f(play)}catch(e){}};
 cs.forEach(c=>c.onclick=()=>{if(S.lock)return;const v=+c.dataset.d;if(done){if(v>t0&&v<=d){tn(560+(v-t0)*60,.1);SAY([String(v-t0)]);c.classList.add('s13see')}return}
  if(v!==d){W(c);return}done=true;c.insertAdjacentHTML('beforeend',RING);if(fair){ding(null);SAY([T('S13T_cal_fok')]);later(ask,2300)}else OK(c,[T('S13T_cal_bok')])});
 S.hint=k=>{if(done&&nb){if(k===1)PS(T('S13T_cal_left'));else{PS(T('S13T_glow'));glowEl(nb.find(b=>+b.dataset.n===d-t0))}return}if(k===1)PS(T('S13T_cal_bh'));else{PS(T('S13T_glow'));glowEl(good())}};
 S.__auto=()=>{if(!done)good().click();if(!fair)return;let g=0;const iv=setInterval(()=>{if(nb){clearInterval(iv);nb.find(b=>+b.dataset.n===d-t0).click()}else if(++g>80||!play.isConnected)clearInterval(iv)},100)}}
const booth=()=>{const g=gid();return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9C8"/><stop offset="1" stop-color="#F0BE84"/></linearGradient></defs><ellipse cx="50" cy="94" rx="40" ry="4" fill="#3A2A5A" opacity=".14"/><rect x="14" y="26" width="6" height="66" rx="3" fill="#B98450"/><rect x="80" y="26" width="6" height="66" rx="3" fill="#B98450"/><rect x="10" y="60" width="80" height="30" rx="6" fill="url(#${g})"/>${[0,1,2,3,4,5].map(i=>`<path d="M${8+i*14} 14 H${22+i*14} V32 Q${15+i*14} 42 ${8+i*14} 32Z" fill="${i%2?'#FFFFFF':'#FF8FA8'}"/>`).join('')}<path d="M50 82 C40 75 38 69 40 65 C43 61 48 63 50 67 C52 63 57 61 60 65 C62 69 60 75 50 82Z" fill="#FF6F8E"/><rect x="24" y="48" width="14" height="13" rx="2" fill="#BFE3FF"/><circle cx="50" cy="54" r="7" fill="#FFD24D"/><rect x="62" y="46" width="13" height="15" rx="2" fill="#C8F0C0"/></svg>`};

/* ---------- 3. 計分板 score33 ---------- */
const CHIP=(m)=>m?'<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13.4" fill="#6FA8F0"/><path d="M19 6 Q10 8 10 15 Q10 22 19 24 Q13 20 13 15 Q13 10 19 6Z" fill="#FFF3B0"/></svg>':'<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="13.4" fill="#FFC23D"/><path d="M15 5.4 L17.8 11.6 L24.6 12.4 L19.6 17 L20.9 23.7 L15 20.4 L9.1 23.7 L10.4 17 L5.4 12.4 L12.2 11.6Z" fill="#FFFBE0"/></svg>';
const TEAM=m=>`<span class="s13tm${m?' mn':''}">${CHIP(m)}<b>${m?'月亮班':'星星班'}</b></span>`;
function bTallyS(play,sp){const moon=Math.random()<.35;const te=rnd(byD(1,2,3),byD(2,4,6)),on=rnd(1,byD(3,5,9)),n=te*10+on;let ct=0,co=0,nums=null;
 P(esc(C('S13C_sc_q')),[T(moon?'S13T_sc_qm':'S13T_sc_q')],sp);
 play.innerHTML=`<div class="s13sb s11x"><div class="s13sbh">${TEAM(moon)}<b class="s13sbn">0</b></div><div class="s13sbb"><span class="s13tens">${Array.from({length:te},()=>`<button class="s13ten" aria-label="一疊十個">${Array.from({length:10},()=>CHIP(moon)).join('')}</button>`).join('')}</span><span class="s13ones">${Array.from({length:on},()=>`<button class="s13one1" aria-label="一個">${CHIP(moon)}</button>`).join('')}</span></div><div class="s11nums s13nums"></div></div>`;
 const T0=$$('.s13ten',play),O0=$$('.s13one1',play),lab=$('.s13sbn',play),box=$('.s13nums',play);
 const upd=()=>{const v=ct*10+co;lab.textContent=v;tn(480+ct*40+co*24,.09);SAY([String(v)]);if(ct===te&&co===on)later(ask,900)};
 T0.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('on'))return;b.classList.add('on');ct++;upd()});
 O0.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('on'))return;b.classList.add('on');co++;upd()});
 const ask=()=>{if(nums)return;const sw=on*10+te;const c=[n,...shuffle([n+10,n-10,sw!==n&&sw<100?sw:n+1,n+1].filter((v,i,A)=>v>0&&v<100&&v!==n&&A.indexOf(v)===i))].slice(0,3);S.miss=0;lab.textContent='？';
  box.innerHTML=shuffle(c).map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');nums=$$('.s11numb',box);P(esc(C('S13C_sc_q')),[T('S13T_sc_n')],true);
  nums.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==n){W(b);return}lab.textContent=n;OK(b,[`${n}分！`])});try{const f=U().fitPlay;if(f)f(play)}catch(e){}};
 const nx=()=>T0.find(b=>!b.classList.contains('on'))||O0.find(b=>!b.classList.contains('on'));
 S.hint=k=>{if(nums){if(k===1)PS(T('S13T_sc_h'));else{PS(T('S13T_glow'));glowEl(nums.find(b=>+b.dataset.n===n))}return}PS(T('S13T_sc_h'));if(k>=2)glowEl(nx())};
 S.__auto=()=>{const go=()=>{if(!play.isConnected)return;const b=nx();if(b){b.click();setTimeout(go,RM()?50:160);return}if(nums){nums.find(y=>+y.dataset.n===n).click();return}setTimeout(go,150)};go()}}
function bBig(play,sp){let x,y;const lim=byD(50,90,99);x=rnd(11,lim);do{y=Math.random()<byD(0,.3,.5)?Math.floor(x/10)*10+rnd(0,9):rnd(11,lim)}while(y===x||(S.diff==='easy'&&Math.floor(x/10)===Math.floor(y/10)));
 const big=Math.max(x,y),sm=Math.floor(x/10)===Math.floor(y/10);
 P(esc(C('S13C_sc_big')),[T('S13T_sc_big')],sp);
 const bl=(v,m)=>`<span class="s13bt">${Array.from({length:Math.floor(v/10)},()=>`<i class="s13bar${m?' mn':''}"></i>`).join('')}</span><span class="s13bo">${Array.from({length:v%10},()=>`<i>${CHIP(m)}</i>`).join('')}</span>`;
 play.innerHTML=`<div class="s13bg2 s11x">${[[x,0],[y,1]].map(([v,m])=>`<button class="s13pn${m?' mn':''}" data-n="${v}" aria-label="${v}">${TEAM(m)}<b class="s13pd">${v}</b><span class="s13bl">${bl(v,m)}</span></button>`).join('')}</div>`;
 const bs=$$('.s13pn',play);bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==big){W(b);return}OK(b,[T(b.classList.contains('mn')?'S13T_sc_moon':'S13T_sc_star'),_(150),`${big}比較大！`])});
 S.hint=k=>{if(k===1)PS(T(sm?'S13T_sc_bigo':'S13T_sc_bigh'));else{PS(T('S13T_glow'));glowEl(bs.find(b=>+b.dataset.n===big))}};S.__auto=()=>bs.find(b=>+b.dataset.n===big).click()}
const BADGE=(n)=>`<svg viewBox="0 0 40 48" aria-hidden="true"><path d="M12 26 L8 46 L16 41 L20 47 L24 41 L32 46 L28 26Z" fill="${['#FF8FA8','#7FB8F5','#8FD88A','#C8A8F5'][n-1]}"/><circle cx="20" cy="18" r="16" fill="${['#FFC93D','#C9D2E4','#EBAA72','#CDB8F2'][n-1]}"/><circle cx="20" cy="18" r="12" fill="#FFFDF4"/><text x="20" y="25" text-anchor="middle" font-family="Baloo 2,Arial Rounded MT Bold,sans-serif" font-weight="800" font-size="19" fill="#5A3A2A">${n}</text></svg>`;
function bRank(play,sp){const K=isS()?3:byD(3,4,4),ask=byD(1,2,3);const who=shuffle(['cheetah73','bunny','kitten','duck','bear','squirrel','hedgehog']).slice(0,K);if(!who.includes('cheetah73')&&CHN()===73)who[rnd(0,K-1)]='cheetah73';
 const pos=shuffle(Array.from({length:K},(_,i)=>i+1));   // 每一道的名次
 const X0=[0,72,50,29,9];const Qs=shuffle(pos.slice()).slice(0,ask).sort((p,q)=>p-q);if(ask>1&&!Qs.includes(1)){Qs[0]=1}let i=0;
 play.innerHTML=`<div class="s13rk s11x"><div class="s13trk">${pos.map((p,l)=>`<div class="s13ln"><button class="s13rn" data-p="${p}" style="left:${X0[p]+rnd(-2,2)}%">${fr(who[l],{pose:'run',ear:'up'})}<i class="s13bd"></i></button></div>`).join('')}<span class="s13fin">${FLAG}</span></div></div>`;
 const bs=$$('.s13rn',play);const good=()=>bs.find(b=>+b.dataset.p===Qs[i]);
 const go=f=>{S.miss=0;P(`誰是<b class="kw">第${'一二三四'[Qs[i]-1]}名</b>？`,[T('S13T_rk_'+Qs[i])],f?sp:true)};go(true);
 bs.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('got'))return;if(b!==good()){W(b);return}b.classList.add('got');$('.s13bd',b).innerHTML=BADGE(+b.dataset.p);i++;if(i>=Qs.length)OK(b,[T('S13T_rk_ok')]);else{ding(null);later(()=>go(false),700)}});
 S.hint=k=>{if(k===1)PS(T('S13T_rk_h'));else{PS(T('S13T_glow'));glowEl(good())}};
 S.__auto=()=>{const t=()=>{if(S.lock||!play.isConnected||i>=Qs.length)return;const b=good();if(b)b.click();if(i<Qs.length)setTimeout(t,RM()?300:900)};t()}}
const FLAG=`<svg viewBox="0 0 40 200" preserveAspectRatio="none" aria-hidden="true">${Array.from({length:20},(_,r)=>[0,1,2].map(c=>`<rect x="${4+c*10}" y="${r*10}" width="10" height="10" fill="${(r+c)%2?'#FFFFFF':'#5A4A8A'}"/>`).join('')).join('')}</svg>`;
function bScore(play,sp){begin();const a=ARG('score33');const m=['tally','big','rank'].includes(a)?a:draw('sc',['tally','big','rank']);return m==='big'?bBig(play,sp):m==='rank'?bRank(play,sp):bTallyS(play,sp)}

/* ---------- 4. 小小商店 shop33（一百元以內） ---------- */
const isFair=()=>CHN()===75;
const goods=()=>{const k=isFair()?'fair':'shop';const L=SHOP[k]||[];return L[draw('it'+k,L.map((_,i)=>i))]||['x','小卡片','💌']};
const PTAG=n=>`<span class="s13pt"><svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><path d="M16 3 H110 Q117 3 117 10 V40 Q117 47 110 47 H16 L3 25Z" fill="#FFF3B8" stroke="#F0C04A" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="25" r="4" fill="#F0C04A"/></svg><b>${n}元</b></span>`;
const keeper=()=>isFair()?'donkey71':'parrot74';
const coinsFor=(p,big)=>{const c=[];let r=p;for(const v of big?[50,10,5,1]:[10,1])while(r>=v){c.push(v);r-=v}return c};
function bPay(play,sp){const it=goods();const price=byD(rnd(1,5)*10,rnd(2,9)*10,rnd(11,99));const tray=byD([10],price>50?[50,10]:[10],[50,10,5,1]).filter(v=>v<=price);const fair=isFair();const on=[];
 P(`${esc(it[1])}要<b class="kw">${price}元</b>`,[T('S13T_sh_it'),it[1],_(150),`這個${price}元！`,_(200),T('S13T_sh_pay')],sp);
 play.innerHTML=`<div class="s13sh s11x"><div class="s13shi"><span class="s13shp">${icn(it[2])}</span>${PTAG(price)}</div><div class="s13shr"><div class="s13pl"><span class="s13plc"></span><b class="s13plt">0元</b></div><div class="s13tray">${tray.map(v=>`<button class="s13cn" data-v="${v}" aria-label="${v}元">${coin(v,fair)}</button>`).join('')}</div></div></div>`;
 const pl=$('.s13plc',play),lab=$('.s13plt',play),plate=$('.s13pl',play),bs=$$('.s13cn',play);const sum=()=>on.reduce((a,b)=>a+b,0);
 const drawP=()=>{pl.innerHTML=on.map((v,i)=>`<button class="s13pc" data-i="${i}" aria-label="拿回${v}元">${coin(v,fair)}</button>`).join('');lab.textContent=sum()+'元';plate.classList.toggle('over',sum()>price);
  $$('.s13pc',pl).forEach(c=>c.onclick=()=>{if(S.lock)return;on.splice(+c.dataset.i,1);tn(420,.08);drawP();SAY([`${sum()}元！`]);chk()})};
 const chk=()=>{const s=sum();if(s===price){OK(plate,[`${price}元！`,_(150),T('S13T_sh_payok')])}};
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(sum()>price){W(b);return}if(on.length>=14)return;on.push(+b.dataset.v);tn(700,.07);drawP();if(sum()>price){SAY([`${sum()}元！`]);W(plate);return}if(sum()<price)SAY([`${sum()}元！`]);chk()});
 const nx=()=>{const s=sum();if(s>price){const big=on.lastIndexOf(Math.min(...on.filter(v=>v>=s-price).concat([on[on.length-1]])));return $$('.s13pc',pl)[big]}const v=tray.filter(z=>z<=price-s)[0];return bs.find(b=>+b.dataset.v===v)};
 S.hint=k=>{if(sum()>price){PS(T('S13T_sh_over'));glowEl(nx());return}if(k===1)PS(T('S13T_sh_h'));else{PS(T('S13T_glow'));glowEl(nx())}};
 S.__auto=()=>{const go=()=>{if(S.lock||!play.isConnected)return;const b=nx();if(b)b.click();setTimeout(go,RM()?60:220)};go()}}
function bChange(play,sp){const it=goods();const hard=S.diff==='hard';const fair=isFair();let paid,price,cs;
 if(hard){paid=rnd(2,5)*10;price=paid-rnd(1,9);cs=[...Array(paid/10-1).fill(10),...Array(10).fill(1)]}else{paid=byD(rnd(3,5),rnd(4,8),0)*10;price=rnd(1,paid/10-1)*10;if(paid-price===0)price-=10;cs=Array(paid/10).fill(10)}
 const back=paid-price;let given=0,nums=null;
 P(`要<b class="kw">${price}元</b>，付了<b class="kw">${paid}元</b>`,[`這個${price}元，付了${paid}元！`,_(200),T('S13T_sh_ch'),_(150),T('S13T_sh_chtap')],sp);
 play.innerHTML=`<div class="s13sh s13ch s11x"><div class="s13shk"><span class="s13kp">${fr(keeper(),{pose:'happy',ear:'up'})}</span><span class="s13shp">${icn(it[2])}</span>${PTAG(price)}<div class="s13hand"><span class="s13hc"></span><b>0元</b></div></div><div class="s13tb">${cs.map((v,i)=>`<button class="s13cn${hard&&v===1?' sm':''}" data-i="${i}" data-v="${v}" aria-label="${v}元">${coin(v,fair)}</button>`).join('')}</div><div class="s11nums s13nums"></div></div>`;
 const bs=$$('.s13cn',play),hc=$('.s13hc',play),hl=$('.s13hand b',play),box=$('.s13nums',play);
 const left=()=>bs.filter(b=>!b.classList.contains('gone')),hd=$('.s13hand',play);let hand=[];
 // 還湊得到剛好的錢嗎？（一元給太多，剩下的只有十元，就湊不到了 → 老闆手上的一元發光，點一下拿回來）
 const can=()=>{const L=left().map(b=>+b.dataset.v),t=L.filter(v=>v===10).length,o=L.length-t,r=price-given;return r-10*Math.min(t,Math.floor(r/10))<=o};
 const ones=()=>$$('.s13hb.sm',hc);
 const show=()=>{hc.innerHTML=hand.map((b,i)=>`<button class="s13hb${+b.dataset.v===1?' sm':''}" data-i="${i}" aria-label="拿回${b.dataset.v}元">${coin(+b.dataset.v,fair)}</button>`).join('');hl.textContent=given+'元';hd.classList.toggle('many',hand.length>6);const c=can();hd.classList.toggle('over',!c);$$('.s13hb',hc).forEach(x=>x.onclick=()=>{if(S.lock||nums||given>=price)return;const b=hand[+x.dataset.i];hand.splice(+x.dataset.i,1);given-=+b.dataset.v;b.classList.remove('gone');tn(420,.08);show();SAY([`${given}元！`])});return c};
 const warn=()=>{PS(T('S13T_sh_over'));glowEl(ones().pop())};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||b.classList.contains('gone'))return;const v=+b.dataset.v;if(given>=price){tn(600,.07);return}if(!can()){warn();return}if(given+v>price){W(b);return}given+=v;hand.push(b);b.classList.add('gone');const c=show();tn(560+given*4,.08);if(!c){warn();return}SAY([`${given}元！`]);if(given===price)later(ask,900)});
 const ask=()=>{if(nums)return;hd.classList.add('set');left().forEach(b=>b.classList.add('s13keep'));const st=hard?1:10;const ops=shuffle([back,back+st,back-st>0?back-st:back+2*st]);S.miss=0;box.innerHTML=ops.map(v=>`<button class="s11numb" data-n="${v}">${v}</button>`).join('');nums=$$('.s11numb',box);
  P(esc(C('S13C_sh_ch')),[T('S13T_sh_chn')],true);nums.forEach(b=>b.onclick=()=>{if(S.lock)return;if(+b.dataset.n!==back){W(b);return}OK(b,[`要找${back}元！`,_(150),T('S13T_sh_chok')])});try{const f=U().fitPlay;if(f)f(play)}catch(e){}};
 const nx=()=>can()?left().find(b=>+b.dataset.v<=price-given):ones().pop();
 S.hint=k=>{if(!nums&&!can()){warn();return}if(nums){if(k===1)PS(T('S13T_sh_chn'));else{PS(T('S13T_glow'));glowEl(nums.find(b=>+b.dataset.n===back))}return}PS(T('S13T_sh_chh'));if(k>=2)glowEl(nx())};
 S.__auto=()=>{const go=()=>{if(S.lock||!play.isConnected)return;if(nums){nums.find(b=>+b.dataset.n===back).click();return}if(given<price){const b=nx();if(b)b.click()}setTimeout(go,RM()?80:220)};go()}}
function bExtra(play,sp){const fair=isFair();const eq=Math.random()<.2&&S.__shx;S.__shx=1;const hard=S.diff==='hard';const good=hard?rnd(12,45):rnd(1,byD(3,5,5))*10;const ex=eq?0:hard?pick([1,10,2]):byD(10,pick([10,20]),10);const got=good+ex;let step=1,back=0;
 const A=coinsFor(good),B=[...coinsFor(good),...coinsFor(ex)].sort((a,b)=>b-a);const row=(L,cl)=>L.map((v,i)=>`<button class="s13xc" data-v="${v}" data-i="${i}" ${cl?'':'tabindex="-1"'} aria-label="${v}元">${coin(v,fair)}</button>`).join('');
 P(esc(C('S13C_sh_ex')),[`應該找${good}元，老闆找了${got}元！`,_(200),T('S13T_sh_ex')],sp);
 play.innerHTML=`<div class="s13sh s13ex s11x"><div class="s13xr"><small>應該找</small><span>${row(A)}</span><b>${good}元</b></div><div class="s13xr got"><small>老闆找了</small><span>${row(B,1)}</span><b class="s13xg">${got}元</b></div><div class="s13xb"><button class="s13xo" data-v="same">${SAMEI}<b>${T('S13T_sh_exsame')}</b></button><button class="s13xo" data-v="more">${MOREI}<b>${T('S13T_sh_exmore')}</b></button></div></div>`;
 const bs=$$('.s13xo',play),want=eq?'same':'more',gl=$('.s13xg',play);
 const cs=()=>$$('.s13xr.got .s13xc:not(.gone)',play);
 // 還了這一個以後，還湊得到剛好的錢才收（要還十元，先還一元會湊不到）
 const fit=c=>{const r=ex-back-(+c.dataset.v),L=cs().filter(x=>x!==c).map(x=>+x.dataset.v),t=L.filter(v=>v===10).length;return r-10*Math.min(t,Math.floor(r/10))<=L.length-t};
 const two=()=>{if(step!==1.5)return;step=2;S.miss=0;const xb=$('.s13xb',play);xb.innerHTML=`<span class="s13kp">${fr(keeper(),{pose:'happy',ear:'up'})}</span><span class="s13xh"></span>`;
  P(esc(C('S13C_sh_ex2')),[T('S13T_sh_ex2')],true);
  cs().forEach(c=>c.onclick=()=>{if(S.lock||step!==2||c.classList.contains('gone'))return;const v=+c.dataset.v;if(back+v>ex||!fit(c)){W(c);return}back+=v;c.classList.add('gone');$('.s13xh',play).insertAdjacentHTML('beforeend',`<i>${coin(v,fair)}</i>`);gl.textContent=(got-back)+'元';tn(620,.08);if(back===ex){step=3;OK($('.s13xr.got',play),[T('S13T_sh_exok')])}else SAY([`${back}元！`])});
  try{const f=U().fitPlay;if(f)f(play)}catch(e){}};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||step!==1)return;if(b.dataset.v!==want){W(b);return}if(eq){step=3;OK(b,[T('S13T_sh_eqok')]);return}step=1.5;ding(b);SAY([`多了${ex}元！`]);later(two,1700)});
 const nx=()=>cs().find(c=>+c.dataset.v<=ex-back&&fit(c));
 S.hint=k=>{if(step===2){PS(T('S13T_sh_ex2'));if(k>=2)glowEl(nx());return}if(k===1)PS(T('S13T_sh_exh'));else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.v===want))}};
 S.__auto=()=>{if(step===1)bs.find(b=>b.dataset.v===want).click();if(eq)return;const go=()=>{if(S.lock||!play.isConnected||step===3)return;if(step===2){const c=nx();if(c)c.click()}setTimeout(go,RM()?100:260)};go()}}
const SAMEI='<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="8" y="8" width="44" height="9" rx="4.5" fill="#7FC8A0"/><rect x="8" y="23" width="44" height="9" rx="4.5" fill="#7FC8A0"/></svg>',MOREI='<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="8" y="8" width="28" height="9" rx="4.5" fill="#FFB84D"/><rect x="8" y="23" width="28" height="9" rx="4.5" fill="#FFB84D"/><rect x="39" y="23" width="14" height="9" rx="4.5" fill="#FF6F8E"/></svg>';
function bShop(play,sp){begin();const a=ARG('shop33');const m=['pay','change','extra'].includes(a)?a:draw('sh',['pay','change','extra']);return m==='change'?bChange(play,sp):m==='extra'?bExtra(play,sp):bPay(play,sp)}

/* ---------- 5. 兩個人一起搬 lift33（左右輪流點，一起走；中間小雞排隊走過去要等一下） ---------- */
const TABLE=()=>{const g=gid();return `<svg viewBox="0 0 200 66" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3B4"/><stop offset="1" stop-color="#E8B070"/></linearGradient></defs><rect x="26" y="22" width="10" height="42" rx="5" fill="#C8925A"/><rect x="164" y="22" width="10" height="42" rx="5" fill="#C8925A"/><rect x="6" y="10" width="188" height="20" rx="9" fill="url(#${g})"/><rect x="12" y="12" width="176" height="6" rx="3" fill="#fff" opacity=".4"/></svg>`};
const BOOKBOX=()=>{const g=gid();return `<svg viewBox="0 0 200 90" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0C08A"/><stop offset="1" stop-color="#C98C4E"/></linearGradient></defs>${[['#FF8FA8',34,18],['#7FB8F5',54,8],['#8FD88A',74,16],['#FFD24D',94,4],['#C8A8F5',114,14],['#FF9F6A',134,9]].map(([c,x,y])=>`<rect x="${x}" y="${y}" width="18" height="50" rx="3" fill="${c}"/><rect x="${x+4}" y="${y+6}" width="10" height="4" rx="2" fill="#fff" opacity=".7"/>`).join('')}<path d="M14 38 H186 L178 84 Q177 88 172 88 H28 Q23 88 22 84Z" fill="url(#${g})"/><rect x="10" y="34" width="180" height="11" rx="5.5" fill="#DDA465"/><rect x="26" y="54" width="22" height="9" rx="4.5" fill="#8A5A30"/><rect x="152" y="54" width="22" height="9" rx="4.5" fill="#8A5A30"/></svg>`};
const FOOT=c=>`<svg viewBox="0 0 60 40" aria-hidden="true"><ellipse cx="18" cy="24" rx="10" ry="13" fill="${c}"/><ellipse cx="42" cy="16" rx="10" ry="13" fill="${c}"/><circle cx="11" cy="8" r="3" fill="${c}"/><circle cx="18" cy="6.5" r="3.2" fill="${c}"/><circle cx="25" cy="8.6" r="3" fill="${c}"/></svg>`;
function bLift(play,sp){begin();const a=ARG('lift33');const bk=a==='books'||(a!=='table'&&Math.random()<.5);const who=bk?'goat75':'donkey71';const N=byD(8,10,12);const mid=Math.floor(N/2);let k=0,last='',hold=false,crossed=false,done=false;
 P(esc(C('S13C_lf')),[T(bk?'S13T_lf_books':'S13T_lf_table')],sp);
 const bg=bk?'nook75':'fair75';
 play.innerHTML=`<div class="s13lf s11x"><div class="s13lsc">${bgOf(bg)}<div class="s13lg"><span class="s13lgoal">${bk?'':RUG}</span></div><div class="s13lw"><span class="s13la">${heroSVG()}</span><span class="s13lb${bk?' ad':''}">${fr(who,bk?{pose:'stand'}:{pose:'hold',ear:'up',prop:'none'})}</span><span class="s13lt">${bk?BOOKBOX():TABLE()}</span></div><div class="s13lck"></div></div>
  <div class="s13ldots">${Array.from({length:N},()=>'<i></i>').join('')}</div><div class="s13lbs"><button class="s13lbt l" data-s="l" aria-label="你">${FOOT('#FF8FB8')}<b>你</b></button><button class="s13lbt r" data-s="r" aria-label="${bk?'爺爺':'朵朵'}">${FOOT('#7FB8F5')}<b>${bk?'爺爺':'朵朵'}</b></button></div></div>`;
 const wk=$('.s13lw',play),tb=$('.s13lt',play),bs=$$('.s13lbt',play),dots=$$('.s13ldots i',play),ck=$('.s13lck',play);
 const setW=()=>{try{wk.style.setProperty('--lw',wk.offsetWidth+'px')}catch(e){}};setW();requestAnimationFrame(setW);{const f=()=>{if(!play.isConnected||!wk.isConnected){removeEventListener('resize',f);return}setW()};addEventListener('resize',f)}
 const nx=()=>bs.find(b=>b.dataset.s!==last)||bs[0];
 const mark=()=>bs.forEach(b=>b.classList.toggle('nx',!!last&&b.dataset.s!==last));
 const cross=()=>{crossed=true;hold=true;ck.innerHTML=[0,1,2].map(()=>`<span>${chick()}</span>`).join('');ck.classList.add('go');bs.forEach(b=>b.disabled=true);SAY([T('S13T_lf_chick')]);const fin=()=>{if(!hold||!play.isConnected)return;hold=false;ck.classList.remove('go');ck.innerHTML='';bs.forEach(b=>b.disabled=false);SAY([T('S13T_lf_go')])};later(fin,3400)};
 bs.forEach(b=>b.onclick=()=>{if(S.lock||hold||done)return;const s=b.dataset.s;
  if(s===last){tb.classList.remove('tl','tr');void tb.offsetWidth;tb.classList.add(s==='l'?'tl':'tr');try{sfx('pop')}catch(e){}SAY([T(s==='l'?'S13T_lf_wait':'S13T_lf_turn')]);return}
  last=s;k++;tb.classList.remove('tl','tr');wk.classList.toggle('s1',s==='l');wk.classList.toggle('s2',s==='r');wk.style.setProperty('--p',(k/N).toFixed(3));dots[k-1]&&dots[k-1].classList.add('on');tn(s==='l'?440:554,.12);mark();
  if(k===2)SAY([T('S13T_lf_beat')]);
  if(k>=N){done=true;wk.classList.add('ok');OK(b,[T(bk?'S13T_lf_ok2':'S13T_lf_ok1')]);return}
  if(k===mid&&!crossed)later(cross,500)});
 S.hint=m=>{PS(T('S13T_lf_h'));if(m>=2)glowEl(nx())};
 S.__auto=()=>{const go=()=>{if(S.lock||done||!play.isConnected)return;if(!hold)nx().click();setTimeout(go,RM()?90:260)};go()}}
const RUG='<svg viewBox="0 0 120 30" aria-hidden="true"><ellipse cx="60" cy="16" rx="56" ry="12" fill="#FFD98A"/><ellipse cx="60" cy="15" rx="44" ry="8" fill="#FFF0C0"/></svg>';
const chick=()=>{try{const s=window.roundBody&&window.roundBody('chick','stand');if(s)return s}catch(e){}return '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="22" ry="4" fill="#000" opacity=".12"/><path d="M42 82 V92 M58 82 V92" stroke="#F0953A" stroke-width="5" stroke-linecap="round"/><ellipse cx="50" cy="64" rx="26" ry="23" fill="#FFDD5A"/><circle cx="50" cy="38" r="20" fill="#FFE57A"/><circle cx="43" cy="36" r="3" fill="#2A1A14"/><circle cx="58" cy="36" r="3" fill="#2A1A14"/><path d="M46 43 H55 L50 49Z" fill="#F0953A"/></svg>'};

/* ---------- 6. 多幾個、分一樣多 more33 ---------- */
const BLK=(c,d)=>`<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="7" width="34" height="30" rx="6" fill="${d}"/><rect x="3" y="4" width="34" height="28" rx="6" fill="${c}"/><rect x="7" y="7" width="13" height="7" rx="3.5" fill="#fff" opacity=".5"/></svg>`;
const BM=()=>BLK('#FF9AB8','#E0708F'),BF=()=>BLK('#7FBCF5','#4E8FD0'),BN=()=>BLK('#FFCF5A','#E0A52A');
const me=()=>`<span class="s13mp">${heroSVG()}</span>`,du=(p)=>`<span class="s13mp">${fr('rhino72',{pose:p||'stand'})}</span>`;
function bMoreN(play,sp,x,y){const big=x>y?'me':'fr',n=Math.abs(x-y),mx=Math.max(x,y),mn=Math.min(x,y);let step=1,c=0;
 P(esc(C('S13C_mo_q')),[T('S13T_mo_q')],sp);
 const row=(v,who,f)=>`<button class="s13mr" data-w="${who}" aria-label="${who==='me'?'你':'墩墩'}">${who==='me'?me():du()}<span class="s13mb" style="--n:${mx}">${Array.from({length:v},(_,i)=>`<i class="${i>=mn?'ex':''}" data-i="${i}">${f()}</i>`).join('')}</span></button>`;
 play.innerHTML=`<div class="s13mo s11x">${row(x,'me',BM)}${row(y,'fr',BF)}<b class="s13mc"></b></div>`;
 const rs=$$('.s13mr',play),lab=$('.s13mc',play);const good=()=>rs.find(r=>r.dataset.w===big);const ex=()=>$$('.s13mb .ex:not(.on)',play);
 const add=i=>{if(S.lock||step!==2||i.classList.contains('on'))return;i.classList.add('on');c++;lab.textContent=c;tn(520+c*50,.1);if(c>=n){step=3;OK(good(),[`多${n}個！`])}else SAY([String(c)])};
 const two=()=>{if(step!==1.5)return;step=2;S.miss=0;good().classList.add('s13mx');lab.textContent='0';P(esc(C('S13C_mo_n')),[T('S13T_mo_n')],true)};
 rs.forEach(r=>r.onclick=e=>{if(S.lock)return;if(step===2){const i=e.target.closest('.ex');if(i)add(i);else if(e.target.closest('.s13mb i')){W(r)}return}if(step!==1)return;if(r!==good()){W(r);return}step=1.5;ding(r);SAY([T(big==='me'?'S13T_mo_me':'S13T_mo_fr')]);later(two,1500)});
 S.hint=k=>{if(k===1)PS(T('S13T_mo_h'));else{PS(T('S13T_glow'));glowEl(step===2?ex()[0]:good())}};
 S.__auto=()=>{if(step===1)good().click();const go=()=>{if(S.lock||step===3||!play.isConnected)return;if(step===2){const i=ex()[0];if(i)add(i)}setTimeout(go,RM()?90:220)};go()}}
function bShare(play,sp){const h=rnd(byD(2,3,4),byD(3,5,7)),n=h*2;let left=n,A=0,B=0,busy=false,fin=false;
 P(esc(C('S13C_mo_sh')),[T('S13T_mo_sh')],sp);
 play.innerHTML=`<div class="s13mo s13sr s11x"><div class="s13ml"></div><div class="s13mps"><button class="s13mq" data-w="me" aria-label="你的盤子">${me()}<span class="s13md"></span><b>0</b></button><button class="s13mq" data-w="fr" aria-label="墩墩的盤子">${du()}<span class="s13md"></span><b>0</b></button></div></div>`;
 const pile=$('.s13ml',play),qs=$$('.s13mq',play);const upd=()=>{pile.innerHTML=Array.from({length:left},()=>`<i>${BN()}</i>`).join('');[A,B].forEach((v,i)=>{$('.s13md',qs[i]).innerHTML=Array.from({length:v},()=>`<i>${BN()}</i>`).join('');$('b',qs[i]).textContent=v})};upd();
 const chk=()=>{if(left)return;if(A===B){fin=true;OK($('.s13mps',play),[T('S13T_mo_eq'),_(150),`一人${A}個！`])}else{PS(T('S13T_mo_ne'));qs.forEach((q,i)=>q.classList.toggle('s13mv',(i?B:A)>(i?A:B)))}};
 qs.forEach((q,i)=>q.onclick=()=>{if(S.lock||fin)return;if(left>0){left--;if(i)B++;else A++;tn(i?480:560,.09);upd();if(left)SAY([String(i?B:A)]);chk();return}
  if((i?B:A)>(i?A:B)){if(i){B--;A++}else{A--;B++}tn(620,.09);qs.forEach(z=>z.classList.remove('s13mv'));upd();chk()}else W(q)});
 const nx=()=>left?(A<=B?qs[0]:qs[1]):(A>B?qs[0]:qs[1]);
 S.hint=k=>{PS(T('S13T_mo_shh'));if(k>=2)glowEl(nx())};
 S.__auto=()=>{const go=()=>{if(S.lock||fin||!play.isConnected)return;nx().click();setTimeout(go,RM()?70:200)};go()}}
function bMore(play,sp){begin();const a=ARG('more33');const m=a.match(/^(\d+)\|(\d+)$/);if(a==='share'||(!m&&Math.random()<.35))return bShare(play,sp);
 let x,y;if(m){x=+m[1];y=+m[2];if(Math.random()<.5)[x,y]=[y,x]}else{const d=rnd(1,byD(2,4,5));y=rnd(byD(2,4,5),byD(5,8,10)-d+0);x=y+d;if(Math.random()<.5)[x,y]=[y,x]}return bMoreN(play,sp,x,y)}

/* ---------- 7. 耳朵小偵探加兩組：ㄢ／ㄤ、聲調 ---------- */
const EARP={湯:'🍲'};
function bEarAn(play,sp){begin();const G=EAR.an;const w=G.w[draw('an',G.w.map((_,i)=>i))];const ans=w[1];const syms=Math.random()<.5?[G.a,G.b]:[G.b,G.a];const Tq=(window.__s12data||{}).T12||{};
 P(Tq.S12T_ear_capf||'最後是哪一個音？',[Tq.S12T_ear_qf||'仔細聽，這個字最後是哪一個音？',_(),ZW(w[0])],sp);
 play.innerHTML=`<div class="s12ear s11x"><div class="s12ecard"><span class="s12epic">${icn(w[2])}</span>${spk()}</div><div class="s12eops">${syms.map(s=>`<button class="s12eop" data-s="${s}" aria-label="${s}"><b>${s}</b><span class="s12mir">${MIRROR(s)}</span></button>`).join('')}</div></div>`;
 $('.s13spk',play).onclick=()=>{try{sfx('pop')}catch(e){}SAY([ZW(w[0])])};const bs=$$('.s12eop',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.s!==ans){W(b);return}OK(b,[w[3],_(250),EARM[ans]||''])});
 S.hint=m=>{if(m===1)PS(T('S13T_ear_hn'),[T('S13T_ear_hn'),_(250),ZW(w[0])]);else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.s===ans))}};S.__auto=()=>bs.find(b=>b.dataset.s===ans).click()}
const picT=w=>w[2]==='👓'?GLASS():icn(w[2]);
const GLASS=()=>{const g=gid();return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8F6FF"/><stop offset="1" stop-color="#A8D8F8"/></linearGradient></defs><path d="M14 44 L6 30 M86 44 L94 30" stroke="#E8607A" stroke-width="6" stroke-linecap="round"/><circle cx="29" cy="54" r="19" fill="url(#${g})" stroke="#FF7A92" stroke-width="7"/><circle cx="71" cy="54" r="19" fill="url(#${g})" stroke="#FF7A92" stroke-width="7"/><path d="M46 50 Q50 45 54 50" stroke="#FF7A92" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M20 50 L30 42 M62 50 L72 42" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/></svg>`};
function bTone(play,sp){begin();const p=TONE[draw('tn',TONE.map((_,i)=>i))];const w=pick(p);const ops=shuffle(p.slice());const zv=U().zyV||(z=>esc(z));
 P(esc(C('S13C_tone')),[T('S13T_tone_q'),_(),ZW(w[0])],sp);
 play.innerHTML=`<div class="s12ear s13tne s11x"><div class="s12ecard"><span class="s12epic">${EARI}</span>${spk()}</div><div class="s13tops">${ops.map(o=>`<button class="s13to" data-w="${esc(o[0])}" aria-label="圖"><span class="s13tp">${picT(o)}</span><span class="s13tz">${zv(o[1])}</span><span class="s13tl">${TLINE(o[3])}</span></button>`).join('')}</div></div>`;
 $('.s13spk',play).onclick=()=>{try{sfx('pop')}catch(e){}SAY([ZW(w[0])])};const bs=$$('.s13to',play);
 bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.w!==w[0]){W(b);return}OK(b,[w[4],_(200),TONEM[w[3]]||''])});
 S.hint=m=>{if(m===1)PS(T('S13T_tone_h'),[T('S13T_tone_h'),_(250),ZW(w[0])]);else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.w===w[0]))}};S.__auto=()=>bs.find(b=>b.dataset.w===w[0]).click()}
const EARI='<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#FFF3B0"/><path d="M38 28 Q62 20 66 44 Q66 58 56 62 Q52 74 44 74 Q36 72 38 64" stroke="#F2B8A0" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M48 40 Q56 42 54 50" stroke="#E8A088" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M74 38 q6 10 0 20" stroke="#7A5CE0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M81 38 q6 10 0 20" stroke="#7A5CE0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></svg>';
{const _ear=BUILD.ear32;BUILD.ear32=function(play,sp){let a='';try{a=ARG('ear32').split(':')[0]}catch(e){}
  const own=k=>{try{(k==='an'?bEarAn:bTone)(play,sp);const f=U().fitPlay;if(f)f(play);return true}catch(e){console.log('ear33',e);return false}};
  if(a==='an'||a==='tone'){if(own(a))return}
  else if(a==='all'&&CUR()>=75){if(draw('all',['o','o','an','o','o'])==='an'&&own('an'))return}
  else if((a==='auto'||a==='all')&&CUR()>=71&&(CHN()>=71||S.chDone>=71)){const L=['o','o','o','an'];if(CHN()>=72||S.chDone>=72)L.push('tone');const k=draw('ea',L);if(k!=='o'&&own(k))return}
  return _ear.apply(this,arguments)}}

/* ---------- 8. 看注音找圖：三、四個字的大卡片 ---------- */
const GRP=[['好朋友','和好了','新朋友','打招呼'],['加油','大家加油'],['幫忙','我來幫你'],['說實話','對不起'],['你好棒','拍拍手'],['沒關係','好朋友','和好了']];
const clash=(a,b)=>GRP.some(g=>g.includes(a)&&g.includes(b));
function bZ33(play,sp,list){begin();const w=list[draw('z'+list.join(''),list.map((_,i)=>i))];const z=ZY[w].z;const zv=U().zyV||(q=>esc(q));const all=(window.__s11data||{}).ZY||ZY;
 const pool=[...new Set([...Object.keys(ZY).filter(x=>ZY[x].ch<=Math.max(CUR(),71)),'牙刷','吃飯','睡覺','喝水','耳朵','骨頭'])].filter(x=>all[x]&&x!==w&&!clash(x,w));
 const ds=[];shuffle(pool).forEach(x=>{if(ds.length<byD(1,2,2)&&!ds.some(y=>clash(x,y)))ds.push(x)});const ops=shuffle([w,...ds]);const L4=z.split(' ').length;
 P(esc(C('S13C_zp3')),[T('S13T_zp_q3')],sp);
 play.innerHTML=`<div class="s11zp s13zp s11x"><div class="s11zcardb s13zb n${L4}">${zv(z)}</div><div class="s11pics">${ops.map((x,i)=>`<button class="s11pic" data-w="${x}" style="--dl:${(i*.08).toFixed(2)}s" aria-label="圖">${icn(all[x].p)}</button>`).join('')}</div></div>`;
 const bs=$$('.s11pic',play);bs.forEach(b=>b.onclick=()=>{if(S.lock)return;if(b.dataset.w!==w){W(b);return}OK(b,[`${w}！`])});
 S.hint=m=>{if(m===1)PS(T('S13T_zp_h3'));else{PS(T('S13T_glow'));glowEl(bs.find(b=>b.dataset.w===w))}};S.__auto=()=>bs.find(b=>b.dataset.w===w).click()}
{const _z=BUILD.zpic31;BUILD.zpic31=function(play,sp){try{const a=ARG('zpic31');let L=a.split('|').filter(x=>ZY[x]);if(a==='auto'&&(CHN()>=71||(S.chDone>=71&&Math.random()<.5)))L=Object.keys(ZY).filter(x=>ZY[x].ch===CUR());
  if(L.length){bZ33(play,sp,L);const f=U().fitPlay;if(f)f(play);return}}catch(e){console.log('zpic33',e)}return _z.apply(this,arguments)}}

/* ---------- 9. 大冒險 quest33 → quest31 ---------- */
BUILD.quest33=function(play,sp){const a=ARG('quest33')||String(CUR());try{if(typeof BUILD.quest31==='function')return BUILD.quest31(play,sp,a)}catch(e){console.log('quest33',e)}return BUILD.quiz(play,sp,'')};

/* ---------- 註冊 ---------- */
const B13={friend33:bFriend,cal33:bCal,score33:bScore,shop33:bShop,lift33:bLift,more33:bMore};
Object.keys(B13).forEach(t=>{BUILD[t]=function(play,sp){try{const r=B13[t](play,sp);try{const f=U().fitPlay;if(typeof f==='function')f(play)}catch(e){}return r}catch(e){console.log('types13',t,e);window.__s13terr=String(e&&e.stack||e);try{S.__auto=null;return BUILD.quiz(play,sp,'')}catch(_){}}}});
try{Object.assign(TNAME,{friend33:'看耳朵猜心情',cal33:'看日曆',score33:'計分板',shop33:'小小商店',lift33:'兩個人一起搬',more33:'多幾個',quest33:'大冒險'})}catch(e){}
try{REVOK.push(...Object.keys(B13).filter(t=>t!=='lift33'))}catch(e){}
const CLS={friend33:'life',lift33:'life',cal33:'ma',score33:'ma',shop33:'ma',more33:'ma'};
{const o=window.__s11cls;window.__s11cls=q=>{try{let t=String(q||'');if(t.startsWith('rev:')){const e=(V2.wrong||[]).find(x=>x.id===+t.slice(4));t=e?String(e.t):''}const c=CLS[t.split(':')[0]];if(c)return c}catch(e){}return typeof o==='function'?o(q):''}}
window.__s13t={B13,MIRROR,face,coin,TLINE,booth,GLASS,fr,bubble};

/* ---------- 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n34a2-css';st.textContent=`
.s13spk{position:static!important;flex:0 0 auto}
.s13bg{position:absolute;inset:0;width:100%;height:100%}
.s13fr{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,24px);width:min(96vw,820px)}
.s13frl{flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:8px;align-items:center}
.s13frsc{position:relative;width:100%;height:clamp(180px,36vh,300px);border-radius:24px;overflow:hidden;box-sizing:border-box;border:4px solid #fff;background:#DFF1FF;box-shadow:0 5px 0 #D8C8F8}
.s13frf{position:absolute;left:50%;bottom:3%;height:80%;aspect-ratio:1;transform:translateX(-50%)}.s13frf>svg{width:100%;height:100%;display:block}
.s13mk{position:absolute;left:76%;top:-4%;width:36%;height:36%}.s13mk svg{width:100%;height:100%;display:block}
.s13hop{animation:s13hop .7s ease-out}@keyframes s13hop{0%,100%{margin-bottom:0}40%{margin-bottom:18px}}
.s13frt{margin:0;width:100%;box-sizing:border-box;background:#FFFDF4;border-radius:16px;padding:6px 12px;font-size:clamp(17px,2vw,21px);line-height:1.35;color:#4A3478;text-align:center}
.s13fro{display:flex;gap:clamp(8px,1.6vw,14px);justify-content:center;flex:0 0 auto}
.s13f1{flex-direction:column}
.s13fb{display:flex;align-items:center;gap:12px;border:none;border-radius:22px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:6px 18px 6px 8px;cursor:pointer;font-family:inherit;min-width:190px}
.s13fb span{display:block;width:clamp(64px,9vh,84px);height:clamp(64px,9vh,84px)}.s13fb svg,.s13fa svg{width:100%;height:100%;display:block}.s13fb b{font-size:clamp(22px,2.6vw,28px);color:#5A3AB0;font-weight:400;white-space:nowrap}
.s13dim{opacity:.35}
.s13f2{flex-direction:column}
.s13fa{display:flex;align-items:center;gap:12px;border:none;border-radius:20px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:8px 14px 8px 10px;cursor:pointer;font-family:inherit;width:clamp(230px,30vw,310px);text-align:left;animation:s11in .4s both;animation-delay:var(--dl)}
.s13fa span{display:block;flex:0 0 auto;width:clamp(48px,7.4vh,66px);height:clamp(48px,7.4vh,66px)}.s13fa b{font-size:clamp(18px,2.1vw,23px);color:#4A3478;font-weight:400;line-height:1.25}
.s13cw0{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2.4vw,28px)}
.s13cal{background:#FFFDF6;border-radius:22px;box-shadow:0 5px 0 #E3D3F6;padding:0 10px 10px;--cs:clamp(46px,7vh,58px)}
.s13calh{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 -10px 6px;padding:4px 0;border-radius:22px 22px 0 0;background:linear-gradient(90deg,#FF9AB8,#FFB98A)}.s13calh span{width:36px;height:36px}.s13calh svg{width:100%;height:100%;display:block}.s13calh b{font-size:28px;color:#fff;text-shadow:0 2px 0 rgba(160,60,90,.35)}
.s13calg{display:grid;grid-template-columns:repeat(7,var(--cs));gap:2px}
.s13cw{font-style:normal;text-align:center;font-size:20px;line-height:26px;color:#6A5A8A}.s13cw.we,.s13cd.we b{color:#E0557A}
.s13cd{position:relative;width:var(--cs);height:var(--cs);border:none;border-radius:12px;background:#F4EEFF;cursor:pointer;padding:0;font-family:inherit}
.s13cd b{position:relative;font:700 calc(var(--cs)*.44) var(--latin);color:#4A3478}.s13cd em{position:absolute;inset:0;display:block}.s13cd em svg{width:100%;height:100%;display:block}
.s13cd.s13see{background:#FFE9A8}.s13cd.s13dy{background:#DDF3FF}.s13cd.s13dy.s13see{background:#FFE08A}
.s13ring{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);pointer-events:none}.s13ring path{stroke-dasharray:100;animation:s13ring .6s ease-out both}@keyframes s13ring{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.s13cops{display:flex;flex-direction:column;gap:12px}
.s13co{border:none;border-radius:20px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:8px 20px;cursor:pointer;font-family:inherit;display:flex;flex-direction:column;align-items:center;min-width:150px}
.s13co b{font-size:clamp(24px,3vw,32px);color:#5A3AB0;white-space:nowrap}.s13co small{font-size:clamp(20px,2.4vw,25px);color:#C04A6A;white-space:nowrap}
.s13cnote{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:22px;box-shadow:0 5px 0 #D8C8F8;padding:10px 16px;min-width:130px}.s13cnote>b{font-size:clamp(26px,3.4vw,36px);color:#5A3AB0;white-space:nowrap}
.s13cnp{position:relative;display:block;width:clamp(100px,15vh,150px);height:clamp(100px,15vh,150px)}.s13cnp>svg{width:100%;height:100%;display:block}.s13cnp i{position:absolute;right:-22px;bottom:0;width:46%;height:46%}.s13cnp i svg{width:100%;height:100%}
.s13nbk{display:flex;flex-direction:column;gap:10px;position:static!important}
.s13sb{display:flex;flex-direction:column;align-items:center;gap:12px}
.s13sbh{display:flex;align-items:center;gap:18px;background:linear-gradient(180deg,#5A4A9A,#46387E);border-radius:20px;padding:8px 22px;box-shadow:0 5px 0 #362A66}
.s13tm{display:inline-flex;align-items:center;gap:8px}.s13tm svg{width:36px;height:36px}.s13tm b{font-size:24px;color:#FFE9A8;font-weight:400;white-space:nowrap}
.s13sbn{font:700 46px var(--latin);color:#fff;min-width:1.4em;text-align:center}
.s13sbb{display:flex;align-items:flex-end;justify-content:center;gap:16px;flex-wrap:wrap;max-width:min(94vw,760px)}
.s13tens{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}.s13ones{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;max-width:250px}
.s13ten{display:grid;grid-template-columns:repeat(2,26px);gap:2px;padding:6px;border:none;border-radius:14px;background:#fff;box-shadow:0 4px 0 #D8C8F8;cursor:pointer}.s13ten svg{width:26px;height:26px;display:block}
.s13one1{width:46px;height:46px;padding:4px;border:none;border-radius:14px;background:#fff;box-shadow:0 4px 0 #D8C8F8;cursor:pointer}.s13one1 svg{width:100%;height:100%;display:block}
.s13ten.on,.s13one1.on{background:#D9F7E4;box-shadow:0 0 0 3px #6FD09A}
.s13nums{position:static!important;min-height:0}.s13nums:empty{display:none}
.s13bg2{display:flex;gap:clamp(12px,3vw,30px);justify-content:center}
.s13pn{display:flex;flex-direction:column;align-items:center;gap:4px;border:none;border-radius:24px;background:linear-gradient(180deg,#5A4A9A,#46387E);box-shadow:0 6px 0 #362A66;padding:12px 18px 14px;cursor:pointer;font-family:inherit;min-width:160px}.s13pn.mn{background:linear-gradient(180deg,#3E6FB0,#2E5590);box-shadow:0 6px 0 #234270}
.s13pd{font:700 clamp(56px,8vw,82px) var(--latin);color:#fff;line-height:1}.s13bl{display:flex;align-items:flex-end;gap:8px;min-height:74px;background:rgba(255,255,255,.92);border-radius:14px;padding:6px 10px}
.s13bt{display:flex;gap:3px}.s13bar{display:block;width:11px;height:64px;border-radius:4px;background:repeating-linear-gradient(180deg,#FFC23D 0 5.4px,#FFF3C8 5.4px 6.4px)}.s13bar.mn{background:repeating-linear-gradient(180deg,#6FA8F0 0 5.4px,#E8F2FF 5.4px 6.4px)}
.s13bo{display:grid;grid-template-columns:repeat(3,16px);gap:2px;align-content:end}.s13bo i,.s13bo svg{display:block;width:16px;height:16px}
.s13rk{width:min(94vw,760px)}
.s13trk{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#F2A07A,#E88A66);box-shadow:0 5px 0 #C46A4A}
.s13ln{position:relative;height:clamp(64px,11.5vh,104px);border-bottom:3px dashed rgba(255,255,255,.75)}.s13ln:nth-last-child(2){border-bottom:none}
.s13rn{position:absolute;top:0;height:100%;aspect-ratio:1;border:none;background:none;padding:0;cursor:pointer;z-index:1}.s13rn>svg{width:100%;height:100%;display:block}
.s13bd{position:absolute;right:-18px;top:0;width:44%;height:54%;pointer-events:none}.s13bd svg{width:100%;height:100%}
.s13fin{position:absolute;right:2%;top:0;bottom:0;width:30px}.s13fin svg{width:100%;height:100%;display:block}
.s13sh{display:flex;align-items:center;justify-content:center;gap:clamp(12px,2.6vw,30px)}
.s13shi{display:flex;flex-direction:column;align-items:center;gap:8px;background:#fff;border-radius:24px;box-shadow:0 5px 0 #E8D8B8;padding:12px 16px}
.s13shp{display:block;width:clamp(90px,14vh,140px);height:clamp(90px,14vh,140px)}.s13shp svg{width:100%;height:100%;display:block}
.s13pt{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:120px;height:50px;padding:0 12px 0 26px;box-sizing:border-box}.s13pt svg{position:absolute;inset:0;width:100%;height:100%}.s13pt b{position:relative;font-size:28px;color:#8A4A10;white-space:nowrap}
.s13shr{display:flex;flex-direction:column;align-items:center;gap:14px}
.s13pl{position:relative;width:clamp(260px,40vw,420px);min-height:132px;border-radius:70px;background:radial-gradient(ellipse at 50% 40%,#FFFFFF 0 58%,#EAF3FF 60% 78%,#D3E4F8 80%);box-shadow:0 6px 0 #BCD0EA;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:8px 34px;box-sizing:border-box}
.s13pl.over{box-shadow:0 0 0 4px #FFB84D,0 6px 0 #BCD0EA}.s13plc{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;min-height:46px}.s13pc{width:46px;height:46px;padding:0;border:none;background:none;cursor:pointer;animation:s11in .25s both}.s13pc svg,.s13cn svg,.s13xc svg{width:100%!important;height:100%;display:block}
.s13plt{font-size:26px;color:#3A4A8A;white-space:nowrap}
.s13tray{display:flex;gap:16px;justify-content:center;background:#E8C79A;border-radius:22px;padding:10px 18px;box-shadow:0 5px 0 #C59E6A}
.s13cn{width:clamp(64px,9vw,84px);height:clamp(64px,9vw,84px);padding:0;border:none;background:none;cursor:pointer;filter:drop-shadow(0 3px 0 rgba(90,50,20,.25))}
.s13ch{flex-direction:column;gap:12px}.s13shk{display:flex;align-items:center;gap:14px;background:#fff;border-radius:24px;box-shadow:0 5px 0 #E8D8B8;padding:8px 16px}.s13ch .s13shp{width:76px;height:76px}
.s13kp{display:block;width:clamp(84px,14vh,130px);height:clamp(84px,14vh,130px)}.s13kp svg{width:100%;height:100%;display:block}
.s13hand{min-width:150px;min-height:76px;border-radius:18px;background:#FFF4DC;box-shadow:inset 0 0 0 3px #F0D8A8;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px 10px}.s13hand b{font-size:22px;color:#8A4A10}.s13hc{display:flex;flex-wrap:wrap;gap:2px;justify-content:center;min-height:30px;max-width:190px}.s13hc i,.s13xh i{display:block;width:30px;height:30px}.s13hc svg,.s13xh svg{width:100%!important;height:100%;display:block}
.s13hb{position:relative;width:34px;height:34px;padding:0;border:0;background:none;cursor:pointer;flex:none}.s13hb svg{width:100%;height:100%;display:block}.s13hb::after{content:'';position:absolute;inset:-7px}.s13hb.sm{width:30px;height:30px}.s13hand.over .s13hb.sm{animation:s13bk 1s ease-in-out infinite}.s13hand.over{box-shadow:inset 0 0 0 4px #FFB02E}.s13hand.set .s13hb{pointer-events:none}@keyframes s13bk{0%,100%{filter:none}50%{filter:drop-shadow(0 0 5px #FFD24D) brightness(1.15);translate:0 -3px}}.lite .s13hand.over .s13hb.sm{animation:none;filter:drop-shadow(0 0 4px #FFB02E)}@media (prefers-reduced-motion:reduce){.s13hand.over .s13hb.sm{animation:none;filter:drop-shadow(0 0 4px #FFB02E)}}
.s13tb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:min(94vw,600px);background:#E8C79A;border-radius:22px;padding:10px 14px;box-shadow:0 5px 0 #C59E6A}.s13tb .s13cn{width:62px;height:62px}.s13tb .s13cn.sm{width:46px;height:46px}.s13cn.gone{visibility:hidden}.s13cn.s13keep{filter:drop-shadow(0 0 6px #FFF3B0) drop-shadow(0 0 3px #FFD24D)}
.s13ex{flex-direction:column;gap:12px}.s13xr{display:flex;align-items:center;gap:10px;background:#fff;border-radius:20px;box-shadow:0 5px 0 #D8C8F8;padding:8px 14px;width:min(94vw,640px);box-sizing:border-box}.s13xr.got{background:#FFF8E4;box-shadow:0 5px 0 #E8D8B8}
.s13xr small{font-size:20px;color:#5A3AB0;white-space:nowrap;width:4.2em;text-align:center}.s13xr>span{flex:1 1 0;display:flex;flex-wrap:wrap;gap:4px}.s13xr>b{font-size:26px;color:#8A4A10;white-space:nowrap}
.s13xc{width:50px;height:50px;padding:0;border:none;background:none;cursor:pointer}.s13xc.gone{opacity:.12;pointer-events:none}
.s13xb{display:flex;gap:18px;justify-content:center;align-items:center;min-height:84px}.s13xo{display:flex;align-items:center;gap:10px;border:none;border-radius:22px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:10px 22px;cursor:pointer;font-family:inherit}.s13xo svg{width:66px;height:44px}.s13xo b{font-size:28px;color:#5A3AB0;font-weight:400;white-space:nowrap}
.s13xb .s13kp{width:84px;height:84px}.s13xh{display:flex;gap:4px;min-width:90px;min-height:50px;border-radius:16px;background:#FFF4DC;box-shadow:inset 0 0 0 3px #F0D8A8;align-items:center;justify-content:center;padding:4px 10px}.s13xh i{width:42px;height:42px}
.s13lf{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(96vw,820px)}
.s13lsc{position:relative;width:100%;height:clamp(200px,38vh,330px);border-radius:24px;overflow:hidden;box-sizing:border-box;border:4px solid #fff;box-shadow:0 5px 0 #D8C8F8;background:#DFF1FF;--wh:86%}
.s13lg{position:absolute;right:2%;bottom:1%;width:34%;height:14%}.s13lgoal,.s13lgoal svg{display:block;width:100%;height:100%}
.s13lw{--p:0;position:absolute;left:0;bottom:4%;height:84%;aspect-ratio:1.62;transform:translateX(0);left:calc(var(--p)*(100% - var(--lw,46%)));transition:left .28s ease-out}
.s13la,.s13lb{position:absolute;bottom:0;height:100%;display:flex;align-items:flex-end;transition:transform .16s ease-out}.s13la{left:0;width:38%;justify-content:center}.s13lb{right:0;width:44%;justify-content:center}
.s13la svg{height:100%;width:auto;max-width:none;display:block}.s13lb svg{height:88%;width:auto;display:block}.s13lb.ad svg{height:112%}
.s13lw.s1 .s13la{transform:translateY(-5px)}.s13lw.s2 .s13lb{transform:translateY(-5px)}
.s13lt{position:absolute;left:19%;width:58%;bottom:3%;height:auto;transform-origin:50% 60%;transition:transform .2s ease-out}.s13lt svg{width:100%;height:auto;display:block}
.s13lt.tl{animation:s13tl .6s ease-in-out}.s13lt.tr{animation:s13tr .6s ease-in-out}@keyframes s13tl{30%{transform:rotate(-11deg)}65%{transform:rotate(5deg)}}@keyframes s13tr{30%{transform:rotate(11deg)}65%{transform:rotate(-5deg)}}
.s13lck{position:absolute;right:-32%;bottom:0;height:24%;display:flex;gap:4px;pointer-events:none}.s13lck span{height:100%;aspect-ratio:1}.s13lck svg{width:100%;height:100%;display:block}.s13lck.go{animation:s13ck 3.3s linear both}@keyframes s13ck{from{right:-32%}to{right:104%}}
.s13ldots{display:flex;gap:6px}.s13ldots i{width:14px;height:14px;border-radius:50%;background:#E4DAF6}.s13ldots i.on{background:#FFC23D}
.s13lbs{display:flex;gap:clamp(20px,8vw,120px);justify-content:center}.s13lbt{display:flex;align-items:center;gap:8px;border:none;border-radius:26px;background:#fff;box-shadow:0 6px 0 #D8C8F8;padding:8px 22px;min-width:132px;min-height:72px;justify-content:center;cursor:pointer;font-family:inherit;touch-action:manipulation}.s13lbt svg{width:62px;height:42px}.s13lbt b{font-size:26px;color:#5A3AB0;font-weight:400;white-space:nowrap}.s13lbt:active{transform:translateY(3px)}.s13lbt:disabled{opacity:.45}.s13lbt.nx{box-shadow:0 0 0 4px #FFD24D,0 6px 0 #E8C860}
.s13mo{display:flex;flex-direction:column;gap:12px;align-items:center;position:relative}
.s13mr{display:flex;align-items:center;gap:12px;border:none;border-radius:24px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:8px 14px;cursor:pointer;font-family:inherit;max-width:min(94vw,760px)}
.s13mp{display:flex;align-items:flex-end;justify-content:center;width:clamp(64px,10vw,96px);height:clamp(78px,14vh,116px);flex:0 0 auto}.s13mp svg{height:100%;width:auto;max-width:100%;display:block}
.s13mb{display:grid;grid-template-columns:repeat(var(--n),clamp(34px,5.2vw,52px));gap:4px}.s13mb i,.s13ml i,.s13md i{display:block}.s13mb svg,.s13ml svg,.s13md svg{width:100%;height:auto;display:block}
.s13mx .ex{border-radius:12px;box-shadow:0 0 0 3px #FFD24D;background:#FFF8D8}.s13mx .ex.on{box-shadow:0 0 0 3px #6FD09A;background:#D9F7E4}
.s13mc{min-width:64px;text-align:center;font:700 44px var(--latin);color:#5A3AB0;background:#FFFDF4;border-radius:18px;padding:0 14px}.s13mc:empty{visibility:hidden}
.s13ml{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:48px;max-width:min(92vw,560px);background:#F3ECFF;border-radius:20px;padding:8px 14px}.s13ml i{width:42px}
.s13mps{display:flex;gap:clamp(12px,3vw,28px);justify-content:center}.s13mq{display:flex;align-items:center;gap:10px;border:none;border-radius:26px;background:#fff;box-shadow:0 6px 0 #D8C8F8;padding:10px 14px;cursor:pointer;font-family:inherit;min-width:230px;min-height:120px}.s13mq.s13mv{box-shadow:0 0 0 4px #FFB84D,0 6px 0 #D8C8F8}
.s13md{display:grid;grid-template-columns:repeat(4,34px);gap:4px;align-content:center;min-height:72px;min-width:148px;border-radius:40px;background:#EEF5FF;padding:8px 12px}.s13mq>b{font:700 36px var(--latin);color:#5A3AB0;min-width:1em}
.s13tops{display:flex;gap:clamp(14px,3vw,30px)}.s13to{display:flex;flex-direction:column;align-items:center;gap:6px;border:none;border-radius:24px;background:#fff;box-shadow:0 5px 0 #D8C8F8;padding:12px 20px;cursor:pointer;font-family:inherit;min-width:150px}
.s13tp{width:clamp(84px,12vh,120px);height:clamp(84px,12vh,120px)}.s13tp svg,.s13tl svg{width:100%;height:100%;display:block}.s13tz{font-size:clamp(30px,4vw,42px);color:#3A2A6A}.s13tl{width:88px;height:50px}
.s13zb.n3{font-size:clamp(38px,6vw,64px)}.s13zb.n4{font-size:clamp(34px,5.2vw,56px)}
.s11qzc .s11zv{max-width:100%}
@media (max-width:700px) and (orientation:portrait){
 .s13fr{flex-direction:column;gap:10px}.s13frl{width:100%;flex:none}.s13frsc{height:clamp(150px,26vh,230px)}.s13f1{flex-direction:row}.s13fb{flex-direction:column;gap:2px;padding:8px 8px 6px;min-width:0;width:29vw}.s13fb b{font-size:20px}.s13fb span{width:64px;height:64px}
 .s13f2{width:100%;align-items:center;gap:8px}.s13fa{width:min(92vw,360px);padding:5px 12px}.s13fa span{width:46px;height:46px}.s13fa b{font-size:19px}
 .s13cw0{flex-direction:column}.s13cal{--cs:min(48px,calc((100vw - 52px)/7))}.s13cops{flex-direction:row;gap:8px}.s13co{min-width:0;padding:8px 8px}.s13co b{font-size:21px}.s13co small{font-size:18px}
 .s13cnote{flex-direction:row;padding:6px 26px 6px 14px;gap:34px}.s13cnp{width:84px;height:84px}.s13nbk{flex-direction:row}
 .s13sbn{font-size:38px}.s13bg2{width:92vw}.s13pn{flex:1 1 0;min-width:0;padding:10px 6px 12px}.s13bl{min-height:64px;padding:6px}.s13bar{width:9px;height:54px}.s13bo{grid-template-columns:repeat(3,13px)}.s13bo i,.s13bo svg{width:13px;height:13px}
 .s13ln{height:clamp(66px,11vh,92px)}.s13sh{flex-direction:column;gap:12px}.s13shi{flex-direction:row}.s13shp{width:76px;height:76px}.s13pl{width:min(92vw,360px);min-height:120px}
 .s13shk{gap:8px;padding:6px 10px}.s13ch .s13shp{width:56px;height:56px}.s13kp{width:78px;height:78px}.s13hand{min-width:110px}.s13shk .s13pt{min-width:92px;height:42px;padding:0 6px 0 20px}.s13shk .s13pt b{font-size:22px}
 .s13xr{padding:8px 8px;gap:6px}.s13xr small{font-size:17px}.s13xr>b{font-size:21px}.s13xc{width:49px;height:49px}.s13xr>span{gap:2px}.s13xo{padding:10px 14px}.s13xo b{font-size:24px}
 .s13lsc{height:clamp(170px,30vh,260px)}.s13lbs{gap:20px}
 .s13mr{gap:6px;padding:8px}.s13mp{width:58px;height:78px}.s13mb{grid-template-columns:repeat(min(var(--n),5),40px)}.s13mps{gap:8px}.s13mq{flex-direction:column;min-width:0;width:45vw;padding:8px;gap:4px}.s13md{grid-template-columns:repeat(4,28px);min-width:0;padding:8px}
 .s13to{min-width:0;padding:10px 12px}}
@media (max-width:380px) and (orientation:portrait){.s13cal{--cs:44px;padding:0 1px 5px}.s13calh{margin:0 -1px 2px;padding:1px 0}.s13calh span{width:30px;height:30px}.s13calh b{font-size:24px}.s13calg{gap:0}.s13cd{box-shadow:inset 0 0 0 1px #FFFDF6}}
@media (orientation:landscape) and (max-height:500px){
 .s13fr{gap:12px;width:100%}.s13frl{gap:5px}.s13frsc{height:min(46vh,190px)}.s13frt{font-size:16px;padding:3px 10px;line-height:1.25}.s13fro{gap:7px}.s13fb{padding:3px 14px 3px 5px;min-width:150px;border-radius:18px}.s13fb span{width:50px;height:50px}.s13fb b{font-size:21px}.s13fa{width:min(38vw,290px);padding:5px 10px;border-radius:16px}.s13fa span{width:42px;height:42px}.s13fa b{font-size:17px}
 .s13cal{--cs:44px;display:flex;gap:8px;padding:6px 8px 6px 0;height:auto}.s13calh{flex-direction:column;margin:-6px 0;padding:8px 8px;border-radius:22px 0 0 22px;writing-mode:horizontal-tb}.s13calh b{font-size:22px;white-space:nowrap}.s13calg{gap:1px;grid-auto-rows:min-content}.s13cw{line-height:18px;font-size:16px}.s13cd{height:44px}
 .s13cw0{gap:10px}.s13cops{gap:8px}.s13co{padding:4px 12px;min-width:118px}.s13co b{font-size:22px}.s13co small{font-size:18px}.s13cnote{padding:6px 14px;min-width:104px}.s13cnote>b{font-size:24px}.s13cnp{width:86px;height:86px}.s13nbk{gap:6px}
 .s13sb{gap:6px}.s13sbh{padding:3px 18px}.s13sbn{font-size:32px}.s13tm svg{width:28px;height:28px}.s13tm b{font-size:20px}.s13ten{grid-template-columns:repeat(5,17px);padding:5px}.s13ten svg{width:17px;height:17px}.s13ten{min-height:46px}.s13one1{width:44px;height:44px}
 .s13pn{padding:8px 14px 10px;display:grid;grid-template-columns:auto auto;justify-content:center;align-items:center;width:min(38vw,270px);gap:6px 14px}.s13pn .s13bl{grid-column:1/3;justify-self:center}.s13pd{font-size:50px}.s13bl{min-height:52px;padding:4px 8px}.s13bar{height:46px;width:9px}
 .s13ln{height:min(16.4vh,64px)}.s13rk{width:min(100%,640px)}
 .s13shi{padding:8px 12px;gap:4px}.s13shp{width:80px;height:80px}.s13pt{height:42px}.s13pt b{font-size:24px}.s13shr{gap:8px}.s13pl{min-height:104px;width:min(48vw,360px);padding:4px 30px}.s13tray{padding:5px 14px}.s13cn{width:56px;height:56px}.s13plt{font-size:22px}
 .s13ch{flex-direction:row;flex-wrap:wrap;gap:8px 14px}.s13shk{padding:4px 12px}.s13kp{width:78px;height:78px}.s13tb{max-width:min(46vw,400px);padding:6px 10px}.s13tb .s13cn{width:50px;height:50px}.s13tb .s13cn.sm{width:44px;height:44px}.s13hand{min-height:60px}
 .s13ex{gap:6px}.s13xr{padding:4px 12px;width:min(80vw,560px)}.s13xc{width:44px;height:44px}.s13xb{min-height:56px}.s13xo{padding:5px 18px}.s13xb .s13kp{width:60px;height:60px}
 .s13lf{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:5px 10px;width:min(100%,700px);align-items:center;justify-items:center}.s13lbs{display:contents}.s13lbt.l{grid-column:1;grid-row:1}.s13lbt.r{grid-column:3;grid-row:1}.s13lsc{grid-column:2;grid-row:1;height:min(46vh,178px);width:100%}.s13ldots{grid-column:2;grid-row:2}.s13lbt{flex-direction:column;align-self:start;min-width:84px;min-height:84px;padding:6px 10px;gap:4px}.s13lbt svg{width:48px;height:32px}.s13lbt b{font-size:22px}.s13ldots i{width:11px;height:11px}
 .s13mo{gap:7px}.s13mr{padding:4px 12px}.s13mp{height:68px;width:60px}.s13mb{grid-template-columns:repeat(var(--n),min(44px,5.4vw))}.s13mc{font-size:32px;position:absolute;right:-84px;top:50%;margin-top:-22px}.s13ml{padding:5px 12px;min-height:38px}.s13ml i{width:34px}.s13mq{min-height:92px;padding:5px 12px}.s13md{min-height:50px;padding:5px 12px;grid-template-columns:repeat(4,30px)}
 .play>.s13tne{flex-direction:row;gap:16px}.s13to{padding:6px 14px;gap:3px;min-width:118px}.s13tp{width:72px;height:72px}.s13tz{font-size:27px}.s13tl{width:70px;height:38px}
 .s13zb{padding:6px 22px}.s13zb.n3,.s13zb.n4{font-size:34px}}
@media (prefers-reduced-motion:reduce){.s13hop,.s13fa,.s13pc,.s13lt.tl,.s13lt.tr{animation:none}.s13ring path{animation:none;stroke-dashoffset:0}.s13lw,.s13la,.s13lb{transition:none}}
body.lite .s13hop,body.lite .s13fa,body.lite .s13pc,body.lite .s13lt.tl,body.lite .s13lt.tr{animation:none}body.lite .s13ring path{animation:none;stroke-dashoffset:0}body.lite .s13lw,body.lite .s13la,body.lite .s13lb{transition:none}
`;document.head.appendChild(st);
}catch(e){console.log('n34a2',e);window.__s13terr=String(e&&e.stack||e)}}).toString()+')()')})();
