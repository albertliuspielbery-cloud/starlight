/* ================= 3.1 第十一季「星光藝術節」第六十一～六十五章（n31a1_s11logic.js，接進遊戲） =================
   2026-12-15　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室。
   接法照第十季 n30a1_s10logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）。
   資料：window.__s11data（n31a0_s11data.js，dev/gen_s11.py 從 dev/s11_data.py 產生）。沒有資料或第十季沒接上：第十一季不接。
   美術：B31 的 ART31、S61、BG61、CH61、PET61（mods/n31e_art.js、n31g_pets.js）。B31 排在後面 → 一律「用到的那一刻」才讀；沒有圖用暫代圖。
   新題型、字母發音錄音：n31a2_types.js；遊樂園跳格子：n31b_hop.js。
   第六十五章：季獎狀「星光小藝術家」（12/15 改成藝術節，不頒新生名牌；學校版留到第 91～100 章）。
   動畫：只用淡入、移動、亮光；沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s11: 找不到 __ev，沒有接上');return}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s11data||{};
const DATA={D:X.S11D,Q:X.S11Q||[],FIN:X.S11FIN,QTAG:X.S11QTAG||{},PT:X.S11PT||[],DEX:X.S11DEX||[],SEG:X.SEG11||null,TH:X.S11TH||null,PARENT:X.S11PARENT||null,FB:X.S11FB||{},GIFT:X.G31GIFT||[]};
if(!DATA.D||!DATA.FIN){console.log('s11: 還沒有 S11D／S11FIN，第十一季先不接');window.__s11={off:1};return}
if(!window.__s10||window.__s10.off){console.log('s11: 第十季沒有接上，第十一季先不接');window.__s11={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:11,cn:'十一',arc:'第十三段',arcT:'星光藝術節',c0:61,stage:'stage13',stageName:'第六十一～六十五章',prevFin:'.fin10',prevP:'p.s10',
 cert:'星光小藝術家',certKey:'cert11_',ic:'i:s11arc',icFB:'🎭',
 icons:['🥁','🎵','🎨','🎭','🎉'],chic:['i:s11c61','i:s11c62','i:s11c63','i:s11c64','i:s11c65'],
 fallbackBG:{class61:'library42kids',music61:'library42kids',bands61:'stationery32',concert61:'hall',rehearsal62:'party34',stomp62:'garden',rest62:'party34',garden63:'garden',studio63:'museum45sculpt',chalk63:'garden',theater64:'hall',backstage64:'party34',seats64:'hall',stage65:'hall',warmup65:'hall',bow65:'hall'}};
const CH11=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：60～64
const D11=DATA.D,Q11=DATA.Q,FIN11=DATA.FIN;
SZ.arcSay=FIN11.arc||'第十一季，星光藝術節！';
const inS11=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s11: CHAPTERS.length='+CHAPTERS.length+'（第十一季要接在第六十章後面）');if(CHAPTERS.length>CI0){window.__s11={off:1};return}}
window.__s11on=1;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const IS_APPX=()=>{try{return typeof IS_APP!=='undefined'&&!!IS_APP}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CNUM=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const chCN=c=>(D11[c]&&D11[c].cn)||CNUM(c);
const hasIA=k=>{try{return !!k&&typeof ICONART!=='undefined'&&!!ICONART[k]}catch(e){return false}};
const icOr=(k,fb)=>hasIA(k)?k:fb;
const inner=svg=>String(svg||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=svg=>(String(svg||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const nest=(svg,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vbOf(svg)}">${inner(svg)}</svg>`;
let gK=0;const gid=()=>'s11g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
/* ---------- 美術：用到的那一刻才讀（B31 的 n31e、n31g 排在後面） ---------- */
const A11=()=>window.S61||{};
const ART=()=>window.ART31||null;
const BG11=()=>window.BG61||{};
const CHX=()=>window.CH61||{};
const PET11=()=>window.PET61||null;
const call=(f,...a)=>{try{const A=ART();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>30)return String(s)}}catch(e){console.log('art31',f,e)}return ''};
window.__s11art=()=>({missing:['ART31','S61','BG61','CH61','PET61'].filter(k=>!window[k])});
const defIA=(k,f)=>{try{if(Object.prototype.hasOwnProperty.call(ICONART,k))return;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return f()}catch(e){return ''}}})}catch(e){console.log('ia11',k,e)}};

/* ---------- 1. 圖示：大地圖第十三段（藝術節小舞台）、章節圓章、跳格子 ---------- */
const STAGE=()=>{const o=call('item','festival');if(o)return o;const g=gid(),h=gid();return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A9A"/><stop offset="1" stop-color="#D84A74"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9B8"/><stop offset="1" stop-color="#F7C978"/></linearGradient></defs>
 <ellipse cx="32" cy="59" rx="28" ry="3" fill="#000" opacity=".1"/><rect x="6" y="12" width="52" height="38" rx="3" fill="#7A5CE0"/><rect x="10" y="16" width="44" height="30" fill="#FFF6DC"/><path d="M32 22 L34.6 28 L41 28 L36 32 L38 38.6 L32 34.6 L26 38.6 L28 32 L23 28 L29.4 28Z" fill="#FFD24D"/>
 <path d="M10 16 H54 V22 Q48 26 43 22 Q38 26 32 22 Q26 26 21 22 Q16 26 10 22Z" fill="url(#${g})"/><path d="M10 22 Q12 36 18 46 H10Z M54 22 Q52 36 46 46 H54Z" fill="url(#${g})"/>
 <rect x="4" y="46" width="56" height="10" rx="3" fill="url(#${h})"/><path d="M8 50 H56" stroke="#E8B070" stroke-width="1.4"/><path d="M14 4 V12 M50 4 V12" stroke="#B89A72" stroke-width="1.6"/><path d="M14 4 L22 6 L14 8Z" fill="#FFD24D"/><path d="M50 4 L58 6 L50 8Z" fill="#7FC8FF"/><rect x="12" y="18" width="3" height="26" rx="1.5" fill="#fff" opacity=".3"/></svg>`};
defIA('i:s11arc',STAGE);
CH11.forEach((c,k)=>defIA(SZ.chic[k],()=>{try{const A=ART();if(A&&typeof A.chic==='function'){const s=A.chic(c);if(s)return s}}catch(e){}
 const ic=SZ.icons[k];const g=gid();const a=(()=>{try{return hasIA(ic)?ICONART[ic]:''}catch(e){return ''}})();
 return `<svg viewBox="0 0 64 64"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF8D8"/><stop offset="1" stop-color="#FFD24D"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#${g})"/><circle cx="32" cy="32" r="24" fill="#FFFDF4"/>${a?nest(a,14,14,36,36):''}<circle cx="22" cy="20" r="4" fill="#fff" opacity=".6"/></svg>`}));
defIA('i:hop31',()=>{const g=gid();return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9AD8A0"/><stop offset="1" stop-color="#6FC07A"/></linearGradient></defs><rect x="4" y="6" width="56" height="54" rx="12" fill="url(#${g})"/>
 ${[[24,40,'#FFFFFF'],[24,26,'#FFE27A'],[16,12,'#FFB3D9'],[32,12,'#9FD8FF']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="${x===24?16:16}" height="13" rx="2" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`).join('')}
 <text x="32" y="51" font-size="9" text-anchor="middle" fill="#FFFFFF" font-family="var(--latin)">1</text><ellipse cx="45" cy="47" rx="6" ry="4.5" fill="#FF8FB8"/><path d="M41 46 Q45 43 49 46" stroke="#fff" stroke-width="1.2" fill="none"/><rect x="8" y="8" width="5" height="48" rx="2.5" fill="#fff" opacity=".25"/></svg>`});

/* ---------- 2. 新朋友（AN）和背景 ---------- */
const SH=`<ellipse cx="50" cy="95" rx="24" ry="4" fill="#000" opacity=".12"/>`;
const CHEEK=(y,a=36,b=64)=>`<ellipse cx="${a}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/><ellipse cx="${b}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/>`;
const EYE=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#2A1A14"/><circle cx="${x+.9}" cy="${y-.9}" r="1" fill="#fff"/>`;
// 暫代朋友（B31 的圖沒有時）：圓潤全身、平塗、沒有黑描邊
const PH_FR={
 owl_teacher:`${SH}<ellipse cx="50" cy="64" rx="27" ry="28" fill="#A89480"/><ellipse cx="50" cy="70" rx="17" ry="19" fill="#EFE2CC"/><path d="M28 40 L31 24 L41 34Z M72 40 L69 24 L59 34Z" fill="#98846E"/><circle cx="40" cy="46" r="9" fill="#FFFDF4"/><circle cx="60" cy="46" r="9" fill="#FFFDF4"/>${EYE(40,46)}${EYE(60,46)}<path d="M47 54 L50 59 L53 54Z" fill="#FFB33A"/><path d="M42 62 L50 66 L58 62 L58 68 L50 64 L42 68Z" fill="#E8505A"/><rect x="58" y="70" width="18" height="14" rx="2" fill="#7A5CE0"/><rect x="60" y="72" width="14" height="10" rx="1" fill="#FFFDF4"/><ellipse cx="38" cy="92" rx="6" ry="3" fill="#FFB33A"/><ellipse cx="62" cy="92" rx="6" ry="3" fill="#FFB33A"/>`,
 alpaca61:`${SH}<ellipse cx="50" cy="72" rx="22" ry="17" fill="#FFF3DC"/><rect x="34" y="82" width="8" height="12" rx="4" fill="#F2E2C2"/><rect x="58" y="82" width="8" height="12" rx="4" fill="#F2E2C2"/><rect x="42" y="34" width="16" height="34" rx="8" fill="#FFF3DC"/>${[40,48,56].map(x=>`<circle cx="${x}" cy="26" r="7" fill="#FFF8E8"/>`).join('')}<ellipse cx="50" cy="34" rx="12" ry="11" fill="#FFF3DC"/><ellipse cx="38" cy="24" rx="3" ry="6" fill="#F2D8C0"/><ellipse cx="62" cy="24" rx="3" ry="6" fill="#F2D8C0"/>${EYE(45,33)}${EYE(55,33)}<ellipse cx="50" cy="40" rx="4" ry="2.6" fill="#D8B8A0"/>${CHEEK(38,40,60)}<path d="M50 50 L64 44 L64 54Z" fill="#FFD24D"/><rect x="62" y="60" width="14" height="16" rx="4" fill="#FF8FB8"/>`,
 raccoon62:`${SH}<ellipse cx="74" cy="76" rx="9" ry="16" fill="#9A9AA8" transform="rotate(30 74 76)"/><ellipse cx="50" cy="70" rx="23" ry="21" fill="#A8A8B8"/><ellipse cx="50" cy="74" rx="13" ry="13" fill="#E8E8F0"/><circle cx="50" cy="42" r="20" fill="#B0B0C0"/><circle cx="34" cy="26" r="6" fill="#9A9AA8"/><circle cx="66" cy="26" r="6" fill="#9A9AA8"/><path d="M32 42 Q42 34 50 42 Q58 34 68 42 Q60 50 50 46 Q40 50 32 42Z" fill="#5A5A6A"/>${EYE(42,42)}${EYE(58,42)}<ellipse cx="50" cy="50" rx="4" ry="3" fill="#3A3A4A"/>${CHEEK(50,38,62)}<rect x="40" y="64" width="20" height="9" rx="3" fill="#FFD24D"/>`,
 zebra63:`${SH}<ellipse cx="50" cy="72" rx="22" ry="17" fill="#FFFFFF"/>${[40,50,60].map(x=>`<path d="M${x} 58 Q${x+3} 72 ${x} 86" stroke="#4A4A5A" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}<rect x="35" y="82" width="8" height="12" rx="4" fill="#F0F0F4"/><rect x="57" y="82" width="8" height="12" rx="4" fill="#F0F0F4"/><ellipse cx="50" cy="40" rx="15" ry="17" fill="#FFFFFF"/><path d="M42 24 Q46 16 50 22 Q54 14 58 22" stroke="#4A4A5A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 34 Q44 32 46 36 M54 36 Q56 32 60 34" stroke="#4A4A5A" stroke-width="2" fill="none"/>${EYE(44,40)}${EYE(56,40)}<ellipse cx="50" cy="50" rx="8" ry="5" fill="#E8D8E8"/>${CHEEK(46,38,62)}<ellipse cx="70" cy="70" rx="6" ry="5" fill="#FF8FB8"/>`,
 fox64:`${SH}<path d="M68 84 Q90 80 84 60 Q80 72 70 74Z" fill="#F29A4A"/><path d="M82 64 Q86 66 84 60 Q80 62 82 64Z" fill="#FFFFFF"/><ellipse cx="50" cy="72" rx="20" ry="19" fill="#F29A4A"/><ellipse cx="50" cy="76" rx="12" ry="12" fill="#FFF4E8"/><circle cx="50" cy="44" r="18" fill="#F6A856"/><path d="M34 34 L36 16 L46 28Z M66 34 L64 16 L54 28Z" fill="#F29A4A"/><path d="M38 50 Q50 64 62 50 Q50 54 38 50Z" fill="#FFF4E8"/>${EYE(43,42)}${EYE(57,42)}<ellipse cx="50" cy="51" rx="3" ry="2.2" fill="#4A2A1A"/>${CHEEK(48,38,62)}<rect x="40" y="18" width="20" height="9" rx="3" fill="#FFFFFF"/>${[42,50,58].map(x=>`<circle cx="${x}" cy="17" r="5" fill="#FFFFFF"/>`).join('')}`};
const PH_AN=(c1,c2)=>`<ellipse cx="50" cy="90" rx="26" ry="5" fill="#000" opacity=".12"/><ellipse cx="50" cy="66" rx="26" ry="24" fill="${c1}"/><circle cx="50" cy="40" r="22" fill="${c1}"/><circle cx="34" cy="22" r="8" fill="${c2}"/><circle cx="66" cy="22" r="8" fill="${c2}"/>${EYE(42,40)}${EYE(58,40)}<ellipse cx="50" cy="50" rx="6" ry="4" fill="${c2}"/>${CHEEK(50,38,62)}`;
const friendSVG=k=>{try{const C=CHX();if(C[k]&&typeof C[k].f==='function'){const s=C[k].f();if(s)return s}}catch(e){}const s=call('friend',k,'stand');if(s)return inner(s);return PH_FR[k]||PH_AN('#F2B48A','#A8643A')};
window.__s11friend=friendSVG;
const helpers=new Set(Object.keys(PH_FR));CH11.forEach(c=>{const D=D11[c];helpers.add(D.helper0);D.levels.forEach(L=>helpers.add(L[1]))});(FIN11.f||[]).forEach(([k])=>helpers.add(k));(DATA.PT||[]).forEach(p=>helpers.add(p[3]));
helpers.forEach(k=>{if(!k||Object.prototype.hasOwnProperty.call(AN,k))return;
 try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return friendSVG(k)},set(v){Object.defineProperty(AN,k,{configurable:true,enumerable:true,writable:true,value:v})}})}catch(e){console.log('an11',k,e)}});
const SCN11={61:['music61','bands61','concert61'],62:['rehearsal62','stomp62','rest62'],63:['garden63','studio63','chalk63'],64:['theater64','backstage64','seats64'],65:['stage65','warmup65','bow65']};   // 場景名字照 B31 的 BG61（第 4 版）
const BGKEYS=[...new Set([].concat(...Object.values(SCN11),['class61']))];
const MAINBG=CH11.map(c=>D11[c].bg);
const fbBG=(k,W,H)=>{const fb=SZ.fallbackBG[k]||'hall';try{if(CHBG[fb]&&CHBG[fb]!==CHBG[k])return CHBG[fb](W,H)}catch(e){}return ''};
const bgHas=k=>{try{const B=BG11();if(B&&typeof B[k]==='function')return true;const A=ART();return !!(A&&typeof A.scene==='function'&&A.scene(k,800,400))}catch(e){return false}};
const bgFn=k=>function(W,H){let d='';try{const B=BG11();if(B&&typeof B[k]==='function')d=B[k](W,H);if(!d){const s=call('scene',k,W,H);if(s)d=inner(s)}}catch(e){console.log('bg61',k,e)}
 if(!d)return fbBG(k,W,H);return d};
BGKEYS.forEach(k=>{if(!CHBG[k])CHBG[k]=bgFn(k)});
// 題目畫面背景：每一關輪流用這一章的場景（B31 有那一張才用，沒有用主場景）
// 第 63 章：粉筆畫跳格子（chalk63）是章末才畫的，前面幾關只輪流花園和畫室，第 8 關以後才出現（不劇透）
const SCN11LATE={63:{k:'chalk63',from:7}};
const lvScene=(c,lv)=>{try{let L=(SCN11[c]||[]).filter(bgHas);if(!L.length)return D11[c].bg;const z=SCN11LATE[c];
 if(z&&L.includes(z.k)){if((lv|0)>=z.from)return z.k;L=L.filter(k=>k!==z.k)||L;if(!L.length)return z.k}return L[(lv|0)%L.length]}catch(e){return D11[c].bg}};
window.__s11scene=lvScene;
try{if(window.RD40BG)BGKEYS.forEach(k=>{if(!CHBG[k])return;const main=MAINBG.includes(k);RD40BG[k]=(W,H)=>{let kk=k;try{if(main&&S.screen==='stage'&&!S.pmode&&inS11(S.ch)&&CHAPTERS[S.ch].bg===k)kk=lvScene(S.ch+1,S.level)}catch(e){}return CHBG[kk](W,H)}})}catch(e){}
try{const _d11=decor2;decor2=function(id){if(BGKEYS.includes(id)&&CHBG[id]){let own=false;try{own=CHAPTERS[S.ch].bg===id&&!S.pmode}catch(e){}
  if(!own){const fn=CHBG[id];delete CHBG[id];try{return _d11(id)}finally{CHBG[id]=fn}}}return _d11(id)}}catch(e){}

/* ---------- 3. 題庫和標籤顏色 ---------- */
Object.assign(QTAG,DATA.QTAG);
const Q11_0=QUIZ.length;Q11.forEach(q=>QUIZ.push(JSON.parse(JSON.stringify(q))));window.__s11Q0=Q11_0;

/* ---------- 4. 獎品（S11D[c].prize：dress／boy、head、pet、room） ---------- */
const PZ=c=>D11[c].prize||{};
const GIFT={};const ROOM11=[];
const NAMEI=id=>(ITEM[id]||{}).name||'';
CH11.forEach(c=>{const P=PZ(c);const g=[];
 if(P.pet){ITEMS.push({id:P.pet[0],slot:'pet',name:P.pet[1],price:0,chapter:c});g.push(P.pet[0])}
 if(P.dress||P.boy){const it=ISBOY?(P.boy||P.dress):(P.dress||P.boy);ITEMS.push({id:it[0],slot:'dress',name:it[1],price:0,chapter:c});g.push(it[0])}
 if(P.head){ITEMS.push({id:P.head[0],slot:'head',name:P.head[1],price:0,chapter:c});g.push(P.head[0])}
 if(P.room)ROOM11.push([P.room[0],P.room[1],P.room[2],c]);
 GIFT[c]=g});
// 衣服：先借現有的（暫代），B31 的 S61.hook() 會換成真的
const dressFB=()=>CH11.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_tee||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress61',e)}});
dressFB();
ITEMS.forEach(i=>{ITEM[i.id]=i});
// 寵物：ICONPET → ICONART（PET61.hamster31 有就用，沒有用圓圓小倉鼠）
const PH_PET=a=>{const g=gid();return `<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFE2B8"/><stop offset="1" stop-color="#E8A868"/></radialGradient></defs><ellipse cx="50" cy="92" rx="26" ry="4" fill="#000" opacity=".12"/>
 <ellipse cx="50" cy="66" rx="30" ry="26" fill="url(#${g})"/><ellipse cx="50" cy="72" rx="17" ry="15" fill="#FFF6EA"/><circle cx="30" cy="34" r="8" fill="#F2B880"/><circle cx="30" cy="34" r="4.5" fill="#FFB8C8"/><circle cx="70" cy="34" r="8" fill="#F2B880"/><circle cx="70" cy="34" r="4.5" fill="#FFB8C8"/>
 <g class="pbhead"><ellipse cx="36" cy="58" rx="8" ry="7" fill="#FFF6EA"/><ellipse cx="64" cy="58" rx="8" ry="7" fill="#FFF6EA"/>${EYE(40,48)}${EYE(60,48)}<ellipse cx="50" cy="55" rx="3" ry="2.2" fill="#FF8FA8"/>${CHEEK(58,32,68)}</g>
 <ellipse cx="42" cy="84" rx="5" ry="3.5" fill="#FFC8C8"/><ellipse cx="58" cy="84" rx="5" ry="3.5" fill="#FFC8C8"/><ellipse cx="50" cy="80" rx="5" ry="4" fill="#C8905A"/><ellipse cx="36" cy="54" rx="8" ry="4" fill="#fff" opacity=".2"/></svg>`};
const PETS11=CH11.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS11.forEach(id=>{try{if(ICONPET[id])return;const key='i:s11pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=PET11();if(P&&typeof P[id]==='function')return P[id]('','',2)}catch(e){console.log('pet61',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]={h:[50,26],n:[50,62],s:.8};
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]={hd:'pb',pv:[50,50]}}catch(e){console.log('pet11reg',e)}});
// 所有 mod 跑完以後：寵物錨點、呼叫 S61.hook()
setTimeout(()=>{try{const A=A11();const PP=PET11();PETS11.forEach(id=>{if(PP&&PP.anchor&&PP.anchor[id])ACCANCH[id]=Object.assign({},ACCANCH[id],PP.anchor[id]);if(PP&&PP.p19&&PP.p19[id]&&window.__p19&&__p19.K)__p19.K[id]=PP.p19[id]});
  if(typeof A.hook==='function'&&window.__s61hooked!==1){A.hook();window.__s61hooked=1}}catch(e){console.log('s61hook',e)}},0);
// 房間：新的一格「藝術角落」art31（第 62 章小木鼓樂器角、第 65 章小舞台背景，兩個都有可以選「樂器角和舞台背景」）。圖由 B31 的 S61.roomPlace／roomThumb／ROOMPOS；沒有用退路。
const SLOTS11=[['art31','藝術角落',SZ.c0+1]];
if(!ROOMITEMS.art31)ROOMITEMS.art31=[['none','空空的角落',0]];
ROOM11.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH='art31both',BOTHN='樂器角和舞台背景';
RMPRIZE.push(['art31',BOTH,BOTHN,SZ.c0+4]);ROOMITEMS.art31.push([BOTH,BOTHN,999]);
const RPOS={drum31:[612,258,112],stage31:[392,16,112]};   // 退路位置：樂器角放右邊地上、舞台背景掛在窗戶左邊的牆上；B31 的 S61.ROOMPOS 有就用 B31 的
const PH_ROOM={
 drum31:()=>{const g=gid(),h=gid();return `<svg viewBox="0 0 100 100"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C8864A"/><stop offset=".5" stop-color="#E8B070"/><stop offset="1" stop-color="#B8763A"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F2DEC0"/></linearGradient></defs>
  <ellipse cx="50" cy="94" rx="44" ry="5" fill="#000" opacity=".12"/><rect x="14" y="58" width="44" height="34" rx="6" fill="url(#${g})"/><ellipse cx="36" cy="58" rx="22" ry="7" fill="url(#${h})"/><path d="M16 66 L56 84 M16 84 L56 66" stroke="#FFD24D" stroke-width="2.4" opacity=".8"/><ellipse cx="36" cy="92" rx="22" ry="5" fill="#A8663A"/>
  <path d="M30 50 L44 30 M42 50 L56 32" stroke="#C89060" stroke-width="3.4" stroke-linecap="round"/><circle cx="44" cy="30" r="3.4" fill="#FF8FB8"/><circle cx="56" cy="32" r="3.4" fill="#FF8FB8"/>
  ${[0,1,2,3,4].map(i=>`<rect x="${62+i*6}" y="${66+i*2}" width="5" height="${22-i*3}" rx="2" fill="${['#FF7A8A','#FFB347','#FFE27A','#9FDB8A','#7FC8FF'][i]}"/>`).join('')}<rect x="60" y="88" width="36" height="4" rx="2" fill="#B8863A"/>
  <ellipse cx="86" cy="52" rx="7" ry="9" fill="#FF9FC8"/><rect x="85" y="60" width="3" height="12" rx="1.5" fill="#C89060"/><circle cx="84" cy="49" r="2" fill="#fff" opacity=".7"/><rect x="18" y="62" width="5" height="26" rx="2.5" fill="#fff" opacity=".25"/></svg>`},
 stage31:()=>{const g=gid(),h=gid();return `<svg viewBox="0 0 100 100"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A9A"/><stop offset="1" stop-color="#D84A74"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD0FF"/><stop offset="1" stop-color="#C8E8FF"/></linearGradient></defs>
  <rect x="6" y="8" width="88" height="80" rx="6" fill="#E8B070"/><rect x="11" y="13" width="78" height="70" rx="4" fill="url(#${h})"/>${[[30,32],[52,24],[72,36],[42,46]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.7)" d="M0 -8 L2.4 -2.4 L8 -2.4 L3.6 1.2 L5 7 L0 3.6 L-5 7 L-3.6 1.2 L-8 -2.4 L-2.4 -2.4Z" fill="#FFF3B0"/>`).join('')}
  <path d="M11 13 H89 V24 Q80 30 70 24 Q60 30 50 24 Q40 30 30 24 Q20 30 11 24Z" fill="url(#${g})"/><path d="M11 24 Q14 60 22 83 H11Z M89 24 Q86 60 78 83 H89Z" fill="url(#${g})"/>
  <rect x="11" y="74" width="78" height="9" fill="#C8925A"/><path d="M16 14 V22" stroke="#fff" stroke-width="2" opacity=".4"/>${[20,40,60,80].map(x=>`<circle cx="${x}" cy="12" r="2.4" fill="#FFE27A"/>`).join('')}</svg>`}};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt=id=>{try{const A=A11();if(typeof A.roomPlace==='function'){const r=A.roomPlace(id);if(r)return r;const p=RPOS[id];const r2=A.roomPlace(id,p[0],p[1],p[2]);if(r2)return r2}}catch(e){console.log('room61',e)}
 const p=(A11().ROOMPOS||{})[id]||RPOS[id];const svg=phRoom(id);return svg.replace('<svg ',`<svg class="s11rm s11rm-${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[2]}" `)};
const tabOn=s=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${s}"][aria-selected="true"]`)}catch(e){return false}};
const slotVal=s=>{try{if(tabOn(s)){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet(s)};
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=slotVal('art31');
  if(v===BOTH){R.bg=(R.bg||'')+roomArt('stage31')+roomArt('drum31')}else if(v==='drum31'||v==='stage31')R.bg=(R.bg||'')+roomArt(v)}catch(e){console.log('room11',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumbOne=id=>{try{const A=A11();if(typeof A.roomThumb==='function'){const t=A.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const EMPTY=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="20" width="56" height="40" rx="4" fill="none" stroke="#B8CCE0" stroke-width="3" stroke-dasharray="4 6"/></svg>`;
function thumb(v){if(v===BOTH){const a=thumbOne('drum31'),b=thumbOne('stage31');return `<svg ${XS} viewBox="0 0 200 100">${nest(a,0,0,100,100)}${nest(b,100,0,100,100)}</svg>`}
 if(v==='drum31'||v==='stage31')return thumbOne(v);return EMPTY}
const fillT=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s11tn${wide?' s11w':''}">${thumb(v)}</span>`};
// 小木鼓：點一下咚咚響（合成音效）
const drumHit=()=>{try{tone(110,0,.22,'sine',.22);tone(90,.18,.24,'sine',.2);tone(660,.05,.06,'triangle',.05)}catch(e){}};
{const _rm=SCREENS.room;SCREENS.room=function(sel){
  try{SLOTS11.forEach(([s,n,c])=>{const want=s11Open(c-1)&&S.chDone>=c;const k=ROOMSLOTS.findIndex(x=>x[0]===s);if(want&&k<0)ROOMSLOTS.push([s,n]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===s)sel='bed'})}catch(e){}
  const r=_rm.call(this,sel);
  try{SLOTS11.forEach(([s])=>{const tab=document.querySelector(`.tab[data-s="${s}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)fillT(ti,roomGet(s),roomGet(s)===BOTH)}});
   if(sel==='art31'){document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fillT(th,v,v===BOTH);else if(!b.querySelector('.s11tn'))b.insertAdjacentHTML('afterbegin',`<span class="s11tn s11sm">${thumb(v)}</span>`)})}
   const dr=document.querySelector('.s11rm-drum31');if(dr&&!dr.__s11){dr.__s11=1;dr.style.pointerEvents='auto';dr.style.cursor='pointer';dr.addEventListener('click',ev=>{ev.stopPropagation();drumHit();try{say(['咚咚！'])}catch(_){}})}}catch(e){console.log('room11thumb',e)}
  return r}}
window.__s11GIFT=GIFT;

/* ---------- 5. 大地圖第十三段、章節 ---------- */
CH11.forEach((c,k)=>{const D=D11[c];const col=DATA.QTAG[D.tag]||'#B8C8F0';
 WORLD.push({i:c-1,ic:()=>art(icOr(SZ.chic[k],SZ.icons[k])),c:D.wc||[col,'#2A3A7A'],name:D.name})});
ARCS.push({t:SZ.arcT,n:SZ.arc,from:CI0,ic:()=>art(icOr(SZ.ic,SZ.icFB)),say:SZ.arcSay});
CH11.forEach(c=>{const D=D11[c];
 const lv=D.levels.map(L=>L_(L[0],L[1],D.bg,L[3].slice(),L[4],L[5]));
 CHAPTERS.push({name:D.name,title:D.title,levels:lv,bg:D.bg,mix:[...S2MIX,'quiz:'+D.tag,'pin','m20','eword'],
  firstSay:D.firstSay,letter:D.letter_p,prize:PZ(c).pet?[PZ(c).pet[0]]:[],gems:10,prizeName:'',endText:D.endText,s11:c});
 const C=CHAPTERS[CHAPTERS.length-1];const P=PZ(c);
 const on=P.dress||P.boy?(ISBOY?(P.boy||P.dress):(P.dress||P.boy)):P.head||null;if(on&&!P.pet)C.outfitName=on[1];
 if(ISBOY){C.letter=D.letter_b;C.boyLetter=1;try{DRAGON_SAY.add(voiceT(C.letter.replace(/<br>/g,'')))}catch(e){}}
 else{try{PRINCE_LETTERS.add(C.letter.replace(/<br>/g,''))}catch(e){}}});
const S11NEXT=`下一站：第${SZ.cn}季「${SZ.arcT}」！`;
const S11AD=`這是第${SZ.cn}季的冒險內容，請爸爸媽媽到家長專區看看喔！`;

/* ---------- 6. 題型保險：新題型還沒進來時，換成現有題型（出題那一刻才判斷） ---------- */
const FBK=new Set(Object.keys(DATA.FB||{}));
function fb11(code){const t=String(code||'').split(':')[0];if(!FBK.has(t))return null;if(typeof BUILD[t]==='function')return null;
 let tag='';try{tag=inS11(S.ch)?(D11[S.ch+1]||{}).tag||'':''}catch(e){}
 if(!tag){try{const m=String(code).match(/:(6[1-5])\b/);tag=m?D11[+m[1]].tag:D11[SZ.c0].tag}catch(e){tag=D11[SZ.c0].tag}}
 const f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s11fb=fb11;
{const _rq=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)&&inS11(S.ch)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb11(cur):null;if(f){console.log('s11: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s11fb',e)}return _rq.apply(this,arguments)}}

/* ---------- 7. 開場故事頁 ---------- */
const FRIEND11={'博博':'owl_teacher','博博老師':'owl_teacher','貓頭鷹老師博博':'owl_teacher','蹦蹦':'alpaca61','小羊駝姊姊蹦蹦':'alpaca61','收收':'raccoon62','小浣熊收收':'raccoon62','條條':'zebra63','小斑馬條條':'zebra63','毛毛':'fox64','小狐狸毛毛':'fox64'};
try{if(window.__ST19SPK)Object.keys(FRIEND11).forEach(k=>{if(!__ST19SPK[k])__ST19SPK[k]=FRIEND11[k]})}catch(e){}
const pgBg=(c,i,n,main)=>{try{const O=window.BG61_OPEN||{},ST=window.BG61_STORY||{};if(i===0&&O[c]&&bgHas(O[c]))return O[c];if(i>=n-1)return main;const L=ST[c]||SCN11[c]||[];const k=L.length?L[(i-1)%L.length]:'';return k&&bgHas(k)?k:main}catch(e){return main}};
const SAYERS=(()=>{const s=new Set(['火花',...Object.keys(FRIEND11)]);return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story=SCREENS.story;
SCREENS.story=function(){if(!inS11(S.ch))return _story.apply(this,arguments);
 const c=S.ch+1,D=D11[c];const bg=k=>`<svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'bird';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const who=k=>k===1&&c===61?'owl_teacher':k===2&&c===61?'alpaca61':hp;
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${animal(who(k))}</span>`:`${princess(S.look)}<span class="bob">${animal(who(k))}</span>`}));
 let i=0;
 function render(){const p=P[i];
  screen.innerHTML=`<div class="story s4story s5story s6story s7story s8story s9story s10story s11story"><button class="skip" id="skip">跳過</button><div class="scard">
   <div class="scene">${bg(pgBg(c,i,P.length,D.bg))}<div class="actors">${p.a()}</div></div><p class="stext">${p.t}</p>
   <div class="sdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
   <button class="btn" id="next">${i<P.length-1?'下一頁':'去換裝'}</button></div></div>`;
  say(talk(p.t));
  $('#next').onclick=()=>{if(i<P.length-1){i++;sfx('pop');render()}else go('guide')};
  $('#skip').onclick=()=>go('guide')}
 render()};

/* ---------- 8. 每一關先從那一關主題的題目抽；還沒玩到第十一季的，一般問答不抽第十一季的題目 ---------- */
{const _qz=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS11(S.ch)?D11[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q11_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u11||(S.qs.__u11=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q11_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q61lv',e)}
  return _qz.apply(this,arguments)}}
const appOk=i=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(i):true}catch(e){return false}};
const s11Open=i=>{try{return appOk(i)&&(IS_APPX()||(typeof s3Ok==='function'?!!s3Ok():!!V2.s3pw))}catch(e){return false}};
const s11QOk=()=>{try{if(inS11(S.ch)&&!S.pmode)return true;if(IS_APPX())return s11Open(CI0)&&S.chDone>=CI0;return S.chDone>=CI0}catch(e){return false}};
window.__s11QOk=s11QOk;window.__s11Open=s11Open;
{const _qzg=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{if(!fcat&&!s11QOk()&&Array.isArray(S.usedQ)&&Q11.length){const SS=new Set();for(let k=Q11_0;k<Q11_0+Q11.length;k++)SS.add(k);
    let keep=S.usedQ.filter(x=>!SS.has(x));
    if(!QUIZ.some((q,k)=>!SS.has(k)&&!keep.includes(k)))keep=[];
    S.usedQ=keep.concat([...SS]);
    try{return _qzg.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q61gen',e)}
  return _qzg.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 61～64 章各一句；第 65 章用季完結） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 if(TH&&TH.T93){CH11.slice(0,4).forEach((c,k)=>{const D=D11[c];if(!D.theater)return;const h=D.helper0||'bird';const Xd=(DATA.TH||{})[c];
  TH.T93[c-1]=Xd?{line:D.theater,o:Xd.o||'50% 60%',tint:Xd.tint||'day',deco:(Xd.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(k2,'⭐')),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(SZ.icons[k]),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th61',e)}

/* ---------- 10. 第六十章大結局：接到第十一季 ---------- */
{const _ce60=SCREENS.chend;SCREENS.chend=function(){const r=_ce60.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S11NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch11')){const b=document.createElement('button');b.className='btn';b.id='nextch11';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{try{window.__fin10Stop&&__fin10Stop()}catch(e){}clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S11AD}}catch(e){console.log('fin10to11',e)}
 return r}}
// 第十季大結局最後念的那一句（「…下一季，我們要準備上小學囉！」）：第十一季打開了就改成「下一站」
{const E10=(()=>{try{return window.__s10.D10[SZ.c0-1].endText}catch(e){return ''}})();const E10N='謝謝你當了這麼棒的星光世界小使者！下一站：第十一季「星光藝術節」！';
 if(E10){const _say10e=say;say=function(parts,opt){try{if(Array.isArray(parts)&&S.ch===CI0-1&&appOk(CI0)){if(parts.includes(E10))parts=parts.map(p=>p===E10?E10N:p)}}catch(e){}return _say10e.call(this,parts,opt)}}}

/* ---------- 11. 章末禮物（第 61～65 章；第 65 章之後接季完結） ---------- */
{const _rw=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS11(S.ch))return _rw.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 $('#next',card).onclick=()=>{ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='head')S.look.head=id;if(it.slot==='prop')S.look.prop=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM11.filter(r=>r[3]===c&&r[1]!=='badge31');
  const nl=ids.map(NAMEI).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('、')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s11rmc">${thumbOne(room[0][1])}</span>`:'';
  // 寵物：先用 ICONPET 的圖（PET61 小倉鼠），沒有才用 petSVG（第 64 章卡片上原本看不到小倉鼠）
  const petPic=id=>{let x='';try{const k=ICONPET[id];if(k&&ICONART[k])x=ICONART[k]}catch(e){}if(!x||x.length<100){try{x=petSVG(id,'')}catch(e){}}return x&&x.length>=100?x:PH_PET('')};
  const pic=it0.slot==='pet'?`<span class="bob s11petc">${petPic(ids[0])}</span>${princess(S.look)}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${esc(names)}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);$('#cont',card).onclick=finish}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function catchUp(){let ch=false;CH11.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s11CatchUp=catchUp;
{const _say=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS11(S.ch)&&parts.includes(NEWPET)){const g=D11[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say.call(this,parts,opt)}}

/* ---------- 12. 第十一季完結：藝術節大舞台＋獎狀「星光小藝術家」 ---------- */
const C11K=()=>SZ.certKey+(window.HERO||'princess');window.CERT11K=C11K;
const dStr=k=>{const c=V2[k];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const give=k=>{if(V2[k])return false;const n=new Date();V2[k]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN_END=D11[SZ.c0+4].endText;
const PH_BADGE=(a='')=>{const g=gid();return `<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF3C8"/><stop offset="1" stop-color="#FFC24D"/></radialGradient></defs><path d="M70 150 L56 196 L76 186 L86 200 L96 156Z" fill="#9FD8FF"/><path d="M130 150 L144 196 L124 186 L114 200 L104 156Z" fill="#FF8FB8"/>
 <circle cx="100" cy="92" r="80" fill="#7A5CE0"/><circle cx="100" cy="92" r="66" fill="url(#${g})"/>${nest(STAGE(),56,46,88,88)}<path d="M100 6 L106 22 L122 22 L110 32 L114 48 L100 38 L86 48 L90 32 L78 22 L94 22Z" fill="#FFF3B0"/><circle cx="72" cy="58" r="7" fill="#FFFFFF" opacity=".45"/></svg>`};
const PH_MINI=(k,a='')=>{const c=['#FFF0D0','#DDF0FF','#E0F7D8','#FFE4DE','#EEE4FF'][k]||'#E8F2FF';const ic=SZ.icons[k]||'⭐';const inn=(()=>{try{return hasIA(ic)?`<svg x="22" y="18" width="56" height="56" viewBox="${vbOf(ICONART[ic])}">${inner(ICONART[ic])}</svg>`:''}catch(e){return ''}})();
 return `<svg ${a} viewBox="0 0 100 100" aria-hidden="true"><path d="M34 76 L26 98 L38 92 L44 100 L50 80Z M66 76 L74 98 L62 92 L56 100 L50 80Z" fill="#7A5CE0"/><circle cx="50" cy="46" r="40" fill="#FFD24D"/><circle cx="50" cy="46" r="33" fill="${c}"/>${inn}</svg>`};
const BADGE=(a='')=>{try{const A=A11();if(typeof A.BADGE==='function'){const s=A.BADGE(a);if(s)return s}}catch(e){}return PH_BADGE(a)};window.S11BADGE=BADGE;
function certHTML(o){try{const A=A11();if(typeof A.certHTML==='function'){const s=A.certHTML(o);if(s)return s}}catch(e){console.log('cert61',e)}const nm=(o.name||'').trim();const F=FIN11;
 return `<div class="card certcard cert3 cert11 cert11ph" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini">${BADGE()}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`}
function certShow11(after){const old=$('.certov');if(old)old.remove();
 const ov=overlay(screen,certHTML({name:S.name||'',hero:princess(S.look),pet:myPet(),date:dStr(C11K())}));ov.classList.add('certov');
 const ok=$('#certok',ov);if(ok)ok.onclick=()=>{hush();ov.remove();if(after)after()};
 say([FIN11.c1,{pause:200},FIN11.c2,{pause:200},FIN11.c3]);return ov}
window.cert11Show=certShow11;
const capOK=n=>{try{if(IS_APPX()&&typeof window.__bkCap==='function')return __bkCap()>=n;return true}catch(e){return false}};
const certVisible=()=>{try{return !!V2[C11K()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__cert11Visible=certVisible;
// 新生名牌（學校版）留到第 100 章；第十一季藝術節不頒。
{const _cp=certPick;certPick=function(){if(!certVisible())return _cp.apply(this,arguments);
 const K=f=>{try{const k=typeof f==='function'?f():null;return !!(k&&V2[k])}catch(e){return false}};
 const vis=f=>{try{return typeof f==='function'&&!!f()}catch(e){return false}};
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員',T9=(window.S9FIN&&window.S9FIN.cert_title)||'星光地球探險家',T10=(window.S10FIN&&window.S10FIN.cert_title)||'星光世界小使者';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[vis(window.__cert9Visible),'9',T9,'第九季'],[vis(window.__cert10Visible),'10',T10,'第十季'],[vis(window.__zy60Visible),'zy','注音字母小達人','第六十章'],
  [true,'11',FIN11.cert_title,`第${SZ.cn}季`]].filter(x=>x[0]);
 const open=s=>s==='11'?certShow11():s==='zy'?window.zy60Show():s==='10'?window.cert10Show():s==='9'?window.cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 const seal=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><path d="M50 28 L56 44 L72 44 L59 54 L64 70 L50 60 L36 70 L41 54 L28 44 L44 44Z" fill="#FFE27A"/></svg>`;const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':bd(()=>window.S9BADGE()),'10':bd(()=>window.S10BADGE()),'zy':bd(()=>window.S10TROPHY()),'11':BADGE()};
 const ov=overlay(screen,`<div class="card certpick s10cp s11cp"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
let finTok=0,finCert=0;
function grandFinale11(){clearEnd();const tok=++finTok;const live=()=>tok===finTok&&S.screen==='chend';
 const calm=RM();const first=give(C11K());finCert=0;
 screen.innerHTML=`<div class="ending grand fin4 fin9 fin10 fin11"><svg class="fin11bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN11.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc(FIN11.h)}</h2><p class="endp">${esc(FIN11.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
  <p class="s11">${esc(FIN11.next||FIN_END)}</p></div>`;
 finBg();try{if(window.BG61_FIN&&bgHas(BG61_FIN))$('.fin11').classList.add('hasfr')}catch(e){}
 const T=(ms,f)=>endTimers.push(setTimeout(f,calm?0:ms));
 if(!calm){for(let k=0;k<10;k++)T(1800+k*900,()=>{if(!live()||finCert)return;burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.06+Math.random()*.28),46);if(k%3===0)sfx('gem')});
  T(3000,()=>{if(live()&&!finCert)confetti()});T(3400,()=>$$('.fin11 .trio > div,.fin11 .gfr').forEach(d=>{const s=d.firstElementChild||d;s.classList.add('jig')}))}
 const cert=()=>{if(!live())return;finCert=1;clearEnd();hush();certShow11(()=>{if(!live())return;say([FIN_END])})};
 $('#gcert').onclick=cert;
 $('#again').onclick=()=>{finTok++;clearEnd();hush();S.prog=0;S.walkFrom=null;save();go('guide')};
 $('#endworld').onclick=()=>{finTok++;clearEnd();hush();go('world')};
 $('#home').onclick=()=>{finTok++;clearEnd();hush();go('title')};
 (async()=>{const sw=a=>Promise.all([say(a),wait(calm?300:1800)]);const stop=()=>!live()||finCert;
  const talkEl=async(sel,a)=>{const el=$(sel);if(el){el.classList.add('gtalk');if(!calm)burstEl(el,14)}await sw(a);if(el)el.classList.remove('gtalk')};
  await sw([FIN11.h,{pause:200},FIN11.p]);if(stop())return;
  for(const [k,t] of (FIN11.f||[])){if(stop())return;await talkEl(`.fin11 .gfr[data-k="${k}"]`,[t])}
  if(stop())return;await talkEl('.fin11 .fromdoor',[ISBOY?{zh:FIN11.dr,who:'dragon'}:{zh:FIN11.pr,who:'prince'}]);
  if(stop())return;if(!first){await sw([FIN_END]);return}
  if($('.certov'))return;cert()})()}
window.grandFinale11=grandFinale11;
function finBg(){const fe=$('.fin11'),g=fe&&$('.fin11bg',fe);if(!g)return;const r=fe.getBoundingClientRect();if(!r.width||!r.height)return;
 let W=Math.round(500*r.width/r.height),H=500;if(r.height>r.width){W=400;H=Math.round(400*r.height/r.width)}const key=W+'x'+H;if(g.dataset.k===key)return;
 g.dataset.k=key;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMidYMax slice');
 try{const k=window.BG61_FIN&&bgHas(BG61_FIN)?BG61_FIN:D11[SZ.c0+4].bg;const f=CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if($('.fin11'))finBg()}catch(e){}},150)})}
{const _ce=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale11();return _ce.apply(this,arguments)}}
{const _w=SCREENS.world;SCREENS.world=function(){const r=_w.apply(this,arguments);try{if(certVisible()){let b=$('#wcert');
 if(!b){const sp=$('.whead .phsp');if(sp){b=document.createElement('button');b.className='btn2 small';b.id='wcert';b.textContent='🏅 獎狀';sp.replaceWith(b)}}
 if(b)b.onclick=()=>{sfx('pop');certPick()}}}catch(e){console.log('cert11',e)}return r}}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT11=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS=t=>['train31','zpic31','tone8'].includes(t)?'zy':['ph31','blend31'].includes(t)?'en':['pv31','ten31','tally31','seat31','clk31','num31'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT11);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat11',e)}
{const _pp=SCREENS.practice;SCREENS.practice=function(){const r=_pp.apply(this,arguments);try{Object.entries(PT11).forEach(([k,c])=>{const i=c-1;
  const ok=s11Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt11',e)}return r}}

/* ---------- 14. 圖鑑：第十一季的朋友；寶物「小藝術家徽章」一排 ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN11.badge_row||'小藝術家徽章';
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s11b',body))return r;
  const B=CH11.map(c=>({c:c-1,ok:S.chDone>c-1&&s11Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const mini=k=>{try{const A=A11();if(typeof A.MINI==='function'){const s=A.MINI(k);if(s)return s}}catch(e){}return PH_MINI(k)};
  const row=document.createElement('div');row.className='trow s11b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map((x,k)=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s11mini">${mini(k)}</span>`:WICON.stamp}</span><small>${x.ok?wName(x.c):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN11.badge_no||'這個徽章還沒拿到喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN11.badge||[])[c-CI0]||`這是${wName(c)}的${BADGE_ROW}！`])})}catch(e){console.log('dex11',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage13「第六十一～六十五章」（完整版 full＝STAGES 全部的段） ---------- */
{let want=-1;const _sh=show;show=function(name,arg){try{want=S.ch;if(name==='title'||name==='chend')catchUp()}catch(e){}return _sh.apply(this,arguments)};
 const _g=s3Gate;s3Gate=function(then){const r=_g.apply(this,arguments);try{if(want>=CI0){const h=$('.s3gate h2');if(h)h.textContent=`第${SZ.cn}季搶先玩`}}catch(e){}return r};window.__s3Gate=s3Gate}
try{if(typeof STAGES!=='undefined'&&!STAGES.some(s=>s[0]===SZ.stage))STAGES.push([SZ.stage,SZ.stageName,CI0,CI0+5])}catch(e){console.log(SZ.stage,e)}
const SEGX=Object.assign({id:SZ.stage,r:SZ.stageName,arc:`第${SZ.cn}季・${SZ.arcT}`,from:SZ.c0,learn:[],extra:'',park:[]},DATA.SEG||{});
window.__S11SEG=SEGX;
{const _ih=window.__iapShopHook;window.__iapShopHook=function(ov,price){const r=_ih?_ih.apply(this,arguments):undefined;try{const d=$('.f3intro',ov);if(!d||$('.f3seg[data-seg="s11"]',d))return r;
  let own=false;try{own=!!stageOpen(SZ.stage)}catch(e){}const g=SEGX;
  const items=ITEMS.filter(x=>x.chapter>=SZ.c0&&x.chapter<=SZ.c0+4&&['pet','dress','prop','head'].includes(x.slot));
  const sec=document.createElement('section');sec.className='f3seg'+(own?' own':'');sec.dataset.seg='s11';
  sec.innerHTML=`<div class="f3sh"><div><small>${g.r}</small><b>${g.arc}</b></div>${own?'<span class="f3tag">已解鎖 ✓</span>':''}</div>
   <div class="f3scs">${[0,1,2,3,4].map(i=>{const C=CHAPTERS[g.from-1+i];let bg='';try{bg=sbg(C.bg)}catch(e){}return `<figure class="f3sc" data-c="${g.from+i}"><span class="f3sv"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg></span><figcaption>${esc(C.name)}</figcaption></figure>`}).join('')}</div>
   <div class="f3sub">學什麼</div><ul class="f3ul">${g.learn.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <div class="f3sub">新的寵物、衣服和道具</div><div class="f3its">${items.map(it=>`<figure class="f3it"><span class="f3iv">${(()=>{try{return still(it.slot==='pet'?petSVG(it.id,''):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]))}catch(e){return ''}})()}</span><figcaption>${esc(it.name)}</figcaption></figure>`).join('')}</div>
   ${g.park&&g.park.length?`<div class="f3sub">遊樂園新遊戲</div><div class="f3pks">${g.park.map(([e,n,fb])=>`<span class="f3pk"><span class="pic">${art(hasIA(e)?e:fb)}</span>${esc(n)}</span>`).join('')}</div>`:''}<p class="f3ex">${esc(g.extra)}</p>`;
  const s10=$('.f3seg[data-seg="s10"]',d);const how=$('.f3how',d);if(s10&&s10.nextSibling)d.insertBefore(sec,s10.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro11',e)}return r}}
// App：還沒打開的第六十一～六十五章，「完成第六十一章…」這類字樣不顯示
if(IS_APPX()){try{const CNm={};CH11.forEach(c=>{CNm[chCN(c)]=c});const RE=new RegExp(`第(${Object.keys(CNm).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE);return !!(m&&!appOk(CNm[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw=0;new MutationObserver(()=>{if(sw)return;sw=requestAnimationFrame(()=>{sw=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RES=new RegExp(`完成第(${Object.keys(CNm).join('|')})章`);
 const _sl=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RES.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl.call(this,parts,opt)}}catch(e){console.log('applock11',e)}}

/* ---------- 16. 給爸爸媽媽（S11PARENT，完成第六十五章以後家長專區多一列） ---------- */
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if(!V2[C11K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s11parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s11parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s10parent"]',card)||$('.hrow[data-k="s9parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${PA.note?`<p class="small">${esc(PA.note)}</p>`:''}<button class="btn" id="s11pax">回家長專區</button></div>`);$('#s11pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent11',e)}return r}}
window.__S11STAGE=SZ.stage;window.__S11C0=SZ.c0;

/* ---------- 17. 遊樂園禮物（第 61～65 章第 3、6、9 關第一次過關送）：粉筆畫 15 張，畫在「跳格子」的操場地上 ---------- */
const GIFTS=DATA.GIFT;   // [id, 章, 關, 名稱, 圖]
const CHALK={drum:'<rect x="16" y="26" width="32" height="24" rx="5" fill="none" stroke="#FFC890" stroke-width="3.4"/><ellipse cx="32" cy="26" rx="16" ry="5" fill="none" stroke="#FFFFFF" stroke-width="3"/><path d="M22 16 L30 24 M44 14 L36 23" stroke="#FFE27A" stroke-width="3" stroke-linecap="round"/>',
 bell:'<path d="M20 40 Q20 18 32 16 Q44 18 44 40Z" fill="none" stroke="#FFD24D" stroke-width="3.4" stroke-linejoin="round"/><path d="M16 42 H48" stroke="#FFD24D" stroke-width="3.4" stroke-linecap="round"/><circle cx="32" cy="47" r="3" fill="#FFD24D"/>',
 horn:'<path d="M12 30 H34 L50 18 V44 L34 34 H12Z" fill="none" stroke="#FFD24D" stroke-width="3.4" stroke-linejoin="round"/><path d="M20 34 V42" stroke="#FFFFFF" stroke-width="3"/>',
 shaker:'<ellipse cx="26" cy="26" rx="10" ry="12" fill="none" stroke="#FF9FC8" stroke-width="3.4"/><path d="M30 36 L44 52" stroke="#FFE27A" stroke-width="3.4" stroke-linecap="round"/><path d="M12 14 l-4 -4 M18 10 l-1 -5" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>',
 note:'<path d="M24 46 V16 L46 12 V40" fill="none" stroke="#9FD8FF" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="20" cy="46" rx="6" ry="4.6" fill="#9FD8FF"/><ellipse cx="42" cy="40" rx="6" ry="4.6" fill="#9FD8FF"/>',
 hands:'<path d="M18 48 Q14 30 22 18 M24 48 Q24 30 30 16 M40 48 Q44 30 36 18 M34 48 Q34 30 30 16" fill="none" stroke="#FFC8A8" stroke-width="3.2" stroke-linecap="round"/><path d="M10 14 l-4 -4 M54 14 l4 -4 M32 8 V3" stroke="#FFE27A" stroke-width="2.4" stroke-linecap="round"/>',
 brush:'<path d="M14 50 L40 22" stroke="#E8C898" stroke-width="4.4" stroke-linecap="round"/><path d="M40 22 Q48 12 52 12 Q52 16 42 24Z" fill="#FF8FB8"/><path d="M12 54 Q20 52 22 46" stroke="#9FD8FF" stroke-width="3" fill="none" stroke-linecap="round"/>',
 palette:'<path d="M32 12 Q54 12 54 32 Q54 46 42 44 Q34 42 34 50 Q34 54 28 54 Q10 52 10 32 Q10 12 32 12Z" fill="none" stroke="#FFFFFF" stroke-width="3.2"/><circle cx="24" cy="24" r="3.6" fill="#FF7A8A"/><circle cx="36" cy="22" r="3.6" fill="#FFE27A"/><circle cx="44" cy="32" r="3.6" fill="#9FD8FF"/><circle cx="20" cy="38" r="3.6" fill="#9FDB8A"/>',
 rainbow:'<path d="M10 44 Q32 4 54 44" fill="none" stroke="#FF7A8A" stroke-width="3.4"/><path d="M17 44 Q32 15 47 44" fill="none" stroke="#FFE27A" stroke-width="3.4"/><path d="M24 44 Q32 26 40 44" fill="none" stroke="#9FD8FF" stroke-width="3.4"/>',
 lion:'<circle cx="32" cy="32" r="18" fill="none" stroke="#FFC85A" stroke-width="3.6" stroke-dasharray="5 3"/><circle cx="32" cy="32" r="11" fill="none" stroke="#FFE2A8" stroke-width="3"/><circle cx="28" cy="30" r="1.8" fill="#FFFFFF"/><circle cx="36" cy="30" r="1.8" fill="#FFFFFF"/><path d="M29 37 Q32 39 35 37" stroke="#FFFFFF" stroke-width="2" fill="none"/>',
 mask:'<path d="M12 22 Q32 14 52 22 Q52 46 32 50 Q12 46 12 22Z" fill="none" stroke="#C9A8F5" stroke-width="3.4"/><path d="M20 30 Q24 26 28 30 M36 30 Q40 26 44 30 M24 40 Q32 46 40 40" stroke="#FFFFFF" stroke-width="2.8" fill="none" stroke-linecap="round"/>',
 curtain:'<path d="M10 12 H54" stroke="#FFD24D" stroke-width="3.4"/><path d="M12 14 Q16 34 12 52 M20 14 Q26 34 22 52 M52 14 Q48 34 52 52 M44 14 Q38 34 42 52" fill="none" stroke="#FF8FB8" stroke-width="3" stroke-linecap="round"/><path d="M32 28 l2 5 5 .5 -4 3.2 1.2 5 -4.2 -2.8 -4.2 2.8 1.2 -5 -4 -3.2 5 -.5Z" fill="#FFE27A"/>',
 ribbon:'<path d="M8 20 Q20 10 32 20 T56 20 M8 34 Q20 24 32 34 T56 34 M8 48 Q20 38 32 48 T56 48" fill="none" stroke="#FFB3D9" stroke-width="3.2" stroke-linecap="round"/>',
 balloon:'<ellipse cx="32" cy="24" rx="12" ry="14" fill="none" stroke="#FF8FB8" stroke-width="3.4"/><path d="M32 38 Q28 46 34 54" stroke="#FFFFFF" stroke-width="2.4" fill="none"/>',
 star:'<path d="M32 10 L38 26 L54 26 L41 36 L46 52 L32 42 L18 52 L23 36 L10 26 L26 26Z" fill="none" stroke="#FFD24D" stroke-width="2.6" stroke-linejoin="round"/>'};
let cgK=0;
const chalkSVG=id=>{const g=GIFTS.find(x=>x[0]===id);if(!g)return '';try{const A=ART();if(A&&typeof A.item==='function'){const s=A.item(id);if(s&&s.length>30)return s}}catch(e){}
 const u='s11c'+(++cgK).toString(36);return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${u}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#8A9AA8"/><stop offset="1" stop-color="#6A7A8A"/></radialGradient></defs><circle cx="32" cy="33" r="29" fill="#000" opacity=".08"/><circle cx="32" cy="31" r="29" fill="#FFFFFF"/><circle cx="32" cy="31" r="25" fill="url(#${u})"/><g opacity=".95">${CHALK[g[4]]||CHALK.star}</g><path d="M50 10 L52 14 L56 15 L52 16 L50 20 L48 16 L44 15 L48 14Z" fill="#FFD24D"/></svg>`};
window.__S11GIFT={GIFTS,svg:chalkSVG,chalk:CHALK};
function gReg(){try{const G=window.G22;if(!G||!Array.isArray(G.ITEMS)||!G.ART)return false;
 GIFTS.forEach(([id,ch,lv,name])=>{if(!G.ITEMS.some(y=>y.id===id||(y.ch===ch&&y.lv===lv)))G.ITEMS.push({id,ch,lv,game:'hop31',name})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{hop31:'跳格子'});
 GIFTS.forEach(([id])=>{try{if(!Object.getOwnPropertyDescriptor(G.ART,id))Object.defineProperty(G.ART,id,{enumerable:true,configurable:true,get:()=>chalkSVG(id)});
  if(G.SIL&&!Object.getOwnPropertyDescriptor(G.SIL,id))Object.defineProperty(G.SIL,id,{enumerable:true,configurable:true,get:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="31" r="27" fill="#8C7CE6"/></svg>`})}catch(e){}});
 // 跳格子（n31b_hop.js 的畫面 hop31）：完成第六十三章才打開；遊戲還沒有時不給「去遊樂園試試看」
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'hop31'))Object.defineProperty(G.SCR,'hop31',{enumerable:true,configurable:true,get:()=>((S.chDone|0)>=SZ.c0+2&&s11Open(SZ.c0+1)&&typeof SCREENS.hop31==='function')?'hop31':undefined})}catch(e){}
 return true}catch(e){console.log('s11 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);
try{const Z=window.__z7;if(Z&&typeof Z.parkIcon==='function'&&!Z.parkIcon.__s11){const _pi=Z.parkIcon;Z.parkIcon=function(k){if(k==='hop31'){try{return art('i:hop31')}catch(e){}}return _pi.apply(this,arguments)};Z.parkIcon.__s11=1}}catch(e){console.log('s11 icon',e)}

/* ---------- 18. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n31a1-css';st.textContent=`
.fin11{background:#3A5A8A}
.fin11 .fin11bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin11 .gfr.gtalk,.fin11 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin11 .gparade{position:absolute!important;top:15%;left:50%;transform:translateX(-50%);height:min(15vh,120px,14vw)!important;width:auto!important;max-width:92%!important;z-index:2;grid-column:auto;grid-row:auto}.fin11 .gparade .gfr{height:100%;aspect-ratio:1}.fin11.hasfr .gparade{display:none}.fin11 .gparade .gfr svg{width:100%;height:100%}.fin11 .trio{order:2}.fin11 .endh{order:3}.fin11 .endp{order:4}.fin11 .endbtns{order:5}.fin11 .s11{order:6}
.cert11ph .certin{background:linear-gradient(180deg,#FFFBEA,#E8F4FF)}.cert11ph .certrib{background:linear-gradient(90deg,#FFC24D,#7A5CE0)}.cert11ph .certtt{color:#3A5AB0;text-shadow:0 2px 0 #E0ECFF}.cert11ph .c3badge svg{height:100%;width:auto}
.certpick.s11cp .cprow{grid-template-columns:repeat(6,minmax(0,1fr))}
@media (max-width:700px){.certpick.s11cp .cprow{grid-template-columns:repeat(3,minmax(0,1fr))}}
.s11tn{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s11tn svg{width:100%;height:100%;display:block}.s11tn.s11sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s11rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s11rmc svg{width:100%;height:100%}
.s11b .s11mini{display:block;width:100%;height:100%}.s11b .s11mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
.s11bcard{max-width:min(94vw,560px);text-align:center;background:linear-gradient(180deg,#FFFBEA,#E8F4FF)!important;color:#3A2A6A}.s11bcard h2{color:#3A5AB0}
.s11brow{display:flex;align-items:flex-end;justify-content:center;gap:10px;height:clamp(150px,34vh,260px)}.s11brow>span{height:100%;display:flex;align-items:flex-end;position:relative}.s11brow svg{height:100%;width:auto}
.s11bowl{height:70%!important}.s11bhero .s11bpin{position:absolute;left:50%;top:46%;width:44%;height:auto;transform:translateX(-50%);animation:s11pin .7s ease-out both}.s11bhero .s11bpin svg{width:100%;height:auto;filter:drop-shadow(0 2px 4px rgba(40,20,80,.35))}
@keyframes s11pin{from{opacity:0;transform:translate(-50%,-30px)}to{opacity:1;transform:translate(-50%,0)}}
.s11bp{font-size:clamp(16px,2.2vw,20px);color:#3A2A6A;margin:8px 0}
.s11rm{pointer-events:none}
@media (prefers-reduced-motion:reduce){.fin11 .gfr.gtalk{transition:none}.s11bhero .s11bpin{animation:none}}
body.lite .s11bhero .s11bpin{animation:none}
/* 3.1 審查：季完結王子不要從上方淡入、飄在佈景上，改跟公主一樣走進來；金色標題、白色副標加底（淺色佈景上看得清楚）；第 64 章卡片上的小倉鼠 */
@media (orientation:landscape) and (max-height:500px){.st19.m-st31end{gap:2px;padding-top:calc(env(safe-area-inset-top,0px) + 2px);padding-bottom:calc(env(safe-area-inset-bottom,0px) + 2px)}.st19.m-st31end .st19top{min-height:44px}.st19.m-st31end .st19main{padding-bottom:8px;box-sizing:border-box}
 :is(.card,.card *):has(>.petshow>.s11petc){display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr);column-gap:14px;row-gap:6px;align-items:center;justify-items:center}
 :is(.card,.card *):has(>.petshow>.s11petc)>*{grid-column:2}:is(.card,.card *):has(>.petshow>.s11petc)>.petshow{grid-column:1;grid-row:1 / span 6;height:min(170px,46vh);align-self:center;flex:none}
 :is(.card,.card *):has(>.petshow>.s11petc) h2{margin:0}.card:has(.s11petc) .tr31chest{bottom:auto;top:10px;right:10px;width:56px;height:52px}.card:has(.s11petc){padding-top:10px;padding-bottom:10px;gap:6px}}
.fin11 .fromdoor{animation:walkin 1.8s ease-out backwards!important;animation-delay:.5s!important}
.fin11 .endh{display:inline-block;justify-self:center;align-self:center;background:rgba(40,26,92,.78);border-radius:20px;padding:2px 22px;text-shadow:0 2px 0 #3A2470,0 0 12px rgba(255,200,80,.55)}
.fin11 .endp{background:rgba(40,26,92,.72);border-radius:16px;padding:6px 16px;color:#FFFFFF;text-shadow:0 1px 2px rgba(10,10,40,.8);box-sizing:border-box;height:auto!important;min-height:max-content;overflow:visible}
.card .petshow .s11petc{display:block;height:78%;align-self:flex-end}.card .petshow .s11petc svg{height:100%;width:auto}
@media (prefers-reduced-motion:reduce){.fin11 .fromdoor{animation:none!important}}body.lite .fin11 .fromdoor{animation:none!important}`;document.head.appendChild(st);

/* ---------- 19. 重新打開時回到第六十一～六十五章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s11Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch61restore',e)}
try{window.__bkGuard&&window.__bkGuard()}catch(e){}   // 先把進度放回來，補發獎品才算得到
try{if(S.screen==='title'&&!document.querySelector('.overlay'))show('title')}catch(e){}   // 第七～十一季一起重畫這一次（以前每季各畫一次，開機慢）
window.__s11={SZ,CI0,CIL,CH11,D11,Q11_0,GIFT,ROOM11,grandFinale11,certShow11,inS11,fb11,DATA,lvScene,PH:{pet:PH_PET,badge:PH_BADGE,mini:PH_MINI,room:PH_ROOM,friend:PH_FR}};
}catch(e){console.log('n31a1',e);window.__s11err=String(e&&e.stack||e)}
}).toString()+')()')})();
