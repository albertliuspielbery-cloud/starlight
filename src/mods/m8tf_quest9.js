/* ================= 2.4 第九季第 10 關大冒險關（m8tf_quest9.js）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 題型 quest9:<章>（51～55）：一題就是一整關，5 步，每步一個動手動作（拖、轉地球、點），一定開心結束。
 *   51 坐熱氣球追著太陽：熱氣球升空 → 轉地球讓台灣變白天 → 再變晚上 → 另一邊是白天還是晚上 → 不直接看太陽。
 *   52 把熱氣球開回台灣：飛過最大的太平洋 → 飛到亞洲 → 降落在台灣島 → 台灣旁邊的大海是哪一個。
 *   53 跟著小水滴：山頂 → 小溪 → 大河 → 大海（湖是陸地上的一大片水，順路看一看）→ 爬山跟緊大人。
 *   54 把迷路的動物一隻一隻送回家：沙漠、草原、雨林、冰原 → 天氣熱要多喝水、戴帽子、躲陰涼。
 *   55 跟著大樹走過四季：把月份卡放到大樹的月曆上（春 3 月、夏 6 月、秋 9 月、冬 12 月）→ 溫泉很燙要大人試過。
 * 完成時呼叫 right()，接原本第 10 關流程（過關、章節獎品、破關小劇場；第 55 章接季完結）。沒有輸、不扣分、不計時：錯了彈回＋說明，第二次錯發光。
 * 地圖、地球、動物、熱氣球用 m8te_learn9.js 的 window.__s9t；ART9 的場景（window.BG51）、角色（window.CH51）有就用，沒有用簡單版。
 * 台詞：lines/s9_quest.tsv（S9Q_，由 dev/mk_s9l.js 產生）。不進錯題本。角色只上下輕彈，不放大縮小。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof BUILD==='undefined'||!window.__s9t){console.log('m8tf: 沒有 m8te');return}
const X=window.__s9t;const {A9,anArt,ANN,mapSVG,mapPick,mapXY,mkGlobe,drag9,star,uid,lg,rg,hl,SV,art9,mCard}=X;
const Q=/*Q9*/{
 fin_hd:'大冒險完成！',glow:'我幫你，看發光的地方！',
 q51_1:'坐上星光熱氣球！把熱氣球往上拖，飛到雲上面！',q51_1a:'飛好高喔！從這裡可以看到整顆地球。',
 q51_2:'地球像一顆球，自己會轉。把台灣轉到太陽照得到的那一邊！',q51_2a:'台灣變白天了！',q51_2w:'要轉到太陽照得到、亮亮的那一邊。',
 q51_3:'再轉一轉，讓台灣轉到晚上！',q51_3a:'台灣變晚上了！太陽沒有下山，是地球轉過去了。',q51_3w:'要轉到太陽照不到、暗暗的那一邊。',
 q51_4:'台灣是晚上的時候，地球另一邊的小朋友呢？',q51_4o1:'是白天，起床了',q51_4o2:'也是晚上',q51_4a:'對！另一邊轉到了太陽那邊，是白天。',q51_4w:'地球一半亮、一半暗，另一邊轉到太陽那邊了。',
 q51_5:'太陽好亮！怎麼保護眼睛？',q51_5o1:'不直接看太陽',q51_5o2:'一直看著太陽',q51_5a:'對！不可以直接用眼睛看太陽。',q51_5w:'太陽太亮了，直接看會傷到眼睛。',
 q51_fin:'你知道為什麼有白天和晚上了！地球轉一圈，就是一天！',
 q52_1:'熱氣球在美洲上空。要回台灣，先飛過最大的海！把熱氣球拖到太平洋。',q52_1a:'飛過太平洋了！太平洋好大好大。',q52_1w:'太平洋是最大的海，在地圖的中間。',
 q52_2:'快到了！把熱氣球拖到亞洲。',q52_2a:'到亞洲了！亞洲是最大的洲。',q52_2w:'亞洲是最大的一塊陸地。',
 q52_3:'找到我們的家！降落在台灣島。',q52_3a:'降落在台灣了！台灣是一座島。',q52_3w:'台灣是一座小小的島，旁邊有一顆小星星。',
 q52_4:'台灣旁邊的大海，是哪一個？',q52_4o1:'太平洋',q52_4o2:'大西洋',q52_4a:'對！台灣旁邊就是最大的太平洋。',q52_4w:'大西洋離台灣好遠喔。',
 q52_fin:'熱氣球飛回台灣了！你會看世界地圖了！',
 q53_1:'小水滴滴滴在山頂上。山上的雨水和雪水，會往下流。把滴滴拖到小溪！',q53_1a:'滴滴流進小溪了！',
 q53_2:'小溪合在一起，變成大河。把滴滴拖到大河！',q53_2a:'嘩啦啦，流進大河了！',
 q53_3:'經過一個大湖！湖是陸地上的一大片水。把滴滴拖到湖裡看一看。',q53_3a:'湖好平靜！',
 q53_4:'最後，河流流進哪裡呢？把滴滴拖過去！',q53_4a:'流進大海了！小水滴的旅行完成了。',q53_w:'水會往低的地方流，找找下一站。',
 q53_5:'下山的時候，怎麼走才安全？',q53_5o1:'走步道，跟緊大人',q53_5o2:'自己跑到前面',q53_5a:'對！走步道、跟緊大人、不脫隊。',q53_5w:'自己跑走會迷路，要跟緊大人。',
 q53_fin:'你跟著小水滴，從高山流到大海了！',
 q54_1:'熱氣球飛過四個地方，有動物迷路了！把牠送回家。',q54_a:'送到家了！',q54_w:'這裡不是牠的家喔，想一想牠喜歡什麼地方。',
 q54_5:'沙漠好熱喔！天氣很熱的時候要怎麼做？',q54_5o1:'多喝水、戴帽子、躲陰涼',q54_5o2:'在大太陽下跑來跑去',q54_5a:'對！多喝水、戴帽子、躲到陰涼的地方。',q54_5w:'大太陽下跑來跑去，會熱到不舒服。',
 q54_fin:'迷路的動物都回家了！你是地球探險家！',
 q55_1:'春天來了！哪一個月是春天？把月份卡放到大樹的月曆上。',q55_1a:'大樹發芽了！',
 q55_2:'夏天來了！哪一個月是夏天？',q55_2a:'大樹長滿綠綠的葉子！',
 q55_3:'秋天來了！哪一個月是秋天？',q55_3a:'葉子變紅了！',
 q55_4:'冬天來了！哪一個月是冬天？',q55_4a:'葉子掉下來，大樹要休息了。',q55_w:'看看月份，想一想是哪一個季節。',
 q55_5:'大樹旁邊有溫泉，冒著熱氣！要怎麼做？',q55_5o1:'等大人試過，才可以碰',q55_5o2:'馬上跳進去',q55_5a:'對！溫泉和熱水很燙，要大人試過才可以碰。',q55_5w:'溫泉很燙，會燙傷喔！',
 q55_fin:'一年有春夏秋冬十二個月，大樹走完一年了！'
}/*/Q9*/;
const PS=(t)=>{try{return petSay(t,[t])}catch(e){}};
// 字幕框用的短句（念的還是整句；這些短句是整句的一部分，不另外錄音）
// 12-01：手機上字幕框窄，一律 12 字內（iPhone 最多兩三行，不會把下面的進度點、場景卡擠掉）
const CAP={q51_4:'另一邊的小朋友呢？',q54_1:'把迷路的動物送回家！',q55_5:'溫泉冒著熱氣！要怎麼做？',q53_1:'把滴滴拖到小溪！',q52_1:'把熱氣球拖到太平洋。',
 q51_1:'把熱氣球往上拖！',q51_2:'把台灣轉到太陽那一邊！',q51_3:'讓台灣轉到晚上！',q51_3a:'是地球轉過去了。',q51_4a:'另一邊是白天。',q51_5a:'不可以直接看太陽。',
 q52_1a:'太平洋好大好大。',q52_2:'把熱氣球拖到亞洲。',q52_2a:'亞洲是最大的洲。',q52_3:'降落在台灣島。',q52_3a:'台灣是一座島。',q52_4:'台灣旁邊是哪個大海？',q52_4a:'台灣旁邊就是太平洋。',
 q53_4:'把滴滴拖到最後一站！',q53_4a:'流進大海了！',q53_5:'下山怎麼走才安全？',q53_5a:'走步道、跟緊大人。',q53_fin:'從高山流到大海了！',
 q54_5a:'多喝水、戴帽子、躲陰涼。',
 q55_1:'哪一個月是春天？',q55_2:'哪一個月是夏天？',q55_3:'哪一個月是秋天？',q55_4:'哪一個月是冬天？',q55_4a:'大樹要休息了。',q55_5a:'要大人試過才可以碰。',q55_fin:'大樹走完一年了！'};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const okSfx=()=>{try{sfx('ding22')}catch(e){}};
const heroS=()=>{try{return princess(S.look)}catch(e){return ''}};
const petS=()=>{try{return myPet()}catch(e){return ''}};
// ART9 的背景有就用（BG51[k](W,H)），沒有用漸層
const bgArt=(k,fb)=>{try{const B=window.BG51;if(B&&typeof B[k]==='function'){const s=B[k](800,500);if(s&&s.length>40)return /<svg/.test(s)?s:`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">${s}</svg>`}}catch(e){}return fb};
const skyBG=()=>bgArt('sky51',`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="q9s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC8FF"/><stop offset=".7" stop-color="#FFD8E8"/><stop offset="1" stop-color="#FFE9C8"/></linearGradient></defs><rect width="800" height="500" fill="url(#q9s)"/>${[[120,120],[560,90],[380,260],[680,300]].map(([x,y])=>`<g fill="#fff" opacity=".85"><circle cx="${x}" cy="${y}" r="26"/><circle cx="${x+30}" cy="${y-10}" r="30"/><circle cx="${x+60}" cy="${y}" r="24"/><rect x="${x-20}" y="${y}" width="100" height="22" rx="11"/></g>`).join('')}</svg>`);
const riverBG=()=>bgArt('river53',`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="q9r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEFFF"/><stop offset="1" stop-color="#E8F8E0"/></linearGradient></defs><rect width="800" height="500" fill="url(#q9r)"/><path d="M0 330 L170 60 L330 300 L460 180 L620 340 L800 260 V500 H0Z" fill="#9ED27A"/><path d="M170 60 L140 110 L160 104 L172 118 L186 104 L204 112Z" fill="#fff"/></svg>`);
/* 第九季場景當卡片背景（ART9 的 BG51 有才畫，加一層淡淡的紗讓題目看得清楚；沒有就維持原本漸層） */
const scBG=(k,v,dark)=>{const s=bgArt(k,'');return s?`<div class="q9bgimg${dark?' dk':''}" style="--vl:${v||.32}">${s}</div>`:''};
/* 大樹四季（ART9 的 tree55 有就用） */
const treeS=s=>{const c={spring:['#B8F0A0','#FFB0D0'],summer:['#5DB85A','#3E9A48'],autumn:['#FF9A4A','#E8603A'],winter:['#C8D0DC','#C8D0DC']}[s];
 return art9('tree55'+s,()=>{const g=uid();return SV('0 0 200 200',`<defs>${lg(g,c[0],c[1])}</defs><rect x="88" y="110" width="24" height="80" rx="8" fill="#A8744A"/><path d="M100 140 L70 116 M100 128 L132 104" stroke="#A8744A" stroke-width="8" stroke-linecap="round"/>
  ${s==='winter'?`<path d="M100 120 L80 70 M100 110 L124 64 M90 92 L70 84 M114 86 L134 80" stroke="#A8744A" stroke-width="6" stroke-linecap="round"/>${[60,90,130,150].map(x=>`<circle cx="${x}" cy="${180+(x%3)*4}" r="5" fill="#FF9A4A"/>`).join('')}`:`<circle cx="100" cy="80" r="62" fill="url(#${g})"/><circle cx="64" cy="100" r="32" fill="url(#${g})"/><circle cx="136" cy="100" r="32" fill="url(#${g})"/>${s==='spring'?[[70,60],[120,50],[140,96],[90,104],[60,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#FF9FC8"/>`).join(''):''}${hl(76,50,8,16)}`}`)})};
/* 小水滴（ART9 的 drop53 有就用） */
const dropS=()=>art9('drop53',()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#BFEBFF','#4FB0F0')}</defs><path d="M50 8 Q78 46 78 64 A28 28 0 0 1 22 64 Q22 46 50 8Z" fill="url(#${g})"/><circle cx="41" cy="60" r="3.4" fill="#3A2A3A"/><circle cx="59" cy="60" r="3.4" fill="#3A2A3A"/><circle cx="42" cy="59" r="1.2" fill="#fff"/><circle cx="60" cy="59" r="1.2" fill="#fff"/><path d="M45 70 Q50 74 55 70" stroke="#2A6A9A" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="68" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/><ellipse cx="64" cy="68" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/>${hl(38,40,4,9)}`)});
/* ---------- 步驟（kind：up 往上拖／globe 轉地球／map 地圖拖熱氣球／spots 拖到對的地方／opt 選一個／tree 月份卡） ---------- */
const QS={
 51:{fin:'q51_fin',steps:[{k:'up',t:'q51_1',a:'q51_1a'},{k:'globe',want:'day',t:'q51_2',a:'q51_2a',w:'q51_2w'},{k:'globe',want:'night',t:'q51_3',a:'q51_3a',w:'q51_3w'},
  {k:'opt',t:'q51_4',o:[['sun','q51_4o1',1],['moon','q51_4o2',0]],a:'q51_4a',w:'q51_4w'},{k:'opt',t:'q51_5',o:[['hat','q51_5o1',1],['sunEye','q51_5o2',0]],a:'q51_5a',w:'q51_5w'}]},
 52:{fin:'q52_fin',steps:[{k:'map',to:'pa',t:'q52_1',a:'q52_1a',w:'q52_1w'},{k:'map',to:'as',t:'q52_2',a:'q52_2a',w:'q52_2w'},{k:'map',to:'tw',t:'q52_3',a:'q52_3a',w:'q52_3w'},
  {k:'opt',t:'q52_4',o:[['sea','q52_4o1',1],['sea2','q52_4o2',0]],a:'q52_4a',w:'q52_4w'}]},
 53:{fin:'q53_fin',steps:[{k:'drop',to:'stream',t:'q53_1',a:'q53_1a'},{k:'drop',to:'river',t:'q53_2',a:'q53_2a'},{k:'drop',to:'lake',t:'q53_3',a:'q53_3a'},{k:'drop',to:'sea',t:'q53_4',a:'q53_4a'},
  {k:'opt',t:'q53_5',o:[['walk','q53_5o1',1],['run','q53_5o2',0]],a:'q53_5a',w:'q53_5w'}]},
 54:{fin:'q54_fin',steps:[{k:'home',an:'camel',z:'desert'},{k:'home',an:'giraffe',z:'grass'},{k:'home',an:'sloth',z:'rain'},{k:'home',an:'polarbear',z:'ice'},
  {k:'opt',t:'q54_5',o:[['water','q54_5o1',1],['runSun','q54_5o2',0]],a:'q54_5a',w:'q54_5w'}]},
 55:{fin:'q55_fin',steps:[{k:'tree',s:'spring',m:[3,10],t:'q55_1',a:'q55_1a'},{k:'tree',s:'summer',m:[7,1],t:'q55_2',a:'q55_2a'},{k:'tree',s:'autumn',m:[10,5],t:'q55_3',a:'q55_3a'},{k:'tree',s:'winter',m:[12,8],t:'q55_4',a:'q55_4a'},
  {k:'opt',t:'q55_5',o:[['adult','q55_5o1',1],['jump','q55_5o2',0]],a:'q55_5a',w:'q55_5w'}]}};
// 選項的小圖
const OPIC={sun:()=>A9.sun(),moon:()=>A9.moon(),sea:()=>A9.pin.sea(),sea2:()=>A9.spot('sea'),hat:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#FFE68A','#F2B544')}</defs><ellipse cx="50" cy="64" rx="44" ry="12" fill="url(#${g})"/><path d="M26 62 Q28 30 50 30 Q72 30 74 62Z" fill="url(#${g})"/><rect x="27" y="52" width="46" height="8" fill="#FF8FB8"/>${hl(40,40,4,8)}`)},
 sunEye:()=>{const g=uid();return SV('0 0 100 100',`<circle cx="70" cy="30" r="20" fill="#FFD24D"/><path d="M14 66 Q34 46 54 66 Q34 86 14 66Z" fill="#fff"/><circle cx="34" cy="66" r="9" fill="#5A3A2A"/><path d="M54 40 L64 34 M58 52 L70 50" stroke="#FF6F7F" stroke-width="4" stroke-linecap="round"/>`)},
 walk:()=>A9.spot('snow'),run:()=>{return SV('0 0 100 100',`<rect x="4" y="4" width="92" height="92" rx="18" fill="#FFE8E8"/><path d="M30 80 L50 30 L70 80Z" fill="#9ED27A"/><path d="M62 40 l12 -6 M64 50 l14 0" stroke="#FF6F7F" stroke-width="5" stroke-linecap="round"/>`)},
 water:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#BFEBFF','#6FC0F5')}</defs><rect x="34" y="20" width="32" height="70" rx="10" fill="url(#${g})"/><rect x="38" y="12" width="24" height="12" rx="4" fill="#FF8FB8"/>${hl(42,40,3,10)}`)},
 runSun:()=>SV('0 0 100 100',`<rect x="4" y="4" width="92" height="92" rx="18" fill="#FFF0D8"/><circle cx="70" cy="28" r="16" fill="#FFB33A"/><path d="M20 80 Q40 60 60 80" stroke="#FF6F7F" stroke-width="5" fill="none"/>`),
 adult:()=>{const mp=window.BP34&&BP34.pool&&BP34.pool();if(mp)return SV('0 0 100 100',mp);const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#FFD9C8','#FFB89A')}</defs><ellipse cx="50" cy="70" rx="40" ry="18" fill="#9ED9F5"/><path d="M30 46 q4 -10 0 -20 M50 44 q4 -10 0 -20 M70 46 q4 -10 0 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 62 L78 44" stroke="url(#${g})" stroke-width="10" stroke-linecap="round"/>`)},
 jump:()=>SV('0 0 100 100',`<rect x="4" y="4" width="92" height="92" rx="18" fill="#FFE8E8"/><ellipse cx="50" cy="72" rx="36" ry="14" fill="#9ED9F5"/><path d="M30 50 q4 -10 0 -20 M70 50 q4 -10 0 -20" stroke="#FF8A8A" stroke-width="4" fill="none" stroke-linecap="round"/>`)};
BUILD.quest9=function(play,sp,arg){const ch=QS[arg]?+arg:51;const QQ=QS[ch];S.ans=null;S.revKey=null;S.__auto=null;
 let i=0,alive=true,busy=false,fast=false;
 play.innerHTML=`<div class="q9wrap"><div class="q9dots">${QQ.steps.map(()=>'<i></i>').join('')}</div><div class="q9main"></div></div>`;
 const main=$('.q9main',play),dots=$$('.q9dots i',play);
 const L=k=>Q[k]||k;
 // 字幕框只放一句短短的「要做的事」（12 字內，iPad 一行、iPhone 兩三行放得下），念的是整句
 const short=t=>{if(CAP[t])return CAP[t];const a=String(L(t)).replace(/([。！？])/g,'$1\u0001').split('\u0001').filter(Boolean);let o='';for(let k=a.length-1;k>=0;k--){if(o&&(a[k]+o).length>12)break;o=a[k]+o}return o||L(t)};
 const prompt=(t)=>{setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${short(t)}`,[L(t)],!fast)};
 const succ=async(el,after)=>{if(busy)return;busy=true;okSfx();if(el)el.classList.add('s9ok');try{if(!RM()&&el)burstEl(el,6)}catch(e){}dots[i]&&dots[i].classList.add('on');
  if(after){setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${short(after)}`,[],false);const wt=ms=>new Promise(r=>setTimeout(r,ms));await Promise.race([Promise.all([Promise.resolve(say([L(after)])).catch(()=>{}),wt(fast?40:1800)]),wt(fast?40:4200)])}
  await new Promise(r=>setTimeout(r,fast?20:300));if(!alive||!play.isConnected)return;i++;busy=false;if(i<QQ.steps.length)run();else fin()};
 const miss=(el,w)=>{try{wrong(el)}catch(e){}};
 function run(){const s=QQ.steps[i];S.miss=0;dots.forEach((d,j)=>{d.classList.toggle('on',j<i);d.classList.toggle('now',j===i)});main.innerHTML='';S.__step=null;
  const t=s.t||(s.k==='home'?'q54_1':'');prompt(t);
  ({up:stUp,globe:stGlobe,map:stMap,drop:stDrop,home:stHome,opt:stOpt,tree:stTree})[s.k](s);fit()}
 // 場景卡照可用的空間縮放（字幕框長高也不會壓到）
 function fit(){try{const sc=main.querySelector('.q9sc');if(!sc)return;const r=main.getBoundingClientRect();const aw=r.width-4;/* 12-01：高度用答題區真正的高度（以前用到螢幕底，卡片太高會往上蓋住字幕框第二行和進度點） */const ah=r.height>=160?r.height-4:Math.max(160,innerHeight-r.top-12);const port=innerWidth<innerHeight;const k=port?1.05:1.6;let w=Math.min(aw,ah*k,port?9999:880);sc.style.width=Math.floor(w)+'px';sc.style.height=Math.floor(Math.min(ah,w/k))+'px';sc.style.aspectRatio='auto'}catch(e){}}
 const onRz=()=>{if(!play.isConnected){removeEventListener('resize',onRz);return}fit()};addEventListener('resize',onRz);
 // 1. 熱氣球往上拖
 function stUp(s){main.innerHTML=`<div class="q9sc q9up">${skyBG()}<div class="q9cloud" aria-label="雲上面">${A9.pin.cloud()}</div><div class="q9bl">${A9.balloon(true)}</div></div>`;const bl=$('.q9bl',main),cl=$('.q9cloud',main);
  drag9(bl,{targets:()=>[cl],onDrop:()=>{bl.style.top='4%';succ(bl,s.a)},onTap:()=>{bl.style.top='4%';succ(bl,s.a)}});
  S.hint=m=>{if(m>=2){PS(Q.glow);glow(cl)}};S.__step=()=>{bl.style.top='4%';succ(bl,s.a)}}
 // 2. 轉地球
 function stGlobe(s){main.innerHTML=`<div class="q9sc q9gl">${scBG('sky51night',.42,1)}<div class="q9sun">${A9.sun()}</div><div class="q9gw"></div></div>`;const gw=$('.q9gw',main);let lj=0;
  const l0=s.want==='day'?121-45:121+45;lj=l0;let done=false;
  const G=mkGlobe(gw,{lon:l0,onEnd:mv=>{if(!mv||done)return;const [x,,z]=G.xyz(121,23.7);const dl=Math.abs(((G.lon()-lj)%360+540)%360-180);lj=G.lon();if(z<.08)return;const zn=x<-.12?'day':x>.12?'night':'mid';
   if(zn===s.want){done=true;succ(gw,s.a);return}if(zn==='mid'||dl<25)return;miss(gw)}});
  G.mark('tw',121,23.7,`<circle r="15" fill="none" stroke="#FFE27A" stroke-width="3" stroke-dasharray="5 4"/>`);
  S.hint=m=>{if(m===1)PS(L(s.w));else{PS(Q.glow);glow(s.want==='day'?$('.q9sun',main):gw)}};
  S.__step=async()=>{await G.spinTo(s.want==='day'?121+45:121-45,fast?0:500);done=true;succ(gw,s.a)}}
 // 3. 地圖：把熱氣球拖到目標
 function stMap(s){main.innerHTML=`<div class="q9sc q9map">${scBG('map52',.5)}<div class="q9mw">${mapSVG({})}</div><div class="q9bl sm">${A9.balloon(true)}</div></div>`;const mw=$('.q9mw',main),svg=$('svg',mw),bl=$('.q9bl',main);
  const ok=k=>k===s.to||(s.to==='as'&&k==='tw');
  const tryAt=(x,y)=>{const k=mapPick(svg,x,y,Math.max(22,svg.getBoundingClientRect().width*.04));if(ok(k))succ(mw,s.a);else miss(mw)};
  drag9(bl,{hit:(x,y)=>{const r=svg.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?svg:null},onDrop:(t,x,y)=>tryAt(x,y),onTap:()=>PS(L(s.t))});
  svg.addEventListener('click',e=>tryAt(e.clientX,e.clientY));
  S.hint=m=>{if(m===1)PS(L(s.w));else{PS(Q.glow);try{const xy=mapXY(svg,s.to);const r=mw.getBoundingClientRect();const d=document.createElement('i');d.className='s9ring';d.style.left=(xy.x-r.left)+'px';d.style.top=(xy.y-r.top)+'px';mw.appendChild(d);setTimeout(()=>d.remove(),3600)}catch(e){}}};
  S.__step=()=>{const xy=mapXY(svg,s.to);tryAt(xy.x,xy.y)}}
 // 4. 小水滴：拖到下一站
 const DROPS=[['peak','山頂',16,14],['stream','小溪',34,44],['river','大河',58,62],['lake','湖',30,80],['sea','大海',84,84]];
 function stDrop(s){const at=['peak','stream','river','lake'][i]||'peak';const shown=DROPS.filter(d=>d[0]!=='peak');
  main.innerHTML=`<div class="q9sc q9riv">${riverBG()}<svg class="q9path" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M16 16 Q24 34 34 44 Q48 54 58 62 Q72 72 84 84" stroke="#6FC0F5" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/></svg>
   ${shown.map(([k,n,x,y])=>`<button class="q9spot" data-k="${k}" style="left:${x}%;top:${y}%" aria-label="${n}">${art9(k,()=>A9.spot(k==='sea'?'sea':'lake'))}<b>${n}</b></button>`).join('')}
   <div class="q9drop" style="left:${(DROPS.find(d=>d[0]===at)||DROPS[0])[2]}%;top:${(DROPS.find(d=>d[0]===at)||DROPS[0])[3]}%">${dropS()}</div></div>`;
  const dr=$('.q9drop',main),spots=$$('.q9spot',main);
  const go2=sp=>{if(sp.dataset.k===s.to){dr.style.left=sp.style.left;dr.style.top=sp.style.top;succ(sp,s.a)}else{miss(sp)}};
  drag9(dr,{targets:()=>spots,onDrop:go2,onTap:()=>PS(L(s.t))});spots.forEach(b=>b.onclick=()=>go2(b));
  S.hint=m=>{if(m===1)PS(Q.q53_w);else{PS(Q.glow);glow(spots.find(b=>b.dataset.k===s.to))}};S.__step=()=>go2(spots.find(b=>b.dataset.k===s.to))}
 // 5. 送動物回家（一隻一隻）
 function stHome(s){const zs=['desert','grass','rain','ice'];main.innerHTML=`<div class="q9sc q9home">${scBG('biome54',.3)}<div class="q9zs">${zs.map(z=>`<button class="q9z" data-z="${z}" aria-label="${X.T['HZ_'+z]}">${A9.hab(z)}<b>${X.T['HZ_'+z]}</b></button>`).join('')}</div><div class="q9an">${anArt(s.an)}</div></div>`;
  const an=$('.q9an',main),zz=$$('.q9z',main);
  const put=z=>{if(z.dataset.z===s.z){z.appendChild(an);an.classList.add('in');succ(z,'q54_a')}else{miss(z);try{say([Q.q54_w])}catch(e){}}};
  drag9(an,{targets:()=>zz,onDrop:put,onTap:()=>{try{say([ANN[s.an]])}catch(e){}}});zz.forEach(z=>z.onclick=()=>put(z));
  S.hint=m=>{if(m===1)PS(X.T['HH_'+s.z]);else{PS(Q.glow);glow(zz.find(z=>z.dataset.z===s.z))}};S.__step=()=>put(zz.find(z=>z.dataset.z===s.z))}
 // 6. 選一個
 function stOpt(s){main.innerHTML=`<div class="q9sc q9opt">${scBG(({51:'sky51',52:'map52sea',53:'river53out',54:'desert54',55:'volcano55onsen'})[ch]||'sky51',.4)}<div class="q9hero">${heroS()}</div><div class="q9opts">${s.o.map((o,k)=>`<button class="q8opt q9o" data-k="${k}"><span class="q9oi">${(OPIC[o[0]]||A9.sun)()}</span><span>${L(o[1])}</span></button>`).join('')}</div></div>`;
  const bs=$$('.q9o',main);bs.forEach(b=>b.onclick=()=>{if(busy||S.lock)return;const o=s.o[+b.dataset.k];if(!o[2]){miss(b);return}succ(b,s.a)});
  S.hint=m=>{if(m===1)PS(L(s.w));else{PS(Q.glow);glow(bs[s.o.findIndex(o=>o[2])])}};S.__step=()=>bs[s.o.findIndex(o=>o[2])].click()}
 // 7. 大樹和月份卡
 function stTree(s){const prev=['winter','spring','summer','autumn'][['spring','summer','autumn','winter'].indexOf(s.s)];
  main.innerHTML=`<div class="q9sc q9tree">${scBG('volcano55out',.36)}<div class="q9tr">${treeS(i===0?'winter':prev)}<button class="q9cal" aria-label="月曆"><span>${A9.season(s.s,1)}</span><b>${X.T['SN_'+s.s]}</b></button></div><div class="q9mons">${s.m.slice().sort(()=>Math.random()-.5).map(m=>`<button class="q9m" data-m="${m}" aria-label="${m}月">${mCard(m,false)}</button>`).join('')}</div></div>`;
  const cal=$('.q9cal',main),ms=$$('.q9m',main);
  const put=b=>{if(X.SEA(+b.dataset.m)===s.s){cal.appendChild(b);b.classList.add('in');$('.q9tr',main).firstElementChild.outerHTML=treeS(s.s);succ(cal,s.a)}else{miss(b);try{say([X.T['MS_'+b.dataset.m]])}catch(e){}}};
  ms.forEach(b=>drag9(b,{targets:()=>[cal],onDrop:()=>put(b),onTap:()=>put(b)}));
  S.hint=m=>{if(m===1)PS(Q.q55_w);else{PS(Q.glow);glow(ms.find(b=>X.SEA(+b.dataset.m)===s.s))}};S.__step=()=>put(ms.find(b=>X.SEA(+b.dataset.m)===s.s))}
 function fin(){dots.forEach(d=>d.classList.add('on'));main.innerHTML=`<div class="q8fin q9fin"><div class="q9fh">${heroS()}</div><div class="q8fint"><b>${Q.fin_hd}</b><span>${L(QQ.fin)}</span></div><div class="q9fb">${A9.balloon(false)}</div></div>`;
  setPrompt(`<span class="qtag" style="--tagc:#FFE27A">大冒險</span>${short(QQ.fin)}`,[],false);try{if(!RM())confetti()}catch(e){}
  right($('.q9fin',main),[L(QQ.fin)],1200)}
 S.__auto=async()=>{fast=true;for(let g=0;g<30&&alive&&!S.lock&&play.isConnected&&i<QQ.steps.length;g++){while(busy)await new Promise(r=>setTimeout(r,30));if(i>=QQ.steps.length||S.lock)break;if(S.__step)await S.__step();await new Promise(r=>setTimeout(r,60))}};
 run()};
try{const _ra=revAdd;revAdd=function(){try{if(curType()==='quest9')return}catch(e){}return _ra.apply(this,arguments)}}catch(e){}
window.__quest9={QS,Q};
const st=document.createElement('style');st.id='m8tf-css';st.textContent=`
.q9wrap{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;height:100%;min-height:0}
.q9dots{display:flex;gap:8px}.q9dots i{width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,.4)}.q9dots i.on{background:#FFE27A;box-shadow:0 0 8px #FFE27A}.q9dots i.now{background:#fff}
.q9main{flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
.q9sc{position:relative;width:min(96vw,880px,calc((100vh - 250px)*1.6));aspect-ratio:1.6;border-radius:20px;overflow:hidden;box-shadow:0 4px 18px rgba(20,10,60,.35);background:#fff}
.q9sc>svg:first-child{position:absolute;inset:0;width:100%;height:100%}
.q9bgimg{position:absolute;inset:0;z-index:0;pointer-events:none}.q9bgimg>svg{position:absolute;inset:0;width:100%;height:100%;display:block}.q9bgimg::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,var(--vl,.32))}.q9bgimg.dk::after{background:rgba(30,26,90,var(--vl,.4))}
.q9gl>:not(.q9bgimg),.q9map>:not(.q9bgimg):not(.q9bl),.q9home>:not(.q9bgimg),.q9opt>:not(.q9bgimg),.q9tree>:not(.q9bgimg){position:relative;z-index:1}
.q9cloud{position:absolute;left:34%;right:34%;top:2%;height:30%;border:4px dashed #fff;border-radius:40px;display:grid;place-items:center;padding:6px;box-sizing:border-box}.q9cloud svg{height:100%;width:auto;opacity:.9}
.q9bl{position:absolute;left:44%;top:56%;width:13%;transition:top .8s ease-out}.q9bl svg{width:100%;display:block}.q9bl.sm{left:auto;right:2%;top:auto;bottom:4%;width:9%;background:rgba(255,255,255,.6);border-radius:16px;padding:4px}
.q9gl{display:flex;align-items:center;justify-content:center;gap:4%;background:linear-gradient(#1E1A5A,#3A2E7A)}.q9sun{width:16%}.q9sun svg{width:100%;display:block}.q9gw{width:56%;aspect-ratio:1}
.q9map{background:#DDF4FF;display:flex;align-items:center;justify-content:center}.q9mw{position:relative;width:86%}.q9mw .s9map{width:100%;display:block}
.q9path{position:absolute;inset:0;width:100%;height:100%}
.q9spot{position:absolute;width:16%;aspect-ratio:1;transform:translate(-50%,-50%);border:3px solid #fff;border-radius:18px;overflow:hidden;padding:0;box-shadow:0 3px 0 rgba(20,10,60,.25)}.q9spot svg{width:100%;height:100%;display:block}
.q9spot b{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:10px;padding:0 8px;font-size:clamp(14px,2vmin,18px);color:#2E5A8A;white-space:nowrap}
.q9drop{position:absolute;width:10%;transform:translate(-50%,-50%);transition:left .6s ease,top .6s ease;z-index:3}.q9drop svg{width:100%;display:block}
.q9home{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4%;background:linear-gradient(#EAF8FF,#FFFFFF)}
.q9zs{display:grid;grid-template-columns:repeat(4,1fr);gap:2%;width:94%}.q9z{position:relative;border:none;border-radius:16px;overflow:hidden;aspect-ratio:1.1;padding:0;box-shadow:0 3px 0 rgba(20,10,60,.2)}.q9z svg{width:100%;height:100%;display:block}
.q9z b{position:absolute;left:6px;top:4px;background:rgba(255,255,255,.92);border-radius:10px;padding:0 8px;font-size:clamp(14px,2.2vmin,18px);color:#4A2A7A}
.q9an{width:18%;border-radius:20px;background:#fff;padding:4px;box-shadow:0 4px 0 rgba(90,60,160,.2)}.q9an svg{width:100%;display:block}.q9an.in{position:absolute;left:25%;bottom:2%;width:50%;background:transparent;box-shadow:none;animation:s9bob 2.4s ease-in-out infinite}
.q9opt{display:flex;align-items:center;justify-content:center;gap:4%;background:linear-gradient(#FFF6E8,#FFE8F2)}.q9hero{width:20%}.q9hero svg{width:100%;display:block}
.q9opts{display:flex;flex-direction:column;gap:14px}.q9o{min-width:220px}.q9oi{width:52px;height:52px;display:block;flex:none}.q9oi svg{width:100%;height:100%;display:block}
.q9tree{display:flex;align-items:center;justify-content:center;gap:5%;background:linear-gradient(#DDF4FF,#F0FFE8)}.q9tr{position:relative;width:44%}.q9tr>svg{width:100%;display:block}
.q9cal{position:absolute;right:-18%;top:6%;width:34%;min-height:80px;border-radius:16px;border:3px dashed #B99CFF;background:rgba(255,255,255,.85);display:flex;flex-direction:column;align-items:center;padding:4px}.q9cal span{width:44%}.q9cal span svg{width:100%}.q9cal b{font-size:clamp(14px,2.2vmin,18px);color:#4A2A7A}
.q9cal .q9m{width:70%}.q9mons{display:flex;flex-direction:column;gap:14px}.q9m{width:clamp(70px,12vmin,104px);border:none;background:none;padding:0}.q9m svg{width:100%;display:block;filter:drop-shadow(0 3px 0 rgba(90,60,160,.2))}
.q9fin{max-width:96%}.q9fh{width:clamp(60px,12vh,110px)}.q9fh svg{width:100%}.q9fb{width:clamp(56px,10vh,100px)}.q9fb svg{width:100%}
@media (max-aspect-ratio:1/1){.q9zs{grid-template-columns:repeat(2,1fr)}.q9z{aspect-ratio:1.9}.q9an{width:22%}.q9home{gap:2%}.q9opt,.q9tree{flex-direction:column}.q9hero{width:26%}.q9tr{width:56%}.q9mons{flex-direction:row}.q9gw{width:74%}.q9bl{width:22%}.q9bl.sm{width:16%}.q9spot{width:22%}.q9drop{width:14%}}
@media (prefers-reduced-motion:reduce){.q9an.in{animation:none}.q9bl,.q9drop{transition:none}}
body.lite .q9an.in{animation:none}
`;document.head.appendChild(st);
}catch(e){console.log('m8tf_quest9',e)}}).toString()+')()')})();
