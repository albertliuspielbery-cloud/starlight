/* ================= 3.0 遊樂園新遊戲「護照蓋章」（n30b_passport.js，畫面 pass30）—— 2026-12-08 星光工作室 Starlight Studio（原創，著作權與 IP 屬於星光工作室） =================
 * 完成第五十六章打開（亞洲），之後每完成一章多一洲（歐洲、美洲、非洲、大洋洲）。App 照第十季的購買鎖 window.__appOpen(55)。
 * 開始：大圖示卡選一洲 → 這一局拜訪 3 個國家（每局隨機國家、順序、天氣、路過的小動物）→ 每一國：跟朋友學你好、找國旗或找好吃的／有名的地方 → 把章蓋到護照上。
 * 沒有輸、不扣分、不倒數；做錯彈回來，第二次錯發光。結束卡：左「再玩一次」金色、右「回遊樂園」紫色。
 * 護照跟關卡同一本：window.PASS30（n30a2，存 V2.pass30）；蓋章同時 KEEP29.add('stamp30',代碼,{name,svg})（收藏櫃「護照章」）。寶石：每天第一次 3 顆、之後 1 顆（V2.pass30Day）。
 * 台詞：lines/PS30_pass.tsv（PS30_ 前綴；跟關卡的護照題共用國家句子）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const X=window.__s10data||{};const T10=X.T10||{};const CO=X.COUNTRY||{};const PC=X.PARK_CONT||{};
const T=k=>T10[k]||'';
const PIC=()=>window.__s10pic||{flag:c=>'',land:c=>'',food:c=>'',stamp:c=>''};
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icn=e=>{try{if(ICONART[e])return ICONART[e]}catch(_){}return ''};
const sayR=p=>{try{return say(p.filter(x=>x!=null&&x!==''))}catch(e){return Promise.resolve()}};
const sv2=()=>{try{save2()}catch(e){}};
const CONTS=[['as',56,'亞洲','elephant56','market56'],['eu',57,'歐洲','owl57','square57'],['am',58,'美洲','beaver58','falls58'],['af',59,'非洲','meerkat59','savanna59'],['oc',60,'大洋洲','platypus60','beach60']];
const appOK=()=>{try{if(typeof IS_APP==='undefined'||!IS_APP)return true;return typeof window.__appOpen==='function'?!!window.__appOpen(55):true}catch(e){return false}};
const webOK=()=>{try{return typeof s3Ok==='function'?!!s3Ok():true}catch(e){return true}};
function gate(){if(!((S.chDone|0)>=56))return 'ch';if(!appOK())return 'app';if(!webOK())return 'pw';return ''}
const contOpen=c=>(S.chDone|0)>=c[1];
Object.assign(T10,{});
const L={card:'護照蓋章！拜訪世界的朋友，把護照蓋滿章！',again:'再點一次，就可以進去玩喔！',lock:'完成第五十六章，就會打開喔！',lockApp:'這是第十季的遊戲，請爸爸媽媽到家長專區看看喔！',
 hi:'拿好星光護照，選一洲出發吧！',lockc:'完成下一章，就可以去這一洲喔！',end:'護照蓋了好多章！你是世界小旅行家！',newst:'新的護照章！',book:'我的護照',bookSay:'這是你的星光護照！蓋過章的國家都在這裡。',
 go:'出發囉！',fly:'星光飛船起飛囉！',stk:'我的貼紙'};
Object.keys(L).forEach(k=>{if(!T10['PS30_g_'+k])T10['PS30_g_'+k]=L[k]});
const G=k=>T('PS30_g_'+k)||L[k]||'';
try{const XX=window.__gateExt=window.__gateExt||{};XX.zones=Object.assign(XX.zones||{},{pass30:'games'});XX.gemDay=Object.assign(XX.gemDay||{},{pass30:'pass30Day'});XX.newest=['pass30'].concat((XX.newest||[]).filter(k=>k!=='pass30'));
 XX.pages=Object.assign(XX.pages||{},{pass30:'nature'});XX.page=Object.assign(XX.page||{},{pass30:'nature'})}catch(e){}
try{if(typeof UXPD!=='undefined')UXPD.pass30='拜訪世界的朋友，蓋滿護照'}catch(e){}
window.__PASS30G={gate};
/* ---------- 遊樂園禮物（第 56～60 章第 3、6、9 關第一次過關送）：護照貼紙 15 張，放進「護照蓋章」的「我的護照」貼紙頁，玩的時候也會貼在護照上 ---------- */
const GIFTS=[['ps30_bay',56,3,'下龍灣貼紙','land','vn'],['ps30_mango',56,6,'芒果糯米飯貼紙','food','th'],['ps30_taj',56,9,'白色圓頂貼紙','land','in'],
 ['ps30_clock',57,3,'大鐘塔貼紙','land','gb'],['ps30_pretzel',57,6,'扭結麵包貼紙','food','de'],['ps30_train',57,9,'小火車貼紙','obj','train'],
 ['ps30_maple',58,3,'楓葉貼紙','obj','maple'],['ps30_falls',58,6,'大瀑布貼紙','land','ca'],['ps30_cheese',58,9,'起司麵包球貼紙','food','br'],
 ['ps30_jeep',59,3,'吉普車貼紙','obj','jeep'],['ps30_boat',59,6,'小船貼紙','obj','boat'],['ps30_tagine',59,9,'尖帽子鍋貼紙','food','ma'],
 ['ps30_opera',60,3,'歌劇院貼紙','land','au'],['ps30_kiwi',60,6,'奇異果貼紙','food','nz'],['ps30_ship',60,9,'星光飛船貼紙','obj','ship']];
const GFB={vn:'🏝️',th:'🥭',in:'🏛️',gb:'🔔',de:'🥖',train:'🚂',maple:'🍁',ca:'💦',br:'🧀',jeep:'🚙',boat:'⛵',ma:'🍲',au:'🐚',nz:'🥝',ship:'🚀'};
let sgK=0;
const stickerIn=g=>{let a='';try{const A=window.ART30;if(A){a=g[4]==='land'?A.land(g[5]):g[4]==='food'?A.food(g[5]):A.obj&&A.obj(g[5])}}catch(e){}if(!a||a.length<30)a=icn(GFB[g[5]])||'';return a};
const stickerSVG=id=>{const g=GIFTS.find(x=>x[0]===id);if(!g)return '';const u='ps30s'+(++sgK).toString(36);const a=stickerIn(g);const vb=(String(a).match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${u}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFF0F8"/></radialGradient></defs><circle cx="32" cy="33" r="29" fill="#000" opacity=".08"/><circle cx="32" cy="31" r="29" fill="#FFFFFF"/><circle cx="32" cy="31" r="25" fill="url(#${u})"/><svg x="10" y="9" width="44" height="44" viewBox="${vb}">${String(a).replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg><path d="M50 12 L52 16 L56 17 L52 18 L50 22 L48 18 L44 17 L48 16Z" fill="#FFD24D"/></svg>`};
window.__PS30GIFT={GIFTS,svg:stickerSVG};
const gOwn=id=>{try{return !!(window.G22&&G22.has&&G22.has(id))}catch(e){return false}};
function gReg(){try{const G=window.G22;if(!G||!Array.isArray(G.ITEMS)||!G.ART)return false;
 GIFTS.forEach(([id,ch,lv,name])=>{if(!G.ITEMS.some(y=>y.id===id||(y.ch===ch&&y.lv===lv)))G.ITEMS.push({id,ch,lv,game:'pass30',name})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{pass30:'護照蓋章'});
 GIFTS.forEach(([id])=>{try{if(!Object.getOwnPropertyDescriptor(G.ART,id))Object.defineProperty(G.ART,id,{enumerable:true,configurable:true,get:()=>stickerSVG(id)});
  if(G.SIL&&!Object.getOwnPropertyDescriptor(G.SIL,id))Object.defineProperty(G.SIL,id,{enumerable:true,configurable:true,get:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="31" r="27" fill="#8C7CE6"/></svg>`})}catch(e){}});
 // 第五十六章開始玩以後，護照（貼紙頁）就可以看；出發去各洲還是要完成第五十六章
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'pass30'))Object.defineProperty(G.SCR,'pass30',{enumerable:true,configurable:true,get:()=>((S.chDone|0)>=55&&appOK()&&webOK())?'pass30':undefined})}catch(e){}
 return true}catch(e){console.log('ps30 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);
// 禮物卡「放進護照蓋章了！」旁邊的小圖示：G22 先問 __z7.parkIcon(畫面)，這裡補護照的卡片圖示（照 m9zr 浴室的做法）
try{const Z=window.__z7;if(Z&&typeof Z.parkIcon==='function'&&!Z.parkIcon.__ps30){const _pi=Z.parkIcon;Z.parkIcon=function(k){if(k==='pass30'){try{return art('i:pass30')}catch(e){}}return _pi.apply(this,arguments)};Z.parkIcon.__ps30=1}}catch(e){console.log('ps30 icon',e)}

/* ---------- 遊樂園卡片 ---------- */
function mkCard(g){if(!g||g.querySelector('[data-k="pass30"]'))return;const st=gate(),lk=st==='ch'||st==='app';
 const after=g.querySelector('[data-k="puzzle9"]')||g.querySelector('[data-k="globe8"]');
 const b=document.createElement('button');b.className='pcard'+(lk?' lockd':'');b.dataset.k='pass30';b.dataset.page='nature';b.style.setProperty('--dl','.9s');
 b.innerHTML=`<span class="pic">${art('i:pass30')}</span><b>護照蓋章</b><span>${st==='ch'?'完成第五十六章就會打開':'拜訪世界的朋友'}</span>${lk?`<span class="lk">${(()=>{try{return ICON.lock('#FFD98A')}catch(e){return ''}})()}</span>`:''}`;
 b.dataset.gz='games';try{const gz=window.__gate;if(gz&&document.querySelector('#screen>.park.gzon')&&gz.cur!=='games')b.classList.add('gzoff')}catch(e){}
 g.insertBefore(b,after?after.nextSibling:null)}
{const _pk=SCREENS.park;SCREENS.park=function(){const r=_pk.apply(this,arguments);try{mkCard($('#screen>.park>.pgrid')||$('.pgrid'));try{window.__parklock&&__parklock.fixCards()}catch(_){}}catch(e){console.log('park pass30',e)}return r}}
try{PARKS.push('pass30')}catch(e){}
let pickT=0;
document.addEventListener('click',e=>{try{if(S.screen!=='park')return;const c=e.target.closest&&e.target.closest('.pcard[data-k="pass30"]');if(!c)return;if(c.dataset.applk==='1')return;
 e.stopImmediatePropagation();e.preventDefault();const st=gate();const shake=()=>{c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')};
 if(st==='ch'){hush();sayR([G('lock')]);shake();return}
 if(st==='app'){hush();sayR([G('lockApp')]);shake();return}
 V2.parkSeen=V2.parkSeen||{};
 const enter=()=>{V2.parkSeen.pass30=(V2.parkSeen.pass30||0)+1;sv2();try{sfx('pop')}catch(_){}S.from='park';hush();go('pass30')};
 const tryEnter=()=>{if(st==='pw'&&typeof window.__s3Gate==='function')return window.__s3Gate(enter);enter()};
 if((V2.parkSeen.pass30||0)>=2||(c.classList.contains('uxsel')&&Date.now()-pickT<8000))return tryEnter();
 const g=c.parentNode;$$('.pcard.uxsel',g).forEach(x=>{x.classList.remove('uxsel');const h=x.querySelector('.uxhand');if(h)h.remove()});
 c.classList.add('uxsel');c.insertAdjacentHTML('beforeend','<span class="uxhand">'+(typeof CHAND!=='undefined'?CHAND:'')+'</span>');pickT=Date.now();try{sfx('pop')}catch(_){}hush();sayR([G('card'),{pause:250},G('again')])}catch(_){}},true);

/* ---------- 背景：場景＋會動的小生命（雲、飛機、小鳥；lite／reduced-motion 停） ---------- */
const scene=k=>{try{const B=window.BG56;if(B&&typeof B[k]==='function'){const s=B[k](800,450);if(s)return `<svg class="ps30bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">${s}</svg>`}}catch(e){}
 try{if(typeof CHBG!=='undefined'&&CHBG[k]){const s=CHBG[k](800,450);if(s)return `<svg class="ps30bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice">${s}</svg>`}}catch(e){}
 return `<svg class="ps30bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="ps30sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FC8FF"/><stop offset="1" stop-color="#FFE9C8"/></linearGradient></defs><rect width="800" height="450" fill="url(#ps30sky)"/><path d="M0 360 Q200 320 400 350 T800 340 V450 H0Z" fill="#9ED27A"/></svg>`};
const WEATHER=['day','sunset','stars'];
const life=w=>`<div class="ps30life ${w}" aria-hidden="true"><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i><span class="pl">${icn('✈️')}</span><span class="bd b1">${icn('🐦')}</span><span class="bd b2">${icn('🐦')}</span>${w==='stars'?'<i class="sx s1"></i><i class="sx s2"></i><i class="sx s3"></i>':''}</div>`;

/* ---------- 畫面 ---------- */
let tok=0;
SCREENS.pass30=function(){const g0=gate();const peek=g0==='ch'&&(S.chDone|0)>=55;if((g0==='ch'&&!peek)||g0==='app'){setTimeout(()=>{try{go('park')}catch(e){}},0);return}
 const my=++tok;const live=()=>my===tok&&S.screen==='pass30';const calm=RM();
 const host=document.getElementById('screen');
 host.innerHTML=`<div class="dball ps30g${calm?' calm':''}"><div class="phead"><button class="btn2 small p88back" id="ps30back">回遊樂園</button><h2 class="gtitle">護照蓋章</h2><button class="btn2 small" id="ps30book">${esc(G('book'))}</button></div><div class="ps30stage"></div></div>`;
 const stage=$('.ps30stage',host);$('#ps30back',host).onclick=()=>{tok++;hush();go('park')};$('#ps30book',host).onclick=()=>{sfx('pop');bookView()};
 menu();
 function menu(){stage.innerHTML=`<div class="ps30menu">${scene('market56')}${life('day')}<div class="ps30mcard"><h3>${esc(peek?G('lock'):G('hi'))}</h3><div class="ps30cs">${CONTS.map(c=>{const ok=contOpen(c);return `<button class="ps30cc${ok?'':' lockd'}" data-c="${c[0]}"><span class="ps30cf">${animal(c[3])}</span><b>${c[2]}</b>${ok?`<small>${stampsIn(c).filter(k=>PASS30.has(k)).length}／${stampsIn(c).length}</small>`:`<small>${(()=>{try{return ICON.lock('#B8A8E8')}catch(e){return '🔒'}})()}</small>`}</button>`}).join('')}</div></div></div>`;
  sayR([peek?G('lock'):G('hi')]);
  $$('.ps30cc',stage).forEach(b=>b.onclick=()=>{const c=CONTS.find(x=>x[0]===b.dataset.c);if(!contOpen(c)){b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');hush();sayR([G('lockc')]);return}sfx('pop');hush();round(c)})}
 function stampsIn(c){return c[0]==='am'?[...(PC['58']||[])]:(PC[String(c[1])]||[])}
 function round(c){const pool=stampsIn(c).filter(k=>CO[k]);const picks=shuffle(pool.slice()).slice(0,Math.min(3,pool.length));const w=pick(WEATHER);let ci=0,got=[];
  const next=()=>{if(!live())return;if(ci>=picks.length)return end();visit(picks[ci],c,w,nw=>{if(nw)got.push(picks[ci]);ci++;setTimeout(next,calm?200:700)})};
  stage.innerHTML=`<div class="ps30fly">${scene(c[4])}${life(w)}<div class="ps30ship">${icn('i:s10arc')}</div></div>`;sayR([G('fly')]);setTimeout(next,calm?300:1600);
  function end(){if(!live())return;let n=0;try{n=gems()}catch(e){}
   stage.innerHTML=`<div class="ps30end">${scene(c[4])}${life(w)}<div class="ps30ecard"><h3>${esc(G('end'))}</h3><div class="ps30es">${picks.map(k=>`<span class="ps30e1${got.includes(k)?' nw':''}">${PIC().stamp(k)}<small>${esc(CO[k].n)}</small>${got.includes(k)?`<i>${esc(G('newst'))}</i>`:''}</span>`).join('')}</div>
    <p class="ps30gem">${typeof gem==='function'?gem('#7FD8FF'):''}<span>＋${n}</span></p><div class="ps30eb"><button class="btn ps30again">再玩一次</button><button class="btn2 ps30home">回遊樂園</button></div></div></div>`;
   try{if(!calm)confetti()}catch(e){}sayR([G('end')]);$('.ps30again',stage).onclick=()=>{sfx('pop');hush();menu()};$('.ps30home',stage).onclick=()=>{tok++;hush();go('park')}}}
 function gems(){const k='pass30Day';const d=new Date().toDateString();const first=V2[k]!==d;V2[k]=d;const n=first?3:1;try{S.wallet+=n;save();renderBar&&renderBar()}catch(e){}sv2();return n}
 // 一個國家：說你好 → 國旗或好吃的／有名的地方（每局抽） → 蓋章
 function visit(k,c,w,done){const v=CO[k];const fr=c[3];const tasks=['hello',pick(v.land&&v.food?['flag','land','food']:['flag'])];let ti=0,miss=0;
  stage.innerHTML=`<div class="ps30v">${scene(c[4])}${life(w)}<div class="ps30vrow"><div class="ps30page"><div class="ps30pn">${PIC().flag(k)}<b>${esc(v.n)}</b></div><div class="ps30slot ps30gs" aria-label="蓋章的地方"></div>${(()=>{const o=GIFTS.filter(g=>gOwn(g[0]));return o.length?`<span class="ps30deco">${stickerSVG(pick(o)[0])}</span>`:''})()}</div><div class="ps30vt"></div></div><span class="ps30walk">${animal(fr)}</span></div>`;
  const vt=$('.ps30vt',stage),slot=$('.ps30gs',stage);
  const ok=el=>{try{sfx('ding22')}catch(e){}if(el)el.classList.add('s10ok')};
  const choose=(items,want,q,after)=>{miss=0;vt.innerHTML=`<div class="ps30opts">${items.map((h,i)=>`<button class="ps30o" data-i="${i}">${h}</button>`).join('')}</div>`;sayR([q]);const bs=$$('.ps30o',vt);
   bs.forEach(b=>b.onclick=()=>{if(vt.dataset.busy)return;if(+b.dataset.i===want){vt.dataset.busy=1;ok(b);setTimeout(()=>{delete vt.dataset.busy;after()},calm?150:900)}else{miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');try{sfx('wrong')}catch(e){}if(miss>=2){bs[want].classList.remove('hintglow');void bs[want].offsetWidth;bs[want].classList.add('hintglow')}}})};
  const run=()=>{if(!live())return;const t=tasks[ti];if(!t)return stampIt();
   if(t==='hello'){vt.innerHTML=`<div class="ps30hi"><span class="ps30hf">${animal(fr)}</span><span class="s10hb"><b>${esc(v.say)}</b><small>${esc(v.orig)}</small></span><button class="ps30spk" aria-label="再聽一次">${icn('🔊')}</button><button class="ps30heart">${icn('💗')}<b>${esc(T('PS30_btn')||'我說好了')}</b></button></div>`;
    sayR([T('PS30_hi_'+k),{pause:200},window.HW30?HW30.part(k):'',{pause:400},T('PS30_rep')]);$('.ps30spk',vt).onclick=()=>{sfx('pop');sayR([window.HW30?HW30.part(k):''])};
    $('.ps30heart',vt).onclick=e=>{if(vt.dataset.busy)return;vt.dataset.busy=1;ok(e.currentTarget);sayR([T('PS30_good')]);setTimeout(()=>{delete vt.dataset.busy;ti++;run()},calm?150:1000)};return}
   if(t==='flag'){const SIM=(a,b)=>(a==='au'&&b==='nz')||(a==='nz'&&b==='au');const ds=[];for(const x of shuffle(Object.keys(CO).filter(x=>x!==k&&!SIM(k,x)))){if(ds.length<2&&!ds.some(y=>SIM(x,y)))ds.push(x)}const ks=shuffle([k,...ds]);choose(ks.map(x=>PIC().flag(x)),ks.indexOf(k),T('S10T_fl_n_'+k),()=>{sayR([T('S10T_fl_a_'+k)]);ti++;run()});return}
   const ks=shuffle([k,...shuffle(Object.keys(CO).filter(x=>x!==k&&CO[x][t])).slice(0,2)]);const pic=x=>t==='land'?PIC().land(x):PIC().food(x);
   choose(ks.map(pic),ks.indexOf(k),T((t==='land'?'PS30_ld_':'PS30_fd_')+k),()=>{sayR([T((t==='land'?'PS30_lda_':'PS30_fda_')+k)]);ti++;run()})};
  function stampIt(){vt.innerHTML=`<div class="ps30sttask"><span class="ps30stp">${PIC().stamp(k)}</span><span class="ps30hint">${esc(T('PS30_st'))}</span></div>`;slot.classList.add('want');sayR([T('PS30_st')]);
   const stp=$('.ps30stp',vt);let fin=false;const put=()=>{if(fin)return;fin=true;slot.classList.remove('want');slot.innerHTML=PIC().stamp(k);slot.classList.add('stamped');stp.remove();try{sfx('gem')}catch(e){}try{if(!calm)burstEl(slot,10)}catch(e){}
    const nw=window.PASS30?PASS30.add(k):false;sayR([T('PS30_sta_'+k)]);setTimeout(()=>done(nw),calm?300:1500)};
   try{if(window.__s9t&&__s9t.drag9)__s9t.drag9(stp,{free:true,targets:()=>[slot],onDrop:put,onTap:put});else stp.onclick=put}catch(e){stp.onclick=put}slot.onclick=put}
  setTimeout(run,calm?100:500)}
 function bookView(){const all=CONTS.flatMap(c=>stampsIn(c));const ov=overlay(host,`<div class="card ps30bk"><h2>${esc(G('book'))}</h2><div class="ps30bkg">${all.map(k=>{const h=window.PASS30&&PASS30.has(k);return `<span class="ps30b1${h?'':' no'}">${h?PIC().stamp(k):`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#C8B8F0" stroke-width="4" stroke-dasharray="6 6"/></svg>`}<small>${esc(CO[k].n)}</small></span>`}).join('')}</div>
  <h3 class="ps30sth">${esc(G('stk'))}</h3><div class="ps30bkg ps30stk">${GIFTS.map(g=>{const h=gOwn(g[0]);return `<span class="ps30b1${h?'':' no'}">${h?stickerSVG(g[0]):`<svg viewBox="0 0 64 64"><circle cx="32" cy="31" r="25" fill="none" stroke="#D8C8F0" stroke-width="3" stroke-dasharray="5 5"/></svg>`}<small>${h?esc(g[3]):'？'}</small></span>`}).join('')}</div><button class="btn" id="ps30bkx">好棒！</button></div>`);
  sayR([G('bookSay')]);$('#ps30bkx',ov).onclick=()=>{hush();ov.remove()}}};
const st=document.createElement('style');st.id='n30b-css';st.textContent=`
.ps30g{position:relative;display:flex;flex-direction:column;height:100%}.ps30g .phead{position:relative;z-index:3}
.ps30stage{position:relative;flex:1;min-height:0;border-radius:22px;overflow:hidden;margin:4px}
.ps30stage>div{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.ps30bg{position:absolute;inset:0;width:100%;height:100%;z-index:0}
.ps30life{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.ps30life .cl{position:absolute;width:120px;height:40px;border-radius:30px;background:#fff;opacity:.8;animation:ps30cl 38s linear infinite}.ps30life .cl:before{content:'';position:absolute;left:24px;top:-22px;width:56px;height:56px;border-radius:50%;background:#fff}
.ps30life .c1{top:8%;left:-20%}.ps30life .c2{top:18%;left:-40%;animation-duration:52s;animation-delay:-20s;transform:scale(.7)}.ps30life .c3{top:4%;left:-30%;animation-duration:64s;animation-delay:-40s}
.ps30life .pl{position:absolute;top:12%;left:-12%;width:54px;height:54px;animation:ps30pl 16s linear infinite}.ps30life .pl svg,.ps30life .bd svg{width:100%;height:100%}
.ps30life .bd{position:absolute;width:30px;height:30px;top:26%;left:110%;animation:ps30bd 12s linear infinite}.ps30life .b2{top:32%;animation-delay:-5s;width:24px;height:24px}
.ps30life.sunset{background:linear-gradient(180deg,rgba(255,150,120,.28),transparent 60%)}.ps30life.stars{background:linear-gradient(180deg,rgba(30,30,90,.45),transparent 70%)}
.ps30life .sx{position:absolute;width:6px;height:6px;border-radius:50%;background:#FFF3B0;box-shadow:0 0 8px #FFF3B0;animation:ps30tw 2.4s ease-in-out infinite}.ps30life .s1{top:8%;left:20%}.ps30life .s2{top:14%;left:62%;animation-delay:-1s}.ps30life .s3{top:5%;left:84%;animation-delay:-1.6s}
@keyframes ps30cl{to{transform:translateX(160vw)}}@keyframes ps30pl{to{transform:translate(130vw,6vh)}}@keyframes ps30bd{0%{transform:translateX(0)}100%{transform:translateX(-140vw)}}@keyframes ps30tw{50%{opacity:.3}}
.ps30mcard,.ps30ecard{position:relative;z-index:2;background:linear-gradient(180deg,#5A3EC0,#7A5CE0);border-radius:26px;padding:14px 16px;color:#fff;box-shadow:0 8px 0 #3A2490;max-width:min(94vw,860px);text-align:center}
.ps30mcard h3,.ps30ecard h3{margin:0 0 10px;font-size:clamp(18px,2.6vw,26px);font-weight:400}
.ps30cs{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.ps30cc{width:clamp(110px,16vw,150px);min-height:clamp(130px,20vw,170px);border-radius:22px;border:none;background:#fff;color:#4A2EA8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 5px 0 #C8B8F0;cursor:pointer;font-family:inherit}
.ps30cc b{font-size:clamp(18px,2.4vw,22px);font-weight:400}.ps30cc small{font-size:16px;color:#8A7AB8;display:flex;align-items:center}.ps30cc small svg{width:22px;height:22px}
.ps30cc.lockd{opacity:.55}.ps30cf{width:clamp(64px,9vw,84px);height:clamp(64px,9vw,84px)}.ps30cf svg{width:100%;height:100%}
.ps30ship{position:relative;z-index:2;width:clamp(120px,22vw,200px);height:clamp(120px,22vw,200px);animation:ps30shp 1.6s ease-in-out infinite}.ps30ship svg{width:100%;height:100%}
@keyframes ps30shp{50%{transform:translateY(-12px)}}
.ps30vrow{position:relative;z-index:2;display:flex;gap:14px;align-items:center;justify-content:center;width:min(96vw,980px);flex-wrap:wrap}
.ps30page{background:#FFFDF4;border-radius:20px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:8px;box-shadow:0 6px 0 #5A3EC0;border-left:12px solid #6A4AD0;min-width:160px}
.ps30pn{display:flex;flex-direction:column;align-items:center}.ps30pn svg{width:120px;height:auto}.ps30pn b{font-size:22px;color:#4A2EA8;font-weight:400}
.ps30gs{width:110px;height:110px}
.ps30vt{background:rgba(255,255,255,.88);border-radius:22px;padding:12px;min-width:min(90vw,460px);display:flex;justify-content:center}
.ps30walk{position:absolute;bottom:4%;left:-12%;width:clamp(70px,10vw,100px);height:clamp(70px,10vw,100px);z-index:2;animation:ps30wk 14s linear infinite}.ps30walk svg{width:100%;height:100%}
@keyframes ps30wk{0%{transform:translateX(0)}100%{transform:translateX(125vw)}}
.ps30es{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}.ps30e1{position:relative;width:96px;display:flex;flex-direction:column;align-items:center}.ps30e1 svg{width:96px;height:96px}.ps30e1 small{font-size:16px}
.ps30e1 i{position:absolute;top:-8px;right:-10px;background:#FFD24D;color:#5A3A00;border-radius:999px;padding:2px 8px;font-size:13px;font-style:normal}
.ps30gem{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0}.ps30gem svg{width:28px;height:28px}
.ps30eb{display:flex;gap:14px;justify-content:center}.ps30eb .btn{order:0}.ps30eb .btn2{order:1}
.ps30bk{max-width:min(96vw,820px);max-height:94vh;overflow-y:auto}.ps30sth{margin:6px 0 0;color:#5A3AB0;font-size:18px;text-align:center}.ps30stk{grid-template-columns:repeat(5,minmax(0,1fr))}.ps30page{position:relative}.ps30deco{position:absolute;right:-14px;top:-14px;width:54px;height:54px;transform:rotate(12deg)}.ps30deco svg{width:100%;height:100%}.ps30bkg{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;margin:10px 0}.ps30b1{display:flex;flex-direction:column;align-items:center}.ps30b1 svg{width:100%;max-width:84px;height:auto}.ps30b1 small{font-size:14px;color:#5A3AB0}.ps30b1.no{opacity:.6}
@media (max-width:600px){.ps30bkg{grid-template-columns:repeat(4,minmax(0,1fr))}.ps30page{flex-direction:row;min-width:0}.ps30pn svg{width:80px}.ps30gs{width:80px;height:80px}}
@media (max-height:500px){.ps30cc{min-height:110px}.ps30cf{width:56px;height:56px}.ps30walk{display:none}}
.ps30g.calm .ps30life *,.ps30g.calm .ps30ship,.ps30g.calm .ps30walk{animation:none!important}.ps30g.calm .ps30walk{left:4%}
@media (prefers-reduced-motion:reduce){.ps30life *,.ps30ship,.ps30walk{animation:none!important}.ps30walk{left:4%}}
body.lite .ps30life *,body.lite .ps30ship,body.lite .ps30walk{animation:none!important}`;document.head.appendChild(st);
}catch(e){console.log('n30b',e);window.__ps30err=String(e&&e.stack||e)}
}).toString()+')()')})();
