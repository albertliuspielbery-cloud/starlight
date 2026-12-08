/* ================= 3.0 第十季「星光世界之旅」第五十六～六十章（n30a1_s10logic.js，接進遊戲） =================
   2026-12-08　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室。
   接法照第九季 m8tc_s9logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）。
   資料：window.__s10data（n30a0_s10data.js，dev/gen_s10.py 從 dev/s10_data.py 產生）。沒有資料或第九季沒接上：第十季不接。
   美術：B30 的 ART30、S56、BG56、CH56、PET56（mods/n30e_art.js）。n30e 排在這個檔後面 → 一律「用到的那一刻」才讀；沒有圖用暫代圖（現有背景、圓圓的暫代朋友）。
   新題型、你好錄音、護照：n30a2_types.js；寫字：n30a3_write10.js；遊樂園護照蓋章：n30b_passport.js。
   第六十章：季獎狀「星光世界小使者」之後，頒「注音字母小達人」獎盃和證書（可以存成圖片）＋「我會的字」大表（點字會念）。
   動畫：只用淡入、移動、亮光；沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s10: 找不到 __ev，沒有接上');return}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s10data||{};
const DATA={D:X.S10D,Q:X.S10Q||[],FIN:X.S10FIN,ZY:X.ZY60||{},QTAG:X.S10QTAG||{},PT:X.S10PT||[],DEX:X.S10DEX||[],SEG:X.SEG10||null,TH:X.S10TH||null,PARENT:X.S10PARENT||null,FB:X.S10FB||{},HANDS:X.S10HANDS||[],CO:X.COUNTRY||{},FLAGFB:X.FLAGFB||{}};
if(!DATA.D||!DATA.FIN){console.log('s10: 還沒有 S10D／S10FIN，第十季先不接');window.__s10={off:1};return}
if(!window.__s9||window.__s9.off){console.log('s10: 第九季沒有接上，第十季先不接');window.__s10={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:10,cn:'十',arc:'第十二段',arcT:'星光世界之旅',c0:56,stage:'stage12',stageName:'第五十六～六十章',prevFin:'.fin9',prevP:'p.s9',
 cert:'星光世界小使者',certKey:'cert10_',zyKey:'zy60_',ic:'i:s10arc',icFB:'i:globe8',
 icons:['🐘','🏰','🍁','🦓','🏝️'],chic:['i:s10c56','i:s10c57','i:s10c58','i:s10c59','i:s10c60'],
 fallbackBG:{market56:'world13',square57:'world13',falls58:'creek38',savanna59:'meadow37',beach60:'cloud'}};
const CH10=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：55～59
const D10=DATA.D,Q10=DATA.Q,FIN10=DATA.FIN,ZY=DATA.ZY;
SZ.arcSay=FIN10.arc||'第十季，星光世界之旅！';
const inS10=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s10: CHAPTERS.length='+CHAPTERS.length+'（第十季要接在第五十五章後面）');if(CHAPTERS.length>CI0){window.__s10={off:1};return}}
window.__s10on=1;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const IS_APPX=()=>{try{return typeof IS_APP!=='undefined'&&!!IS_APP}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CNUM=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const chCN=c=>(D10[c]&&D10[c].cn)||CNUM(c);
const hasIA=k=>{try{return !!k&&typeof ICONART!=='undefined'&&!!ICONART[k]}catch(e){return false}};
const icOr=(k,fb)=>hasIA(k)?k:fb;
const inner=svg=>String(svg||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=svg=>(String(svg||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const nest=(svg,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vbOf(svg)}">${inner(svg)}</svg>`;
let gK=0;const gid=()=>'s10g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
/* ---------- 美術：用到的那一刻才讀（B30 的 n30e 排在後面） ---------- */
const artOn=()=>{try{const A=window.S56;return window.S10ART!==false&&(!A||A.LIVE!==false&&A.off!==true)}catch(e){return false}};
const A10=()=>artOn()&&window.S56||{};
const ART=()=>artOn()&&window.ART30||null;
const BG10=()=>artOn()&&window.BG56||{};
const CHX=()=>artOn()&&window.CH56||{};
const PET10=()=>artOn()&&window.PET56||null;
const call=(f,...a)=>{try{const A=ART();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>30)return String(s)}}catch(e){console.log('art30',f,e)}return ''};
window.__s10art=()=>({on:artOn(),missing:['ART30','S56','BG56','CH56','PET56'].filter(k=>!window[k])});

/* ---------- 1. 國旗、地方、食物、章：ICONART 的 getter（B30 有圖用 B30 的，沒有用退路） ---------- */
const FUQ={n:0};
const uniq=s=>{const n='_f'+(++FUQ.n).toString(36);const ids=new Set();String(s).replace(/\sid="([^"]+)"/g,(m,i)=>{ids.add(i);return m});let o=String(s);ids.forEach(i=>{o=o.split('"'+i+'"').join('"'+i+n+'"').split('#'+i+')').join('#'+i+n+')').split('#'+i+'"').join('#'+i+n+'"')});return o};
const flagFB=c=>{const s=DATA.FLAGFB[c];if(s)return uniq(s);const nm=(DATA.CO[c]||{}).n||c;return `<svg viewBox="0 0 120 80"><rect x="4" y="8" width="112" height="64" rx="8" fill="#E8F0FF"/><text x="60" y="48" font-size="18" text-anchor="middle" fill="#3A2A6A">${esc(nm)}</text></svg>`};
const flag10=c=>call('flag',c)||`<svg viewBox="0 0 120 80">${nest(flagFB(c),12,10,96,64)}</svg>`;
// 地方、食物的退路：圓角卡＋簡單圖示（遊戲現有的 emoji 圖）
const LFB={tw:'🏙️',vn:'🏝️',th:'🏛️',in:'🏛️',jp:'🗻',gb:'🔔',de:'🏰',es:'⛪',fr:'🗼',it:'🗼',ca:'💦',mx:'🪨',br:'🌳',us:'🏞️',ke:'🦓',ma:'🏜️',eg:'🌊',au:'🐚',nz:'🐑'};
const FFB={tw:'🧋',vn:'🍲',th:'🥭',in:'🍲',jp:'🍙',gb:'🐟',de:'🥖',es:'🦐',fr:'🥐',it:'🍝',ca:'🍁',mx:'🌮',br:'🧀',us:'🍔',ke:'🌽',ma:'🍲',eg:'🥖',au:'🥧',nz:'🥝'};
const emo=(e,bg)=>{let a='';try{a=hasIA(e)?inner(ICONART[e]):''}catch(_){}return `<svg viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="18" fill="${bg}"/>${a?`<svg x="16" y="16" width="68" height="68" viewBox="${vbOf(ICONART[e])}">${a}</svg>`:`<circle cx="50" cy="50" r="24" fill="#FFE27A"/>`}</svg>`};
const land10=c=>call('land',c)||emo(LFB[c]||'🗺️','#DDF0FF');
const food10=c=>call('food',c)||emo(FFB[c]||'🍽️','#FFF0D8');
const STC={tw:'#E84A5F',vn:'#DA251D',th:'#2D2A4A',in:'#FF9933',jp:'#BC002D',gb:'#012169',de:'#DD0000',es:'#AA151B',fr:'#0055A4',it:'#009246',ca:'#D80621',mx:'#006847',br:'#009C3B',us:'#3C3B6E',ke:'#006600',ma:'#C1272D',eg:'#CE1126',au:'#00008B',nz:'#00247D'};
const stampFB=c=>{const col=STC[c]||'#7A5CE0';const g=gid();return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#FFFDF4" opacity=".9"/><circle cx="50" cy="50" r="42" fill="none" stroke="${col}" stroke-width="5"/><circle cx="50" cy="50" r="34" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="3 3"/>${c==='done'?`<path d="M50 22 L57 40 L76 41 L61 53 L66 72 L50 61 L34 72 L39 53 L24 41 L43 40Z" fill="${col}"/>`:nest(flagFB(c),26,34,48,32)}</svg>`};
const stamp10=c=>call('stamp',c)||stampFB(c);
window.__s10pic={flag:flag10,land:land10,food:food10,stamp:stamp10,flagFB,uniq};
const defIA=(k,f)=>{try{if(Object.prototype.hasOwnProperty.call(ICONART,k))return;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return f()}catch(e){return ''}}})}catch(e){console.log('ia10',k,e)}};
Object.keys(DATA.CO).forEach(c=>{defIA('i:fl30_'+c,()=>flag10(c));defIA('i:ld30_'+c,()=>land10(c));defIA('i:fd30_'+c,()=>food10(c));defIA('i:st30_'+c,()=>stamp10(c))});
const PASSPIC=()=>{const o=call('obj','passport');if(o)return o;const g=gid();return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A6FE8"/><stop offset="1" stop-color="#5A3EC0"/></linearGradient></defs><rect x="14" y="8" width="36" height="48" rx="6" fill="url(#${g})"/><rect x="14" y="8" width="6" height="48" rx="3" fill="#4A2EA8"/><circle cx="34" cy="28" r="8" fill="none" stroke="#FFD24D" stroke-width="2.4"/><path d="M34 20 V36 M26 28 H42" stroke="#FFD24D" stroke-width="1.4"/><path d="M34 42 L36 46 L40 46 L37 49 L38 53 L34 51 L30 53 L31 49 L28 46 L32 46Z" fill="#FFE27A"/><rect x="18" y="12" width="4" height="40" rx="2" fill="#FFFFFF" opacity=".25"/></svg>`};
defIA('i:pass30',PASSPIC);
defIA('i:s10arc',()=>{const o=call('obj','ship');if(o)return o;const g=gid();return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFB33A"/></linearGradient></defs><circle cx="32" cy="32" r="26" fill="#7FC8FF"/><path d="M12 38 Q32 22 52 38 Q32 48 12 38Z" fill="url(#${g})"/><circle cx="32" cy="30" r="7" fill="#BFE8FF"/><path d="M18 22 L20 26 L24 26 L21 29 L22 33 L18 31 L14 33 L15 29 L12 26 L16 26Z" fill="#FFFFFF"/><circle cx="24" cy="22" r="5" fill="#fff" opacity=".35"/></svg>`});
CH10.forEach((c,k)=>defIA(SZ.chic[k],()=>{try{const A=ART();if(A&&typeof A.chic==='function'){const s=A.chic(c);if(s)return s}}catch(e){}
 const st=DATA.CO&&X.STAMP?(X.STAMP[String(c)]||[])[0]:'';const g=gid();
 return `<svg viewBox="0 0 64 64"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF8D8"/><stop offset="1" stop-color="#FFD24D"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#${g})"/><circle cx="32" cy="32" r="24" fill="#FFFDF4"/>${st?nest(flag10(st),12,18,40,28):''}<circle cx="22" cy="20" r="4" fill="#fff" opacity=".6"/></svg>`}));

/* ---------- 2. 新朋友（AN）和背景 ---------- */
const SH=`<ellipse cx="50" cy="95" rx="24" ry="4" fill="#000" opacity=".12"/>`;
const CHEEK=(y,a=36,b=64)=>`<ellipse cx="${a}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/><ellipse cx="${b}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/>`;
const EYE=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#2A1A14"/><circle cx="${x+.9}" cy="${y-.9}" r="1" fill="#fff"/>`;
// 暫代朋友（B30 的圖沒有時）：圓潤全身、平塗、沒有黑描邊
const PH_FR={
 elephant56:`${SH}<ellipse cx="50" cy="70" rx="26" ry="20" fill="#A8B8D8"/><rect x="30" y="80" width="10" height="14" rx="5" fill="#98A8C8"/><rect x="60" y="80" width="10" height="14" rx="5" fill="#98A8C8"/><circle cx="50" cy="42" r="22" fill="#B8C8E8"/><ellipse cx="28" cy="42" rx="10" ry="13" fill="#A8B8D8"/><ellipse cx="72" cy="42" rx="10" ry="13" fill="#A8B8D8"/><path d="M50 50 Q50 66 60 68" stroke="#B8C8E8" stroke-width="8" fill="none" stroke-linecap="round"/>${EYE(42,38)}${EYE(58,38)}${CHEEK(48,38,62)}<rect x="60" y="56" width="16" height="18" rx="5" fill="#FF8FB8"/>`,
 owl57:`${SH}<ellipse cx="50" cy="64" rx="26" ry="28" fill="#B89A72"/><ellipse cx="50" cy="70" rx="16" ry="18" fill="#F2E2C8"/><path d="M28 40 L32 22 L42 34Z M72 40 L68 22 L58 34Z" fill="#A88A62"/><circle cx="40" cy="46" r="9" fill="#FFFDF4" stroke="#C8A070" stroke-width="2"/><circle cx="60" cy="46" r="9" fill="#FFFDF4" stroke="#C8A070" stroke-width="2"/>${EYE(40,46)}${EYE(60,46)}<path d="M47 54 L50 59 L53 54Z" fill="#FFB33A"/><circle cx="50" cy="84" r="5" fill="#FFD24D"/>`,
 beaver58:`${SH}<ellipse cx="72" cy="86" rx="16" ry="7" fill="#8A5A3A"/><ellipse cx="48" cy="68" rx="24" ry="22" fill="#B87A4A"/><ellipse cx="48" cy="74" rx="14" ry="14" fill="#E8C8A0"/><circle cx="48" cy="40" r="20" fill="#C88A5A"/><circle cx="32" cy="26" r="6" fill="#B87A4A"/><circle cx="64" cy="26" r="6" fill="#B87A4A"/>${EYE(41,38)}${EYE(55,38)}<ellipse cx="48" cy="47" rx="6" ry="4" fill="#5A3A2A"/><rect x="45" y="50" width="6" height="6" rx="1" fill="#fff"/>${CHEEK(46,36,60)}`,
 meerkat59:`${SH}<ellipse cx="50" cy="66" rx="16" ry="26" fill="#E0C08A"/><ellipse cx="50" cy="70" rx="9" ry="18" fill="#F4E2C0"/><ellipse cx="50" cy="32" rx="14" ry="15" fill="#E8CA98"/><ellipse cx="44" cy="30" rx="5" ry="6" fill="#6A4A2A"/><ellipse cx="56" cy="30" rx="5" ry="6" fill="#6A4A2A"/>${EYE(44,30)}${EYE(56,30)}<ellipse cx="50" cy="40" rx="3" ry="2" fill="#4A2A1A"/>${CHEEK(38,40,60)}<rect x="40" y="86" width="7" height="8" rx="3" fill="#D0B07A"/><rect x="53" y="86" width="7" height="8" rx="3" fill="#D0B07A"/>`,
 platypus60:`${SH}<ellipse cx="50" cy="70" rx="28" ry="20" fill="#8A6A4A"/><ellipse cx="50" cy="44" rx="20" ry="17" fill="#9A7A5A"/><ellipse cx="50" cy="56" rx="14" ry="6" fill="#5A4A4A"/><ellipse cx="50" cy="28" rx="18" ry="5" fill="#FFD24D"/><path d="M38 28 Q50 14 62 28Z" fill="#FFE27A"/>${EYE(42,42)}${EYE(58,42)}${CHEEK(50,36,64)}<ellipse cx="80" cy="82" rx="10" ry="6" fill="#7A5A3A"/>`};
const PH_AN=(c1,c2)=>`<ellipse cx="50" cy="90" rx="26" ry="5" fill="#000" opacity=".12"/><ellipse cx="50" cy="66" rx="26" ry="24" fill="${c1}"/><circle cx="50" cy="40" r="22" fill="${c1}"/><circle cx="34" cy="22" r="8" fill="${c2}"/><circle cx="66" cy="22" r="8" fill="${c2}"/>${EYE(42,40)}${EYE(58,40)}<ellipse cx="50" cy="50" rx="6" ry="4" fill="${c2}"/>${CHEEK(50,38,62)}`;
const friendSVG=k=>{try{const C=CHX();if(C[k]&&typeof C[k].f==='function'){const s=C[k].f();if(s)return s}}catch(e){}const s=call('friend',k,'stand');if(s)return inner(s);return PH_FR[k]||PH_AN('#F2B48A','#A8643A')};
const helpers=new Set();CH10.forEach(c=>{const D=D10[c];helpers.add(D.helper0);D.levels.forEach(L=>helpers.add(L[1]))});(FIN10.f||[]).forEach(([k])=>helpers.add(k));(DATA.PT||[]).forEach(p=>helpers.add(p[3]));
helpers.forEach(k=>{if(!k||Object.prototype.hasOwnProperty.call(AN,k))return;
 try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return friendSVG(k)},set(v){Object.defineProperty(AN,k,{configurable:true,enumerable:true,writable:true,value:v})}})}catch(e){console.log('an10',k,e)}});
const BGKEYS=['market56','square57','falls58','savanna59','beach60','airport56','train57','maple58','boat59','ship60','bay56','taj56','gears57','castle57','market58','rain58','desert59','party60','fin60'];
const MAINBG=CH10.map(c=>D10[c].bg);
const mainOf=k=>{const i=['56','57','58','59','60'].find(n=>k.endsWith(n));return i?D10[+i].bg:'market56'};
const fbBG=(k,W,H)=>{const fb=SZ.fallbackBG[mainOf(k)]||'cloud';try{if(CHBG[fb]&&CHBG[fb]!==CHBG[k])return CHBG[fb](W,H)}catch(e){}return ''};
const bgFn=k=>function(W,H){let d='';try{const B=BG10();if(B&&typeof B[k]==='function')d=B[k](W,H)}catch(e){console.log('bg56',k,e)}
 if(!d)return fbBG(k,W,H);if(window.__mkVeil)d+=`<rect x="-400" y="0" width="${W+800}" height="${H}" fill="#FFFFFF" opacity=".22"/>`;return d};
BGKEYS.forEach(k=>{if(!CHBG[k])CHBG[k]=bgFn(k)});
// 題目畫面背景：每一關輪流用這一章的 3～4 個場景（B30 的 BG56 有那一張才用，沒有用主場景）
const SCN10={56:['market56','bay56','taj56','airport56'],57:['square57','gears57','castle57','train57'],58:['falls58','market58','rain58','maple58'],59:['savanna59','boat59','desert59'],60:['beach60','party60','ship60']};
const lvScene=(c,lv)=>{try{const B=BG10();const L=(SCN10[c]||[]).filter(k=>B&&typeof B[k]==='function');if(!L.length)return D10[c].bg;return L[(lv|0)%L.length]}catch(e){return D10[c].bg}};
window.__s10scene=lvScene;
try{if(window.RD40BG)BGKEYS.forEach(k=>{if(!CHBG[k])return;const main=MAINBG.includes(k);RD40BG[k]=(W,H)=>{let kk=k;try{if(main&&S.screen==='stage'&&!S.pmode&&inS10(S.ch)&&CHAPTERS[S.ch].bg===k)kk=lvScene(S.ch+1,S.level)}catch(e){}return CHBG[kk](W,H)}})}catch(e){}
try{const _d10=decor2;decor2=function(id){if(BGKEYS.includes(id)&&CHBG[id]){let own=false;try{own=CHAPTERS[S.ch].bg===id&&!S.pmode}catch(e){}
  if(!own){const fn=CHBG[id];delete CHBG[id];try{return _d10(id)}finally{CHBG[id]=fn}}}return _d10(id)}}catch(e){}

/* ---------- 3. 題庫和標籤顏色 ---------- */
Object.assign(QTAG,DATA.QTAG);
const Q10_0=QUIZ.length;Q10.forEach(q=>QUIZ.push(JSON.parse(JSON.stringify(q))));window.__s10Q0=Q10_0;

/* ---------- 4. 獎品（S10D[c].prize：pet、dress／boy、room） ---------- */
const PZ=c=>D10[c].prize||{};
const GIFT={};const ROOM10=[];
const NAMEI=id=>(ITEM[id]||{}).name||'';
CH10.forEach(c=>{const P=PZ(c);const g=[];
 if(P.pet){ITEMS.push({id:P.pet[0],slot:'pet',name:P.pet[1],price:0,chapter:c});g.push(P.pet[0])}
 if(P.dress||P.boy){const it=ISBOY?(P.boy||P.dress):(P.dress||P.boy);ITEMS.push({id:it[0],slot:'dress',name:it[1],price:0,chapter:c});g.push(it[0])}
 if(P.room)ROOM10.push([P.room[0],P.room[1],P.room[2],c]);
 GIFT[c]=g});
// 衣服：先借現有的（暫代），所有 mod 跑完以後（B30 的 n30e 在後面）有 S56.DRESS／S56.BOY 就換成真的
const dressFB=()=>CH10.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_vest37||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress56',e)}});
dressFB();
ITEMS.forEach(i=>{ITEM[i.id]=i});
// 寵物：ICONPET → ICONART（PET56.kiwi30 有就用，沒有用簡單的圓圓奇異鳥）
const PH_PET=a=>{const g=gid();return `<svg viewBox="0 0 120 120" ${a||''} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#C8A070"/><stop offset="1" stop-color="#8A6440"/></radialGradient></defs><ellipse cx="60" cy="110" rx="30" ry="5" fill="#000" opacity=".12"/>
 <path d="M48 94 L44 108 M44 108 L38 110 M44 108 L48 111 M70 94 L74 108 M74 108 L80 110 M74 108 L70 111" stroke="#E8A860" stroke-width="4" stroke-linecap="round" fill="none"/>
 <ellipse cx="60" cy="74" rx="34" ry="28" fill="url(#${g})"/><path d="M36 70 q6 -4 10 0 M50 84 q6 -4 10 0 M68 66 q6 -4 10 0" stroke="#7A5434" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/>
 <g class="pbhead"><circle cx="88" cy="52" r="15" fill="#A47C52"/><path d="M100 56 Q116 64 118 76" stroke="#F0D8A8" stroke-width="4" fill="none" stroke-linecap="round"/>${EYE(92,48)}<ellipse cx="84" cy="58" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/></g><ellipse cx="46" cy="60" rx="8" ry="5" fill="#fff" opacity=".18"/></svg>`};
const PETS10=CH10.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS10.forEach(id=>{try{const key='i:s10pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=PET10();if(P&&typeof P[id]==='function')return P[id]('','',2)}catch(e){console.log('pet56',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]={h:[88,40],n:[82,64],s:.9};
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]={hd:'pb',pv:[88,52]}}catch(e){console.log('pet10reg',e)}});
// 所有 mod 跑完以後：換上 B30 的衣服、寵物錨點，呼叫 S56.hook()
setTimeout(()=>{try{const A=A10();CH10.forEach(c=>{const P=PZ(c);
   if(P.dress&&A.DRESS&&A.DRESS[P.dress[0]])DRESS[P.dress[0]]=Object.assign({},A.DRESS[P.dress[0]]);
   if(P.boy&&A.BOY&&A.BOY[P.boy[0]])BFIT[P.boy[0]]=Object.assign({},A.BOY[P.boy[0]],{n:P.boy[1],chapter:c})});
  const PP=PET10();PETS10.forEach(id=>{if(PP&&PP.anchor)ACCANCH[id]=Object.assign({},ACCANCH[id],PP.anchor);if(PP&&PP.p19&&window.__p19&&__p19.K)__p19.K[id]=PP.p19});
  if(typeof A.hook==='function'&&window.__s56hooked!==1){A.hook();window.__s56hooked=1}}catch(e){console.log('s56hook',e)}},0);
// 房間：新的一格「世界角落」world30（第 57 章世界地圖牆、第 58 章紀念品架；兩個都有可以選「地圖牆和紀念品架」）
const WSLOT=['world30','世界角落'];
if(ROOM10.length&&!ROOMITEMS.world30)ROOMITEMS.world30=[['none','空空的角落',0]];
ROOM10.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH='world30both',BOTHN='地圖牆和紀念品架';
if(ROOM10.length>=2&&ROOMITEMS.world30){const lastC=Math.max(...ROOM10.map(r=>r[3]));RMPRIZE.push(['world30',BOTH,BOTHN,lastC]);ROOMITEMS.world30.push([BOTH,BOTHN,999])}
const RPOS={worldmap30:[108,28,72],shelf30:[748,128,48]};   // 照 B30 第 2 輪（書架上面的空牆、右邊）
const stamped=()=>{try{return window.PASS30?PASS30.list():[]}catch(e){return []}};
const PH_ROOM={
 worldmap30:()=>{const g=gid();const on=new Set(stamped());const pts={vn:[66,40],th:[63,42],in:[58,40],gb:[44,22],de:[47,24],es:[43,30],ca:[16,20],mx:[14,36],br:[26,52],ke:[52,48],ma:[42,34],eg:[52,34],au:[74,60],nz:[84,66]};
  return `<svg viewBox="0 0 100 80"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEBFF"/><stop offset="1" stop-color="#9FD4F5"/></linearGradient></defs><rect x="2" y="2" width="96" height="76" rx="6" fill="#E8C898"/><rect x="6" y="6" width="88" height="68" rx="4" fill="url(#${g})"/>
  <path d="M10 18 Q20 10 28 16 Q30 28 20 34 Q14 40 18 46 Q12 44 10 34Z M24 46 Q32 48 32 58 Q28 68 24 70 Q20 60 22 52Z M40 18 Q50 14 54 20 Q50 26 44 26Z M42 30 Q54 28 58 36 Q58 50 50 56 Q44 48 42 40Z M56 18 Q74 14 84 22 Q82 34 70 40 Q62 44 58 34Z M70 56 Q80 52 82 60 Q78 66 70 64Z M84 64 L88 70 L84 72Z" fill="#9ED27A"/>
  ${Object.entries(pts).map(([k,[x,y]])=>`<circle cx="${x}" cy="${y}" r="${on.has(k)?3.2:2}" fill="${on.has(k)?'#FFD24D':'#FFFFFF'}" opacity="${on.has(k)?1:.7}"/>${on.has(k)?`<circle cx="${x}" cy="${y}" r="5.5" fill="#FFE27A" opacity=".35"/>`:''}`).join('')}
  <path d="M63 45 l1.6 3.4 3.8 .4 -2.8 2.6 .8 3.7 -3.4 -1.9 -3.4 1.9 .8 -3.7 -2.8 -2.6 3.8 -.4Z" fill="#FF6F91" transform="translate(6 -6) scale(.6)"/></svg>`},
 shelf30:()=>{const g=gid();const st=stamped().slice(0,6);return `<svg viewBox="0 0 100 100"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8C090"/><stop offset="1" stop-color="#C89868"/></linearGradient></defs>
  <rect x="8" y="10" width="84" height="84" rx="6" fill="url(#${g})"/><rect x="12" y="14" width="76" height="76" rx="4" fill="#FFF4E0"/><rect x="12" y="50" width="76" height="5" fill="#C89868"/><rect x="12" y="84" width="76" height="5" fill="#C89868"/>
  <path d="M22 50 L26 30 L34 30 L38 50Z" fill="#7FC8FF"/><circle cx="30" cy="27" r="5" fill="#FFD24D"/><rect x="46" y="34" width="14" height="16" rx="3" fill="#FF8FB8"/><path d="M68 50 Q66 36 74 34 Q82 36 80 50Z" fill="#9ED27A"/>
  ${st.map((c,i)=>nest(stampFB(c),14+i*12.5,62,12,12)).join('')}<rect x="14" y="16" width="6" height="70" rx="3" fill="#fff" opacity=".3"/></svg>`}};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt=id=>{try{const A=A10();if(typeof A.roomPlace==='function'){const r=A.roomPlace(id);if(r)return r;const p=RPOS[id];const r2=A.roomPlace(id,p[0],p[1],p[2]);if(r2)return r2}}catch(e){console.log('room56',e)}
 const p=(A10().ROOMPOS||{})[id]||RPOS[id];const svg=phRoom(id);const h=id==='worldmap30'?Math.round(p[2]*.8):p[2];return svg.replace('<svg ',`<svg class="s10rm s10rm-${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${h}" `)};
const tabOn=()=>{try{return S.screen==='room'&&!!document.querySelector('.tab[data-s="world30"][aria-selected="true"]')}catch(e){return false}};
const slotVal=()=>{try{if(tabOn()){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet('world30')};
if(ROOM10.length){const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=slotVal();
  if(v===BOTH){ROOM10.forEach(r=>{R.bg=(R.bg||'')+roomArt(r[1])})}else if(v&&v!=='none'&&ROOM10.some(r=>r[1]===v))R.bg=(R.bg||'')+roomArt(v)}catch(e){console.log('room10',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumbOne=id=>{try{const A=A10();if(typeof A.roomThumb==='function'){const t=A.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const EMPTY=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="20" width="56" height="40" rx="4" fill="none" stroke="#B8CCE0" stroke-width="3" stroke-dasharray="4 6"/></svg>`;
function thumb(v){if(v===BOTH){const a=thumbOne('worldmap30'),b=thumbOne('shelf30');return `<svg ${XS} viewBox="0 0 200 100">${nest(a,0,0,100,100)}${nest(b,100,0,100,100)}</svg>`}
 if(v==='worldmap30'||v==='shelf30')return thumbOne(v);return EMPTY}
const fillT=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s10tn${wide?' s10w':''}">${thumb(v)}</span>`};
function scrollRight(){try{const scr=document.querySelector('.rmscroll');if(!scr||scr.scrollWidth<=scr.clientWidth+4)return;const x=scr.scrollWidth-scr.clientWidth;try{scr.scrollTo({left:x,behavior:RM()?'auto':'smooth'})}catch(e){scr.scrollLeft=x}}catch(e){}}
if(ROOM10.length){const _rm=SCREENS.room;SCREENS.room=function(sel){
  try{const want=s10Open(CI0)&&S.chDone>=SZ.c0+1;const k=ROOMSLOTS.findIndex(x=>x[0]==='world30');if(want&&k<0)ROOMSLOTS.push(WSLOT);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel==='world30')sel='bed'}catch(e){}
  const r=_rm.call(this,sel);
  try{const tab=document.querySelector('.tab[data-s="world30"]');if(tab){const ti=tab.querySelector('.p88ti');if(ti)fillT(ti,roomGet('world30'),roomGet('world30')===BOTH)}
   if(sel==='world30'){document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fillT(th,v,v===BOTH);else if(!b.querySelector('.s10tn'))b.insertAdjacentHTML('afterbegin',`<span class="s10tn s10sm">${thumb(v)}</span>`);
     b.addEventListener('click',()=>{requestAnimationFrame(()=>requestAnimationFrame(scrollRight))})});
    requestAnimationFrame(()=>requestAnimationFrame(scrollRight));setTimeout(scrollRight,400)}}catch(e){console.log('room10thumb',e)}
  return r}}
window.__s10GIFT=GIFT;

/* ---------- 5. 大地圖第十二段、章節 ---------- */
CH10.forEach((c,k)=>{const D=D10[c];const col=DATA.QTAG[D.tag]||'#B8C8F0';
 WORLD.push({i:c-1,ic:()=>art(icOr(SZ.chic[k],SZ.icons[k])),c:D.wc||[col,'#2A3A7A'],name:D.name})});
ARCS.push({t:SZ.arcT,n:SZ.arc,from:CI0,ic:()=>art(icOr(SZ.ic,SZ.icFB)),say:SZ.arcSay});
CH10.forEach(c=>{const D=D10[c];
 const lv=D.levels.map(L=>L_(L[0],L[1],D.bg,L[3].slice(),L[4],L[5]));
 CHAPTERS.push({name:D.name,title:D.title,levels:lv,bg:D.bg,mix:[...S2MIX,'quiz:'+D.tag,'pin','m20','eword'],
  firstSay:D.firstSay,letter:D.letter_p,prize:PZ(c).pet?[PZ(c).pet[0]]:[],gems:10,prizeName:'',endText:D.endText,s10:c});
 const C=CHAPTERS[CHAPTERS.length-1];const P=PZ(c);
 const on=P.dress||P.boy?(ISBOY?(P.boy||P.dress):(P.dress||P.boy)):null;if(on&&!P.pet)C.outfitName=on[1];
 if(ISBOY){C.letter=D.letter_b;C.boyLetter=1;try{DRAGON_SAY.add(voiceT(C.letter.replace(/<br>/g,'')))}catch(e){}}
 else{try{PRINCE_LETTERS.add(C.letter.replace(/<br>/g,''))}catch(e){}}});
const S10NEXT=`下一站：第${SZ.cn}季「${SZ.arcT}」！`;
const S10AD=`這是第${SZ.cn}季的冒險內容，請爸爸媽媽到家長專區看看喔！`;

/* ---------- 6. 題型保險：新題型、新字還沒進來時，換成現有題型（出題那一刻才判斷） ---------- */
const FBK=new Set(Object.keys(DATA.FB||{}));
const wrHas=c=>{try{if(window.__WR10&&__WR10.combo&&__WR10.combo[c])return __WR10.combo[c].every(x=>!!(__WR&&__WR.CH&&__WR.CH[x]));return !!(window.__WR&&__WR.CH&&__WR.CH[c])}catch(e){return false}};
const loHas=c=>{try{return !!(window.__LO7&&__LO7[c])&&typeof BUILD.low8==='function'}catch(e){return false}};
function fbWrite(code){const p=String(code).split(':');const t=p[0];if(t!=='write'&&t!=='R')return null;const L=String(p[1]||'').split('|').filter(Boolean);
 if(!L.length||L.every(wrHas))return null;const ok=L.filter(wrHas);if(t==='R'&&ok.length)return 'R:'+ok.join('|')+':3';
 const c=L[0];if(/^[ㄅ-ㄩ]/.test(c))return typeof BUILD.zhuyin==='function'?'zhuyin:hear7:auto':null;
 const lo=L.filter(loHas);if(lo.length)return 'low8:'+lo.join('|');return typeof BUILD.letter==='function'?'letter:s7floor:a|b|c|d':null}
function fb10(code){const t=String(code||'').split(':')[0];if(t==='write'||t==='R'){try{if(inS10(S.ch)&&!S.pmode)return fbWrite(code)}catch(e){}return null}if(!FBK.has(t))return null;
 if(typeof BUILD[t]==='function')return null;
 let tag='';try{tag=inS10(S.ch)?(D10[S.ch+1]||{}).tag||'':''}catch(e){}
 if(!tag){try{const m=String(code).match(/:(5[6-9]|60)\b/);tag=m?D10[+m[1]].tag:D10[SZ.c0].tag}catch(e){tag=D10[SZ.c0].tag}}
 const f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s10fb=fb10;
{const _rq=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)&&inS10(S.ch)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb10(cur):null;if(f){console.log('s10: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s10fb',e)}return _rq.apply(this,arguments)}}

/* ---------- 7. 開場故事頁 ---------- */
const FRIEND10={'嘟嘟':'elephant56','小象嘟嘟':'elephant56','咕咕':'owl57','鐘塔貓頭鷹咕咕':'owl57','木木':'beaver58','河狸木木':'beaver58','望望':'meerkat59','狐獴望望':'meerkat59','扁扁':'platypus60','鴨嘴獸扁扁':'platypus60'};
try{if(window.__ST19SPK)Object.keys(FRIEND10).forEach(k=>{if(!__ST19SPK[k])__ST19SPK[k]=FRIEND10[k]})}catch(e){}
const pgBg=(c,i,n,main)=>{try{const B=BG10();const O=window.BG56_OPEN||{},ST=window.BG56_STORY||{};if(i===0&&O[c]&&B[O[c]])return O[c];if(i>=n-1)return main;const L=ST[c]||[];const k=L.length?L[(i-1)%L.length]:'';return k&&B[k]?k:main}catch(e){return main}};
const SAYERS=(()=>{const s=new Set(['火花',...Object.keys(FRIEND10),'機長']);return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story=SCREENS.story;
SCREENS.story=function(){if(!inS10(S.ch))return _story.apply(this,arguments);
 const c=S.ch+1,D=D10[c];const bg=k=>`<svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'bird';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${animal(hp)}</span>`:`${princess(S.look)}<span class="bob">${animal(hp)}</span>`}));
 let i=0;
 function render(){const p=P[i];
  screen.innerHTML=`<div class="story s4story s5story s6story s7story s8story s9story s10story"><button class="skip" id="skip">跳過</button><div class="scard">
   <div class="scene">${bg(pgBg(c,i,P.length,D.bg))}<div class="actors">${p.a()}</div></div><p class="stext">${p.t}</p>
   <div class="sdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
   <button class="btn" id="next">${i<P.length-1?'下一頁':'去換裝'}</button></div></div>`;
  say(talk(p.t));
  $('#next').onclick=()=>{if(i<P.length-1){i++;sfx('pop');render()}else go('guide')};
  $('#skip').onclick=()=>go('guide')}
 render()};

/* ---------- 8. 每一關先從那一關主題的題目抽；還沒玩到第十季的，一般問答不抽第十季的題目 ---------- */
{const _qz=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS10(S.ch)?D10[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q10_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u10||(S.qs.__u10=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q10_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q56lv',e)}
  return _qz.apply(this,arguments)}}
const appOk=i=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(i):true}catch(e){return false}};
const s10Open=i=>{try{return appOk(i)&&(IS_APPX()||(typeof s3Ok==='function'?!!s3Ok():!!V2.s3pw))}catch(e){return false}};
const s10QOk=()=>{try{if(inS10(S.ch)&&!S.pmode)return true;if(IS_APPX())return s10Open(CI0)&&S.chDone>=CI0;return S.chDone>=CI0}catch(e){return false}};
window.__s10QOk=s10QOk;window.__s10Open=s10Open;
{const _qzg=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{if(!fcat&&!s10QOk()&&Array.isArray(S.usedQ)&&Q10.length){const SS=new Set();for(let k=Q10_0;k<Q10_0+Q10.length;k++)SS.add(k);
    let keep=S.usedQ.filter(x=>!SS.has(x));
    if(!QUIZ.some((q,k)=>!SS.has(k)&&!keep.includes(k)))keep=[];
    S.usedQ=keep.concat([...SS]);
    try{return _qzg.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q56gen',e)}
  return _qzg.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 56～59 章各一句；第 60 章用季完結大結局） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 if(TH&&TH.T93){CH10.slice(0,4).forEach((c,k)=>{const D=D10[c];if(!D.theater)return;const h=D.helper0||'bird';const Xd=(DATA.TH||{})[c];
  TH.T93[c-1]=Xd?{line:D.theater,o:Xd.o||'50% 60%',tint:Xd.tint||'day',deco:(Xd.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(k2,'⭐')),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(SZ.icons[k]),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th56',e)}

/* ---------- 10. 第五十五章大結局：接到第十季 ---------- */
{const _ce55=SCREENS.chend;SCREENS.chend=function(){const r=_ce55.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S10NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch10')){const b=document.createElement('button');b.className='btn';b.id='nextch10';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{try{window.__fin9Stop&&__fin9Stop()}catch(e){}clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S10AD}}catch(e){console.log('fin9to10',e)}
 return r}}
// 第九季大結局最後念的那一句（「…下一段冒險，敬請期待！」）：第十季打開了就改成「下一站」
{const E9=(()=>{try{return window.__s9.D9[SZ.c0-1].endText}catch(e){return ''}})();const E9N='謝謝你當了這麼棒的地球探險家！下一站：第十季「星光世界之旅」！';
 const N9=(()=>{try{return window.__s9.DATA.FIN.next}catch(e){return ''}})();
 if(E9){const _say9e=say;say=function(parts,opt){try{if(Array.isArray(parts)&&S.ch===CI0-1&&appOk(CI0)){if(parts.includes(E9))parts=parts.map(p=>p===E9?E9N:p)}}catch(e){}return _say9e.call(this,parts,opt)}}}

/* ---------- 11. 章末禮物（第 56～59 章；第 60 章接季完結） ---------- */
{const _rw=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS10(S.ch))return _rw.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 $('#next',card).onclick=()=>{ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='prop')S.look.prop=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM10.filter(r=>r[3]===c);
  const nl=ids.map(NAMEI).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('、')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s10rmc">${thumbOne(room[0][1])}</span>`:'';
  const pic=it0.slot==='pet'?`<span class="bob">${petSVG(ids[0],'')}</span>${princess(S.look)}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${esc(names)}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);$('#cont',card).onclick=finish}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function catchUp(){let ch=false;CH10.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s10CatchUp=catchUp;
{const _say=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS10(S.ch)&&parts.includes(NEWPET)){const g=D10[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say.call(this,parts,opt)}}

/* ---------- 12. 第十季完結：世界朋友大會＋獎狀「星光世界小使者」 ---------- */
const C10K=()=>SZ.certKey+(window.HERO||'princess');window.CERT10K=C10K;
const ZYK=()=>SZ.zyKey+(window.HERO||'princess');window.ZY60K=ZYK;
const dStr=k=>{const c=V2[k];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const give=k=>{if(V2[k])return false;const n=new Date();V2[k]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN_END=D10[SZ.c0+4].endText;
const PH_BADGE=(a='')=>{const g=gid();return `<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#9FE0FF"/><stop offset="1" stop-color="#3A8AD8"/></radialGradient></defs><path d="M70 150 L56 196 L76 186 L86 200 L96 156Z" fill="#FF8FB8"/><path d="M130 150 L144 196 L124 186 L114 200 L104 156Z" fill="#7A5CE0"/>
 <circle cx="100" cy="92" r="80" fill="#FFD24D"/><circle cx="100" cy="92" r="66" fill="url(#${g})"/>${nest(PASSPIC(),58,46,84,84)}<path d="M100 6 L106 22 L122 22 L110 32 L114 48 L100 38 L86 48 L90 32 L78 22 L94 22Z" fill="#FFF3B0"/><circle cx="72" cy="58" r="7" fill="#FFFFFF" opacity=".45"/></svg>`};
const PH_MINI=(k,a='')=>{const c=['#FFE0D8','#E8E0FF','#DFF5D8','#FFEFC8','#D8F2FF'][k]||'#E8F2FF';const ic=SZ.icons[k]||'⭐';const inn=(()=>{try{return hasIA(ic)?`<svg x="22" y="18" width="56" height="56" viewBox="${vbOf(ICONART[ic])}">${inner(ICONART[ic])}</svg>`:''}catch(e){return ''}})();
 return `<svg ${a} viewBox="0 0 100 100" aria-hidden="true"><path d="M34 76 L26 98 L38 92 L44 100 L50 80Z M66 76 L74 98 L62 92 L56 100 L50 80Z" fill="#7A5CE0"/><circle cx="50" cy="46" r="40" fill="#FFD24D"/><circle cx="50" cy="46" r="33" fill="${c}"/>${inn}</svg>`};
const BADGE=(a='')=>{try{const A=A10();if(typeof A.BADGE==='function'){const s=A.BADGE(a);if(s)return s}}catch(e){}return PH_BADGE(a)};window.S10BADGE=BADGE;
function certHTML(o){try{const A=A10();if(typeof A.certHTML==='function'){const s=A.certHTML(o);if(s)return s}}catch(e){console.log('cert56',e)}const nm=(o.name||'').trim();const F=FIN10;
 return `<div class="card certcard cert3 cert10 cert10ph" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini">${BADGE()}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`}
function certShow10(after){const old=$('.certov');if(old)old.remove();
 const ov=overlay(screen,certHTML({name:S.name||'',hero:princess(S.look),pet:myPet(),date:dStr(C10K())}));ov.classList.add('certov');
 const ok=$('#certok',ov);if(ok)ok.onclick=()=>{hush();ov.remove();if(after)after()};
 say([FIN10.c1,{pause:200},FIN10.c2,{pause:200},FIN10.c3]);return ov}
window.cert10Show=certShow10;
const capOK=n=>{try{if(IS_APPX()&&typeof window.__bkCap==='function')return __bkCap()>=n;return true}catch(e){return false}};
const certVisible=()=>{try{return !!V2[C10K()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__cert10Visible=certVisible;

/* ---------- 12b. 注音字母小達人：獎盃＋證書（可以存成圖片）＋「我會的字」大表 ---------- */
const ZYS=[...'ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄧㄨㄩㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ'];
const ABC=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const TROPHY=(a='')=>{try{const A=A10();if(typeof A.TROPHY==='function'){const s=A.TROPHY(a);if(s)return s}}catch(e){}const g=gid(),h=gid();
 return `<svg ${a} viewBox="0 0 120 140" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset=".5" stop-color="#FFD24D"/><stop offset="1" stop-color="#F0A830"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A7AF0"/><stop offset="1" stop-color="#6A4AD0"/></linearGradient></defs>
 <ellipse cx="60" cy="134" rx="36" ry="4" fill="#000" opacity=".12"/><rect x="28" y="110" width="64" height="22" rx="6" fill="url(#${h})"/><rect x="36" y="116" width="48" height="10" rx="3" fill="#FFE27A" opacity=".85"/>
 <rect x="52" y="86" width="16" height="26" rx="4" fill="url(#${g})"/><path d="M22 18 Q8 18 10 36 Q14 54 36 58" stroke="url(#${g})" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M98 18 Q112 18 110 36 Q106 54 84 58" stroke="url(#${g})" stroke-width="7" fill="none" stroke-linecap="round"/>
 <path d="M24 10 H96 Q96 70 60 88 Q24 70 24 10Z" fill="url(#${g})"/><path d="M60 26 L65 38 L78 38 L68 46 L72 59 L60 51 L48 59 L52 46 L42 38 L55 38Z" fill="#FFFFFF" opacity=".9"/><path d="M34 16 Q34 50 52 70" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/></svg>`};
window.S10TROPHY=TROPHY;
const SEAL=()=>`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><circle cx="50" cy="50" r="36" fill="none" stroke="#FFE7B0" stroke-width="3" stroke-dasharray="4 4"/><path d="${typeof certStarD==='function'?certStarD(50,50,22,10):'M50 28 L56 44 L72 44 L59 54 L64 70 L50 60 L36 70 L41 54 L28 44 L44 44Z'}" fill="#FFE27A"/></svg>`;
const zyRead=c=>{try{return {zh:ZREAD[c]||c,slow:1}}catch(e){return c}};
const enRead=c=>({en:c.toUpperCase()+'.',slow:1});
function tableHTML(){return `<div class="s10tbl"><h3>${esc(ZY.table||'我會的字')}</h3><div class="s10zy">${ZYS.map(c=>`<button class="s10ch zy" data-z="${c}" aria-label="${c}">${c}</button>`).join('')}</div>
 <div class="s10ab">${ABC.map(c=>`<button class="s10ch ab" data-e="${c}" aria-label="${c}"><b>${c}</b><i>${c.toLowerCase()}</i></button>`).join('')}</div></div>`}
function zyCertHTML(o){return `<div class="card s10zc" role="dialog" aria-label="${esc(ZY.title)}"><div class="s10zcin"><div class="s10zrow">
  <div class="s10zcert"><div class="certrib">證　書</div><div class="s10zt">${esc(ZY.title)}</div><div class="certto">頒給：<b>${esc((o.name||'').trim()||'最棒的小朋友')}</b></div>
   <p class="s10zb">${esc(ZY.body)}</p><div class="s10zart"><span class="s10tro">${TROPHY()}</span><span>${o.hero}</span></div>
   <div class="certfoot"><div><div class="certsig">${esc(ZY.sign||'星光王國')}</div><div class="certdt">${o.date||''}</div></div><span class="s10seal">${SEAL()}</span></div></div>
  ${tableHTML()}</div></div>
  <div class="row"><button class="btn2" id="zysave">${esc(ZY.save||'存成圖片')}</button><button class="btn" id="zyok">好棒！</button></div></div>`}
// 存成圖片：用 canvas 畫（字用遊戲的字型，圖用 SVG），再交給現有的 shareFile（App 會先問家長）
async function zyImage(){const W=1600,H=1100;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const ff=(()=>{try{return getComputedStyle(document.body).fontFamily||'sans-serif'}catch(e){return 'sans-serif'}})();
 const img=(svg,w,h)=>new Promise(res=>{const s=String(svg).replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `);const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)});
 const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#FFF8E4');gr.addColorStop(1,'#FFE8F2');x.fillStyle='#FFD24D';x.fillRect(0,0,W,H);x.fillStyle=gr;x.beginPath();x.roundRect?x.roundRect(24,24,W-48,H-48,36):x.rect(24,24,W-48,H-48);x.fill();
 x.strokeStyle='#C9A2F0';x.lineWidth=6;x.setLineDash([16,12]);x.beginPath();x.roundRect?x.roundRect(48,48,W-96,H-96,28):x.rect(48,48,W-96,H-96);x.stroke();x.setLineDash([]);
 x.textAlign='center';x.fillStyle='#7A3A9A';x.font=`bold 84px ${ff}`;x.fillText(ZY.title,W/2,170);
 x.fillStyle='#3A2A6A';x.font=`46px ${ff}`;x.fillText('頒給：'+((S.name||'').trim()||'最棒的小朋友'),W/2,250);
 x.font=`40px ${ff}`;const body=ZY.body;const mid=Math.ceil(body.length/2);const cut=body.indexOf('、')>0?body.indexOf('、')+1:mid;x.fillText(body.slice(0,cut),W/2,320);x.fillText(body.slice(cut),W/2,372);
 const tro=await img(TROPHY(),180,210);if(tro)x.drawImage(tro,110,420,180,210);
 // 我會的字
 x.font=`44px ${ff}`;x.fillStyle='#5A3AB0';ZYS.forEach((ch,i)=>{const col=i%13,row=Math.floor(i/13);const cx=380+col*70,cy=470+row*76;x.fillStyle='#FFFFFF';x.beginPath();x.arc(cx,cy-14,30,0,7);x.fill();x.fillStyle='#5A3AB0';x.fillText(ch,cx,cy)});
 x.font=`bold 36px ${ff}`;ABC.forEach((ch,i)=>{const col=i%13,row=Math.floor(i/13);const cx=380+col*70,cy=730+row*80;x.fillStyle='#FFFFFF';x.beginPath();x.roundRect?x.roundRect(cx-30,cy-46,60,64,14):x.rect(cx-30,cy-46,60,64);x.fill();x.fillStyle='#C04A8A';x.fillText(ch+ch.toLowerCase(),cx,cy)});
 x.fillStyle='#3A2A6A';x.font=`40px ${ff}`;x.textAlign='right';x.fillText((ZY.sign||'星光王國')+'　'+dStr(ZYK()),W-260,H-110);
 const sl=await img(SEAL(),150,150);if(sl)x.drawImage(sl,W-230,H-220,150,150);
 return await new Promise(r=>c.toBlob(r,'image/png'))}
function zyShow(after){const old=$('.s10zov');if(old)old.remove();const first=give(ZYK());if(first){try{window.H30&&H30.addTrophy&&H30.addTrophy('zy60')}catch(e){console.log('h30 trophy',e)}}
 const ov=overlay(screen,zyCertHTML({name:S.name||'',hero:princess(S.look),date:dStr(ZYK())}));ov.classList.add('s10zov');
 $$('.s10ch',ov).forEach(b=>b.onclick=()=>{sfx('pop');b.classList.remove('s10hi');void b.offsetWidth;b.classList.add('s10hi');say([b.dataset.z?zyRead(b.dataset.z):enRead(b.dataset.e)])});
 $('#zyok',ov).onclick=()=>{hush();ov.remove();if(after)after()};
 $('#zysave',ov).onclick=async()=>{sfx('pop');try{const bl=await zyImage();if(bl&&typeof shareFile==='function')await shareFile(bl,'starlight-zy60.png',ZY.title);else if(bl){const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='starlight-zy60.png';a.click()}}catch(e){console.log('zysave',e)}};
 say([ZY.trophy,{pause:250},ZY.say_body,{pause:250},ZY.l2,{pause:250},ZY.table_say]);return ov}
window.zy60Show=zyShow;
const zyVisible=()=>{try{return !!V2[ZYK()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__zy60Visible=zyVisible;
{const _cp=certPick;certPick=function(){if(!certVisible())return _cp.apply(this,arguments);
 const K=f=>{try{const k=typeof f==='function'?f():null;return !!(k&&V2[k])}catch(e){return false}};
 const vis=f=>{try{return typeof f==='function'&&!!f()}catch(e){return false}};
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員',T9=(window.S9FIN&&window.S9FIN.cert_title)||'星光地球探險家';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[vis(window.__cert9Visible),'9',T9,'第九季'],[true,'10',FIN10.cert_title,`第${SZ.cn}季`],[zyVisible(),'zy',ZY.title,'第六十章']].filter(x=>x[0]);
 const open=s=>s==='zy'?zyShow():s==='10'?certShow10():s==='9'?window.cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 if(L.length<=1){hush();return open('10')}
 const seal=SEAL();const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':bd(()=>window.S9BADGE()),'10':BADGE(),'zy':TROPHY()};
 const ov=overlay(screen,`<div class="card certpick s10cp"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
let finTok=0,finCert=0;
function grandFinale10(){clearEnd();const tok=++finTok;const live=()=>tok===finTok&&S.screen==='chend';
 const calm=RM();const first=give(C10K());finCert=0;
 screen.innerHTML=`<div class="ending grand fin4 fin9 fin10"><svg class="fin10bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN10.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc(FIN10.h)}</h2><p class="endp">${esc(FIN10.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="gzy">${esc(ZY.title)}</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
  <p class="s10">${esc(FIN10.next||FIN_END)}</p></div>`;
 finBg();try{if(window.BG56_FIN&&BG10()[BG56_FIN])$('.fin10').classList.add('hasfr')}catch(e){}   // B30 的季末場景已經畫了五位筆友，就不再排一排
 const T=(ms,f)=>endTimers.push(setTimeout(f,calm?0:ms));
 if(!calm){for(let k=0;k<10;k++)T(1800+k*900,()=>{if(!live()||finCert)return;burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.06+Math.random()*.28),46);if(k%3===0)sfx('gem')});
  T(3000,()=>{if(live()&&!finCert)confetti()});T(3400,()=>$$('.fin10 .trio > div,.fin10 .gfr').forEach(d=>{const s=d.firstElementChild||d;s.classList.add('jig')}))}
 const zyThen=()=>{if(!live())return;zyShow(()=>{if(live())say([ZY.l3])})};
 const cert=()=>{if(!live())return;finCert=1;clearEnd();hush();certShow10(()=>{if(!live())return;if(first||!V2[ZYK()])zyThen();else say([FIN_END])})};
 $('#gcert').onclick=cert;
 $('#gzy').onclick=()=>{if(!live())return;finCert=1;clearEnd();hush();zyThen()};
 $('#again').onclick=()=>{finTok++;clearEnd();hush();S.prog=0;S.walkFrom=null;save();go('guide')};
 $('#endworld').onclick=()=>{finTok++;clearEnd();hush();go('world')};
 $('#home').onclick=()=>{finTok++;clearEnd();hush();go('title')};
 (async()=>{const sw=a=>Promise.all([say(a),wait(calm?300:1800)]);const stop=()=>!live()||finCert;
  const talkEl=async(sel,a)=>{const el=$(sel);if(el){el.classList.add('gtalk');if(!calm)burstEl(el,14)}await sw(a);if(el)el.classList.remove('gtalk')};
  await sw([FIN10.h,{pause:200},FIN10.p]);if(stop())return;
  for(const [k,t] of (FIN10.f||[])){if(stop())return;await talkEl(`.fin10 .gfr[data-k="${k}"]`,[t])}
  if(stop())return;await talkEl('.fin10 .fromdoor',[ISBOY?{zh:FIN10.dr,who:'dragon'}:{zh:FIN10.pr,who:'prince'}]);
  if(stop())return;if(!first){await sw([FIN_END]);return}
  if($('.certov'))return;cert()})()}
window.grandFinale10=grandFinale10;
function finBg(){const fe=$('.fin10'),g=fe&&$('.fin10bg',fe);if(!g)return;const r=fe.getBoundingClientRect();if(!r.width||!r.height)return;
 let W=Math.round(500*r.width/r.height),H=500;if(r.height>r.width){W=400;H=Math.round(400*r.height/r.width)}const key=W+'x'+H;if(g.dataset.k===key)return;
 g.dataset.k=key;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMidYMax slice');
 try{const B=BG10();const k=window.BG56_FIN&&B[BG56_FIN]?BG56_FIN:D10[SZ.c0+4].bg;const f=B[k]||CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if($('.fin10'))finBg()}catch(e){}},150)})}
{const _ce=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale10();return _ce.apply(this,arguments)}}
{const _w=SCREENS.world;SCREENS.world=function(){const r=_w.apply(this,arguments);try{if(certVisible()){let b=$('#wcert');
 if(!b){const sp=$('.whead .phsp');if(sp){b=document.createElement('button');b.className='btn2 small';b.id='wcert';b.textContent='🏅 獎狀';sp.replaceWith(b)}}
 if(b)b.onclick=()=>{sfx('pop');certPick()}}}catch(e){console.log('cert10',e)}return r}}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT10=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS=t=>['pin9','pin8','pin30','ear30','tone8','zhuyin'].includes(t)?'zy':['low8','case8','letter'].includes(t)?'en':['shape30','same30','chart30','len30','tall9','clock9','money8','count','measure','shape','clock','add','sub','compare'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT10);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat10',e)}
{const _pp=SCREENS.practice;SCREENS.practice=function(){const r=_pp.apply(this,arguments);try{Object.entries(PT10).forEach(([k,c])=>{const i=c-1;
  const ok=s10Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt10',e)}return r}}

/* ---------- 14. 圖鑑：第十季的朋友；寶物「世界小使者徽章」一排 ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN10.badge_row||'世界小使者徽章';
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s10b',body))return r;
  const B=CH10.map(c=>({c:c-1,ok:S.chDone>c-1&&s10Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const mini=k=>{try{const A=A10();if(typeof A.MINI==='function'){const s=A.MINI(k);if(s)return s}}catch(e){}return PH_MINI(k)};
  const row=document.createElement('div');row.className='trow s10b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map((x,k)=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s10mini">${mini(k)}</span>`:WICON.stamp}</span><small>${x.ok?wName(x.c):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN10.badge_no||'這個徽章還沒拿到喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN10.badge||[])[c-CI0]||`這是${wName(c)}的${BADGE_ROW}！`])})}catch(e){console.log('dex10',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage12「第五十六～六十章」（完整版 full＝STAGES 全部的段） ---------- */
{let want=-1;const _sh=show;show=function(name,arg){try{want=S.ch;if(name==='title'||name==='chend')catchUp()}catch(e){}return _sh.apply(this,arguments)};
 const _g=s3Gate;s3Gate=function(then){const r=_g.apply(this,arguments);try{if(want>=CI0){const h=$('.s3gate h2');if(h)h.textContent=`第${SZ.cn}季搶先玩`}}catch(e){}return r};window.__s3Gate=s3Gate}
try{if(typeof STAGES!=='undefined'&&!STAGES.some(s=>s[0]===SZ.stage))STAGES.push([SZ.stage,SZ.stageName,CI0,CI0+5])}catch(e){console.log(SZ.stage,e)}
const SEGX=Object.assign({id:SZ.stage,r:SZ.stageName,arc:`第${SZ.cn}季・${SZ.arcT}`,from:SZ.c0,learn:[],extra:'',park:[]},DATA.SEG||{});
window.__S10SEG=SEGX;
{const _ih=window.__iapShopHook;window.__iapShopHook=function(ov,price){const r=_ih?_ih.apply(this,arguments):undefined;try{const d=$('.f3intro',ov);if(!d||$('.f3seg[data-seg="s10"]',d))return r;
  let own=false;try{own=!!stageOpen(SZ.stage)}catch(e){}const g=SEGX;
  const items=ITEMS.filter(x=>x.chapter>=SZ.c0&&x.chapter<=SZ.c0+4&&['pet','dress','prop'].includes(x.slot));
  const sec=document.createElement('section');sec.className='f3seg'+(own?' own':'');sec.dataset.seg='s10';
  sec.innerHTML=`<div class="f3sh"><div><small>${g.r}</small><b>${g.arc}</b></div>${own?'<span class="f3tag">已解鎖 ✓</span>':''}</div>
   <div class="f3scs">${[0,1,2,3,4].map(i=>{const C=CHAPTERS[g.from-1+i];let bg='';try{bg=sbg(C.bg)}catch(e){}return `<figure class="f3sc" data-c="${g.from+i}"><span class="f3sv"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg></span><figcaption>${esc(C.name)}</figcaption></figure>`}).join('')}</div>
   <div class="f3sub">學什麼</div><ul class="f3ul">${g.learn.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <div class="f3sub">新的寵物、衣服和道具</div><div class="f3its">${items.map(it=>`<figure class="f3it"><span class="f3iv">${(()=>{try{return still(it.slot==='pet'?petSVG(it.id,''):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]))}catch(e){return ''}})()}</span><figcaption>${esc(it.name)}</figcaption></figure>`).join('')}</div>
   ${g.park&&g.park.length?`<div class="f3sub">遊樂園新遊戲</div><div class="f3pks">${g.park.map(([e,n,fb])=>`<span class="f3pk"><span class="pic">${art(hasIA(e)?e:fb)}</span>${esc(n)}</span>`).join('')}</div>`:''}<p class="f3ex">${esc(g.extra)}</p>`;
  const s9=$('.f3seg[data-seg="s9"]',d);const how=$('.f3how',d);if(s9&&s9.nextSibling)d.insertBefore(sec,s9.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro10',e)}return r}}
// App：還沒打開的第五十六～六十章，「完成第五十六章…」這類字樣不顯示
if(IS_APPX()){try{const CNm={};CH10.forEach(c=>{CNm[chCN(c)]=c});const RE=new RegExp(`第(${Object.keys(CNm).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE);return !!(m&&!appOk(CNm[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw=0;new MutationObserver(()=>{if(sw)return;sw=requestAnimationFrame(()=>{sw=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RES=new RegExp(`完成第(${Object.keys(CNm).join('|')})章`);
 const _sl=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RES.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl.call(this,parts,opt)}}catch(e){console.log('applock10',e)}}

/* ---------- 16. 家長說明；給爸爸媽媽（S10PARENT，完成第六十章以後家長專區多一列） ---------- */
{const _pp10=parentPanel;parentPanel=function(){const r=_pp10.apply(this,arguments);try{if(window.__WR10&&__WR10.ready){const ov=$$('.overlay').pop();if(ov)$$('p.small',ov).forEach(p=>{p.textContent=p.textContent.replace('ㄚㄛㄜㄝ、ㄞㄟㄠㄡ、A～Z、a～s','三十七個注音、結合韻、A～Z、a～z')})}}catch(e){}return r}}
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if(!V2[C10K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s10parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s10parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s9parent"]',card)||$('.hrow[data-k="s8parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${PA.note?`<p class="small">${esc(PA.note)}</p>`:''}<button class="btn" id="s10pax">回家長專區</button></div>`);$('#s10pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent10',e)}return r}}
window.__S10STAGE=SZ.stage;window.__S10C0=SZ.c0;
{const _r=window.__r26extra;window.__r26extra=kind=>{const o=typeof _r==='function'?_r(kind):[];try{if(kind==='zy')CH10.forEach(c=>{if(S.chDone>c-1)[...String(D10[c].learn||'')].forEach(x=>{if(/^[ㄅ-ㄩ]$/.test(x)&&!o.includes(x))o.push(x)})})}catch(e){}return o}}

/* ---------- 17. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n30a1-css';st.textContent=`
.fin10{background:#1A4A6A}
.fin10 .fin10bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin10 .gfr.gtalk,.fin10 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin10 .gparade{position:absolute!important;top:15%;left:50%;transform:translateX(-50%);height:min(15vh,120px,14vw)!important;width:auto!important;max-width:92%!important;z-index:2;grid-column:auto;grid-row:auto}.fin10 .gparade .gfr{height:100%;aspect-ratio:1}.fin10.hasfr .gparade{display:none}.fin10 .gparade .gfr svg{width:100%;height:100%}.fin10 .trio{order:2}.fin10 .endh{order:3}.fin10 .endp{order:4}.fin10 .endbtns{order:5}.fin10 .s10{order:6}
.cert10ph .certin{background:linear-gradient(180deg,#FFF8F0,#FFE8F4)}.cert10ph .certrib{background:linear-gradient(90deg,#FF8FB8,#7A5CE0)}.cert10ph .certtt{color:#6A3AB0;text-shadow:0 2px 0 #F0E0FF}.cert10ph .c3badge svg{height:100%;width:auto}
.certpick.s10cp{max-width:min(96vw,980px)}.certpick.s10cp .cprow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));justify-content:center;gap:10px}
@media (max-width:700px){.certpick.s10cp .cprow{grid-template-columns:repeat(3,minmax(0,1fr))}}
.s10tn{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s10tn svg{width:100%;height:100%;display:block}.s10tn.s10sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s10rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s10rmc svg{width:100%;height:100%}
.s10b .s10mini{display:block;width:100%;height:100%}.s10b .s10mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
.s10zc{max-width:min(98vw,1100px);width:min(98vw,1100px);padding:14px;max-height:94vh;overflow-y:auto;-webkit-overflow-scrolling:touch;box-sizing:border-box}
.s10zcin{background:linear-gradient(180deg,#FFF8E4,#FFE8F2);border-radius:22px;padding:12px;border:4px dashed #C9A2F0}
.s10zrow{display:flex;gap:14px;align-items:stretch}
.s10zcert{flex:1 1 44%;display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;min-width:0}
.s10zt{font-size:clamp(24px,4.4vw,40px);color:#7A3A9A;letter-spacing:.08em;text-shadow:0 2px 0 #FFE0F0}
.s10zb{margin:2px 0;font-size:clamp(16px,2vw,20px);line-height:1.5;color:#3A2A6A}
.s10zart{display:flex;align-items:flex-end;justify-content:center;gap:6px;height:clamp(80px,15vh,140px)}.s10zart>span{height:100%;display:flex;align-items:flex-end}.s10zart svg{height:100%;width:auto}
.s10seal{width:54px;height:54px;display:inline-block}.s10seal svg{width:100%;height:100%}
.s10tbl{flex:1 1 56%;min-width:0;display:flex;flex-direction:column;gap:6px}.s10tbl h3{margin:0;text-align:center;color:#5A3AB0;font-size:clamp(18px,2.4vw,24px)}
.s10zy,.s10ab{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px}
.s10ch{min-height:40px;border:none;border-radius:12px;background:#fff;color:#5A3AB0;font-size:clamp(18px,2.4vw,26px);box-shadow:0 2px 0 #E0D0F8;padding:0;cursor:pointer;font-family:inherit}
.s10ch.ab{color:#C04A8A;font-family:var(--latin)}.s10ch.ab b{font-weight:700}.s10ch.ab i{font-style:normal;margin-left:2px}
.s10ch.s10hi{background:#FFF3B0;box-shadow:0 0 0 3px #FFD24D}
.s10zc .row{justify-content:center;gap:10px;margin-top:10px}
@media (orientation:portrait){.s10zrow{flex-direction:column}.s10zy,.s10ab{grid-template-columns:repeat(8,minmax(0,1fr))}.s10ch{min-height:44px}}
@media (max-height:500px){.s10zart{height:70px}.s10ch{min-height:32px;font-size:16px}.s10zc{padding:6px}}
.s10rm{pointer-events:none}
@media (prefers-reduced-motion:reduce){.fin10 .gfr.gtalk{transition:none}}`;document.head.appendChild(st);

/* ---------- 18. 重新打開時回到第五十六～六十章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s10Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch56restore',e)}
try{if(S.screen==='title'&&!document.querySelector('.overlay'))setTimeout(()=>{try{if(S.screen==='title'&&!document.querySelector('.overlay'))show('title')}catch(e){}},0)}catch(e){}
window.__s10={SZ,CI0,CIL,CH10,D10,Q10_0,GIFT,ROOM10,grandFinale10,certShow10,zyShow,inS10,fb10,DATA,PH:{pet:PH_PET,badge:PH_BADGE,mini:PH_MINI,room:PH_ROOM,friend:PH_FR},pic:window.__s10pic};
}catch(e){console.log('n30a1',e);window.__s10err=String(e&&e.stack||e)}
}).toString()+')()')})();
