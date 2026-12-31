/* ================= 2.7 STORY27 故事和角色（n27f_story.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 繪製） =================
 * 1. 第 26～45 章：每章 3 段小事件（第 3、6、9 關後）＋結局（換掉破關小劇場那句；第 30、35、40、45 章是季末，結局頁放在大結局前）。
 *    做法照 n26d（第 16～25 章），n26d 不改：把文字加進 window.ST26.NEW（plan()／完整故事／小劇場都會用到），
 *    另外包 ST26.plan（新小段的畫面換成「說話的朋友＋這段的小道具」）、ST26.avatar（新朋友的頭像）、show（季末結局頁）。
 * 2. 方塊身體的朋友換成圓潤全身（照 n25h 的畫法）：孔雀館長羽羽 peacock45、變色龍變變 chameleon45、黑熊警察 bearcop47、橘貓小橘 cat49。
 *    換的是 AN（animal() 用的圖），所以故事屋《我的畫掛在牆上》《家裡的小偵探》《小橘的安全帽》和第 45、47、49 章關卡裡都一起換。
 *    VIS27 的 G25BODY 這幾隻是遊戲原圖改手（還是方塊身體），所以預設用這裡畫的；window.__st27useG25=1 改用 G25BODY，window.__st27off=1 看舊圖。小橘騎車（cat49bike）沒換。
 * 新句子還沒錄音前只顯示字幕（st19 的 sayIf、小劇場的 sayRec 只念有錄音的句子），不會用裝置語音。台詞 lines/ST27.tsv。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const G=window;
const OFF=()=>!!G.__st27off;
const N=v=>(+v).toFixed(1);
let UID=0;const uid=p=>'s27'+p+(++UID).toString(36)+Math.random().toString(36).slice(2,5);
const lg=(id,a,b,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const rg=(id,a,b,cx=.4,cy=.35,r=.75)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
const eye=(x,y,r=4)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${N(r*1.2)}" fill="#3A2A5C"/><circle cx="${N(x+r*.35)}" cy="${N(y-r*.45)}" r="${N(r*.42)}" fill="#fff"/>`;
const blush=(x,y,rx=5,ry=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#FF8FAB" opacity=".55"/>`;
const star=(cx,cy,R,r=R*.48)=>'M'+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;return N(cx+q*Math.cos(a))+' '+N(cy+q*Math.sin(a))}).join(' L')+'Z';

/* ---------- 2. 圓潤全身（100×100，腳底 y≈94） ---------- */
const POSE={stand:[[28.4,75.6],[71.6,75.6]],wave:[[28.4,75.6],[78,42]],point:[[28.4,75.6],[84,56]],hold:[[40,68],[60,68]]};
const SH=[[35,60],[65,60]];
const BODYP='M38 52 Q28.6 57 28.6 71.6 Q28.6 88.6 50 88.6 Q71.4 88.6 71.4 71.6 Q71.4 57 62 52Z';
function rb(o,pose){const u=uid('b');const P=POSE[pose]||POSE.stand;const armC=o.sleeve||o.c,paw=o.paw||o.belly||o.c,foot=o.foot||o.c2;
 const arm=(s,h)=>{const [x0,y0]=SH[s];const [x1,y1]=h;
  if(o.bird)return `<path d="M${x0} ${y0-2} Q${N((x0+x1)/2+(s?6:-6))} ${N((y0+y1)/2)} ${x1} ${y1}" stroke="url(#${u}w)" stroke-width="10" stroke-linecap="round" fill="none"/>`;
  return `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${armC}" stroke-width="8.4" stroke-linecap="round" fill="none"/><circle cx="${x1}" cy="${y1}" r="4.6" fill="${paw}"/><circle cx="${N(x1-1.4)}" cy="${N(y1-1.4)}" r="1.3" fill="#fff" opacity=".55"/>`};
 let d=`<defs>${lg(u+'b',o.c,o.c2,.3,1)}${o.bird?lg(u+'w',o.w1||o.c,o.w2||o.c2,1,1):''}</defs><ellipse cx="50" cy="95.4" rx="21" ry="3" fill="#3A2A5A" opacity=".16"/>`;
 if(o.back)d+=o.back;
 if(o.tail)d+=o.tail;
 if(o.bird)d+=`<path d="M41 84 V90 M59 84 V90" stroke="${foot}" stroke-width="3" stroke-linecap="round"/>`+[40,60].map(x=>`<path d="M${x-6} 93.6 Q${x-5} 89 ${x} 89.4 Q${x+5} 89 ${x+6} 93.6 Q${x+3} 92 ${x} 94 Q${x-3} 92 ${x-6} 93.6Z" fill="${foot}"/>`).join('');
 else d+=`<path d="M41 84 V90" stroke="${o.leg||o.c2}" stroke-width="8" stroke-linecap="round"/><path d="M59 84 V90" stroke="${o.leg||o.c2}" stroke-width="8" stroke-linecap="round"/><ellipse cx="40" cy="91.4" rx="7.4" ry="4.2" fill="${foot}"/><ellipse cx="60" cy="91.4" rx="7.4" ry="4.2" fill="${foot}"/><ellipse cx="37.6" cy="90" rx="2.4" ry="1.2" fill="#fff" opacity=".45"/><ellipse cx="57.6" cy="90" rx="2.4" ry="1.2" fill="#fff" opacity=".45"/>`;
 d+=arm(0,P[0]);if(pose==='stand')d+=arm(1,P[1]);
 d+=`<path d="${BODYP}" fill="url(#${u}b)"/>`;
 if(o.belly)d+=`<ellipse cx="50" cy="73" rx="12.6" ry="12" fill="${o.belly}"/>`;
 d+=`<path d="M33.4 64 Q33.4 58 38 55.6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".45"/>`;
 if(o.outfit)d+=o.outfit;
 if(pose!=='stand')d+=arm(1,P[1]);
 if(pose==='wave')d+=`<g opacity=".75"><path d="M84 35 Q88 40 86 46" stroke="#FFC24D" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M88 32 Q93 39 90 48" stroke="#FFC24D" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
 const hs=o.hs||.56,hy=o.hy||33;
 d+=`<g transform="translate(${N(50-50*hs)} ${N(hy-50*hs)}) scale(${hs})">${o.head}</g>`;
 if(o.front)d+=o.front;
 return d}
// 每個角色：頭（100×100，臉的中心在 50,50）＋身體設定
function cat49(pose){const u=uid('c');const c='#F6A24A',c2='#D8782A',w='#FFF4E4',st='#E0782A';
 const head=`<defs>${rg(u+'h','#FFC88A',c,.4,.3,.8)}</defs><path d="M22 44 L18 10 L46 28Z M78 44 L82 10 L54 28Z" fill="${c}"/><path d="M26 36 L24 18 L40 30Z M74 36 L76 18 L60 30Z" fill="#FFB8B0"/>
  <ellipse cx="50" cy="52" rx="33" ry="29" fill="url(#${u}h)"/><path d="M40 25 L42 36 M50 24 V36 M60 25 L58 36" stroke="${st}" stroke-width="3.4" stroke-linecap="round"/><path d="M17 50 H25 M17 57 H24 M83 50 H75 M83 57 H76" stroke="${st}" stroke-width="2.8" stroke-linecap="round"/>
  <ellipse cx="50" cy="66" rx="16" ry="11" fill="${w}"/>@E(38,62,52)<path d="M46 60 H54 L50 64.4Z" fill="#FF8FA0"/><path d="M44 67 Q50 72 56 67" stroke="#3A2A5C" stroke-width="2.2" fill="none" stroke-linecap="round"/>${blush(28,64)}${blush(72,64)}
  <path d="M15 40 Q13 4 50 2 Q87 4 85 40 Q68 31 50 31 Q32 31 15 40Z" fill="#4FC4AE"/><path d="M15 40 Q32 31 50 31 Q68 31 85 40 L85 44 Q68 35.6 50 35.6 Q32 35.6 15 44Z" fill="#2E9A86"/>${[38,50,62].map(x=>`<path d="M${x} 8 Q${x+1} 16 ${x} 26" stroke="#2E9A86" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join('')}<path d="M24 26 Q28 12 40 9" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
  <path d="M17 42 Q20 62 34 70" stroke="#2E9A86" stroke-width="2.4" fill="none"/><path d="M83 42 Q80 62 66 70" stroke="#2E9A86" stroke-width="2.4" fill="none"/><rect x="31" y="66" width="7" height="6" rx="2" fill="#FFD24D"/>`;
 const tail=`<path d="M66 84 Q84 86 84 70 Q84 62 78 60" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M82.6 74 L85.6 72 M83 66 L86 65" stroke="${st}" stroke-width="2.2" stroke-linecap="round"/>`;
 const outfit=`<path d="M35 64 Q39 66 38 70 M65 64 Q61 66 62 70" stroke="${st}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const front=pose==='wave'?`<path d="M78 37 V31" stroke="${c}" stroke-width="4.4" stroke-linecap="round"/><circle cx="78" cy="30" r="2.4" fill="${w}"/>`:'';
 return rb({c,c2,belly:w,paw:w,foot:w,leg:c,head,tail,outfit,front},pose)}
function bearcop47(pose){let bh='';try{bh=String(AN.__s27bb||'')}catch(e){}
 const head=bh+`<path d="M24 34 Q22 6 50 4 Q78 6 76 34Z" fill="#2E4E9A"/><rect x="22" y="28" width="56" height="8" rx="4" fill="#1E2F60"/><path d="M26 36 Q50 46 74 36" stroke="#14204A" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="18" r="6.4" fill="#FFD24D"/><path d="${star(50,18,4.2)}" fill="#FFF2B0"/><path d="M30 20 Q34 10 44 8" stroke="#fff" stroke-width="2.4" fill="none" opacity=".4" stroke-linecap="round"/>`;
 const outfit=`<path d="M37 55 Q31 70 33 84 Q50 90 67 84 Q69 70 63 55 L57 53 L50 63 L43 53Z" fill="#2E4E9A"/><path d="M42 54 L50 64 L58 54 L55 53 L50 59.6 L45 53Z" fill="#F4EEE2"/><path d="M33.4 74 Q50 79 66.6 74" stroke="#D8F04A" stroke-width="3.2" fill="none"/><path d="${star(58,66,2.8)}" fill="#FFD24D"/><path d="M44 60 Q42 66 46 68" stroke="#E8E8F0" stroke-width="1.2" fill="none"/><circle cx="46.4" cy="68.6" r="2" fill="#C8CCE0"/>`;
 return rb({c:'#3E3848',c2:'#26212F',sleeve:'#7E9AD8',paw:'#4A4356',foot:'#26212F',head,outfit,hs:.6,hy:34},pose)}
function peacock45(pose){const u=uid('p');const c='#4A86E0',c2='#2E5EB8';const FC=['#FF8A80','#FFCB4D','#6CD08A','#B89CFF'];
 let back=`<defs>${rg(u+'f','#9AE8BC','#2E9A7A',.5,.9,1)}</defs><path d="M50 80 L6 62 Q2 26 26 12 Q50 2 74 12 Q98 26 94 62Z" fill="url(#${u}f)"/>`;
 for(let k=0;k<9;k++){const a=(-160+k*17.5)*Math.PI/180;const x=50+Math.cos(a)*38,y=74+Math.sin(a)*52;back+=`<g transform="translate(${N(x)} ${N(y)})"><rect x="-5" y="-6" width="10" height="12" rx="2" fill="#F2C94A"/><rect x="-3.4" y="-4.4" width="6.8" height="8.8" rx="1" fill="${FC[k%4]}"/><circle cx="-1" cy="-1.6" r="1.2" fill="#fff" opacity=".7"/></g>`}
 const head=`<defs>${rg(u+'h','#8AB8F4',c,.4,.3,.8)}</defs><path d="M42 22 Q36 8 30 4 M50 20 V2 M58 22 Q64 8 70 4" stroke="${c2}" stroke-width="2.4" fill="none"/>${[[30,4],[50,2],[70,4]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="6" fill="#3EC8A8"/><circle cx="${x}" cy="${y}" r="2.2" fill="#2A3A8A"/>`).join('')}
  <circle cx="50" cy="50" r="31" fill="url(#${u}h)"/><path d="M26 46 Q34 32 46 42 Q40 56 28 52Z M74 46 Q66 32 54 42 Q60 56 72 52Z" fill="#FFFFFF"/>@E(38,62,46)<path d="M45 56 Q50 52 55 56 L50 64Z" fill="#F2C06A"/>${blush(27,60)}${blush(73,60)}<ellipse cx="38" cy="30" rx="8" ry="4" fill="#fff" opacity=".3" transform="rotate(-25 38 30)"/>`;
 const outfit=`<path d="M42 54 L50 58 L42 62Z M58 54 L50 58 L58 62Z" fill="#FFD24D"/><circle cx="50" cy="58" r="2.4" fill="#F2B23A"/><path d="${star(58,70,3.2)}" fill="#FFD24D"/>`;
 return rb({c,c2,belly:'#9CC4F6',bird:1,w1:'#5A96E8',w2:c2,foot:'#E8B060',head,back,outfit},pose)}
function chameleon45(pose){const u=uid('m');const c='#9EE0A8',c2='#5AB86A';
 const head=`<defs>${rg(u+'h','#D2F6D6',c,.4,.3,.85)}${rg(u+'e','#E2FAE6',c,.4,.35,.7)}</defs><path d="M18 54 Q14 24 46 22 Q78 20 84 50 Q86 78 50 80 Q18 80 18 54Z" fill="url(#${u}h)"/>
  ${[[34,32,'#FFB8D0'],[66,30,'#FFE68A'],[24,62,'#A8D8FF'],[76,64,'#FFB8D0']].map(([x,y,cc])=>`<ellipse cx="${x}" cy="${y}" rx="4.4" ry="3.4" fill="${cc}" opacity=".85"/>`).join('')}
  <circle cx="34" cy="50" r="13" fill="url(#${u}e)"/><circle cx="66" cy="50" r="13" fill="url(#${u}e)"/>${eye(35,51,5.6)}${eye(65,51,5.6)}<path d="M38 66 Q50 76 62 66 Q50 70 38 66Z" fill="#E86A7A"/>${blush(22,66)}${blush(78,66)}
  <path d="M22 30 Q18 10 46 8 Q76 6 80 22 Q80 30 66 30 L34 31 Q22 31 22 30Z" fill="#E8505A"/><path d="M24 28 Q52 34 78 26 L78 31 Q52 38 24 33Z" fill="#B83440"/><path d="M50 8 Q50 2 55 3 Q56 6 52 8Z" fill="#B83440"/><path d="M32 18 Q40 12 52 11" stroke="#fff" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/>`;
 const tail=`<path d="M64 84 Q82 86 86 76 Q90 64 80 62 Q72 62 73 69 Q74 74 79 72 Q82 70 80 67" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 const outfit=`<path d="M37 55 Q30 70 32 84 Q50 90 68 84 Q70 70 63 55 Q50 51 37 55Z" fill="#FFFFFF"/><path d="M44 54 Q50 59 56 54" stroke="#DCE2EC" stroke-width="1.4" fill="none"/>${[[42,68,'#FF8A80'],[56,64,'#FFCB4D'],[48,78,'#5A9AF0'],[60,76,'#B89CFF']].map(([x,y,cc])=>`<circle cx="${x}" cy="${y}" r="2" fill="${cc}"/>`).join('')}`;
 const front=`<g transform="translate(26 76) rotate(-15)"><path d="M-10 0 Q-10 -8 0 -8 Q10 -8 11 0 Q12 7 2 7 Q-2 7 -1 3 Q0 0 -4 1 Q-10 3 -10 0Z" fill="#F2D2A0"/>${[[-5,-3,'#FF8A80'],[0,-5,'#FFCB4D'],[5,-3,'#5A9AF0'],[6,2,'#6CD08A']].map(([x,y,cc])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${cc}"/>`).join('')}</g>`+(pose==='wave'?`<path d="M80 40 L88 26" stroke="#C8925E" stroke-width="2.4" stroke-linecap="round"/><path d="M88 26 l2 -5 l1 6Z" fill="#B89CFF"/>`:'');
 return rb({c,c2,sleeve:'#FFFFFF',paw:'#B8EEC0',foot:c2,head,tail,outfit,front},pose)}
// 河馬醫生波波（只在故事新小段當退路；沒有 VIS27 的 G25BODY.hippo43 時用；不換 AN）
function hippo43(pose){const u=uid('h');const c='#B8A8D8',c2='#9282BE';
 const head=`<defs>${rg(u+'h','#D8CCF0',c,.4,.3,.8)}</defs><circle cx="26" cy="24" r="8" fill="${c2}"/><circle cx="74" cy="24" r="8" fill="${c2}"/><circle cx="26" cy="24" r="4" fill="#F2B8D0"/><circle cx="74" cy="24" r="4" fill="#F2B8D0"/>
  <ellipse cx="50" cy="44" rx="30" ry="26" fill="url(#${u}h)"/><ellipse cx="50" cy="68" rx="30" ry="20" fill="#CFC2EA"/><ellipse cx="41" cy="64" rx="3" ry="2.2" fill="#8A78B8"/><ellipse cx="59" cy="64" rx="3" ry="2.2" fill="#8A78B8"/>
  @E(38,62,40)<path d="M40 74 Q50 82 60 74" stroke="#5A4A8A" stroke-width="2.4" fill="none" stroke-linecap="round"/>${blush(24,58)}${blush(76,58)}<ellipse cx="40" cy="28" rx="8" ry="4" fill="#fff" opacity=".3" transform="rotate(-20 40 28)"/>`;
 const outfit=`<path d="M37 55 Q30 70 32 85 Q50 90 68 85 Q70 70 63 55 L57 53 L50 66 L43 53Z" fill="#FFFFFF"/><path d="M50 66 V88" stroke="#C8D8F0" stroke-width="1.4"/><path d="M44 56 Q42 68 50 72 Q58 68 56 56" stroke="#3A9AB8" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="50" cy="73.6" r="2.6" fill="#C9E6F2"/><path d="${star(60,64,2.6)}" fill="#7EE0C8"/>`;
 return rb({c,c2,sleeve:'#FFFFFF',paw:c,foot:c2,head,outfit,hs:.6,hy:34},pose)}
const EXTRA={hippo43};
const MINE={cat49:[cat49,'wave'],bearcop47:[bearcop47,'wave'],peacock45:[peacock45,'stand'],chameleon45:[chameleon45,'stand']};
const inner=s=>String(s||'').replace(/^[\s\S]*?<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const ROUND27=G.ROUND27=function(k,pose){const m=MINE[k];if(!m)return '';pose=pose||m[1];
 // VIS27 的 G25BODY 這幾隻是拿遊戲原圖（方塊身體）改手，所以預設用這裡畫的圓潤版；window.__st27useG25=1 才改用 G25BODY
 if(G.__st27useG25)try{const GB=G.G25BODY&&G.G25BODY[k];if(typeof GB==='function'){const s=GB(pose==='wave'?'wave':'stand');if(s&&/<svg/.test(s))return s}}catch(e){}
 try{return G.ROUND27.mine(k,pose)}catch(e){console.log('ROUND27',k,e);return ''}};
// @E(x1,x2,y)：跟遊戲 animal() 一樣換成會眨眼的眼睛（自己換掉，不靠 animal()）
const EYES=s=>String(s).replace(/@E\((\d+),(\d+),(\d+)\)/g,(_,x1,x2,y)=>{x1=+x1;x2=+x2;y=+y;return `<g class="blink" style="transform-origin:${(x1+x2)/2}px ${y}px">${[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="5" fill="#3A2A5C"/><circle cx="${x+1.4}" cy="${y-1.8}" r="1.6" fill="#fff"/>`).join('')}</g>`});
G.ROUND27.mine=(k,pose)=>{const m=MINE[k];if(m&&window.CAST5&&CAST5.wired&&CAST5.has(k))return `<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" class="r27 r27${k} c5">${CAST5.inner(k,pose||m[1])}</svg>`;return m?`<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible" class="r27 r27${k}">${EYES(m[0](pose||m[1]))}</svg>`:''};
// 黑熊警察的頭：遊戲原本的 blackbear 頭（拿掉肩膀和胸口 V 字）
try{const bb=String(AN.blackbear||'').replace(/<path d="M12 100[^>]*>/,'').replace(/<path d="M28 82 L50 97[^>]*>/,'');Object.defineProperty(AN,'__s27bb',{value:bb,enumerable:false,configurable:true})}catch(e){}
// 換 AN（animal() 用的圖）；在 m7c／m8sc 放好 getter 之後才換，舊的留著（__st27off 或出錯時用）
function swapAN(){Object.keys(MINE).forEach(k=>{try{const d=Object.getOwnPropertyDescriptor(AN,k);if(!d||d.__s27)return;
  const old=()=>d.get?d.get.call(AN):d.value;let busy=false;
  const g=function(){if(OFF()||busy)return old();busy=true;try{const s=inner(ROUND27(k));return s||old()}catch(e){return old()}finally{busy=false}};g.__s27=1;
  Object.defineProperty(AN,k,{configurable:true,enumerable:true,get:g,set(v){}})}catch(e){console.log('st27 an',k,e)}});
 // 直接用 CH41／CH46 的 .f()／.svg() 的地方（破關畫面等）也換
 [G.CH41,G.CH46].forEach(T=>{if(!T)return;Object.keys(MINE).forEach(k=>{const o=T[k];if(!o||o.__s27)return;const f0=o.f,s0=o.svg;o.__s27=1;
  o.f=function(e){if(OFF())return f0.apply(this,arguments);try{return inner(ROUND27(k))||f0.apply(this,arguments)}catch(_){return f0.apply(this,arguments)}};
  if(typeof s0==='function')o.svg=function(a,e){if(OFF())return s0.apply(this,arguments);try{const s=ROUND27(k);return s?s.replace(/^<svg /,`<svg ${a||''} `):s0.apply(this,arguments)}catch(_){return s0.apply(this,arguments)}}})})}
swapAN();

/* ---------- 1. 第 26～45 章故事（content27.md 第二節） ---------- */
const NEW27={
 25:['通訊員王子說：「火箭的倒數按鈕旁邊，少了一塊小零件！」','機器人嘀嘀在工具箱裡找到一顆亮亮的螺絲。','零件裝好了，大螢幕亮起綠燈。','三、二、一，發射！火箭帶著探險隊飛上天空。'],
 26:['月球車阿圓說：「我的輪子卡在坑洞裡了！」','大家一起推，一、二、一、二。','阿圓的輪子終於轉起來，在月球上留下一排輪胎印。','阿圓載著大家，繞著月亮兜了一大圈。'],
 27:['飛鼠咻咻說：「流星雨快來了，可是望遠鏡的蓋子打不開！」','原來蓋子轉錯方向了，要往另一邊轉。','望遠鏡打開了，天上出現一顆、兩顆、好多顆流星！','大家一起對著流星，許了一個小小的願望。'],
 28:['穿山甲捲捲說：「我找到一根好長的骨頭，可是不知道是誰的！」','一根、兩根，大家把骨頭一根一根排在地上。','排好了，原來是一隻長脖子恐龍！','博物館的叔叔說，要把牠放在大廳給大家看。'],
 29:['企鵝說：「北極熊的信寄錯地方，送到南極來了！」','大家把信裝進防水袋，坐上破冰船出發。','破冰船開了好久，終於看到北極的冰山。','北極熊收到信，開心地說：原來南極也有我的朋友！'],
 30:['咚咚說：「我的肚子空空的，有點餓了！」','你把撿到的零錢，問過爸爸媽媽，再放進咚咚的肚子。','叮咚、叮咚，咚咚的肚子越來越重。','咚咚開心地說：我們一起存，就會越來越多！'],
 31:['文具店的石虎姊姊說：「彩色筆放亂了，客人找不到！」','紅色放一起、藍色放一起，排得整整齊齊。','你照著清單，只拿了需要的鉛筆。','石虎姊姊說：謝謝你幫忙，下次再來喔！'],
 32:['媽媽說：「湯快好了，可是碗筷還沒擺！」','你數一數家裡有幾個人，拿出一樣多的碗。','洗好的水果，你分給每一個人。','大家一起坐下來吃飯，說：我開動了！'],
 33:['兔兔說：「生日蛋糕上的草莓，不夠每個人一顆！」','大家想一想，把草莓切成一半，交給大人切。','一個人一半，剛剛好每個人都有。','大家一起唱生日快樂歌，兔兔笑得好開心。'],
 34:['咚咚說：「我們只帶了存下來的零錢，要想清楚再買喔！」','你看到一條暖暖的圍巾，想送給奶奶。','數一數零錢，剛剛好夠！','奶奶圍上圍巾，說：這是最溫暖的禮物。'],
 35:['樹懶慢慢說：「我好想看看樹頂的花，可是我爬得好慢。」','大家陪著慢慢，一層一層往上爬。','快到了，樹頂好亮，有好多蝴蝶飛來飛去。','慢慢終於看到樹頂的花，開心地說：慢慢來，也會到！'],
 36:['瓢蟲點點說：「我的好朋友小蝴蝶，還躲在蛹裡面出不來。」','大家安安靜靜地等，不去摸，也不去搖。','蛹裂開了一條縫，一對彩色的翅膀慢慢打開。','小蝴蝶飛起來，在花叢裡跟大家說你好。'],
 37:['台灣黑熊說：「小溪裡有垃圾，小鮭魚游不過去！」','大家在岸邊用夾子，把垃圾夾起來。','溪水又變得清清的，可以看到底下的石頭。','小鮭魚游過來，在水裡轉了一圈說謝謝。'],
 38:['嘀嘀說：「颱風快來了，我們要準備什麼呢？」','手電筒、水、餅乾，一樣一樣放進緊急包。','颱風來了，大家待在家裡，一起說故事。','颱風走了，太陽出來，大家一起把小鎮打掃乾淨。'],
 39:['慢慢說：「營地的帳篷，還有一頂沒搭好！」','大家一起拉繩子、插營釘，帳篷站起來了。','天黑了，大人點起營火，暖暖的。','大家圍著營火，抬頭看見滿天的星星。'],
 40:['站務員嚕嚕說：「有一位小朋友找不到要去的那一站！」','你指著路線圖，告訴他要坐哪一條線。','車門關好了，捷運慢慢開向美術館那一站。','小朋友揮揮手說謝謝，大家一起下車。'],
 41:['館員書書說：「有一本繪本，不見了！」','大家輕輕地、小小聲地，一排一排找。','原來它躺在故事角的軟墊上，有人看完忘了放回去。','繪本回到書架上，書書小小聲地說：謝謝你。'],
 42:['河馬醫生波波說：「請張開嘴巴，讓我看看那顆牙齒。」','你深呼吸，慢慢張開嘴巴，一點都不怕。','波波說：這是要換新牙了，舊牙齒會自己掉下來。','回家的路上，搖搖的牙齒掉了，新牙齒要長出來囉！'],
 43:['保育員阿森說：「小貓熊不見了，大家幫忙找找看！」','你看著地圖，帶大家一區一區走。','找到了，小貓熊在最高的樹枝上睡午覺。','小貓熊醒來，對著小導遊揮揮手。'],
 44:['孔雀館長羽羽說：「展覽快開始了，還有一幅畫沒有掛好！」','變色龍變變變成了牆壁的顏色，躲在畫後面幫忙扶。','畫掛好了，正好掛在你的畫旁邊。','展覽開幕囉！大家一起看你的畫，拍拍手。']};
const ST27=G.ST27=G.ST27||{};ST27.NEW=NEW27;
const ENDCH27=[29,34,39,44];   // 季末（第 30、35、40、45 章）：結局頁放在大結局畫面前
// 說話的朋友（頭像）和畫面上站的朋友
const SPK27={'機器人嘀嘀':'robot','嘀嘀':'robot','月球車阿圓':'rover','飛鼠咻咻':'flyingsquirrel','穿山甲捲捲':'pangolin','企鵝':'penguin','咚咚':'dongdong','文具店的石虎姊姊':'leopardcat',
 '兔兔':'bunny','樹懶慢慢':'sloth','慢慢':'sloth','瓢蟲點點':'ladybug','台灣黑熊':'blackbear','站務員嚕嚕':'pigeon41','館員書書':'owl42','河馬醫生波波':'hippo43','波波':'hippo43','保育員阿森':'keeper44','孔雀館長羽羽':'peacock45'};
const FR27={25:'robot',26:'rover',27:'flyingsquirrel',28:'pangolin',29:'penguin',30:'dongdong',31:'leopardcat',32:'',33:'bunny',34:'dongdong',35:'sloth',36:'ladybug',37:'blackbear',38:'robot',39:'sloth',
 40:'pigeon41',41:'owl42',42:'hippo43',43:'keeper44',44:'peacock45'};
const FRX={'44:1':'chameleon45','44:2':'chameleon45','29:3':'polarbear','37:3':'salmon','36:2':'ladybug'};
// 每段一個小道具（遊戲答案卡的圖；沒有圖就不放）
const PROP27={25:['🔩','🧰','💡','🚀'],26:['🕳️','💪','🐾','🌕'],27:['🔭','🔭','🌠','⭐'],28:['🦴','🦴','🦕','🏛️'],29:['💌','🚢','🧊','❄️'],30:['🪙','🪙','🪙','💰'],
 31:['🖍️','🖍️','✏️','📝'],32:['🥣','🥢','🍎','🍚'],33:['🍓','🍓','🍓','🎂'],34:['🪙','🧣','🪙','🧣'],35:['🌸','🌳','🦋','🌸'],36:['🐞','🤫','🦋','🦋'],37:['🗑️','🧤','💧','🐟'],
 38:['🌀','🔦','📖','☀️'],39:['⛺','⛺','🔥','⭐'],40:['🚇','🗺️','🚇','👋'],41:['📚','🤫','📖','📚'],42:['🦷','😮','🦷','🦷'],43:['🐾','🗺️','🌳','👋'],44:['🖼️','🖼️','🖼️','👏']};
const ALIAS={pigeon41:'pigeon',owl42:'owl',keeper44:'blackbear',hippo43:'',peacock45:'',chameleon45:''};
// 圓潤全身：G25BODY → 這裡畫的 → 別名的 G25BODY → ROUND26 → 遊戲原本的頭（只有頭，不是方塊身體）
function bodyOf(k){if(!k)return '';
 if(MINE[k]){const s=ROUND27(k,'stand');if(s)return s}
 try{const GB=G.G25BODY&&G.G25BODY[k];if(typeof GB==='function'){const s=GB('stand');if(s&&/<svg/.test(s))return s}}catch(e){}
 const a=ALIAS[k];if(a){try{const GB=G.G25BODY&&G.G25BODY[a];if(typeof GB==='function'){const s=GB('stand');if(s&&/<svg/.test(s))return s}}catch(e){}}
 try{if(G.ROUND26&&G.ROUND26.has&&G.ROUND26.has(k))return G.ROUND26(k,'down')}catch(e){}
 if(EXTRA[k]){try{return `<svg viewBox="0 0 100 100" aria-hidden="true" overflow="visible">${EYES(EXTRA[k]('stand'))}</svg>`}catch(e){return ''}}
 try{return animal(k)}catch(e){return ''}}
const hasArt=e=>{try{return !!e&&!!ICONART[e]}catch(_){return false}};
function scene27(c,j,P){const base=P?((P[1]&&P[1].scene)?P[1]:P.find(p=>p&&p.scene)):null;const sc=base&&base.scene?base.scene.cloneNode(true):null;if(!sc)return null;
 const a=sc.querySelector('.actors');if(!a)return sc;
 let h='';try{h=princess(S.look)}catch(e){}
 const fk=FRX[c+':'+j]!=null?FRX[c+':'+j]:FR27[c];const fb=bodyOf(fk);
 a.innerHTML=h+(fb?`<span class="bob st27fr">${fb}</span>`:'');
 sc.querySelectorAll(':scope>.st19comp,:scope>.st27prop').forEach(x=>x.remove());
 const e=(PROP27[c]||[])[j];if(hasArt(e)){const p=document.createElement('span');p.className='st27prop';p.setAttribute('aria-hidden','true');p.innerHTML=ICONART[e];sc.appendChild(p)}
 return sc}
function fixPages(c,list,P){const T=NEW27[c];if(!T||!list)return list;
 list.forEach(p=>{if(!p||typeof p.t!=='string')return;const j=T.indexOf(p.t);if(j<0||p.__s27)return;try{const s=scene27(c,j,P);if(s){p.scene=s;p.__s27=1}}catch(e){console.log('st27 scene',e)}});return list}
// 王子版：主角就是王子，第 26 章第一段改成嘀嘀說（另錄一句 ST27_26_s1b）
const BOY=()=>{try{return !!ISBOY}catch(e){return G.HERO==='prince'}};
const C26=[NEW27[25][0],'機器人嘀嘀說：「火箭的倒數按鈕旁邊，少了一塊小零件！」'];
const syncHero=()=>{try{NEW27[25][0]=C26[BOY()?1:0]}catch(e){}};
const PASS27={c:-1};
function hook(){const ST26=G.ST26;if(!ST26||ST26.__s27)return false;ST26.__s27=1;
 Object.assign(ST26.NEW||(ST26.NEW={}),NEW27);
 const _plan=ST26.plan,_list=ST26.list,_av=ST26.avatar;
 ST26.plan=function(r,P){syncHero();const q=_plan?_plan.apply(this,arguments):r;try{if(q&&NEW27[q.c])(q.segs||[]).forEach(s=>fixPages(q.c,s.pages,P))}catch(e){console.log('st27 plan',e)}return q};
 ST26.list=function(mode,c,K,pl,P,arg){syncHero();
  if(mode==='st27end'){const T=NEW27[c];if(!T)return null;const e={i:'st27',t:T[3],say:[T[3]],scene:null,scroll:null,names:null,part:'end27'};fixPages(c,[e],P);
   return {list:[e],endLabel:'看大結局',onEnd:()=>{PASS27.c=c;go('chend')}}}
  const o=_list?_list.apply(this,arguments):null;try{if(o&&o.list&&NEW27[c])fixPages(c,o.list,P)}catch(e){console.log('st27 list',e)}return o};
 ST26.avatar=function(t){t=String(t||'');const m=/^([^，。！？：「」]{1,9}?)說：/.exec(t);const k=m&&SPK27[m[1]];
  if(k){try{if(typeof AN!=='undefined'&&Object.prototype.hasOwnProperty.call(AN,k))return {h:animal(k),n:m[1]}}catch(e){}}
  return _av?_av.apply(this,arguments):null};
 return true}
if(!hook())setTimeout(hook,0);
// 第 30、35、40、45 章：大結局前先播這章的結局頁
const ON=()=>{try{return !V2.st19off}catch(e){return true}};
setTimeout(()=>{try{const _show=show;show=function(name,arg){
 try{if(name==='chend'&&ENDCH27.includes(S.ch)&&ON()&&!S.pmode&&!(G.TH93&&TH93.TH&&TH93.TH.big)){if(PASS27.c===S.ch){PASS27.c=-1}else return _show.call(this,'story19',{mode:'st27end',c:S.ch})}}catch(e){console.log('st27 end',e)}
 return _show.apply(this,arguments)}}catch(e){console.log('st27 show',e)}},0);
const css=document.createElement('style');css.textContent=`.scene .actors>.st27fr{height:76%;align-self:flex-end;display:inline-flex;align-items:flex-end}.scene .actors>.st27fr>svg{height:100%;width:auto}
.st19stage .scene>.st27prop{position:absolute;right:4%;top:6%;width:min(19%,24cqh);aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.9);box-shadow:0 4px 14px rgba(90,60,140,.18);display:flex;align-items:center;justify-content:center;padding:2.4%}
.st19stage .scene>.st27prop>svg{width:100%;height:100%}
@media (prefers-reduced-motion:reduce){.scene .actors>.st27fr{animation:none!important}}.lite .scene .actors>.st27fr{animation:none!important}`;document.head.appendChild(css);
}catch(e){console.log('n27f_story',e)}}).toString()+')()')})();
