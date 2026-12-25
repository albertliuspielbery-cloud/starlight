/* ================= 3.2 第十二季「身體小博士」第六十六～七十章（n34a1_s13logic.js，接進遊戲） =================
   2026-12-22　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室。
   接法照第十一季 n31a1_s11logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）。
   資料：window.__s13data（n32a0_s13data.js，dev/gen_s13.py 從 dev/s13_data.py 產生）。第十一季沒接上：第十二季不接。
   美術：B32 的 ART33（scene／friend／item／card／piece）、PET73（寵物）；B32 排在後面 → 一律「用到的那一刻」才讀；沒有圖用暫代圖（圓潤全身、不用手機 emoji）。
   新題型：n32a2_types.js（耳朵小偵探、身體拼圖、換一個音、用手掌量一量…）；第十一季的題型資料（OK31、ORDER31、TALLY31、QUEST31、ZY、PW、PH_LET）在這裡併進去。
   身體小博士筆記：每章結局蓋一個章（V2.pz33），第七十章蓋滿，頒「身體小博士」獎狀。
   動畫：只用淡入、移動、亮光；沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s13: 找不到 __ev，沒有接上');return}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s13data||{};
const DATA={D:X.S13D,Q:X.S13Q||[],FIN:X.S13FIN,QTAG:X.S13QTAG||{},PT:X.S13PT||[],DEX:X.S13DEX||[],SEG:X.SEG12||null,TH:X.S13TH||null,PARENT:X.S13PARENT||null,FB:X.S13FB||{},GIFT:X.G32GIFT||[],NB:X.PZ33||[],NBT:X.PZ33T||{}};
if(!DATA.D||!DATA.FIN){console.log('s13: 還沒有 S13D／S13FIN，第十二季先不接');window.__s13={off:1};return}
if(!window.__s11||window.__s11.off){console.log('s13: 第十一季沒有接上，第十二季先不接');window.__s13={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:12,cn:'十二',arc:'第十四段',arcT:'身體小博士',c0:66,stage:'stage14',stageName:'第六十六～七十章',prevFin:'.fin11',prevP:'p.s11',
 cert:'身體小博士',certKey:'cert13_',ic:'i:s13arc',icFB:'🦷',
 icons:['👀','🦴','🍚','🦷','🌙'],chic:['i:s13c66','i:s13c67','i:s13c68','i:s13c69','i:s13c70'],
 fallbackBG:{check66:'library42kids',sense66:'museum45sculpt',gym67:'hall',field67:'sports',snack68:'party34',slide68:'garden',bath69:'home50',class69:'library42kids',night70:'home50b',morning70:'home50a'}};
const CH13=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：65～69
const D13=DATA.D,Q13=DATA.Q,FIN13=DATA.FIN;
SZ.arcSay=FIN13.arc||'第十二季，身體小博士！';
const inS13=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s13: CHAPTERS.length='+CHAPTERS.length+'（第十二季要接在第六十五章後面）');if(CHAPTERS.length>CI0){window.__s13={off:1};return}}
window.__s13on=1;
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const IS_APPX=()=>{try{return typeof IS_APP!=='undefined'&&!!IS_APP}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CNUM=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const chCN=c=>(D13[c]&&D13[c].cn)||CNUM(c);
const hasIA=k=>{try{return !!k&&typeof ICONART!=='undefined'&&!!ICONART[k]}catch(e){return false}};
const icOr=(k,fb)=>hasIA(k)?k:fb;
const inner=svg=>String(svg||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vbOf=svg=>(String(svg||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const nest=(svg,x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vbOf(svg)}">${inner(svg)}</svg>`;
let gK=0;const gid=()=>'s13g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);

/* ---------- 第十一季題型的資料：併進 window.__s11data（第十一季題型在出題那一刻才讀） ---------- */
try{const S11=window.__s11data;if(S11){
 const put=(name,obj)=>{if(!obj)return;if(!S11[name]||typeof S11[name]!=='object')S11[name]={};Object.keys(obj).forEach(k=>{if(!(k in S11[name]))S11[name][k]=obj[k]})};
 put('OK31',X.OK32);put('ORDER31',X.ORDER32);put('TALLY31',X.TALLY32);put('QUEST31',X.QUEST32);put('ZY',X.ZY);put('ZYL',X.ZYL);put('PW',X.PW);put('PH_LET',X.PH_LET);put('PH_CAP',X.PH_CAP);put('T11',X.QT32);put('MG31',X.MG32CHEF)}}catch(e){console.log('s13 merge',e)}

/* ---------- 美術：用到的那一刻才讀（B32 的 n32e*、n32g* 排在後面） ---------- */
const ART=()=>window.ART33||null;
const PET13=()=>window.PET73||null;
const call=(f,...a)=>{try{const A=ART();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>30)return String(s)}}catch(e){console.log('art32',f,e)}return ''};
window.__s13art=()=>({missing:['ART33','PET73'].filter(k=>!window[k])});
const defIA=(k,f)=>{try{if(Object.prototype.hasOwnProperty.call(ICONART,k))return;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return f()}catch(e){return ''}}})}catch(e){console.log('ia12',k,e)}};

/* ---------- 1. 圖示：大地圖第十四段（身體小博士筆記）、章節圓章 ---------- */
const NOTE=()=>{const o=call('item','notebook32');if(o)return o;const g=gid(),h=gid();return `<svg viewBox="0 0 64 64"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD8C8"/><stop offset="1" stop-color="#4FB8A8"/></linearGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF4"/><stop offset="1" stop-color="#F2E8D0"/></linearGradient></defs>
 <ellipse cx="32" cy="59" rx="26" ry="3" fill="#000" opacity=".1"/><rect x="10" y="6" width="44" height="50" rx="6" fill="url(#${g})"/><rect x="15" y="10" width="36" height="42" rx="4" fill="url(#${h})"/>
 <path d="M10 14 H16 M10 24 H16 M10 34 H16 M10 44 H16" stroke="#2F8A7A" stroke-width="2.6" stroke-linecap="round"/>
 ${[[24,20,'#FF8FA8'],[40,20,'#7FC8FF'],[24,34,'#FFD24D'],[40,34,'#9FDB8A']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" fill="none" stroke="${c}" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`).join('')}
 <path d="M28 46 Q33 41 38 46" stroke="#B8A8F0" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="18" y="12" width="4" height="38" rx="2" fill="#fff" opacity=".35"/></svg>`};
defIA('i:s13arc',NOTE);
// 第十二季題目用到、遊戲裡還沒有的小圖（A32 程式畫；B32 的 ART33.item 有同名就用 B32 的）
{const SIC={
 '🔈':()=>`<svg viewBox="0 0 64 64"><path d="M12 26 H22 L34 16 V48 L22 38 H12Z" fill="#8FB8F0"/><path d="M14 28 H22" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6"/><path d="M41 27 Q45 32 41 37" stroke="#7A9AE8" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`,
 '💓':()=>{const g=gid();return `<svg viewBox="0 0 64 64"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFB8C8"/><stop offset="1" stop-color="#FF6F8E"/></radialGradient></defs><path d="M32 54 C 14 42, 6 32, 8 22 C 10 12, 24 10, 32 20 C 40 10, 54 12, 56 22 C 58 32, 50 42, 32 54Z" fill="url(#${g})"/><ellipse cx="21" cy="22" rx="5" ry="3.4" fill="#fff" opacity=".55"/><path d="M6 32 Q10 30 12 34 M52 34 Q54 30 58 32" stroke="#FF9AB0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`},
 '💯':()=>`<svg viewBox="0 0 64 64"><rect x="4" y="14" width="56" height="36" rx="14" fill="#FFF3C8"/><text x="32" y="42" font-size="24" font-weight="700" text-anchor="middle" fill="#E8604A" font-family="var(--latin),sans-serif">100</text></svg>`,
 '🫛':()=>`<svg viewBox="0 0 64 64"><path d="M8 40 Q20 20 44 18 Q58 18 58 26 Q54 40 30 46 Q14 50 8 40Z" fill="#7FCB6A"/><circle cx="22" cy="37" r="6" fill="#A8E08A"/><circle cx="34" cy="32" r="6.4" fill="#A8E08A"/><circle cx="46" cy="27" r="5.6" fill="#A8E08A"/><circle cx="20" cy="35" r="2" fill="#fff" opacity=".6"/><circle cx="32" cy="30" r="2" fill="#fff" opacity=".6"/><path d="M56 22 Q60 14 56 10" stroke="#5AA84A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
 '♾️':()=>`<svg viewBox="0 0 64 64"><path d="M32 32 C 26 22, 10 22, 10 32 C 10 42, 26 42, 32 32 C 38 22, 54 22, 54 32 C 54 42, 38 42, 32 32Z" stroke="#9A7CF0" stroke-width="6" fill="none" stroke-linejoin="round"/></svg>`,
 '🕘':()=>`<svg viewBox="0 0 64 64"><circle cx="32" cy="33" r="25" fill="#7FC8FF"/><circle cx="32" cy="33" r="20" fill="#FFFDF4"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<circle cx="${(32+Math.sin(a)*16.5).toFixed(1)}" cy="${(33-Math.cos(a)*16.5).toFixed(1)}" r="${i%3?1:1.8}" fill="#8A7AB8"/>`}).join('')}<path d="M32 33 L20 33" stroke="#5A3AB0" stroke-width="3.6" stroke-linecap="round"/><path d="M32 33 L32 18" stroke="#FF8F6A" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="33" r="2.6" fill="#5A3AB0"/></svg>`,
 '🧑‍🤝‍🧑':()=>{const kid=(x,c,h)=>`<circle cx="${x}" cy="18" r="9" fill="#FFE0CC"/><path d="M${x-9} 16 Q${x} 4 ${x+9} 16 Q${x} 11 ${x-9} 16Z" fill="${h}"/><circle cx="${x-3}" cy="19" r="1.4" fill="#2A1A14"/><circle cx="${x+3}" cy="19" r="1.4" fill="#2A1A14"/><path d="M${x-3} 23 Q${x} 25 ${x+3} 23" stroke="#C86A5A" stroke-width="1.2" fill="none"/><path d="M${x-8} 46 Q${x-9} 30 ${x} 29 Q${x+9} 30 ${x+8} 46Z" fill="${c}"/><rect x="${x-6}" y="45" width="4.4" height="11" rx="2.2" fill="#8A6AD0"/><rect x="${x+1.6}" y="45" width="4.4" height="11" rx="2.2" fill="#8A6AD0"/>`;
  return `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="58" rx="26" ry="3" fill="#000" opacity=".1"/>${kid(19,'#FF9AB8','#8A5A3A')}${kid(45,'#7FC8FF','#3A2A1A')}<path d="M26 36 Q32 40 38 36" stroke="#FFE0CC" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`}};
 Object.keys(SIC).forEach(k=>defIA(k,()=>call('item',k)||SIC[k]()))}
CH13.forEach((c,k)=>defIA(SZ.chic[k],()=>{try{const A=ART();if(A&&typeof A.chic==='function'){const s=A.chic(c);if(s)return s}}catch(e){}
 const ic=SZ.icons[k];const g=gid();const a=(()=>{try{return hasIA(ic)?ICONART[ic]:''}catch(e){return ''}})();
 return `<svg viewBox="0 0 64 64"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#E8FFF8"/><stop offset="1" stop-color="#8FD8C8"/></radialGradient></defs><circle cx="32" cy="32" r="29" fill="url(#${g})"/><circle cx="32" cy="32" r="24" fill="#FFFDF4"/>${a?nest(a,14,14,36,36):''}<circle cx="22" cy="20" r="4" fill="#fff" opacity=".6"/></svg>`}));

/* ---------- 2. 新朋友（AN）和背景 ---------- */
const SH=`<ellipse cx="50" cy="95" rx="24" ry="4" fill="#000" opacity=".12"/>`;
const CHEEK=(y,a=36,b=64)=>`<ellipse cx="${a}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/><ellipse cx="${b}" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/>`;
const EYE=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#2A1A14"/><circle cx="${x+.9}" cy="${y-.9}" r="1" fill="#fff"/>`;
// 喀啦先生（B32 還沒畫好時）：圓圓胖胖的木頭關節小人偶，關節是圓球，有臉、腮紅；不是骷髏，身上不畫骨頭
const KALA=(bend)=>{const W='#E8C08A',J='#D8A86A',L='#F2D2A0';const el=bend?'M33 52 L26 62 L34 70':'M33 52 L27 66 L28 78',er=bend?'M67 52 L74 62 L66 70':'M67 52 L73 66 L72 78';
 const kl=bend?'M43 78 L36 86 L42 94':'M43 78 L42 94',kr=bend?'M57 78 L64 86 L58 94':'M57 78 L58 94';
 return `${SH}<path d="${el}" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${er}" stroke="${W}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="${kl}" stroke="${W}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${kr}" stroke="${W}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <ellipse cx="50" cy="64" rx="17" ry="17" fill="${W}"/><ellipse cx="45" cy="58" rx="6" ry="8" fill="${L}" opacity=".7"/>
 <circle cx="33" cy="52" r="5" fill="${J}"/><circle cx="67" cy="52" r="5" fill="${J}"/><circle cx="${bend?26:27}" cy="${bend?62:66}" r="4.4" fill="${J}"/><circle cx="${bend?74:73}" cy="${bend?62:66}" r="4.4" fill="${J}"/>
 <circle cx="43" cy="80" r="5" fill="${J}"/><circle cx="57" cy="80" r="5" fill="${J}"/><circle cx="${bend?36:42}" cy="${bend?86:87}" r="4.6" fill="${J}"/><circle cx="${bend?64:58}" cy="${bend?86:87}" r="4.6" fill="${J}"/>
 <rect x="46" y="40" width="8" height="8" rx="3" fill="${J}"/><circle cx="50" cy="28" r="16" fill="${W}"/><ellipse cx="44" cy="22" rx="5" ry="4" fill="${L}" opacity=".8"/>${EYE(44,28)}${EYE(56,28)}${CHEEK(34,40,60)}<path d="M45 35 Q50 39 55 35" stroke="#8A5A3A" stroke-width="2" fill="none" stroke-linecap="round"/>`};
// 退路對照：B32 的角色還沒畫好時，用遊戲現有的圓潤全身動物
const ALIAS13={sheep_nurse:'sheep',elephant66:'elephant56',giraffe67:'giraffe',hippo68:'hippo43',beaver69:'beaver58'};
const roundOf=(k,pose)=>{try{const R=window.roundBody;if(R&&(!R.has||R.has(k))){const s=R(k,pose||'stand');if(s&&s.length>80)return inner(s)}}catch(e){}return ''};
const PH_AN=(c1,c2)=>`<ellipse cx="50" cy="90" rx="26" ry="5" fill="#000" opacity=".12"/><ellipse cx="50" cy="66" rx="26" ry="24" fill="${c1}"/><circle cx="50" cy="40" r="22" fill="${c1}"/><circle cx="34" cy="22" r="8" fill="${c2}"/><circle cx="66" cy="22" r="8" fill="${c2}"/>${EYE(42,40)}${EYE(58,40)}<ellipse cx="50" cy="50" rx="6" ry="4" fill="${c2}"/>${CHEEK(50,38,62)}`;
const friendSVG=function(k,pose){const s=call('friend',k,pose||'stand');if(s)return inner(s);
 if(k==='kala')return KALA(pose==='bend');
 if(k==='koala32'){try{const P=PET13();if(P&&typeof P.koala32==='function'){const v=P.koala32('','',2);if(v&&v.length>100)return inner(v)}}catch(e){}return inner(PH_PET(''))}
 const a=ALIAS13[k]||k;if(!friendSVG.busy){friendSVG.busy=1;try{const r=roundOf(a,pose);if(r)return r;const v=AN[a];if(typeof v==='string'&&v.length>60)return v}catch(e){}finally{friendSVG.busy=0}}
 return PH_AN('#F2D2B8','#C89878')};
window.__s13friend=friendSVG;
const helpers=new Set(['kala','sheep_nurse']);CH13.forEach(c=>{const D=D13[c];helpers.add(D.helper0);D.levels.forEach(L=>helpers.add(L[1]))});(FIN13.f||[]).forEach(([k])=>helpers.add(k));(DATA.PT||[]).forEach(p=>helpers.add(p[3]));(DATA.DEX||[]).forEach(d=>helpers.add(d[0]));
helpers.forEach(k=>{if(!k||Object.prototype.hasOwnProperty.call(AN,k))return;
 try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return friendSVG(k)},set(v){Object.defineProperty(AN,k,{configurable:true,enumerable:true,writable:true,value:v})}})}catch(e){console.log('an12',k,e)}});
// 圓潤全身：roundBody 認得新角色（有 B32 的就用 B32 的；沒有用退路），喀啦先生用 A32 畫的
try{const R=window.roundBody;if(R&&typeof R==='function'&&!R.__s13){const _r=R;const nr=function(k,pose,o){if(k==='kala'||ALIAS13[k]){const s=call('friend',k,pose||'stand');if(s)return s;if(k==='kala')return `<svg viewBox="0 0 100 100" aria-hidden="true">${KALA(pose==='bend')}</svg>`;return _r.call(this,ALIAS13[k],pose,o)}return _r.apply(this,arguments)};
 Object.keys(_r).forEach(p=>{nr[p]=_r[p]});nr.has=(k,p)=>k==='kala'||!!ALIAS13[k]||(_r.has?_r.has(k,p):false);nr.__s13=1;window.roundBody=nr}}catch(e){console.log('round12',e)}
const SCN13={66:['check66','sense66'],67:['gym67','field67'],68:['snack68','slide68'],69:['bath69','class69'],70:['night70','morning70']};   // 場景名字照 contract32
const BGKEYS=[...new Set([].concat(...Object.values(SCN13)))];
const MAINBG=CH13.map(c=>D13[c].bg);
const fbBG=(k,W,H)=>{const fb=SZ.fallbackBG[k]||'hall';try{const f=CHBG[fb]&&CHBG[fb]!==CHBG[k]?CHBG[fb]:CHBG.hall;if(f)return f(W,H)}catch(e){}return ''};
const bgHas=k=>{try{const A=ART();return !!(A&&typeof A.scene==='function'&&A.scene(k,800,400))}catch(e){return false}};
const bgFn=k=>function(W,H){let d='';try{const s=call('scene',k,W,H);if(s)d=inner(s)}catch(e){console.log('bg66',k,e)}if(!d)return fbBG(k,W,H);return d};
BGKEYS.forEach(k=>{if(!CHBG[k])CHBG[k]=bgFn(k)});
// 題目畫面背景：每一關輪流用這一章的場景（B32 有那一張才用，沒有用主場景）
const lvScene=(c,lv)=>{try{const L=(SCN13[c]||[]).filter(bgHas);if(!L.length)return D13[c].bg;return L[(lv|0)%L.length]}catch(e){return D13[c].bg}};
window.__s13scene=lvScene;
try{if(window.RD40BG)BGKEYS.forEach(k=>{if(!CHBG[k])return;const main=MAINBG.includes(k);RD40BG[k]=(W,H)=>{let kk=k;try{if(main&&S.screen==='stage'&&!S.pmode&&inS13(S.ch)&&CHAPTERS[S.ch].bg===k)kk=lvScene(S.ch+1,S.level)}catch(e){}return CHBG[kk](W,H)}})}catch(e){}
try{const _d13=decor2;decor2=function(id){if(BGKEYS.includes(id)&&CHBG[id]){let own=false;try{own=CHAPTERS[S.ch].bg===id&&!S.pmode}catch(e){}
  if(!own){const fn=CHBG[id];delete CHBG[id];try{return _d13(id)}finally{CHBG[id]=fn}}}return _d13(id)}}catch(e){}

/* ---------- 3. 題庫和標籤顏色 ---------- */
Object.assign(QTAG,DATA.QTAG);
const Q13_0=QUIZ.length;Q13.forEach(q=>QUIZ.push(JSON.parse(JSON.stringify(q))));window.__s13Q0=Q13_0;

/* ---------- 4. 獎品（S13D[c].prize：dress／boy、prop、pet、room） ---------- */
const PZ=c=>D13[c].prize||{};
const GIFT={};const ROOM13=[];
const NAMEI=id=>(ITEM[id]||{}).name||'';
CH13.forEach(c=>{const P=PZ(c);const g=[];
 if(P.pet){ITEMS.push({id:P.pet[0],slot:'pet',name:P.pet[1],price:0,chapter:c});g.push(P.pet[0])}
 if(P.dress||P.boy){const it=ISBOY?(P.boy||P.dress):(P.dress||P.boy);ITEMS.push({id:it[0],slot:'dress',name:it[1],price:0,chapter:c});g.push(it[0])}
 if(P.prop){ITEMS.push({id:P.prop[0],slot:'prop',name:P.prop[1],price:0,chapter:c});g.push(P.prop[0])}
 if(P.room)ROOM13.push(['body32',P.room[0],P.room[1],c]);
 GIFT[c]=g});
// 衣服：先借現有的（暫代），B32 的 ART33.hook() 會換成真的
const dressFB=()=>CH13.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_tee||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress66',e)}});
dressFB();
ITEMS.forEach(i=>{ITEM[i.id]=i});
// 寵物：ICONPET → ICONART（PET73.koala32 有就用，沒有用圓圓的小無尾熊）
const PH_PET=a=>{const g=gid();return `<svg viewBox="0 0 100 100" ${a||''} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#C8CCD8"/><stop offset="1" stop-color="#8A90A4"/></radialGradient></defs><ellipse cx="50" cy="93" rx="26" ry="4" fill="#000" opacity=".12"/>
 <path d="M80 30 Q86 60 84 92" stroke="#9A7A5A" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="86" cy="40" rx="7" ry="4" fill="#8FC87A" transform="rotate(-30 86 40)"/>
 <ellipse cx="50" cy="68" rx="25" ry="23" fill="url(#${g})"/><ellipse cx="50" cy="74" rx="14" ry="13" fill="#EEF0F6"/><circle cx="26" cy="30" r="13" fill="#9AA0B4"/><circle cx="26" cy="30" r="7.5" fill="#FFD8E4"/><circle cx="74" cy="30" r="13" fill="#9AA0B4"/><circle cx="74" cy="30" r="7.5" fill="#FFD8E4"/>
 <g class="pbhead"><circle cx="50" cy="42" r="20" fill="url(#${g})"/>${EYE(42,40)}${EYE(58,40)}<ellipse cx="50" cy="49" rx="6" ry="5" fill="#4A4A5A"/><ellipse cx="48" cy="47.5" rx="2" ry="1.2" fill="#fff" opacity=".6"/>${CHEEK(50,36,64)}</g>
 <ellipse cx="40" cy="88" rx="7" ry="4" fill="#8A90A4"/><ellipse cx="60" cy="88" rx="7" ry="4" fill="#8A90A4"/><path d="M70 64 Q80 60 82 52" stroke="#8A90A4" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`};
const PETS13=CH13.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS13.forEach(id=>{try{if(ICONPET[id])return;const key='i:s13pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=PET13();if(P&&typeof P[id]==='function')return P[id]('','',2)}catch(e){console.log('pet66',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]={h:[50,24],n:[50,60],s:.8};
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]={hd:'pb',pv:[50,50]}}catch(e){console.log('pet12reg',e)}});
// 所有 mod 跑完以後：寵物錨點、呼叫 B32 的 hook()（衣服、配件、房間）
setTimeout(()=>{try{const PP=PET13();PETS13.forEach(id=>{if(PP&&PP.anchor&&PP.anchor[id])ACCANCH[id]=Object.assign({},ACCANCH[id],PP.anchor[id]);if(PP&&PP.p19&&PP.p19[id]&&window.__p19&&__p19.K)__p19.K[id]=PP.p19[id]});
  const A=ART();if(A&&typeof A.hook==='function'&&window.__s66hooked!==1){A.hook();window.__s66hooked=1}}catch(e){console.log('s66hook',e)}},0);
// 房間：新的一格「健康角落」body32（第 67 章身高尺、第 70 章小夜燈，兩個都有可以選「彩虹身高尺和蘑菇小夜燈」（主對話 12/22 改名））。圖：B32 的 ART33.roomPlace／roomThumb／ROOMPOS（art32_api），沒有用退路。
const SLOTS13=[['body32','健康角落',SZ.c0+1]];
if(!ROOMITEMS.body32)ROOMITEMS.body32=[['none','空空的角落',0]];
ROOM13.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH='body32both',BOTHN='彩虹身高尺和蘑菇小夜燈';
RMPRIZE.push(['body32',BOTH,BOTHN,SZ.c0+4]);ROOMITEMS.body32.push([BOTH,BOTHN,999]);
const RPOS={ruler32:[150,30,120],lamp32:[612,236,104]};   // 退路位置：身高尺貼在左邊牆上、小夜燈放右邊地上；B32 的 ROOMPOS 有就用 B32 的
// 完成了幾季（身高尺每完成一季多亮一格）：第一季第 10 章、第二季第 20 章，之後每 5 章一季
const SEASON_END=[10,20,25,30,35,40,45,50,55,60,65,70];
const seasonsDone=()=>{try{return SEASON_END.filter(n=>(S.chDone|0)>=n).length}catch(e){return 0}};
window.__s13seasons=seasonsDone;
let lampOn=true;
const PH_ROOM={
 ruler32:()=>{const g=gid(),n=seasonsDone();const segs=SEASON_END.map((_,i)=>{const y=86-i*6.4;const on=i<n;return `<rect x="38" y="${y}" width="24" height="5" rx="1.6" fill="${on?['#FF8FA8','#FFB86B','#FFE27A','#9FDB8A','#7FC8FF','#B8A8F0'][i%6]:'#F2EADA'}"/>`}).join('');
  return `<svg viewBox="0 0 100 100"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFE8B8"/><stop offset="1" stop-color="#F2C878"/></linearGradient></defs>
  <rect x="32" y="4" width="36" height="92" rx="6" fill="url(#${g})"/>${segs}${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<path d="M32 ${92-i*6.4} H${i%2?36:38}" stroke="#C8925A" stroke-width="1.4"/>`).join('')}
  <circle cx="50" cy="10" r="5" fill="#FF8FA8"/><path d="M47 10 L50 7 L53 10 L50 13Z" fill="#fff" opacity=".7"/><rect x="35" y="8" width="4" height="84" rx="2" fill="#fff" opacity=".3"/></svg>`},
 lamp32:()=>{const g=gid(),h=gid();return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${g}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3B0" stop-opacity="${lampOn?.9:0}"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient><linearGradient id="${h}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lampOn?'#FFF6C8':'#E8E0F0'}"/><stop offset="1" stop-color="${lampOn?'#FFD86A':'#C8C0D8'}"/></linearGradient></defs>
  <circle cx="50" cy="44" r="46" fill="url(#${g})"/><ellipse cx="50" cy="94" rx="24" ry="4" fill="#000" opacity=".12"/><rect x="34" y="80" width="32" height="12" rx="5" fill="#B8A8F0"/><rect x="47" y="62" width="6" height="20" rx="3" fill="#C8B8F0"/>
  <path d="M30 62 Q30 30 50 26 Q70 30 70 62Z" fill="url(#${h})"/><path d="M50 34 Q58 38 56 46 Q50 44 46 48 Q44 40 50 34Z" fill="${lampOn?'#FFC24D':'#B8B0C8'}"/><circle cx="40" cy="44" r="3" fill="#fff" opacity=".55"/></svg>`}};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt=id=>{try{const A=ART();if(A&&typeof A.roomPlace==='function'){const r=A.roomPlace(id);if(r)return r}}catch(e){console.log('room66',e)}
 const p=((ART()||{}).ROOMPOS||{})[id]||RPOS[id];const svg=phRoom(id);return svg.replace('<svg ',`<svg class="s13rm s13rm-${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[2]}" `)};
const tabOn=s=>{try{return S.screen==='room'&&!!document.querySelector(`.tab[data-s="${s}"][aria-selected="true"]`)}catch(e){return false}};
const slotVal=s=>{try{if(tabOn(s)){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet(s)};
{const _rs=roomSVG;roomSVG=function(){const R=_rs.apply(this,arguments);try{const v=slotVal('body32');
  if(v===BOTH){R.bg=(R.bg||'')+roomArt('ruler32')+roomArt('lamp32')}else if(v==='ruler32'||v==='lamp32')R.bg=(R.bg||'')+roomArt(v)}catch(e){console.log('room12',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumbOne=id=>{try{const A=ART();if(A&&typeof A.roomThumb==='function'){const t=A.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const EMPTY=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="20" width="56" height="40" rx="4" fill="none" stroke="#B8CCE0" stroke-width="3" stroke-dasharray="4 6"/></svg>`;
function thumb(v){if(v===BOTH){const a=thumbOne('ruler32'),b=thumbOne('lamp32');return `<svg ${XS} viewBox="0 0 200 100">${nest(a,0,0,100,100)}${nest(b,100,0,100,100)}</svg>`}
 if(v==='ruler32'||v==='lamp32')return thumbOne(v);return EMPTY}
const fillT=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s13tn${wide?' s13w':''}">${thumb(v)}</span>`};
const RMT={grow:'你長高了！',on:'小夜燈亮了，暖暖的！',off:'小夜燈關起來了，晚安！'};
const bindRoom=()=>{try{const ru=document.querySelector('.s13rm-ruler32');if(ru&&!ru.__s13){ru.__s13=1;ru.style.pointerEvents='auto';ru.style.cursor='pointer';ru.addEventListener('click',ev=>{ev.stopPropagation();try{sfx('gem')}catch(_){}try{say([RMT.grow])}catch(_){}})}
  const la=document.querySelector('.s13rm-lamp32');if(la&&!la.__s13){la.__s13=1;la.style.pointerEvents='auto';la.style.cursor='pointer';la.addEventListener('click',ev=>{ev.stopPropagation();lampOn=!lampOn;try{tone(lampOn?880:440,0,.12,'sine',.08)}catch(_){}
   const nw=phRoom('lamp32');la.innerHTML=inner(nw);try{say([lampOn?RMT.on:RMT.off])}catch(_){}})}}catch(e){console.log('room12bind',e)}};
{const _rm=SCREENS.room;SCREENS.room=function(sel){
  try{SLOTS13.forEach(([s,n,c])=>{const want=s13Open(c-1)&&S.chDone>=c;const k=ROOMSLOTS.findIndex(x=>x[0]===s);if(want&&k<0)ROOMSLOTS.push([s,n]);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel===s)sel='bed'})}catch(e){}
  const r=_rm.call(this,sel);
  try{SLOTS13.forEach(([s])=>{const tab=document.querySelector(`.tab[data-s="${s}"]`);if(tab){const ti=tab.querySelector('.p88ti');if(ti)fillT(ti,roomGet(s),roomGet(s)===BOTH)}});
   if(sel==='body32'){document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fillT(th,v,v===BOTH);else if(!b.querySelector('.s13tn'))b.insertAdjacentHTML('afterbegin',`<span class="s13tn s13sm">${thumb(v)}</span>`)})}
   bindRoom();setTimeout(bindRoom,80)}catch(e){console.log('room12thumb',e)}
  return r}}
document.addEventListener('click',()=>{if(S.screen==='room')setTimeout(bindRoom,60)},true);
window.__s13GIFT=GIFT;

/* ---------- 5. 大地圖第十四段、章節 ---------- */
CH13.forEach((c,k)=>{const D=D13[c];const col=DATA.QTAG[D.tag]||'#B8C8F0';
 WORLD.push({i:c-1,ic:()=>art(icOr(SZ.chic[k],SZ.icons[k])),c:D.wc||[col,'#2A3A7A'],name:D.name})});
ARCS.push({t:SZ.arcT,n:SZ.arc,from:CI0,ic:()=>art(icOr(SZ.ic,SZ.icFB)),say:SZ.arcSay});
CH13.forEach(c=>{const D=D13[c];
 const lv=D.levels.map(L=>L_(L[0],L[1],D.bg,L[3].slice(),L[4],L[5]));
 CHAPTERS.push({name:D.name,title:D.title,levels:lv,bg:D.bg,mix:[...S2MIX,'quiz:'+D.tag,'pin','m20','eword'],
  firstSay:D.firstSay,letter:D.letter_p,prize:PZ(c).pet?[PZ(c).pet[0]]:[],gems:10,prizeName:'',endText:D.endText,s13:c});
 const C=CHAPTERS[CHAPTERS.length-1];const P=PZ(c);
 const on=P.dress||P.boy?(ISBOY?(P.boy||P.dress):(P.dress||P.boy)):P.prop||null;if(on&&!P.pet)C.outfitName=on[1];
 if(ISBOY){C.letter=D.letter_b;C.boyLetter=1;try{DRAGON_SAY.add(voiceT(C.letter.replace(/<br>/g,'')))}catch(e){}}
 else{try{PRINCE_LETTERS.add(C.letter.replace(/<br>/g,''))}catch(e){}}});
const S13NEXT=`下一站：第${SZ.cn}季「${SZ.arcT}」！`;
const S13AD=`這是第${SZ.cn}季的冒險內容，請爸爸媽媽到家長專區看看喔！`;

/* ---------- 6. 題型保險：新題型還沒進來時，換成現有題型（出題那一刻才判斷） ---------- */
const FBK=new Set(Object.keys(DATA.FB||{}));
function fb13(code){const t=String(code||'').split(':')[0];if(!FBK.has(t))return null;if(typeof BUILD[t]==='function')return null;
 let tag='';try{tag=inS13(S.ch)?(D13[S.ch+1]||{}).tag||'':''}catch(e){}
 if(!tag){try{const m=String(code).match(/:(6[6-9]|70)\b/);tag=m?D13[+m[1]].tag:D13[SZ.c0].tag}catch(e){tag=D13[SZ.c0].tag}}
 const f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s13fb=fb13;
{const _rq=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)&&inS13(S.ch)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb13(cur):null;if(f){console.log('s13: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s13fb',e)}return _rq.apply(this,arguments)}}

/* ---------- 7. 開場故事頁 ---------- */
const FRIEND13={'博博':'owl_teacher','博博老師':'owl_teacher','咩咩阿姨':'sheep_nurse','綿羊護理師咩咩阿姨':'sheep_nurse','喀啦先生':'kala','鼻鼻':'elephant66','小象鼻鼻':'elephant66','高高':'giraffe67','小長頸鹿高高':'giraffe67','咕嚕':'hippo68','小河馬咕嚕':'hippo68','牙牙':'beaver69','小河狸牙牙':'beaver69'};
try{if(window.__ST19SPK)Object.keys(FRIEND13).forEach(k=>{if(!__ST19SPK[k])__ST19SPK[k]=FRIEND13[k]})}catch(e){}
const pgBg=(c,i,n,main)=>{try{if(i>=n-1)return main;const L=(SCN13[c]||[]).filter(bgHas);const k=L.length?L[(i)%L.length]:'';return k||main}catch(e){return main}};
const SAYERS=(()=>{const s=new Set(['火花',...Object.keys(FRIEND13)]);return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story=SCREENS.story;
SCREENS.story=function(){if(!inS13(S.ch))return _story.apply(this,arguments);
 const c=S.ch+1,D=D13[c];const bg=k=>`<svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'bird';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const who=k=>c===66&&k===1?'sheep_nurse':c===67&&k>=1&&k<=2?'kala':c===68&&k===1?'hippo68':c===69&&k===2?'beaver69':hp;
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${animal(who(k))}</span>`:`${princess(S.look)}<span class="bob">${animal(who(k))}</span>`}));
 let i=0;
 function render(){const p=P[i];
  screen.innerHTML=`<div class="story s4story s5story s6story s7story s8story s9story s10story s11story s13story"><button class="skip" id="skip">跳過</button><div class="scard">
   <div class="scene">${bg(pgBg(c,i,P.length,D.bg))}<div class="actors">${p.a()}</div></div><p class="stext">${p.t}</p>
   <div class="sdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
   <button class="btn" id="next">${i<P.length-1?'下一頁':'去換裝'}</button></div></div>`;
  say(talk(p.t));
  $('#next').onclick=()=>{if(i<P.length-1){i++;sfx('pop');render()}else go('guide')};
  $('#skip').onclick=()=>go('guide')}
 render()};

/* ---------- 8. 每一關先從那一關主題的題目抽；還沒玩到第十二季的，一般問答不抽第十二季的題目 ---------- */
{const _qz=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS13(S.ch)?D13[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q13_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u12||(S.qs.__u12=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q13_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q66lv',e)}
  return _qz.apply(this,arguments)}}
const appOk=i=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(i):true}catch(e){return false}};
const s13Open=i=>{try{return appOk(i)&&(IS_APPX()||(typeof s3Ok==='function'?!!s3Ok():!!V2.s3pw))}catch(e){return false}};
const s13QOk=()=>{try{if(inS13(S.ch)&&!S.pmode)return true;if(IS_APPX())return s13Open(CI0)&&S.chDone>=CI0;return S.chDone>=CI0}catch(e){return false}};
window.__s13QOk=s13QOk;window.__s13Open=s13Open;
{const _qzg=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{if(!fcat&&!s13QOk()&&Array.isArray(S.usedQ)&&Q13.length){const SS=new Set();for(let k=Q13_0;k<Q13_0+Q13.length;k++)SS.add(k);
    let keep=S.usedQ.filter(x=>!SS.has(x));
    if(!QUIZ.some((q,k)=>!SS.has(k)&&!keep.includes(k)))keep=[];
    S.usedQ=keep.concat([...SS]);
    try{return _qzg.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q66gen',e)}
  return _qzg.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 66～69 章各一句；第 70 章用季完結） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 if(TH&&TH.T93){CH13.slice(0,4).forEach((c,k)=>{const D=D13[c];if(!D.theater)return;const h=D.helper0||'bird';const Xd=(DATA.TH||{})[c];
  TH.T93[c-1]=Xd?{line:D.theater,o:Xd.o||'50% 60%',tint:Xd.tint||'day',deco:(Xd.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(k2,'i:s13arc')),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(icOr(SZ.icons[k],'i:s13arc')),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th66',e)}

/* ---------- 10. 第六十五章大結局：接到第十二季 ---------- */
{const _ce65=SCREENS.chend;SCREENS.chend=function(){const r=_ce65.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S13NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch13')){const b=document.createElement('button');b.className='btn';b.id='nextch13';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S13AD}}catch(e){console.log('fin11to12',e)}
 return r}}

/* ---------- 11. 章末禮物（第 66～70 章）＋身體小博士筆記蓋章；第 70 章之後接季完結 ---------- */
const NBK='pz33';
const nbGet=()=>{try{const o=V2[NBK];return o&&typeof o==='object'?o:{}}catch(e){return {}}};
const nbSet=c=>{try{const o=nbGet();if(o[c])return false;o[c]=1;V2[NBK]=o;save2();return true}catch(e){return false}};
const nbCount=()=>CH13.filter(c=>nbGet()[c]||S.chDone>=c).length;
// 筆記上的五個章（B32 有 ART33.item('stamp_eye') 這類圖就用 B32 的）
const STAMP={
 eye:'<ellipse cx="32" cy="34" rx="18" ry="11" fill="#FFFFFF"/><circle cx="32" cy="34" r="8" fill="#6A9AE8"/><circle cx="32" cy="34" r="4" fill="#2A3A6A"/><circle cx="35" cy="31" r="2" fill="#fff"/><path d="M14 30 Q32 14 50 30" stroke="#8A5A3A" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 bone:'<path d="M20 26 Q14 20 18 16 Q24 14 26 20 L38 32 Q44 30 46 36 Q48 42 42 42 Q44 48 38 48 Q32 46 34 40 L22 28 Q16 30 14 26 Q14 20 20 26Z" fill="#FFFDF4"/><circle cx="24" cy="24" r="1.6" fill="#E8D8C0"/>',
 tummy:'<path d="M22 18 Q40 16 42 30 Q44 44 30 46 Q20 46 22 36 Q24 30 30 30" stroke="#FF9AAE" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="22" cy="18" r="4" fill="#FFB8C8"/>',
 tooth:'<path d="M20 20 Q32 14 44 20 Q46 32 42 44 Q40 48 37 44 L34 36 Q32 34 30 36 L27 44 Q24 48 22 44 Q18 32 20 20Z" fill="#FFFFFF"/><path d="M26 22 Q30 20 32 24" stroke="#DDE8F8" stroke-width="2" fill="none"/>',
 moon:'<path d="M38 14 Q22 18 22 32 Q22 46 38 50 Q28 44 28 32 Q28 20 38 14Z" fill="#FFE27A"/><circle cx="44" cy="22" r="2" fill="#FFF3B0"/><circle cx="46" cy="36" r="1.6" fill="#FFF3B0"/>'};
const STC=['#FF8FA8','#7FC8FF','#FFB86B','#9FDB8A','#B8A8F0'];
const stampSVG=(k,on,a)=>{const n=(DATA.NB.find(x=>x[1]===k)||[]);const i=DATA.NB.indexOf(n);
 const b=on?call('item','stamp_'+k):'';if(b)return b;const g=gid();
 return `<svg viewBox="0 0 64 64" ${a||''} aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".5"/><stop offset="1" stop-color="${STC[i]||'#B8A8F0'}"/></radialGradient></defs>${on?`<circle cx="32" cy="32" r="28" fill="url(#${g})"/><circle cx="32" cy="32" r="24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="3 3" opacity=".8"/><g>${STAMP[k]||STAMP.eye}</g>`:`<circle cx="32" cy="32" r="27" fill="none" stroke="#D8CCE8" stroke-width="3" stroke-dasharray="5 4"/>`}</svg>`};
window.__s13stamp=stampSVG;
function nbHTML(cur){const o=nbGet();return `<div class="s13nb"><div class="s13nbh">${nest(NOTE(),0,0,40,40).replace('<svg ','<svg class="s13nbi" ')}<b>${esc(DATA.NBT.title||'身體小博士筆記')}</b></div>
 <div class="s13nbrow">${DATA.NB.map(([c,k,nm])=>{const on=!!(o[c]||S.chDone>=c)&&c!==cur;return `<button class="s13st${on?' on':''}${c===cur?' now':''}" data-c="${c}" aria-label="${esc(nm)}"><span class="s13sti">${stampSVG(k,on||c===cur&&false)}</span><small>${esc(nm)}</small></button>`}).join('')}</div></div>`}
// 蓋章：章印從上面落下（移動＋淡入，沒有放大縮小）
function nbStamp(host,c,after){const n=DATA.NB.find(x=>x[0]===c);if(!n){after&&after();return}
 nbSet(c);host.innerHTML=nbHTML(c)+`<p class="s13nbp">${esc(n[3])}</p><button class="btn" id="s13nbok">${esc(DATA.NBT.ok||'好棒！')}</button>`;
 const slot=host.querySelector(`.s13st[data-c="${c}"] .s13sti`);
 setTimeout(()=>{if(!slot)return;slot.innerHTML=stampSVG(n[1],true);slot.parentElement.classList.add('on','drop');try{sfx('gem')}catch(e){}try{if(!RM())burstEl(slot,14)}catch(e){}},RM()?0:500);
 say([n[3]].concat(c===SZ.c0+4?[{pause:250},DATA.NBT.full]:[]));
 const ok=host.querySelector('#s13nbok');if(ok)ok.onclick=()=>{hush();after&&after()}}
window.PZ33={open(after){const ov=overlay(screen,`<div class="card s13nbcard">${nbHTML(0)}<p class="s13nbp">${esc(nbCount()>=5?DATA.NBT.full:DATA.NBT.tap)}</p><button class="btn" id="s13nbx">${esc(DATA.NBT.ok||'好棒！')}</button></div>`);
  say([nbCount()>=5?DATA.NBT.full:DATA.NBT.open]);
  $$('.s13st',ov).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;const k=c-SZ.c0;if(b.classList.contains('on')){sfx('gem');say([(FIN13.badge||[])[k]||''])}else{say([FIN13.badge_no||'這個章還沒蓋喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}});
  $('#s13nbx',ov).onclick=()=>{hush();ov.remove();after&&after()};return ov},get:nbGet,count:nbCount,stamp:nbStamp};
{const _rw=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS13(S.ch))return _rw.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 $('#next',card).onclick=()=>{ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='head')S.look.head=id;if(it.slot==='prop')S.look.prop=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM13.filter(r=>r[3]===c);
  const nl=ids.map(NAMEI).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('和')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s13rmc">${thumbOne(room[0][1])}</span>`:'';
  const petPic=id=>{let x='';try{const k=ICONPET[id];if(k&&ICONART[k])x=ICONART[k]}catch(e){}if(!x||x.length<100){try{x=petSVG(id,'')}catch(e){}}return x&&x.length>=100?x:PH_PET('')};
  const pic=it0.slot==='pet'?`<span class="bob s13petc">${petPic(ids[0])}</span>${princess(S.look)}${roomPic}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.classList.add('s13pz');card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${esc(names)}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);
  $('#cont',card).onclick=()=>{hush();card.classList.add('s13nbc');nbStamp(card,c,finish)}}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function catchUp(){let ch=false;CH13.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s13CatchUp=catchUp;
{const _say=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS13(S.ch)&&parts.includes(NEWPET)){const g=D13[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say.call(this,parts,opt)}}

/* ---------- 12. 第十二季完結：筆記蓋滿＋獎狀「身體小博士」 ---------- */
const C13K=()=>SZ.certKey+(window.HERO||'princess');window.CERT13K=C13K;
const dStr=k=>{const c=V2[k];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const give=k=>{if(V2[k])return false;const n=new Date();V2[k]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN_END=D13[SZ.c0+4].endText;
const PH_BADGE=(a='')=>{const g=gid();return `<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#E8FFF8"/><stop offset="1" stop-color="#8FD8C8"/></radialGradient></defs><path d="M70 150 L56 196 L76 186 L86 200 L96 156Z" fill="#FF8FA8"/><path d="M130 150 L144 196 L124 186 L114 200 L104 156Z" fill="#7FC8FF"/>
 <circle cx="100" cy="92" r="80" fill="#4FB8A8"/><circle cx="100" cy="92" r="66" fill="url(#${g})"/>${nest(NOTE(),58,48,84,84)}<path d="M100 6 L106 22 L122 22 L110 32 L114 48 L100 38 L86 48 L90 32 L78 22 L94 22Z" fill="#FFF3B0"/><circle cx="72" cy="58" r="7" fill="#FFFFFF" opacity=".45"/></svg>`};
const BADGE=(a='')=>{const s=call('item','badge32');if(s)return s.replace('<svg ',`<svg ${a} `);return PH_BADGE(a)};window.S13BADGE=BADGE;
function certHTML(o){const s=call('certHTML',o);if(s)return s;const nm=(o.name||'').trim();const F=FIN13;
 return `<div class="card certcard cert3 cert13 cert13ph" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini s13stamps">${DATA.NB.map(n=>stampSVG(n[1],true)).join('')}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`}
function certShow13(after){const old=$('.certov');if(old)old.remove();
 const ov=overlay(screen,certHTML({name:S.name||'',hero:princess(S.look),pet:myPet(),date:dStr(C13K())}));ov.classList.add('certov');
 const ok=$('#certok',ov);if(ok)ok.onclick=()=>{hush();ov.remove();if(after)after()};
 say([FIN13.c1,{pause:200},FIN13.c2,{pause:200},FIN13.c3]);return ov}
window.cert13Show=certShow13;
const capOK=n=>{try{if(IS_APPX()&&typeof window.__bkCap==='function')return __bkCap()>=n;return true}catch(e){return false}};
const certVisible=()=>{try{return !!V2[C13K()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__cert13Visible=certVisible;
{const _cp=certPick;certPick=function(){if(!certVisible())return _cp.apply(this,arguments);
 const K=f=>{try{const k=typeof f==='function'?f():null;return !!(k&&V2[k])}catch(e){return false}};
 const vis=f=>{try{return typeof f==='function'&&!!f()}catch(e){return false}};
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員',T9=(window.S9FIN&&window.S9FIN.cert_title)||'星光地球探險家',T10=(window.S10FIN&&window.S10FIN.cert_title)||'星光世界小使者',T11=(window.S11FIN&&window.S11FIN.cert_title)||'星光小藝術家';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[vis(window.__cert9Visible),'9',T9,'第九季'],[vis(window.__cert10Visible),'10',T10,'第十季'],[vis(window.__zy60Visible),'zy','注音字母小達人','第六十章'],
  [vis(window.__cert11Visible),'11',T11,'第十一季'],[true,'12',FIN13.cert_title,`第${SZ.cn}季`]].filter(x=>x[0]);
 const open=s=>s==='12'?certShow13():s==='11'?window.cert11Show():s==='zy'?window.zy60Show():s==='10'?window.cert10Show():s==='9'?window.cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 const seal=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><path d="M50 28 L56 44 L72 44 L59 54 L64 70 L50 60 L36 70 L41 54 L28 44 L44 44Z" fill="#FFE27A"/></svg>`;const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':bd(()=>window.S9BADGE()),'10':bd(()=>window.S10BADGE()),'zy':bd(()=>window.S10TROPHY()),'11':bd(()=>window.S11BADGE()),'12':BADGE()};
 const ov=overlay(screen,`<div class="card certpick s10cp s11cp s13cp"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
let finTok=0,finCert=0;
function grandFinale13(){clearEnd();const tok=++finTok;const live=()=>tok===finTok&&S.screen==='chend';
 const calm=RM();const first=give(C13K());finCert=0;nbSet(SZ.c0+4);
 screen.innerHTML=`<div class="ending grand fin4 fin9 fin10 fin11 fin13"><svg class="fin13bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN13.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc(FIN13.h)}</h2><p class="endp">${esc(FIN13.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="gnote">看筆記</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
  <p class="s13">${esc(FIN13.next||FIN_END)}</p></div>`;
 finBg();
 const T=(ms,f)=>endTimers.push(setTimeout(f,calm?0:ms));
 if(!calm){for(let k=0;k<10;k++)T(1800+k*900,()=>{if(!live()||finCert)return;burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.06+Math.random()*.28),46);if(k%3===0)sfx('gem')});
  T(3000,()=>{if(live()&&!finCert)confetti()});T(3400,()=>$$('.fin13 .trio > div,.fin13 .gfr').forEach(d=>{const s=d.firstElementChild||d;s.classList.add('jig')}))}
 const cert=()=>{if(!live())return;finCert=1;clearEnd();hush();certShow13(()=>{if(!live())return;say([FIN_END])})};
 $('#gcert').onclick=cert;
 $('#gnote').onclick=()=>{finCert=1;clearEnd();hush();window.PZ33.open()};
 $('#again').onclick=()=>{finTok++;clearEnd();hush();S.prog=0;S.walkFrom=null;save();go('guide')};
 $('#endworld').onclick=()=>{finTok++;clearEnd();hush();go('world')};
 $('#home').onclick=()=>{finTok++;clearEnd();hush();go('title')};
 (async()=>{const sw=a=>Promise.all([say(a),wait(calm?300:1800)]);const stop=()=>!live()||finCert;
  const talkEl=async(sel,a)=>{const el=$(sel);if(el){el.classList.add('gtalk');if(!calm)burstEl(el,14)}await sw(a);if(el)el.classList.remove('gtalk')};
  await sw([FIN13.h,{pause:200},FIN13.p]);if(stop())return;
  for(const [k,t] of (FIN13.f||[])){if(stop())return;await talkEl(`.fin13 .gfr[data-k="${k}"]`,[t])}
  if(stop())return;await talkEl('.fin13 .fromdoor',[ISBOY?{zh:FIN13.dr,who:'dragon'}:{zh:FIN13.pr,who:'prince'}]);
  if(stop())return;if(!first){await sw([FIN_END]);return}
  if($('.certov'))return;cert()})()}
window.grandFinale13=grandFinale13;
function finBg(){const fe=$('.fin13'),g=fe&&$('.fin13bg',fe);if(!g)return;const r=fe.getBoundingClientRect();if(!r.width||!r.height)return;
 let W=Math.round(500*r.width/r.height),H=500;if(r.height>r.width){W=400;H=Math.round(400*r.height/r.width)}const key=W+'x'+H;if(g.dataset.k===key)return;
 g.dataset.k=key;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMidYMax slice');
 try{const k=bgHas('morning70')?'morning70':D13[SZ.c0+4].bg;const f=CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if($('.fin13'))finBg()}catch(e){}},150)})}
{const _ce=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale13();return _ce.apply(this,arguments)}}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT13=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS=t=>['ear32','zpic31'].includes(t)?'zy':['ph31','blend31','cvc32'].includes(t)?'en':['sub32','cmp32','hand32','ten31','tally31'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT13);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat12',e)}
{const _pp=SCREENS.practice;SCREENS.practice=function(){const r=_pp.apply(this,arguments);try{Object.entries(PT13).forEach(([k,c])=>{const i=c-1;
  const ok=s13Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt12',e)}return r}}

/* ---------- 14. 圖鑑：第十二季的朋友；寶物「身體小博士筆記」一排（五個章） ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN13.badge_row||'身體小博士筆記';
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s13b',body))return r;
  const B=CH13.map((c,k)=>({c:c-1,k,ok:(S.chDone>c-1||!!nbGet()[c])&&s13Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const row=document.createElement('div');row.className='trow s13b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map(x=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s13mini">${stampSVG(DATA.NB[x.k][1],true)}</span>`:WICON.stamp}</span><small>${x.ok?esc(DATA.NB[x.k][2]):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN13.badge_no||'這個章還沒蓋喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN13.badge||[])[c-CI0]||''])})}catch(e){console.log('dex12',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage14「第六十六～七十章」（完整版 full＝STAGES 全部的段） ---------- */
{let want=-1;const _sh=show;show=function(name,arg){try{want=S.ch;if(name==='title'||name==='chend')catchUp()}catch(e){}return _sh.apply(this,arguments)};
 const _g=s3Gate;s3Gate=function(then){const r=_g.apply(this,arguments);try{if(want>=CI0){const h=$('.s3gate h2');if(h)h.textContent=`第${SZ.cn}季搶先玩`}}catch(e){}return r};window.__s3Gate=s3Gate}
try{if(typeof STAGES!=='undefined'&&!STAGES.some(s=>s[0]===SZ.stage))STAGES.push([SZ.stage,SZ.stageName,CI0,CI0+5])}catch(e){console.log(SZ.stage,e)}
const SEGX=Object.assign({id:SZ.stage,r:SZ.stageName,arc:`第${SZ.cn}季・${SZ.arcT}`,from:SZ.c0,learn:[],extra:'',park:[]},DATA.SEG||{});
window.__S13SEG=SEGX;
{const _ih=window.__iapShopHook;window.__iapShopHook=function(ov,price){const r=_ih?_ih.apply(this,arguments):undefined;try{const d=$('.f3intro',ov);if(!d||$('.f3seg[data-seg="s13"]',d))return r;
  let own=false;try{own=!!stageOpen(SZ.stage)}catch(e){}const g=SEGX;
  const items=ITEMS.filter(x=>x.chapter>=SZ.c0&&x.chapter<=SZ.c0+4&&['pet','dress','prop','head'].includes(x.slot));
  const sec=document.createElement('section');sec.className='f3seg'+(own?' own':'');sec.dataset.seg='s13';
  sec.innerHTML=`<div class="f3sh"><div><small>${g.r}</small><b>${g.arc}</b></div>${own?'<span class="f3tag">已解鎖 ✓</span>':''}</div>
   <div class="f3scs">${[0,1,2,3,4].map(i=>{const C=CHAPTERS[g.from-1+i];let bg='';try{bg=sbg(C.bg)}catch(e){}return `<figure class="f3sc" data-c="${g.from+i}"><span class="f3sv"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg></span><figcaption>${esc(C.name)}</figcaption></figure>`}).join('')}</div>
   <div class="f3sub">學什麼</div><ul class="f3ul">${g.learn.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
   <div class="f3sub">新的寵物、衣服和道具</div><div class="f3its">${items.map(it=>`<figure class="f3it"><span class="f3iv">${(()=>{try{return still(it.slot==='pet'?petSVG(it.id,''):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]))}catch(e){return ''}})()}</span><figcaption>${esc(it.name)}</figcaption></figure>`).join('')}</div>
   ${g.park&&g.park.length?`<div class="f3sub">遊樂園新遊戲</div><div class="f3pks">${g.park.map(([e,n,fb])=>`<span class="f3pk"><span class="pic">${art(hasIA(e)?e:icOr(fb,'i:s13arc'))}</span>${esc(n)}</span>`).join('')}</div>`:''}<p class="f3ex">${esc(g.extra)}</p>`;
  const s11=$('.f3seg[data-seg="s11"]',d);const how=$('.f3how',d);if(s11&&s11.nextSibling)d.insertBefore(sec,s11.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro12',e)}return r}}
// App：還沒打開的第六十六～七十章，「完成第六十六章…」這類字樣不顯示
if(IS_APPX()){try{const CNm={};CH13.forEach(c=>{CNm[chCN(c)]=c});const RE=new RegExp(`第(${Object.keys(CNm).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE);return !!(m&&!appOk(CNm[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw=0;new MutationObserver(()=>{if(sw)return;sw=requestAnimationFrame(()=>{sw=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RES=new RegExp(`完成第(${Object.keys(CNm).join('|')})章`);
 const _sl=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RES.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl.call(this,parts,opt)}}catch(e){console.log('applock12',e)}}

/* ---------- 16. 給爸爸媽媽（S13PARENT，完成第七十章以後家長專區多一列） ---------- */
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if(!V2[C13K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s13parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s13parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s11parent"]',card)||$('.hrow[data-k="s10parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${PA.note?`<p class="small">${esc(PA.note)}</p>`:''}<button class="btn" id="s13pax">回家長專區</button></div>`);$('#s13pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent12',e)}return r}}
window.__S13STAGE=SZ.stage;window.__S13C0=SZ.c0;

/* ---------- 17. 遊樂園禮物（第 66～70 章第 3、6、9 關第一次過關送）：健康小貼紙 15 張（第二階段貼在「小牙醫」候診室的牆上） ---------- */
const GIFTS=DATA.GIFT;   // [id, 章, 關, 名稱, 圖]
const STK={eye:STAMP.eye,
 ear:'<path d="M26 16 Q42 12 44 28 Q44 38 36 42 Q34 50 28 50 Q22 48 24 42" stroke="#FFC8A8" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M32 24 Q38 26 36 32" stroke="#E8A888" stroke-width="3" fill="none" stroke-linecap="round"/>',
 nose:'<path d="M32 14 Q30 30 22 38 Q24 46 32 44 Q40 46 42 38 Q34 30 32 14Z" fill="#FFC8A8"/><circle cx="27" cy="40" r="2.4" fill="#E8A080"/><circle cx="37" cy="40" r="2.4" fill="#E8A080"/>',
 bone:STAMP.bone,
 arm:'<path d="M14 44 Q18 30 28 28 Q30 18 38 18 Q46 20 42 28 Q50 30 50 40 Q44 48 30 46 Q20 50 14 44Z" fill="#FFC8A8"/><path d="M30 30 Q36 26 40 30" stroke="#E8A080" stroke-width="2.4" fill="none"/>',
 rope:'<path d="M14 18 Q32 60 50 18" stroke="#FF8FB8" stroke-width="4" fill="none"/><rect x="10" y="10" width="7" height="14" rx="3" fill="#7FC8FF"/><rect x="47" y="10" width="7" height="14" rx="3" fill="#7FC8FF"/>',
 spoon:'<ellipse cx="32" cy="20" rx="9" ry="11" fill="#E8ECF4"/><rect x="29.5" y="28" width="5" height="24" rx="2.5" fill="#D0D6E2"/><ellipse cx="29" cy="17" rx="3" ry="4" fill="#fff" opacity=".7"/>',
 cup:'<path d="M18 18 H46 L42 50 Q32 54 22 50Z" fill="#BFE6FF"/><path d="M20 26 H44 L41 48 Q32 51 23 48Z" fill="#7FC8FF"/><rect x="22" y="20" width="3" height="24" rx="1.5" fill="#fff" opacity=".5"/>',
 veg:'<rect x="29" y="34" width="6" height="18" rx="3" fill="#8FC87A"/><circle cx="24" cy="28" r="9" fill="#5FB85A"/><circle cx="40" cy="28" r="9" fill="#5FB85A"/><circle cx="32" cy="20" r="10" fill="#6FC86A"/><circle cx="28" cy="18" r="3" fill="#fff" opacity=".3"/>',
 brush:'<rect x="14" y="40" width="34" height="7" rx="3.5" fill="#7FC8FF" transform="rotate(-30 31 43)"/><rect x="36" y="16" width="14" height="10" rx="2" fill="#FFFFFF" transform="rotate(-30 43 21)"/><path d="M38 14 l2 -4 M43 12 l2 -4 M48 10 l2 -4" stroke="#BFE6FF" stroke-width="2.4" stroke-linecap="round"/>',
 tooth:STAMP.tooth,
 pea:'<circle cx="24" cy="34" r="8" fill="#8FD87A"/><circle cx="40" cy="34" r="8" fill="#8FD87A"/><path d="M12 34 Q32 18 52 34 Q32 46 12 34Z" fill="none" stroke="#5FB85A" stroke-width="3"/><circle cx="22" cy="31" r="2.4" fill="#fff" opacity=".5"/>',
 moon:STAMP.moon,
 pillow:'<path d="M12 22 Q32 14 52 22 Q56 34 52 44 Q32 52 12 44 Q8 34 12 22Z" fill="#B8C8FF"/>'+[[24,30],[40,28],[32,40]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -5 L1.5 -1.5 L5 -1.5 L2.2 .8 L3.2 4.4 L0 2.4 L-3.2 4.4 L-2.2 .8 L-5 -1.5 L-1.5 -1.5Z" fill="#FFF3B0"/>`).join(''),
 lamp:'<circle cx="32" cy="28" r="20" fill="#FFF3B0" opacity=".4"/><path d="M20 36 Q20 16 32 14 Q44 16 44 36Z" fill="#FFE27A"/><rect x="29" y="36" width="6" height="10" rx="2" fill="#C8B8F0"/><rect x="22" y="46" width="20" height="6" rx="3" fill="#B8A8F0"/>'};
let cgK=0;
const stickerSVG=id=>{const g=GIFTS.find(x=>x[0]===id);if(!g)return '';const s=call('item',id);if(s)return s;
 const u='s13k'+(++cgK).toString(36);return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${u}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8F6F2"/></radialGradient></defs><circle cx="32" cy="33" r="29" fill="#000" opacity=".08"/><circle cx="32" cy="31" r="29" fill="#8FD8C8"/><circle cx="32" cy="31" r="25" fill="url(#${u})"/><g>${STK[g[4]]||STAMP.eye}</g><path d="M50 10 L52 14 L56 15 L52 16 L50 20 L48 16 L44 15 L48 14Z" fill="#FFE27A"/></svg>`};
window.__S13GIFT={GIFTS,svg:stickerSVG};
function gReg(){try{const G=window.G22;if(!G||!Array.isArray(G.ITEMS)||!G.ART)return false;
 GIFTS.forEach(([id,ch,lv,name])=>{if(!G.ITEMS.some(y=>y.id===id||(y.ch===ch&&y.lv===lv)))G.ITEMS.push({id,ch,lv,game:'dent32',name})});
 G.GAMENAME=Object.assign(G.GAMENAME||{},{dent32:'小牙醫'});
 GIFTS.forEach(([id])=>{try{if(!Object.getOwnPropertyDescriptor(G.ART,id))Object.defineProperty(G.ART,id,{enumerable:true,configurable:true,get:()=>stickerSVG(id)});
  if(G.SIL&&!Object.getOwnPropertyDescriptor(G.SIL,id))Object.defineProperty(G.SIL,id,{enumerable:true,configurable:true,get:()=>`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="31" r="27" fill="#8C7CE6"/></svg>`})}catch(e){}});
 // 小牙醫（第二階段 n32b_dentist.js 的畫面 dent32）：完成第六十九章才打開；遊戲還沒有時不給「去遊樂園試試看」
 try{if(G.SCR&&!Object.getOwnPropertyDescriptor(G.SCR,'dent32'))Object.defineProperty(G.SCR,'dent32',{enumerable:true,configurable:true,get:()=>((S.chDone|0)>=SZ.c0+3&&s13Open(SZ.c0+2)&&typeof SCREENS.dent32==='function')?'dent32':undefined})}catch(e){}
 return true}catch(e){console.log('s13 g22',e);return false}}
if(!gReg())setTimeout(()=>{if(!gReg())setTimeout(gReg,500)},0);

/* ---------- 18. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.id='n34a1-css';st.textContent=`
.fin13{background:#3A6A7A}
.fin13 .fin13bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin13 .gfr.gtalk,.fin13 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin13 .gparade{position:absolute!important;top:15%;left:50%;transform:translateX(-50%);height:min(15vh,120px,14vw)!important;width:auto!important;max-width:92%!important;z-index:2;grid-column:auto;grid-row:auto}.fin13 .gparade .gfr{height:100%;aspect-ratio:1}.fin13 .gparade .gfr svg{width:100%;height:100%}.fin13 .trio{order:2}.fin13 .endh{order:3}.fin13 .endp{order:4}.fin13 .endbtns{order:5}.fin13 .s13{order:6}
.fin13 .endh{display:inline-block;padding:2px 22px;border-radius:999px;background:rgba(28,40,70,.72);box-shadow:0 3px 10px rgba(10,10,40,.3)}
.fin13 .endp{display:inline-block;padding:4px 16px;border-radius:14px;background:rgba(28,40,70,.66);color:#fff}
.fin13 .s13{display:inline-block;padding:2px 14px;border-radius:12px;background:rgba(28,40,70,.6);color:#FFF3C8}
.cert13ph .certin{background:linear-gradient(180deg,#F4FFFB,#FFF3F6)}.cert13ph .certrib{background:linear-gradient(90deg,#8FD8C8,#FF8FA8)}.cert13ph .certtt{color:#2F7A6A;text-shadow:0 2px 0 #DDF4EE}.cert13ph .c3badge svg{height:100%;width:auto}
.cert13ph .s13stamps{display:flex!important;gap:2px;width:auto!important}.cert13ph .s13stamps svg{width:26px;height:26px}
.certpick.s13cp .cprow{grid-template-columns:repeat(7,minmax(0,1fr))}
@media (max-width:700px){.certpick.s13cp .cprow{grid-template-columns:repeat(3,minmax(0,1fr))}}
.s13tn{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s13tn svg{width:100%;height:100%;display:block}.s13tn.s13sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s13rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s13rmc svg{width:100%;height:100%}
.card .petshow .s13petc{display:block;height:78%;align-self:flex-end}.card .petshow .s13petc svg{height:100%;width:auto}
.s13b .s13mini{display:block;width:100%;height:100%}.s13b .s13mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
.s13rm{pointer-events:none}
.s13nb{width:100%;max-width:520px;margin:0 auto;background:linear-gradient(180deg,#FFFDF4,#F2FBF8);border-radius:20px;padding:10px 12px 12px;box-shadow:inset 0 0 0 3px #8FD8C8;color:#2A4A4A}
.s13nbh{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px}.s13nbh .s13nbi{width:40px;height:40px}.s13nbh b{font-size:clamp(20px,2.6vw,24px);color:#2F7A6A}
.s13nbrow{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.s13st{border:none;background:#FFFFFF;border-radius:16px;padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:44px;cursor:pointer;box-shadow:0 3px 0 #D8EEE8;font-family:inherit;color:#2A4A4A}
.s13st .s13sti{display:block;width:clamp(44px,10vw,72px);height:clamp(44px,10vw,72px)}.s13st .s13sti svg{width:100%;height:100%}.s13st small{font-size:16px}
.s13st.now{box-shadow:0 0 0 3px #FFD24D,0 3px 0 #D8EEE8}.s13st.drop .s13sti svg{animation:s13drop .55s ease-out both}
@keyframes s13drop{from{opacity:0;transform:translateY(-40px)}to{opacity:1;transform:translateY(0)}}
.s13nbp{font-size:clamp(16px,2.2vw,20px);margin:8px 4px}
.card.s13nbc{max-width:min(94vw,600px)}.s13nbcard{max-width:min(94vw,600px);background:linear-gradient(180deg,#3A6A7A,#2A4A6A)!important}
@media (orientation:landscape) and (max-height:500px){.s13nb{padding:4px 8px 6px}.s13nbh{margin-bottom:2px}.s13nbh .s13nbi{width:28px;height:28px}.s13nbh b{font-size:18px}.s13st{padding:3px 2px 2px}.s13st .s13sti{width:36px;height:36px}.s13st small{font-size:14px}.s13nbp{font-size:15px;line-height:1.25;margin:2px 4px}.card:has(.s13nbc) .lvbonus{display:none}.s13nbc #s13nbok,.s13nbcard #s13nbx{min-height:44px;padding-top:4px;padding-bottom:4px;margin-top:2px}}
.s13pz{max-width:100%}.s13pz h2{white-space:normal;overflow-wrap:anywhere}
@media (max-width:600px){.s13pz h2{font-size:21px}.s13pz .petshow{gap:4px;max-width:100%;height:clamp(60px,12vh,96px)}.s13pz .s13rmc{width:64px;height:64px}}
@media (prefers-reduced-motion:reduce){.fin13 .gfr.gtalk{transition:none}.s13st.drop .s13sti svg{animation:none}}
body.lite .s13st.drop .s13sti svg{animation:none}
`;document.head.appendChild(st);

/* ---------- 19. 重新打開時回到第六十六～七十章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s13Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch66restore',e)}
window.__s13={SZ,CI0,CIL,CH13,D13,Q13_0,GIFT,ROOM13,grandFinale13,certShow13,inS13,fb13,DATA,lvScene,friend:friendSVG,PH:{pet:PH_PET,badge:PH_BADGE,room:PH_ROOM,kala:KALA}};
}catch(e){console.log('n34a1',e);window.__s13err=String(e&&e.stack||e)}
}).toString()+')()')})();
