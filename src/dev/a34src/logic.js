/* ================= 3.3 第十三季「好朋友的心」第七十一～七十五章（n34a1_s13logic.js，接進遊戲） =================
   2026-12-24　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室（全部原創）。
   接法照第十二季 n32a1_s12logic.js（同一套步驟，章號、季名、購買項目、獎狀從 SZ 來）；原始碼 dev/a34src/logic.js、events.js，用 dev/a34src/asm.py 組成。
   資料：window.__s13data（n34a0_s13data.js，dev/gen_s13.py 產生）。第十二季沒接上：第十三季不接。
   美術：B33 的 ART33（friend／item／card／piece／heart／cert）、PET73（寵物）、S73（衣服）；C33 的場景 BG71／CHBG。都排在後面 → 一律「用到的那一刻」才讀；沒有圖用這裡畫的暫代圖（圓潤全身、不用手機 emoji）。
   新題型：n34a2_types.js；第十一季的題型資料（OK31、ORDER31、QUEST31、ZY、PW、PH_LET）在這裡併進去。
   愛心拼圖：每章結局拼上一片（V2.pz33＝{71:1,…}），第七十五章拼好，頒「星光好朋友」獎狀。
   故事事件、小客人、第二輪明信片：第 20～22 段。動畫只用淡入、移動、亮光；人物沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s13: 找不到 __ev，沒有接上');return}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s13data||{};
const DATA={D:X.S13D,Q:X.S13Q||[],FIN:X.S13FIN,QTAG:X.S13QTAG||{},PT:X.S13PT||[],DEX:X.S13DEX||[],SEG:X.SEG13||null,TH:X.S13TH||null,PARENT:X.S13PARENT||null,FB:X.S13FB||{},GIFT:X.G33GIFT||[],NB:X.PZ33||[],NBT:X.PZ33T||{}};
if(!DATA.D||!DATA.FIN){console.log('s13: 還沒有 S13D／S13FIN，第十三季先不接');window.__s13={off:1};return}
if(!window.__s12||window.__s12.off){console.log('s13: 第十二季沒有接上，第十三季先不接');window.__s13={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:13,cn:'十三',arc:'第十五段',arcT:'好朋友的心',c0:71,stage:'stage15',stageName:'第七十一～七十五章',prevFin:'.fin12',prevP:'p.s12',
 cert:'星光好朋友',certKey:'cert13_',ic:'i:s13arc',icFB:'💗',
 icons:['👋','🤝','👏','🌼','💗'],chic:['i:s13c71','i:s13c72','i:s13c73','i:s13c74','i:s13c75'],
 fallbackBG:{class71:'class69',door71:'class69',yard71:'field67',block72:'class69',calm72:'class69',castle72:'class69',field73:'field67',tunnel73:'field67',finish73:'field67',shelf74:'class69',shop74:'class69',pot74:'class69',fair75:'field67',booth75:'field67',nook75:'library42kids',stage75:'field67'}};
const CH13=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：70～74
const D13=DATA.D,Q13=DATA.Q,FIN13=DATA.FIN;
SZ.arcSay=FIN13.arc||'第十三季，好朋友的心！';
const inS13=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s13: CHAPTERS.length='+CHAPTERS.length+'（第十三季要接在第七十章後面）');if(CHAPTERS.length>CI0){window.__s13={off:1};return}}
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
 put('OK31',X.OK33);put('ORDER31',X.ORDER33);put('QUEST31',X.QUEST33);put('ZY',X.ZY);put('ZYL',X.ZYL);put('PW',X.PW);put('PH_LET',X.PH_LET);put('PH_CAP',X.PH_CAP);put('T11',X.QT33)}
 const S12D0=window.__s12data;if(S12D0&&S12D0.PW&&X.PW)Object.keys(X.PW).forEach(k=>{if(!(k in S12D0.PW))S12D0.PW[k]=X.PW[k]})}catch(e){console.log('s13 merge',e)}

/* ---------- 美術：用到的那一刻才讀（B33 的 n34b*、C33 的 n34c* 排在後面） ---------- */
const ART=()=>window.ART33||null;
const PET13=()=>window.PET73||null;
const call=(f,...a)=>{try{const A=ART();if(A&&typeof A[f]==='function'){const s=A[f](...a);if(s&&String(s).length>30)return String(s)}}catch(e){console.log('art33',f,e)}return ''};
window.__s13art=()=>({friend:!!(window.ART33&&ART33.friend),pet:!!window.PET73,scene:!!window.BG71});
const defIA=(k,f)=>{try{if(Object.prototype.hasOwnProperty.call(ICONART,k))return;Object.defineProperty(ICONART,k,{configurable:true,enumerable:true,get(){try{return f()}catch(e){return ''}}})}catch(e){console.log('ia13',k,e)}};

@@ICONS@@
@@FRIENDS@@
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
 if(P.room)ROOM13.push(['pal33',P.room[0],P.room[1],c]);
 GIFT[c]=g});
// 衣服：先借現有的（暫代），B33 的 S73.hook() 會換成真的
const dressFB=()=>CH13.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(!DRESS[d]){const s=DRESS[c===73?'dress37':'dress30']||DRESS.dress37||DRESS.basic;if(s)DRESS[d]=Object.assign({},s)}}
  if(P.boy){const b=P.boy[0];if(!BFIT[b]){const s=BFIT.b_tee||BFIT.b_basic;if(s)BFIT[b]=Object.assign({},s,{n:P.boy[1],chapter:c})}}}catch(e){console.log('dress71',e)}});
dressFB();
ITEMS.forEach(i=>{ITEM[i.id]=i});
@@PET@@
const PETS13=CH13.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS13.forEach(id=>{try{if(ICONPET[id])return;const key='i:s13pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=PET13();if(P&&typeof P[id]==='function')return P[id]('','',2)}catch(e){console.log('pet73',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]={h:[50,22],n:[50,62],s:.8};
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]={hd:'pb',pv:[50,50]}}catch(e){console.log('pet13reg',e)}});
// 義賣小圍裙：B33 的圖叫 apron33／b_apron33，但 b_apron33 是第 33 章王子的「小管家圍裙裝」→ 遊戲裡一律用 apron75／b_apron75；S73.hook() 誰先叫都會把第 33 章的衣服放回來
const OLD33=(()=>{try{return BFIT.b_apron33}catch(e){return null}})();
const apron75=()=>{try{const X3=window.S73;if(!X3)return;if(OLD33&&BFIT.b_apron33!==OLD33)BFIT.b_apron33=OLD33;if(X3.DRESS&&X3.DRESS.apron33&&!X3.DRESS.apron75)DRESS.apron75=Object.assign({},X3.DRESS.apron33);if(X3.BOY&&X3.BOY.b_apron33&&!X3.BOY.b_apron75)BFIT.b_apron75=Object.assign({},X3.BOY.b_apron33);
 if(typeof X3.hook==='function'&&!X3.hook.__a33){const h=X3.hook;X3.hook=function(){const r=h.apply(this,arguments);apron75();return r};X3.hook.__a33=1}}catch(e){console.log('apron75',e)}};
// 所有 mod 跑完以後：寵物錨點、呼叫 B33 的 hook()（衣服、配件、房間）
setTimeout(()=>{try{const PP=PET13();PETS13.forEach(id=>{if(PP&&PP.anchor&&PP.anchor[id])ACCANCH[id]=Object.assign({},ACCANCH[id],PP.anchor[id]);if(PP&&PP.p19&&PP.p19[id]&&window.__p19&&__p19.K)__p19.K[id]=PP.p19[id]});
  [window.S73,window.ART33].forEach(A=>{if(A&&typeof A.hook==='function'&&!A.__s13hooked){A.__s13hooked=1;try{A.hook()}catch(e){console.log('s73hook',e)}}});apron75();setTimeout(apron75,900)}catch(e){console.log('s73hook',e)}},0);
@@ROOM@@
window.__s13GIFT=GIFT;

/* ---------- 5. 大地圖第十五段、章節 ---------- */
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
 if(!tag){try{const m=String(code).match(/:(7[1-5])\b/);tag=m?D13[+m[1]].tag:D13[SZ.c0].tag}catch(e){tag=D13[SZ.c0].tag}}
 const f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s13fb=fb13;
{const _rq=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)&&inS13(S.ch)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb13(cur):null;if(f){console.log('s13: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s13fb',e)}return _rq.apply(this,arguments)}}

/* ---------- 7. 開場故事頁 ---------- */
const FRIEND13={'博博':'owl_teacher','博博老師':'owl_teacher','貓頭鷹老師博博':'owl_teacher','朵朵':'donkey71','小驢子朵朵':'donkey71','墩墩':'rhino72','小犀牛墩墩':'rhino72','飛飛':'cheetah73','小獵豹飛飛':'cheetah73','巧巧':'parrot74','小鸚鵡巧巧':'parrot74','山羊爺爺':'goat75','爺爺':'goat75'};
try{if(window.__ST19SPK)Object.keys(FRIEND13).forEach(k=>{if(!__ST19SPK[k])__ST19SPK[k]=FRIEND13[k]})}catch(e){}
const SPG={71:['class71','class71','door71','door71','class71'],72:['block72','block72','block72','block72','calm72'],73:['field73','tunnel73','field73','field73','field73'],74:['shelf74','shelf74b','shelf74b','shelf74b','shelf74b'],75:['fair75','nook75b','fair75','fair75','booth75']};
const pgBg=(c,i,n,main)=>(SPG[c]||[])[i]||main;
const SAYERS=(()=>{const s=new Set(['火花',...Object.keys(FRIEND13)]);return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story=SCREENS.story;
SCREENS.story=function(){if(!inS13(S.ch))return _story.apply(this,arguments);
 const c=S.ch+1,D=D13[c];const bg=k=>`<svg class="bg" viewBox="${k==='shelf74b'?-84:0} 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'bird';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const LK=T.length-1;
 // 開場五頁：[朋友, 姿勢, 耳朵, 手上拿的]；第 4 頁（王子／火花）另外畫
 const PG={71:[['owl_teacher'],['owl_teacher'],['donkey71','shy','down'],0,['donkey71','shy','down']],72:[['rhino72','stand'],['rhino72','hold','','block'],['rhino72','sad'],0,['owl_teacher']],73:[['cheetah73','stand'],['cheetah73','run'],['cheetah73','talk'],0,['cheetah73','happy']],
  74:[['parrot74','hold','','pot'],['parrot74','stand'],['parrot74','stand'],0,['parrot74','talk']],75:[['goat75','wave'],['goat75','sad'],['goat75','talk'],0,['donkey71','happy','up']]};
 const fig=k=>{const f=(PG[c]||[])[k]||[hp];return figS(f[0],f[1]||'stand',f[2]||'up',f[3])};
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${fig(k)}</span>`:`${princess(S.look)}<span class="bob">${fig(k)}</span>`}));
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

/* ---------- 8. 每一關先從那一關主題的題目抽；還沒玩到第十三季的，一般問答不抽第十三季的題目 ---------- */
{const _qz=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS13(S.ch)?D13[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q13_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u13||(S.qs.__u13=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q13_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q71lv',e)}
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
    try{return _qzg.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q71gen',e)}
  return _qzg.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 71～74 章各一句；第 75 章用季完結） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 if(TH&&TH.T93){CH13.slice(0,4).forEach((c,k)=>{const D=D13[c];if(!D.theater)return;const h=D.helper0||'bird';const Xd=(DATA.TH||{})[c];
  TH.T93[c-1]=Xd?{line:D.theater,o:Xd.o||'50% 60%',tint:Xd.tint||'day',deco:(Xd.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(k2,'i:s13arc')),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(icOr(SZ.icons[k],'i:s13arc')),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th71',e)}

/* ---------- 10. 第七十章大結局：接到第十三季 ---------- */
{const _ce70=SCREENS.chend;SCREENS.chend=function(){const r=_ce70.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S13NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch13')){const b=document.createElement('button');b.className='btn';b.id='nextch13';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S13AD}}catch(e){console.log('fin12to13',e)}
 return r}}

@@PUZZLE@@
{const _rw=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS13(S.ch))return _rw.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 let once=0;const nxt=$('#next',card);nxt.onclick=()=>{if(once)return;once=1;   /* 連點兩下只送一次 */ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='head')S.look.head=id;if(it.slot==='prop')S.look.prop=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM13.filter(r=>r[3]===c);
  const nl=ids.map(NAMEI).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('和')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s13rmc">${thumbOne(room[0][1])}</span>`:'';
  const petPic=id=>{let x='';try{const k=ICONPET[id];if(k&&ICONART[k])x=ICONART[k]}catch(e){}if(!x||x.length<100){try{x=petSVG(id,'')}catch(e){}}return x&&x.length>=100?x:PH_PET('')};
  const pic=it0.slot==='pet'?`<span class="bob s13petc">${petPic(ids[0])}</span>${princess(S.look)}${roomPic}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.classList.add('s13pz');card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${esc(names)}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);
  const t0=Date.now();let on2=0;$('#cont',card).onclick=()=>{if(on2||Date.now()-t0<450)return;on2=1;hush();card.classList.add('s13nbc');nbStamp(card,c,finish)}}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function catchUp(){let ch=false;CH13.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s13CatchUp=catchUp;
{const _say=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS13(S.ch)&&parts.includes(NEWPET)){const g=D13[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say.call(this,parts,opt)}}

/* ---------- 12. 第十三季完結：愛心拼圖拼好＋獎狀「星光好朋友」 ---------- */
const C13K=()=>SZ.certKey+(window.HERO||'princess');window.CERT13K=C13K;
const dStr=k=>{const c=V2[k];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const give=k=>{if(V2[k])return false;const n=new Date();V2[k]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN_END=D13[SZ.c0+4].endText;
@@BADGE@@
function certHTML(o){const s=call('certHTML',o);if(s)return s;const ca=call('cert');const nm=(o.name||'').trim();const F=FIN13;
 return `<div class="card certcard cert3 cert13 cert13ph" role="dialog" aria-label="${esc(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc(nm):esc(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini s13stamps">${DATA.NB.map(n=>pieceSVG(n[1],true)).join('')}</span></div></div>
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
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員',T9=(window.S9FIN&&window.S9FIN.cert_title)||'星光地球探險家',T10=(window.S10FIN&&window.S10FIN.cert_title)||'星光世界小使者',T11=(window.S11FIN&&window.S11FIN.cert_title)||'星光小藝術家',T12F=(window.S12FIN&&window.S12FIN.cert_title)||'身體小博士';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[vis(window.__cert9Visible),'9',T9,'第九季'],[vis(window.__cert10Visible),'10',T10,'第十季'],[vis(window.__zy60Visible),'zy','注音字母小達人','第六十章'],
  [vis(window.__cert11Visible),'11',T11,'第十一季'],[vis(window.__cert12Visible),'12',T12F,'第十二季'],[true,'13',FIN13.cert_title,`第${SZ.cn}季`]].filter(x=>x[0]);
 const open=s=>s==='13'?certShow13():s==='12'?window.cert12Show():s==='11'?window.cert11Show():s==='zy'?window.zy60Show():s==='10'?window.cert10Show():s==='9'?window.cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 const seal=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><path d="M50 28 L56 44 L72 44 L59 54 L64 70 L50 60 L36 70 L41 54 L28 44 L44 44Z" fill="#FFE27A"/></svg>`;const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':bd(()=>window.S9BADGE()),'10':bd(()=>window.S10BADGE()),'zy':bd(()=>window.S10TROPHY()),'11':bd(()=>window.S11BADGE()),'12':bd(()=>window.S12BADGE()),'13':BADGE()};
 const ov=overlay(screen,`<div class="card certpick s10cp s11cp s12cp s13cp"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
let finTok=0,finCert=0;
function grandFinale13(){clearEnd();const tok=++finTok;const live=()=>tok===finTok&&S.screen==='chend';
 const calm=RM();const first=give(C13K());finCert=0;nbSet(SZ.c0+4);
 screen.innerHTML=`<div class="ending grand fin4 fin9 fin10 fin11 fin12 fin13"><svg class="fin13bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN13.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc(FIN13.h)}</h2><p class="endp">${esc(FIN13.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="gnote">看拼圖</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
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
 try{const k=bgHas('stage75')?'stage75':D13[SZ.c0+4].bg;const f=CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{try{if($('.fin13'))finBg()}catch(e){}},150)})}
{const _ce=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale13();return _ce.apply(this,arguments)}}

// 季完結的站位：朋友跟主角站在同一片地上，不疊在主角、王子的頭上（第十二季同一個版面，一起修；直放手機排在主角後面一排，手機橫放排在主角前面的地上）
function placeFin(){try{const fe=$('.fin12');if(!fe)return;const pr=$('.gparade',fe),tr=$('.trio',fe);if(!pr||!tr)return;const port=innerWidth<innerHeight,short=innerHeight<=500&&!port;fe.classList.add('gp13');fe.classList.toggle('gside',!port&&!short);fe.classList.toggle('gshort',short);
 pr.style.cssText='';tr.style.marginTop='';if(short)return;const n=pr.children.length||5,W=fe.clientWidth;
 if(port){const h=Math.floor(Math.min(innerHeight*.13,(W-24)/(n+.4)));tr.style.marginTop=(h+8)+'px';pr.style.setProperty('height',h+'px','important');pr.style.top=(tr.offsetTop-h-4)+'px';return}
 const F=fe.getBoundingClientRect(),T=tr.getBoundingClientRect();const cs=[...tr.children].map(c=>{const g=c.querySelector('svg');const w=Math.max(c.offsetWidth,g?g.getBoundingClientRect().width:0),m=tr.offsetLeft+c.offsetLeft+c.offsetWidth/2;return [m-w/2,m+w/2]});const x0=Math.min(...cs.map(c=>c[0])),x1=Math.max(...cs.map(c=>c[1]));
 const side=Math.min(x0,W-x1)-18;const h=Math.floor(Math.min(150,innerHeight*.18,side/3-4));pr.style.setProperty('height',h+'px','important');pr.style.top=(T.bottom-F.top+fe.scrollTop-h)+'px'}catch(e){console.log('fin13 place',e)}}
{const _cp=SCREENS.chend;SCREENS.chend=function(){const r=_cp.apply(this,arguments);if($('.fin12')){placeFin();[80,700,1700,2800].forEach(t=>setTimeout(placeFin,t))}return r};let t=0;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(placeFin,160)})}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT13=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS=t=>['ear32','zpic31'].includes(t)?'zy':['ph31','blend31','cvc32'].includes(t)?'en':['cal33','score33','shop33','more33'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT13);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat13',e)}
{const _pp=SCREENS.practice;SCREENS.practice=function(){const r=_pp.apply(this,arguments);try{Object.entries(PT13).forEach(([k,c])=>{const i=c-1;
  const ok=s13Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt13',e)}return r}}

/* ---------- 14. 圖鑑：第十三季的朋友；寶物「愛心拼圖」一排（五片） ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN13.badge_row||'愛心拼圖';
{const _dx=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s13b',body))return r;
  const B=CH13.map((c,k)=>({c:c-1,k,ok:(S.chDone>c-1||!!nbGet()[c])&&s13Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const row=document.createElement('div');row.className='trow s13b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map(x=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s13mini">${pieceSVG(DATA.NB[x.k][1],true)}</span>`:WICON.stamp}</span><small>${x.ok?esc(DATA.NB[x.k][2]):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN13.badge_no||'這一片還沒拼上喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN13.badge||[])[c-CI0]||''])})}catch(e){console.log('dex13',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage15「第七十一～七十五章」（完整版 full＝STAGES 全部的段） ---------- */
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
  const s11=$('.f3seg[data-seg="s12"]',d);const how=$('.f3how',d);if(s11&&s11.nextSibling)d.insertBefore(sec,s11.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro13',e)}return r}}
// App：還沒打開的第七十一～七十五章，「完成第七十一章…」這類字樣不顯示
if(IS_APPX()){try{const CNm={};CH13.forEach(c=>{CNm[chCN(c)]=c});const RE=new RegExp(`第(${Object.keys(CNm).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE);return !!(m&&!appOk(CNm[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw=0;new MutationObserver(()=>{if(sw)return;sw=requestAnimationFrame(()=>{sw=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RES=new RegExp(`完成第(${Object.keys(CNm).join('|')})章`);
 const _sl=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RES.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl.call(this,parts,opt)}}catch(e){console.log('applock13',e)}}

/* ---------- 16. 給爸爸媽媽（S13PARENT，完成第七十五章以後家長專區多一列） ---------- */
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb=homeHub;homeHub=function(){const r=_hb.apply(this,arguments);try{if(!V2[C13K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s13parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s13parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s12parent"]',card)||$('.hrow[data-k="s11parent"]',card)||$('.hrow[data-k="s10parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc(t)}</p>`).join('')}${PA.note?`<p class="small">${esc(PA.note)}</p>`:''}<button class="btn" id="s13pax">回家長專區</button></div>`);$('#s13pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent13',e)}return r}}
window.__S13STAGE=SZ.stage;window.__S13C0=SZ.c0;

@@GIFTS@@
@@CSS@@
/* ---------- 19. 重新打開時回到第七十一～七十五章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s13Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch71restore',e)}
window.__s13={SZ,CI0,CIL,CH13,D13,Q13_0,GIFT,ROOM13,grandFinale13,certShow13,inS13,fb13,DATA,lvScene,friend:friendSVG,PH:{pet:PH_PET,badge:PH_BADGE,room:PH_ROOM,friend:PHF},pieceSVG,heartSVG};

@@EVENTS@@
}catch(e){console.log('n34a1',e);window.__s13err=String(e&&e.stack||e)}
}).toString()+')()')})();
