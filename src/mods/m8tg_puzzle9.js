/* ================= 2.4 遊樂園新遊戲：世界大拼圖（m8tg_puzzle9.js，畫面 puzzle9；遊樂園「小遊戲」區「大自然」頁）—— 2026-11-28 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 開放：完成第 52 章；App 照第九季的購買鎖（window.__appOpen(51)＝第 52 章打開）；網頁版跟章節同一個季密碼。說明：dev/types9.md。
 * 玩法：1. 選難度：簡單（有輪廓線，拼 4 塊大的：亞洲、非洲、北美洲、南美洲，其他先放好）、中等（7 塊、有輪廓線）、高難度（7 塊、沒有輪廓線，再把五大洋的名牌放到海上）。
 *       2. 把大洲拖到攤開的世界地圖上（也可以點大洲、再點地圖）。放對了那一洲亮起來、念洲名，跑出一隻代表動物（每局隨機）。放錯彈回來；第二次錯那一洲的位置發光。
 *       3. 拼完，地圖捲成地球：先轉地球找到台灣（點台灣的小星星），再點「哪一邊是白天」（太陽照到的那一邊）。
 *       4. 結束卡（左「再玩一次」金色、右「回遊樂園」紫色）。寶石：每天第一次 3 顆、之後 1 顆（V2.pz9Day）。
 * 小收集：世界動物貼紙簿（V2.pz9.seen），每局跑出來的動物第一次見到就貼進去。遊樂園禮物：pz_penguin 企鵝寶寶（第 54 章第 6 關，南極洲多企鵝）。
 *   大鯨魚（A9：表上沒有格子，當小收集）：高難度拼完一次以後（V2.pz9.d.hard），每次拼完太平洋都會游出大鯨魚、貼進貼紙簿；有 pz_whale 禮物也會出現。
 * 地圖、地球、動物圖、拖拉都用 m8te_learn9.js 的 window.__s9t（沒有它就不開這個遊戲）。不畫國界、國旗；台灣畫成島＋小星星。
 * 台詞：lines/s9_puzzle.tsv（PZ9_，由 dev/mk_s9l.js 產生）。沒錄音時只出字幕。動畫只有移動、淡入、亮光、上下輕彈，角色不放大縮小；reduced-motion／lite 停掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||!window.__s9t)return;
const X=window.__s9t;const {CONT9,OCN9,mapSVG,mapXY,mapPick,mkGlobe,A9,anArt,drag9,star,uid,lg,rg,hl,SV,FLAT,MW,MH,MX,MY,whatAt,svgLL}=X;
const T=/*PZ9*/{
 card:'世界大拼圖！把七大洲拼到地球上！',lock:'完成第五十二章，就會打開喔！',lockApp:'爸爸媽媽可以幫你打開新的冒險喔！',again:'再點一下，就可以進去喔！',
 menu:'世界大拼圖！要玩哪一種呢？',dEasy:'簡單',dMid:'中等',dHard:'高難度',sEasy:'拼 4 塊大的，有輪廓線',sMid:'拼七大洲，有輪廓線',sHard:'沒有輪廓線，再加五大洋',go:'出發！',book:'動物貼紙簿',
 hi:'把大洲拖到地圖上，放在它的家！',hiH:'沒有輪廓線喔！想一想，大洲住在地圖的哪裡？',
 as:'亞洲',eu:'歐洲',af:'非洲',na:'北美洲',sa:'南美洲',oc:'大洋洲',an:'南極洲',pa:'太平洋',at:'大西洋',io:'印度洋',ar:'北極海',so:'南冰洋',
 okAs:'亞洲！最大的洲，台灣就在這裡。',okAn:'南極洲！最冷的洲，到處都是冰。',
 no:'這裡不對喔，再找找看！',hintAs:'亞洲最大，在地圖的左上邊。',hintEu:'歐洲在亞洲的左邊，小小的。',hintAf:'非洲在歐洲的下面。',hintNa:'北美洲在地圖的右上邊。',hintSa:'南美洲在北美洲的下面。',hintOc:'大洋洲在亞洲的右下邊，有一塊大大的陸地。',hintAn:'南極洲在地圖的最下面。',
 ocI:'接下來，把五大洋的名牌，放到海上！',hintPa:'太平洋最大，在地圖的中間。',hintAt:'大西洋在美洲和歐洲、非洲中間。',hintIo:'印度洋在非洲和大洋洲中間，亞洲的下面。',hintAr:'北極海在最上面。',hintSo:'南冰洋在南極洲旁邊。',
 roll:'拼好了！我們把地圖捲成一顆地球！',findTw:'轉一轉地球，找到我們的家台灣，點一下小星星！',twOk:'找到台灣了！台灣在亞洲，是一座島，旁邊是最大的太平洋。',twBack:'台灣在地球的另一邊，轉過來看看。',
 dayQ:'太陽在這邊，地球的哪一邊是白天？點一下白天的那一邊。',dayOk:'對！太陽照到的那一邊是白天，另一邊是晚上。',dayNo:'這一邊暗暗的，是晚上喔。',
 end:'世界大拼圖完成了！你認識七大洲了！',endH:'世界大拼圖完成了！七大洲、五大洋你都認識了！',gem3:'送你三顆寶石！',gem1:'送你一顆寶石！',newSt:'貼紙簿多了新朋友！',
 bookT:'世界動物貼紙簿',bookL:'拼圖的時候，大洲會跑出動物朋友。見過的朋友會貼在這裡！',bookNo:'還沒遇到喔',whale:'看！大鯨魚在太平洋游泳，噴水了！',penguin:'南極洲來了企鵝寶寶！'
}/*/PZ9*/;
const NAME={elephant:'大象',redpanda44:'小貓熊',pangolin:'穿山甲',peacock45:'孔雀',hedgehog:'刺蝟',deer:'鹿',owl:'貓頭鷹',squirrel:'松鼠',giraffe:'長頸鹿',lion:'獅子',hippo43:'河馬',croc43:'鱷魚',chameleon45:'變色龍',
 bear:'棕熊',salmon:'鮭魚',flyingsquirrel:'鼯鼠',sloth:'樹懶',monkey:'猴子',frog:'青蛙',koala:'無尾熊',kangaroo:'袋鼠',seal:'海豹',penguin:'企鵝寶寶',whale:'大鯨魚'};
const ZOO={as:['elephant','redpanda44','pangolin','peacock45'],eu:['hedgehog','deer','owl','squirrel'],af:['giraffe','lion','hippo43','chameleon45'],na:['bear','salmon','flyingsquirrel'],
 sa:['sloth','monkey','frog'],oc:['koala','kangaroo'],an:['seal']};
const KS=['as','eu','af','na','sa','oc','an'],OK5=['pa','at','io','ar','so'];
const sv2=()=>{try{save2()}catch(e){}};
const whaleOn=()=>{try{return has('pz_whale')||((V2.pz9&&V2.pz9.d&&V2.pz9.d.hard)|0)>=1}catch(e){return false}};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const has=id=>{try{return !!(window.G22&&typeof G22.has==='function'&&G22.has(id))}catch(e){return false}};
const ST=()=>{if(!V2.pz9||typeof V2.pz9!=='object'||Array.isArray(V2.pz9))V2.pz9={};const o=V2.pz9;if(!o.seen||typeof o.seen!=='object')o.seen={};if(!o.d||typeof o.d!=='object')o.d={};return o};
/* 語音：只念有真人錄音的句子；沒有就只出字幕框的字（不走裝置語音） */
const recd=p=>{try{if(!VO.idx)return false;const u=String(typeof heroT==='function'?heroT(p):p).trim();return voHas('z|'+u)||voHas('z|'+voCk(u))}catch(e){return false}};
function sayR(parts){const a=(Array.isArray(parts)?parts:[parts]).filter(p=>p!=null&&p!==''&&recd(p));if(!a.length)return Promise.resolve(false);const q=[];a.forEach((t,i)=>{if(i)q.push({pause:180});q.push(t)});try{return Promise.resolve(say(q)).then(()=>true,()=>true)}catch(e){return Promise.resolve(false)}}
function gems(key){if(window.__P5&&typeof __P5.gems==='function')return __P5.gems(key);const first=V2[key]!==today();V2[key]=today();sv2();const n=first?3:1;S.wallet+=n;try{save()}catch(e){}try{renderBar()}catch(e){}try{sfx('gem')}catch(e){}return n}
/* ---------- 新動物圖（原創）：無尾熊、袋鼠、大鯨魚、企鵝寶寶 ---------- */
const EY=(x1,x2,y,r=2.6)=>`<circle cx="${x1}" cy="${y}" r="${r}" fill="#3A2A3A"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#3A2A3A"/><circle cx="${x1+.9}" cy="${y-.9}" r="${r*.38}" fill="#fff"/><circle cx="${x2+.9}" cy="${y-.9}" r="${r*.38}" fill="#fff"/>`;
const BL=(x1,x2,y)=>`<ellipse cx="${x1}" cy="${y}" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/><ellipse cx="${x2}" cy="${y}" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/>`;
const ART={
 koala:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#C8C8D8','#9A9AB0')}</defs><ellipse cx="50" cy="94" rx="26" ry="4" fill="#000" opacity=".08"/><ellipse cx="50" cy="72" rx="24" ry="22" fill="url(#${g})"/><circle cx="24" cy="30" r="15" fill="#A8A8BC"/><circle cx="76" cy="30" r="15" fill="#A8A8BC"/><circle cx="24" cy="30" r="8" fill="#F2E6F0"/><circle cx="76" cy="30" r="8" fill="#F2E6F0"/>
  <circle cx="50" cy="42" r="24" fill="url(#${g})"/>${EY(41,59,40)}<ellipse cx="50" cy="50" rx="6" ry="8" fill="#5A5A6E"/>${BL(34,66,52)}<ellipse cx="50" cy="78" rx="12" ry="12" fill="#E8E2EE"/>${hl(40,28,4,7)}`)},
 kangaroo:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#F2C08A','#D99A5E')}</defs><ellipse cx="50" cy="95" rx="30" ry="4" fill="#000" opacity=".08"/><path d="M30 80 Q8 90 6 96 Q20 94 34 88Z" fill="#D99A5E"/><ellipse cx="46" cy="70" rx="20" ry="24" fill="url(#${g})"/><ellipse cx="50" cy="78" rx="10" ry="10" fill="#FBE0C0"/>
  <path d="M40 92 H60" stroke="#C88A4E" stroke-width="7" stroke-linecap="round"/><path d="M50 44 Q48 24 58 18 Q72 14 74 28 Q76 40 62 46Z" fill="url(#${g})"/><path d="M56 20 L52 4 Q58 6 60 18Z M66 18 L68 2 Q74 6 70 18Z" fill="#E8AC70"/>${EY(62,70,28,2.2)}<ellipse cx="75" cy="34" rx="3" ry="2.4" fill="#5A3A2A"/>${BL(58,74,36)}${hl(40,58,4,8)}`)},
 whale:()=>{const g=uid();return SV('0 0 120 80',`<defs>${lg(g,'#8FC8FF','#4E8EE8')}</defs><path d="M10 46 Q12 20 50 18 Q92 18 100 44 Q104 60 80 66 Q50 72 22 62 Q10 58 10 46Z" fill="url(#${g})"/><path d="M98 44 Q112 30 118 34 Q112 44 104 48 Q114 54 116 62 Q104 60 96 52Z" fill="#4E8EE8"/>
  <path d="M18 52 Q50 66 86 56 Q60 72 26 62Z" fill="#E8F4FF"/>${EY(30,30,40,3).split('<circle').slice(0,3).join('<circle')}<circle cx="30" cy="40" r="3" fill="#3A2A3A"/><circle cx="31" cy="39" r="1.1" fill="#fff"/><ellipse cx="26" cy="48" rx="4" ry="2.4" fill="#FF9FB8" opacity=".7"/>
  <path class="pz9sp" d="M44 16 Q40 4 34 2 M44 16 Q46 2 52 0 M44 16 Q50 6 58 6" stroke="#BFE6FF" stroke-width="3" fill="none" stroke-linecap="round"/>${hl(40,28,4,9,-60)}`)},
 penguin:()=>{const g=uid();return SV('0 0 100 100',`<defs>${lg(g,'#7A86A8','#4A5478')}</defs><ellipse cx="50" cy="94" rx="20" ry="4" fill="#000" opacity=".08"/><ellipse cx="50" cy="62" rx="24" ry="30" fill="url(#${g})"/><ellipse cx="50" cy="68" rx="16" ry="22" fill="#F4F6FF"/><circle cx="50" cy="38" r="20" fill="url(#${g})"/><ellipse cx="50" cy="42" rx="13" ry="11" fill="#F4F6FF"/>
  ${EY(44,56,40,2.4)}<path d="M46 46 L54 46 L50 51Z" fill="#FFB33A"/>${BL(38,62,46)}<path d="M40 92 l-5 4 h10Z M60 92 l5 4 h-10Z" fill="#FFB33A"/>${hl(40,28,3,6)}`)}
};
const anA=k=>ART[k]?ART[k]():anArt(k);
/* ---------- 遊樂園禮物 pz_penguin／pz_whale（64×64；G22 在 m9zb 才有，等它好了再登記） ---------- */
const PZICON=()=>{const g=uid(),h=uid();return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${rg(g,'#7FD0FA','#2F7FD8')}${lg(h,'#FFE27A','#FFB33A')}</defs><circle cx="32" cy="32" r="27" fill="url(#${g})"/>
 <path d="M14 22 Q20 14 30 16 Q34 22 28 28 Q20 30 14 22Z" fill="#F7C873"/><path d="M36 30 Q46 28 50 36 Q46 46 38 44 Q34 38 36 30Z" fill="#F5A66E"/><path d="M18 36 Q24 34 26 40 Q22 48 18 44Z" fill="#8FD68A"/>
 <path d="M40 12 h12 v12 h-6 a3 3 0 1 0 -6 0 Z" fill="url(#${h})" transform="rotate(12 46 18)"/>${hl(22,18,3,6)}</svg>`};
try{Object.defineProperty(ICONART,'i:puzzle9',{enumerable:true,configurable:true,get:PZICON,set:()=>{}})}catch(e){}
try{UXPD.puzzle9='把七大洲拼到地球上'}catch(e){}
const G_ITEMS=[{id:'pz_penguin',game:'puzzle9',name:'世界大拼圖的新動物：企鵝寶寶'},{id:'pz_whale',game:'puzzle9',name:'世界大拼圖的大鯨魚'}];
const gArt=id=>`<svg viewBox="0 0 64 64" aria-hidden="true">${(id==='pz_whale'?ART.whale():ART.penguin()).replace(/^<svg[^>]*>/,'<svg x="2" y="4" width="60" height="56" viewBox="'+(id==='pz_whale'?'0 0 120 80':'0 0 100 100')+'">')}</svg>`;
function gReg(){try{const G=window.G22;if(!G||!G.ART||!G.SIL)return false;
 G_ITEMS.forEach(it=>{if(!Object.getOwnPropertyDescriptor(G.ART,it.id))Object.defineProperty(G.ART,it.id,{enumerable:true,configurable:true,get:()=>gArt(it.id)});
  if(!Object.getOwnPropertyDescriptor(G.SIL,it.id))Object.defineProperty(G.SIL,it.id,{enumerable:true,configurable:true,get:()=>(c=>gArt(it.id).replace(/<defs>[\s\S]*?<\/defs>/g,'').replace(/(fill|stroke)="(?!none)[^"]*"/g,(m,k)=>k+'="'+(c||'#8C7CE6')+'"').replace(/ (?:fill-|stroke-)?opacity="[^"]*"/g,''))})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{puzzle9:'世界大拼圖'});
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'puzzle9'))Object.defineProperty(G.SCR,'puzzle9',{enumerable:true,configurable:true,get:()=>gate()===''?'puzzle9':undefined})}catch(e){}
 return true}catch(e){console.log('pz9 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);
/* ---------- 開放條件 ---------- */
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(51):true}catch(e){return false}};
const webOK=()=>{try{return typeof s3Ok==='function'?!!s3Ok():true}catch(e){return true}};
function gate(){if(!((S.chDone|0)>=52))return 'ch';if(!appOK())return 'app';if(!webOK())return 'pw';return ''}
window.__PZ9={gate,T,ZOO};
/* ---------- 遊樂園卡片（小遊戲區、大自然頁） ---------- */
function mkCard(g){if(!g||g.querySelector('[data-k="puzzle9"]'))return;const st=gate(),lk=st==='ch'||st==='app';
 const after=g.querySelector('[data-k="globe8"]')||g.querySelector('[data-k="photo8"]')||g.querySelector('[data-k="vine6"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='puzzle9';b.dataset.page='nature';b.style.setProperty('--dl','.86s');
 b.innerHTML=`<span class="pic">${art('i:puzzle9')}</span><b>世界大拼圖</b><span>${st==='ch'?'完成第五十二章就會打開':'把七大洲拼到地球上'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
try{const XX=window.__gateExt=window.__gateExt||{};XX.zones=Object.assign(XX.zones||{},{puzzle9:'games'});XX.gemDay=Object.assign(XX.gemDay||{},{puzzle9:'pz9Day'});XX.newest=['puzzle9'].concat((XX.newest||[]).filter(k=>k!=='puzzle9'));
 XX.pages=Object.assign(XX.pages||{},{puzzle9:'nature'});XX.page=Object.assign(XX.page||{},{puzzle9:'nature'})}catch(e){}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($('#screen>.park>.pgrid')||$('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park puzzle9',e)}return r}}
try{PARKS.push('puzzle9')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="puzzle9"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const st=gate();const shake=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
 if(st==='ch'){hush();sayR([T.lock]);shake();return}
 if(st==='app'){hush();sayR([T.lockApp]);shake();return}
 V2.parkSeen=V2.parkSeen||{};
 const enter=()=>{V2.parkSeen.puzzle9=(V2.parkSeen.puzzle9||0)+1;sv2();try{sfx('pop')}catch(_){}S.from='park';hush();go('puzzle9')};
 const tryEnter=()=>{if(st==='pw'&&typeof window.__s3Gate==='function')return window.__s3Gate(enter);enter()};
 if((V2.parkSeen.puzzle9||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return tryEnter();
 const g=c.parentNode;$$('.pcard.uxsel',g).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();try{sfx('pop')}catch(_){}hush();sayR([T.card,T.again])}catch(_){}},true);

/* ---------- 大洲拼圖片：各自的外框（地圖座標） ---------- */
const BOX={};KS.forEach(k=>{if(k==='an'){BOX[k]=[0,MY(-60),MW,MH];return}let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;X.RINGS[k].forEach(r=>r.forEach(([lon,lat])=>{const x=MX(lon),y=MY(lat);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)}));BOX[k]=[x0,y0,x1,y1]});
const piece=k=>{const C=CONT9[k],[x0,y0,x1,y1]=BOX[k],p=2;const g=uid();return `<svg viewBox="${x0-p} ${y0-p} ${x1-x0+2*p} ${y1-y0+2*p}" aria-hidden="true"><defs>${lg(g,'#FFFFFF',C.c)}</defs><path d="${FLAT[k]}" fill="${C.c}" stroke="${C.d}" stroke-width="${k==='an'?1.2:.8}" stroke-linejoin="round"/></svg>`};
const CEN={as:[95,50],eu:[18,52],af:[20,6],na:[-100,46],sa:[-60,-14],oc:[134,-25],an:[150,-74]};

/* ---------- 畫面 ---------- */
const DN={easy:'簡單',mid:'中等',hard:'高難度'};const PS={diff:null};let tok=0;
SCREENS.puzzle9=function(){const g0=gate();if(g0==='ch'||g0==='app'){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const my=++tok;const live=()=>my===tok&&S.screen==='puzzle9';const calm=RM();
 if(!PS.diff)PS.diff=S.diff==='easy'?'easy':S.diff==='hard'?'hard':'mid';
 const host=document.getElementById('screen');
 host.innerHTML=`<div class="dball pz9${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="pz9back">回遊樂園</button><h2 class="gtitle">世界大拼圖</h2><span class="phsp"></span></div>
  <div class="pz9top"><p class="pz9bub" id="pz9bub" aria-live="polite"></p><div class="ch5dots pz9dots" id="pz9dots"></div></div>
  <div class="pz9st" id="pz9st"></div>
  <div class="ch5menu pz9menu" id="pz9menu"><div class="ch5mc">
   <div class="ch5mh"><span class="ch5mi">${art('i:puzzle9')}</span><div><b>世界大拼圖</b><small>把七大洲拼到地球上！</small></div></div>
   <div class="ch5lab">難度</div><div class="ch5row" id="pz9diffs">${['easy','mid','hard'].map(d=>`<button class="ch5opt" data-v="${d}"><b>${DN[d]}</b><small>${T['s'+d[0].toUpperCase()+d.slice(1)]}</small></button>`).join('')}</div>
   <div class="pz9mrow"><button class="btn2 pz9bk" id="pz9book">${T.book} <i>${Object.keys(ST().seen).length}</i></button><button class="btn ch5go" id="pz9start">${T.go}</button></div></div></div></div>`;
 const $q=s=>host.querySelector(s);const bub=$q('#pz9bub'),stg=$q('#pz9st'),menu=$q('#pz9menu'),dots=$q('#pz9dots');
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 // 字幕至少停一下（還沒錄音時 sayR 會馬上結束）
 const tell=(t,parts)=>{bub.textContent=t;try{hush()}catch(e){}return Promise.all([sayR(parts||[t]),wait(calm?300:Math.min(3800,700+String(t).length*90))])};
 const later=(f,ms)=>setTimeout(()=>{if(live())f()},ms);
 $q('#pz9back').onclick=()=>{tok++;hush();go('park')};
 const selD=()=>$$('#pz9diffs .ch5opt',host).forEach(b=>b.classList.toggle('sel',b.dataset.v===PS.diff));selD();
 $$('#pz9diffs .ch5opt',host).forEach(b=>b.onclick=()=>{PS.diff=b.dataset.v;selD();try{sfx('pop')}catch(e){}sayR([T['d'+b.dataset.v[0].toUpperCase()+b.dataset.v.slice(1)]])});
 $q('#pz9book').onclick=()=>openBook();
 $q('#pz9start').onclick=()=>{try{sfx('pop')}catch(e){}menu.style.display='none';start()};
 tell(T.menu);
 let G=null;
 function start(){const diff=PS.diff,hard=diff==='hard';
  const todo=diff==='easy'?['as','af','na','sa']:shuffle(KS.slice());const pre=KS.filter(k=>!todo.includes(k));
  // 每局：每一洲抽一隻動物；有禮物再多企鵝寶寶
  const zoo={};KS.forEach(k=>{let l=ZOO[k].slice();if(k==='an'&&has('pz_penguin'))l=['penguin','seal'];zoo[k]=pick(l)});if(has('pz_penguin'))zoo.an='penguin';
  G={diff,todo,pre,placed:new Set(pre),miss:{},zoo,ocean:hard?shuffle(OK5.slice()):[],ocPlaced:new Set(),phase:'cont',sel:null,newSeen:[]};
  dots.innerHTML=todo.concat(G.ocean.length?['oc5']:[]).concat(['globe']).map(()=>'<i></i>').join('');
  stg.innerHTML=`<div class="pz9play${innerWidth>innerHeight*1.15?' land':''}"><div class="pz9map" id="pz9map"></div><div class="pz9tray" id="pz9tray"></div></div>`;
  drawMap();
  const tray=$q('#pz9tray');tray.innerHTML=todo.map(k=>`<button class="pz9pc" data-k="${k}" aria-label="${T[k]}"><span class="pz9pv">${piece(k)}</span><small>${T[k]}</small></button>`).join('');
  $$('.pz9pc',tray).forEach(b=>drag9(b,{hit:(x,y)=>{const sv=$q('#pz9map svg');const r=sv.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?sv:null},onDrop:(t,x,y)=>dropCont(b,x,y),
   onTap:()=>{if(b.disabled)return;$$('.pz9pc',tray).forEach(x=>x.classList.remove('s9sel'));G.sel=b;b.classList.add('s9sel');sayR([T[b.dataset.k]])},canStart:()=>!b.disabled&&G.phase==='cont',free:1}));
  $q('#pz9map').addEventListener('click',e=>{if(G.phase==='cont'&&G.sel)dropCont(G.sel,e.clientX,e.clientY);else if(G.phase==='ocean'&&G.sel)dropOc(G.sel,e.clientX,e.clientY)});
  fitPZ();tell(hard?T.hiH:T.hi);}
 // 版面：照實際可用的空間算地圖、地球的大小（不靠 vh，字幕框、返回鍵長高也放得下）
 function fitPZ(){try{if(!G||!live())return;const r=stg.getBoundingClientRect();const port=innerWidth<innerHeight&&innerWidth<=520;const aw=Math.max(200,innerWidth-(port?10:24)),ah=Math.max(160,innerHeight-r.top-10);const land=innerWidth>innerHeight*1.15;
  const pl=$q('.pz9play');if(pl)pl.classList.toggle('land',land);
  const m=$q('#pz9map');if(m&&!m.classList.contains('roll')){const tray=$q('#pz9tray');const n=tray?tray.children.length:0;
   let w;if(land){/* 橫放：托盤排成幾直行（格子）；照卡片實際大小算要幾行、多寬，再把剩下的寬度給地圖，七塊、五個名牌都不會跑出畫面 */const vis=tray?[...tray.children].filter(e=>e.offsetParent&&!e.disabled):[];const nv=Math.max(1,vis.length);let pw=0,ph=0;vis.forEach(e=>{const q=e.getBoundingClientRect();pw=Math.max(pw,q.width);ph=Math.max(ph,q.height)});pw=pw||118;ph=ph||112;const gap=8;const perCol=Math.max(1,Math.floor((ah-8+gap)/(ph+gap)));const cols=Math.ceil(nv/perCol);const tw=Math.min(aw*.5,cols*pw+(cols-1)*gap+4);w=Math.min(aw-tw-16,(ah-8)*2.24,980);if(tray){tray.style.maxHeight=Math.floor(ah-8)+'px';tray.style.overflowY='auto';tray.style.gridTemplateColumns=`repeat(${cols},auto)`;tray.style.width=Math.ceil(tw)+'px'}}
   else{const per=Math.max(1,Math.floor(aw/(port?124:118)));const rows=Math.ceil(Math.max(1,n)/per);const th=Math.min(rows,3)*(port?122:104)+8;w=Math.min(aw,(ah-th)*2.24,980)}
   m.style.width=Math.floor(Math.max(220,w))+'px';m.style.minWidth='0'}
  const gw=$q('#pz9gw');if(gw){const sz=Math.min(land?aw-Math.min(130,aw*.16)-30:aw-10,land?ah-10:ah-Math.min(110,aw*.24)-20,480);gw.style.width=Math.floor(Math.max(180,sz))+'px';gw.style.height=gw.style.width}}catch(e){console.log('pz9 fit',e)}}
 const onRz=()=>{if(!live()){removeEventListener('resize',onRz);return}fitPZ()};addEventListener('resize',onRz);
 function drawMap(){const m=$q('#pz9map');if(!m)return;const outl=G.diff==='hard'?[]:G.todo.filter(k=>!G.placed.has(k));const hide=KS.filter(k=>!G.placed.has(k)&&!outl.includes(k));
  m.innerHTML=mapSVG({outline:outl,hide,tw:G.placed.has('as')});const sv=$('svg',m);
  // 已經放好的洲：動物
  G.placed.forEach(k=>{if(G.pre.includes(k)&&G.diff==='easy')return;const [lon,lat]=CEN[k];const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','pz9an');g.innerHTML=`<g transform="translate(${MX(lon)-13} ${MY(lat)-15})">${anA(G.zoo[k]).replace(/^<svg /,'<svg width="26" height="26" ')}</g>`;sv.appendChild(g)});
  G.ocPlaced.forEach(k=>{const O=OCN9[k];const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<rect x="${O.mx-20}" y="${MY(O.lat)-7}" width="40" height="13" rx="6" fill="#fff" opacity=".92"/><text x="${O.mx}" y="${MY(O.lat)+2.6}" text-anchor="middle" class="pz9ot">${OCN9[k].n}</text>`;sv.appendChild(g)})}
 function dropCont(b,x,y){if(!G||G.phase!=='cont'||b.disabled)return;const k=b.dataset.k;G.sel=null;b.classList.remove('s9sel');const sv=$q('#pz9map svg');const ll=svgLL(sv,x,y);if(!ll)return;
  let at=whatAt(ll[0],ll[1]);const [cl,ca]=CEN[k];const near=Math.hypot(((ll[0]-cl+540)%360)-180,ll[1]-ca)<(G.diff==='easy'?30:22);
  if(at!==k&&!near){G.miss[k]=(G.miss[k]||0)+1;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');try{sfx('wrong')}catch(e){}tell(T.no);
   if(G.miss[k]>=2){const h=T['hint'+k[0].toUpperCase()+k[1]];later(()=>{tell(h);glowAt(k)},900)}return}
  b.disabled=true;b.classList.add('gone9');G.placed.add(k);drawMap();try{sfx('ding22')}catch(e){}
  const p=$q(`#pz9map .s9ct[data-k="${k}"]`);if(p)p.classList.add('s9got');seen(G.zoo[k]);
  const d=$$('#pz9dots i',host)[G.todo.indexOf(k)];if(d)d.classList.add('on');
  tell(k==='as'?T.okAs:k==='an'?T.okAn:T[k],[k==='as'?T.okAs:k==='an'?T.okAn:T[k]]);
  if(G.todo.every(x=>G.placed.has(x)))later(G.ocean.length?startOcean:toGlobe,1600)}
 function glowAt(k){try{const sv=$q('#pz9map svg');const xy=k.length===2&&OCN9[k]?mapXY(sv,k):(()=>{const m=sv.getScreenCTM();const [lon,lat]=CEN[k];return {x:m.a*MX(lon)+m.e,y:m.d*MY(lat)+m.f}})();const r=$q('#pz9map').getBoundingClientRect();
  const d=document.createElement('i');d.className='s9ring';d.style.left=(xy.x-r.left)+'px';d.style.top=(xy.y-r.top)+'px';$q('#pz9map').appendChild(d);setTimeout(()=>d.remove(),3600)}catch(e){}}
 function seen(a){const o=ST();if(!o.seen[a]){o.seen[a]=1;G.newSeen.push(a);sv2()}}
 function startOcean(){G.phase='ocean';const tray=$q('#pz9tray');tray.innerHTML=G.ocean.map(k=>`<button class="pz9tag" data-k="${k}" aria-label="${T[k]}">${T[k]}</button>`).join('');
  $$('.pz9tag',tray).forEach(b=>drag9(b,{hit:(x,y)=>{const sv=$q('#pz9map svg');const r=sv.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom?sv:null},onDrop:(t,x,y)=>dropOc(b,x,y),
   onTap:()=>{if(b.disabled)return;$$('.pz9tag',tray).forEach(x=>x.classList.remove('s9sel'));G.sel=b;b.classList.add('s9sel');sayR([T[b.dataset.k]])},canStart:()=>!b.disabled&&G.phase==='ocean',free:1}));
  fitPZ();tell(T.ocI)}
 function dropOc(b,x,y){if(!G||G.phase!=='ocean'||b.disabled)return;const k=b.dataset.k;G.sel=null;b.classList.remove('s9sel');const at=mapPick($q('#pz9map svg'),x,y,0);
  if(at!==k){G.miss[k]=(G.miss[k]||0)+1;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');try{sfx('wrong')}catch(e){}tell(T.no);if(G.miss[k]>=2)later(()=>{tell(T['hint'+k[0].toUpperCase()+k[1]]);glowAt(k)},900);return}
  b.disabled=true;b.classList.add('gone9');G.ocPlaced.add(k);drawMap();try{sfx('ding22')}catch(e){}tell(T[k]);
  if(G.ocean.every(x=>G.ocPlaced.has(x))){const d=$$('#pz9dots i',host)[G.todo.length];if(d)d.classList.add('on');later(toGlobe,1400)}}
 async function toGlobe(){G.phase='globe';await tell(T.roll);if(!live())return;const m=$q('#pz9map');m.classList.add('roll');await wait(calm?50:600);if(!live())return;
  const pl=$q('.pz9play');pl.innerHTML=`<div class="pz9gl"><div class="pz9sun">${A9.sun()}</div><div class="pz9gw" id="pz9gw"></div></div>`;
  const l0=pick([-150,-100,-40,20,60]);   // 每局不同的起始角度
  fitPZ();const gl=mkGlobe($q('#pz9gw'),{lon:l0,canDrag:()=>G.phase==='globe'||G.phase==='day'});G.gl=gl;
  KS.forEach(k=>{const [lon,lat]=CEN[k];if(k==='an')return;gl.mark('a'+k,lon,lat,`<g class="pz9ga">${anA(G.zoo[k]).replace(/^<svg /,'<svg x="-13" y="-26" width="26" height="26" ')}</g>`)});
  const twm=gl.mark('tw',121,23.7,`<circle class="pz9twhit" r="16" fill="#fff" fill-opacity=".01"/>`);
  if(whaleOn())gl.mark('whale',-150,10,`<g class="pz9wh">${ART.whale().replace(/^<svg /,'<svg x="-20" y="-14" width="40" height="27" ')}</g>`);
  const twFound=()=>{if(G.phase!=='globe')return;G.phase='day';try{sfx('ding22')}catch(e){}twm.innerHTML='<circle r="16" fill="none" stroke="#6FE3A8" stroke-width="3.4"/>';
   const d=$$('#pz9dots i',host);if(d.length)d[d.length-1].classList.add('on');tell(T.twOk).then(()=>{if(live()&&G.phase==='day')askDay()})};
  gl.svg.addEventListener('click',e=>{if(gl.lastMoved)return;if(G.phase==='globe'){const dd=gl.tapDist(e.clientX,e.clientY,121,23.7);const r=gl.svg.getBoundingClientRect();if(dd<Math.max(26,r.width*.07))twFound();else if(dd===Infinity&&gl.xyz(121,23.7)[2]<.1)tell(T.twBack);return}
   if(G.phase!=='dayq')return;const r=gl.svg.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;if(Math.abs(x)<.05)return;if(x<0)dayOk();else{gl.el.classList.remove('shake');void gl.el.offsetWidth;gl.el.classList.add('shake');try{sfx('wrong')}catch(_){}tell(T.dayNo)}});
  tell(T.findTw);G.tw=()=>{gl.set(121+20);twFound()}}
 function askDay(){G.phase='dayq';tell(T.dayQ);later(()=>{if(G.phase==='dayq'){const s=$q('.pz9sun');if(s){s.classList.remove('hintglow');void s.offsetWidth;s.classList.add('hintglow')}}},6000)}
 async function dayOk(){if(G.phase!=='dayq')return;G.phase='end';try{sfx('ding22')}catch(e){}await tell(T.dayOk);if(!live())return;
  if(whaleOn()){seen('whale');await tell(T.whale);if(!live())return}finish()}
 async function finish(){const o=ST();o.n=(o.n||0)+1;o.d[G.diff]=(o.d[G.diff]||0)+1;sv2();try{if(!RM())confetti()}catch(e){}
  const n=gems('pz9Day');const line=G.diff==='hard'?T.endH:T.end;tell(line,[line].concat(G.newSeen.length?[T.newSt]:[],[n>=3?T.gem3:T.gem1]));if(!live())return;
  const pics=KS.map(k=>`<i title="${NAME[G.zoo[k]]||''}">${anA(G.zoo[k])}</i>`).join('');
  const ov=overlay(host,`<div class="card pz9end"><div class="pz9endpic">${PZICON()}</div><h2>${line}</h2><p class="pz9endz">${pics}</p>${G.newSeen.length?`<p class="small">${T.newSt}</p>`:''}<p class="small">寶石 +${n}</p>
   <div class="row"><button class="btn" id="pz9again">再玩一次</button><button class="btn2" id="pz9out">回遊樂園</button></div></div>`);
  ov.querySelector('#pz9again').onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();stg.innerHTML='';dots.innerHTML='';bub.textContent='';menu.style.display='';const bk=$q('#pz9book i');if(bk)bk.textContent=Object.keys(ST().seen).length;tell(T.menu)};
  ov.querySelector('#pz9out').onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();$q('#pz9back').click()}}
 function openBook(){const o=ST();const all=KS.map(k=>[k,(k==='an'?['seal','penguin']:ZOO[k])]).concat([['pa',['whale']]]);
  const ov=overlay(host,`<div class="card pz9book"><h2>${T.bookT}</h2><p class="small">${T.bookL}</p><div class="pz9bg">${all.map(([k,l])=>`<div class="pz9bc"><b>${T[k]}</b><div>${l.map(a=>`<span class="pz9sk${o.seen[a]?'':' no'}">${anA(a)}<small>${o.seen[a]?NAME[a]:T.bookNo}</small></span>`).join('')}</div></div>`).join('')}</div>
   <div class="row"><button class="btn" id="pz9bok">好了</button></div></div>`);
  ov.style.zIndex='30';/* 12-01：要蓋在開始卡（z-index 6）上面 */ov.querySelector('#pz9bok').onclick=()=>{try{sfx('pop')}catch(e){}ov.remove()};sayR([T.bookT])}
 // 測試用：自動拼完
 window.__PZ9.auto=async()=>{if(!G)return;for(const k of G.todo){if(!live()||G.placed.has(k))continue;const b=$q(`.pz9pc[data-k="${k}"]`);const sv=$q('#pz9map svg');const m=sv.getScreenCTM();const [lon,lat]=CEN[k];dropCont(b,m.a*MX(lon)+m.e,m.d*MY(lat)+m.f);await wait(120)}
  await wait(1700);for(const k of G.ocean){if(!live()||G.ocPlaced.has(k))continue;const b=$q(`.pz9tag[data-k="${k}"]`);const xy=mapXY($q('#pz9map svg'),k);if(b&&xy)dropOc(b,xy.x,xy.y);await wait(120)}};
 window.__PZ9.G=()=>G;window.__PZ9.dayOk=()=>dayOk();window.__PZ9.askDay=()=>askDay();
};
/* ---------- 樣式 ---------- */
const st=document.createElement('style');st.id='m8tg-css';st.textContent=`
.pz9{position:relative;display:flex;flex-direction:column;align-items:stretch;height:100%;min-height:0;width:100%}
.pz9top{display:flex;flex-direction:column;align-items:center;gap:4px;padding:0 8px}
.pz9bub{margin:0;min-height:1.4em;max-width:min(92vw,760px);background:rgba(255,255,255,.94);color:#3A2A6A;border-radius:18px;padding:6px 16px;font-size:clamp(16px,2.6vmin,22px);font-weight:700;text-align:center;box-shadow:0 3px 0 rgba(20,10,60,.2)}
.pz9bub:empty{visibility:hidden}.pz9dots{display:flex;justify-content:center}
.pz9st{flex:1 1 auto;align-self:stretch;width:100%;box-sizing:border-box;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px 8px 8px}
.pz9play{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;height:100%}.pz9play.land{flex-direction:row;justify-content:center}.pz9map{flex:none}.pz9play.land .pz9tray{flex:0 1 auto;min-width:0}
.pz9map{position:relative;width:min(96vw,980px,calc((100vh - 330px)*2.24));min-width:300px}.pz9play.land .pz9map{width:min(74vw,calc((100vh - 140px)*2.24))}
.pz9map .s9map{width:100%;display:block;border-radius:14px;box-shadow:0 4px 14px rgba(20,10,60,.3)}
.pz9map.roll{transition:transform .6s ease-in,opacity .6s ease-in;transform:perspective(600px) rotateY(60deg);opacity:0}
.pz9map .pz9an{animation:s9bob 2.4s ease-in-out infinite}.pz9map .pz9ot{font-size:7px;font-weight:800;fill:#2F5A9A}
.pz9tray{display:flex;gap:clamp(6px,1.4vmin,12px);flex-wrap:wrap;justify-content:center;align-items:center;max-width:min(96vw,980px)}.pz9play.land .pz9tray{display:grid;grid-template-columns:repeat(2,auto);gap:8px;justify-content:center;justify-items:center;align-content:center;max-height:calc(100vh - 150px);max-width:40vw}
.pz9pc{display:flex;flex-direction:column;align-items:center;border:3px solid #fff;border-radius:18px;background:linear-gradient(#FFFFFF,#EAF4FF);padding:4px 6px;box-shadow:0 4px 0 rgba(20,10,60,.25);min-width:60px;min-height:60px}
.pz9pv{display:block;width:clamp(58px,11vmin,104px);height:clamp(44px,8vmin,76px)}.pz9pv svg{width:100%;height:100%;display:block}.pz9pc small{font-size:clamp(14px,2vmin,16px);font-weight:800;color:#4A2A7A}
.pz9pc[data-k="an"] .pz9pv{width:clamp(90px,16vmin,150px);height:clamp(26px,4.6vmin,40px)}
.pz9tag{min-height:52px;min-width:96px;padding:4px 14px;border-radius:999px;border:3px solid #fff;background:linear-gradient(#DDF4FF,#9ED2FF);color:#21508A;font-size:clamp(17px,2.8vmin,22px);font-weight:800;box-shadow:0 4px 0 rgba(20,10,60,.25)}
.pz9gl{display:flex;align-items:center;justify-content:center;gap:clamp(8px,3vmin,30px);padding:clamp(8px,2vmin,16px);border-radius:26px;background:radial-gradient(circle at 30% 40%,#3A3290,#1E1A5A 70%)}@media (max-aspect-ratio:1/1){.pz9gl{flex-direction:column}}.pz9sun{width:clamp(70px,14vmin,120px);border-radius:50%}.pz9sun svg{width:100%;display:block}
.pz9gw{width:300px;height:300px}
.pz9ga{animation:s9bob 2.4s ease-in-out infinite}.pz9twhit{cursor:pointer}
.pz9mrow{display:flex;gap:10px;justify-content:center;align-items:center;margin-top:8px;flex-wrap:wrap}.pz9bk{min-height:50px}.pz9bk i{font-style:normal;background:#FFD24D;color:#6A3A00;border-radius:999px;padding:0 8px;margin-left:4px}
.pz9menu{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(20,16,60,.55);z-index:6;padding:12px;box-sizing:border-box}
.pz9menu .ch5mc{max-width:560px;width:100%;box-sizing:border-box;max-height:100%;overflow:auto;padding:14px 16px}
.pz9menu .ch5row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pz9menu .ch5opt{display:flex;flex-direction:column;align-items:center;padding:8px 6px;min-height:64px}
.pz9menu .ch5go{min-width:9em;min-height:56px}.pz9menu .ch5mh{display:flex;align-items:center;gap:10px}.pz9menu .ch5mi{width:56px;height:56px}.pz9menu .ch5mi svg{width:100%;height:100%}.pz9menu .ch5mh b{font-size:24px;display:block}
.pz9end p.small{font-size:16px}.pz9end .pz9endpic{width:90px;margin:0 auto}.pz9end .pz9endpic svg{width:100%}.pz9endz{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}.pz9endz i{width:44px;height:44px;display:block}.pz9endz i svg{width:100%;height:100%}
.pz9book{max-width:min(94vw,720px);max-height:88vh;overflow:auto}.pz9bg{display:grid;width:100%;box-sizing:border-box;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:8px;text-align:left}
.pz9bc{background:#F6F2FF;border-radius:14px;padding:6px}.pz9bc>b{color:#4A2A7A;font-size:16px}.pz9bc>div{display:flex;flex-wrap:wrap;gap:4px}
/* 貼紙簿的一格（不可以跟遊戲區 .pz9st 同名，不然遊戲區會被壓成 62px 寬） */.pz9sk{display:flex;flex-direction:column;align-items:center;width:74px}.pz9sk svg{width:52px;height:52px}.pz9sk small{font-size:16px;color:#4A2A7A;text-align:center;line-height:1.2}.pz9book p.small{font-size:16px}@media (max-width:700px),(max-height:500px){.pz9sk small,.pz9book p.small{font-size:14px}}.pz9sk.no svg{filter:grayscale(1) brightness(1.6) opacity(.45)}.pz9sk.no small{color:#9A8AB8}
.pz9wh .pz9sp{animation:pz9sp 1.6s ease-in-out infinite}@keyframes pz9sp{50%{opacity:.2}}
/* 12-01 家長意見：開始卡在 iPad 放大（字至少 16px）、南極洲卡片加淡藍底、iPhone 直放地圖滿寬、卡片放大 */
.pz9menu .ch5mc{max-width:700px!important;padding:18px 22px 20px!important}
.pz9menu .ch5mc .ch5mh .ch5mi,.pz9menu .ch5mc .ch5mh .ch5mi svg{width:64px!important;height:64px!important}
.pz9menu .ch5mh b{font-size:30px!important}.pz9menu .ch5mh small{font-size:19px!important;display:block}
.pz9menu .ch5mc .ch5lab{font-size:18px!important;margin:10px 0 6px!important}
.pz9menu .ch5row{gap:12px!important}
.pz9menu .ch5mc .ch5opt{min-height:118px!important;padding:12px 10px!important;gap:6px;justify-content:center}
.pz9menu .ch5opt b{font-size:24px!important}.pz9menu .ch5opt small{font-size:17px!important;line-height:1.35}
.pz9menu .ch5mc .ch5go{height:64px!important;font-size:28px!important;min-width:10em}
.pz9menu .pz9bk{min-height:64px!important;font-size:22px!important;padding:0 22px}
.pz9mrow{margin-top:14px;gap:14px}
.pz9pc[data-k="an"] .pz9pv{background:linear-gradient(#CFEBFF,#9FD3F5);border-radius:10px}
@media (max-width:700px),(max-height:500px){
 .pz9menu .ch5mc{padding:12px 14px 14px!important}
 .pz9menu .ch5mc .ch5mh .ch5mi,.pz9menu .ch5mc .ch5mh .ch5mi svg{width:48px!important;height:48px!important}
 .pz9menu .ch5mh b{font-size:24px!important}.pz9menu .ch5mh small{font-size:15px!important}
 .pz9menu .ch5mc .ch5lab{font-size:15px!important}
 .pz9menu .ch5mc .ch5opt{min-height:96px!important;padding:8px 6px!important}
 .pz9menu .ch5opt b{font-size:19px!important}.pz9menu .ch5opt small{font-size:14px!important}
 .pz9menu .ch5mc .ch5go{height:56px!important;font-size:24px!important;min-width:7em}.pz9menu .pz9bk{min-height:56px!important;font-size:18px!important}
}
@media (orientation:portrait) and (max-width:520px){
 .pz9st{padding:4px 0 8px!important}
 .pz9play{justify-content:center;gap:18px}
 .pz9tray{gap:12px;max-width:100vw}
 .pz9pc{min-width:112px;min-height:104px;border-radius:20px}
 .pz9pv{width:96px;height:68px}
 .pz9pc[data-k="an"] .pz9pv{width:150px;height:44px}
 .pz9pc small{font-size:17px}
 .pz9tag{min-height:56px;min-width:110px;font-size:20px}
}
@media (prefers-reduced-motion:reduce){.pz9map .pz9an,.pz9ga,.pz9wh .pz9sp{animation:none}.pz9map.roll{transition:none}}
body.lite .pz9map .pz9an,body.lite .pz9ga,body.lite .pz9wh .pz9sp{animation:none}
`;document.head.appendChild(st);
}catch(e){console.log('m8tg_puzzle9',e)}}).toString()+')()')})();
