/* ================= 2.4 第九季「星光地球探險」第五十一～五十五章（m8tc_s9logic.js，接進遊戲） =================
   2026-11-28　星光工作室 Starlight Studio　｜　著作權與 IP 屬於星光工作室。
   接法照第八季 m8sc_s8logic.js（同一套步驟，章號、季名、購買項目、獎狀都從 SZ 這一份設定來）。
   資料：window.__s9data（m8ta_s9data.js，dev/gen_s9.py 從 dev/s9_data.py 產生）。沒有資料或第八季沒接上：第九季不接（遊戲照第八季為止）。
   美術：S51、BG51、CH51、PET51、OBJ51（m8tb_s9art.js，ART9 寫）；沒有檔案、S51.LIVE 不是 true、或 window.S9ART===false 時用暫代圖（現有背景、嘀嘀用 robot、色塊朋友、簡單小駱駝）。
   新題型：T9 的 m8te_learn9.js、m8tf_quest9.js（spin9…quest9）。這些檔排在 m8tc 後面；出題的時候（renderQ）才看 BUILD 裡有沒有那個題型，沒有就換成 S9FB 的備用題型。
   寫字：W9 的 m8td_write9.js（ㄞㄟㄠㄡ、l～s）。故事屋新書：m8th_books9.js。遊樂園禮物 15 樣：m8ta 的最後一段（接 G22）；四季樹葉拼貼接手作小工坊：這個檔第 19 段。
   動畫：只用淡入、移動、亮光；沒有整體放大縮小。 */
(function(){if(typeof window.__ev!=='function'){console.log('s9: 找不到 __ev，沒有接上');return}
/* ---------- 19（先做）. 手作小工坊加「四季樹葉拼貼」：m9zj 的作品表是區域變數、排在這個檔後面 → 在它的程式碼交給 __ev 之前加一件作品（找不到那幾行就不動） ---------- */
try{const LEAF9=`leaf9:(()=>{const m={n:'四季樹葉拼貼',gift:'cr_leaf',piece:'M100 16 Q150 40 162 92 Q170 140 128 168 Q110 180 100 192 Q90 180 72 168 Q30 140 38 92 Q50 40 100 16Z',cut:['M100 16 Q150 40 162 92 Q170 140 128 168 Q110 180 100 192 Q90 180 72 168 Q30 140 38 92 Q50 40 100 16'],anim:'sway',org:[100,20],vb:[30,8,140,190],hang:1,
  over:(u,c)=>'<g stroke="'+c[1]+'" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"><path d="M100 30 V186"/><path d="M100 70 L70 52 M100 70 L130 52 M100 108 L62 88 M100 108 L138 88 M100 146 L70 130 M100 146 L130 130"/></g>',
  parts:{stem:{at:[100,196],z:'back',box:[90,176,20,24],d:u=>'<path d="M100 178 Q98 190 104 198" stroke="#A8743A" stroke-width="6" fill="none" stroke-linecap="round"/>'},
   loop:{at:[100,14],z:'back',box:[86,0,28,24],d:u=>'<path d="M92 22 Q88 2 100 2 Q112 2 108 22" stroke="#FF8FB8" stroke-width="4" fill="none" stroke-linecap="round"/>'}}};
  /* ART9 的四季小葉子零件（S51.CR_LEAF.parts.leaves）有的話加進來，一起黏上去 */
  try{const A=window.S51&&window.S51.CR_LEAF;if(A&&A.parts&&typeof A.parts==='object')m.parts=Object.assign({},m.parts,A.parts)}catch(e){}
  return m})(),`;
 const _ev0=window.__ev;let done9=0;
 const ev9=function(code){try{if(!done9&&typeof code==='string'&&code.indexOf("const ORDERC=['lantern','flags','plate','windmill','fishcup','wreath','frame'];")>=0&&code.indexOf('const CR={\n lantern:{')>=0){
   let c=code.replace('const CR={\n lantern:{','const CR={\n '+LEAF9+'\n lantern:{')
    .replace("const ORDERC=['lantern','flags','plate','windmill','fishcup','wreath','frame'];","const ORDERC=['lantern','flags','plate','windmill','fishcup','wreath','frame','leaf9'];")
    .replace("const GIFTS=['cr_windmill','cr_fishcup','cr_wreath','cr_frame'];","const GIFTS=['cr_windmill','cr_fishcup','cr_wreath','cr_frame','cr_leaf'];");
   if(c.indexOf("const SAMPLE={")>=0)c=c.replace("const SAMPLE={","const SAMPLE={leaf9:{k:'leaf9',c:2,s:[],t:[[2,100,70],[1,72,120],[2,128,120]]},");
   // 台詞（lines/s9_content.tsv 有錄音 id；沒錄音前只出字幕）
   c=c.replace('"n_frame":"手作相框！",','"n_frame":"手作相框！","n_leaf9":"四季樹葉拼貼！",')
    .replace('"d_frame":"相框裡是最可愛的你！",','"d_frame":"相框裡是最可愛的你！","d_leaf9":"樹葉拼貼輕輕搖，春夏秋冬都在這裡！",')
    .replace('"r_frame":"這是我做的相框！",','"r_frame":"這是我做的相框！","r_leaf9":"這是我做的樹葉拼貼！",');
   done9=1;window.__s9craft=1;code=c}}catch(e){console.log('s9 craft',e)}
  return _ev0.apply(this,arguments)};
 window.__ev=ev9;
 // 第九季沒接上（例如 S9D 沒有）也不影響：作品只在拿到 cr_leaf 才出現
}catch(e){console.log('s9 craft hook',e)}
window.__ev('('+(function(){
'use strict';
try{
const X=window.__s9data||{};
const DATA={D:X.S9D,Q:X.S9Q||[],FIN:X.S9FIN,QTAG:X.S9QTAG||{},PT:X.S9PT||[],DEX:X.S9DEX||[],SEG:X.SEG9||null,TH:X.S9TH||null,PARENT:X.S9PARENT||null,FB:X.S9FB||{},HANDS:X.S9HANDS||[]};
if(!DATA.D||!DATA.FIN){console.log('s9: 還沒有 S9D／S9FIN，第九季先不接');window.__s9={off:1};return}
if(!window.__s8||window.__s8.off){console.log('s9: 第八季沒有接上，第九季先不接');window.__s9={off:1};return}
/* ---------- 0. 這一季的設定 ---------- */
const SZ={n:9,cn:'九',arc:'第十一段',arcT:'星光地球探險',c0:51,stage:'stage11',stageName:'第五十一～五十五章',prevFin:'.fin8',prevP:'p.s8',
 cert:'星光地球探險家',certKey:'cert9_',artNS:'S51',ic:'i:s51arc',icFB:'i:globe8',
 icons:['☀️','🌊','⛰️','🏜️','🌸'],chic:['i:s51c51','i:s51c52','i:s51c53','i:s51c54','i:s51c55'],
 fallbackBG:{sky51:'cloud',map52:'world13',river53:'creek38',biome54:'meadow37',volcano55:'forest'}};
const CH9=[0,1,2,3,4].map(k=>SZ.c0+k);
const CI0=SZ.c0-1,CIL=SZ.c0+3;                   // CHAPTERS 的 index：50～54
const D9=DATA.D,Q9=DATA.Q,FIN9=DATA.FIN;
SZ.arcSay=FIN9.arc||'第九季，星光地球探險！';
const inS9=i=>i>=CI0&&i<=CIL;
if(CHAPTERS.length!==CI0){console.log('s9: CHAPTERS.length='+CHAPTERS.length+'（第九季要接在第五十章後面）');if(CHAPTERS.length>CI0){window.__s9={off:1};return}}
window.__s9on=1;
const RM=()=>{try{return !!reduced}catch(e){return false}};
const IS_APPX=()=>{try{return typeof IS_APP!=='undefined'&&!!IS_APP}catch(e){return false}};
const esc9=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CNUM=n=>{const d='零一二三四五六七八九';if(n<=10)return n===10?'十':d[n];if(n<20)return '十'+(n%10?d[n%10]:'');return d[Math.floor(n/10)]+'十'+(n%10?d[n%10]:'')};
const chCN=c=>(D9[c]&&D9[c].cn)||CNUM(c);
const hasIA=k=>{try{return !!k&&typeof ICONART!=='undefined'&&!!ICONART[k]}catch(e){return false}};
const icOr=(k,fb)=>hasIA(k)?k:fb;
/* ---------- 美術：真的或暫代 ---------- */
const ARTNS=window[SZ.artNS];
const ART_ON=!!ARTNS&&ARTNS.LIVE===true&&ARTNS.off!==true&&window.S9ART!==false;
const A9=ART_ON?ARTNS:{};
const BG9=ART_ON&&window.BG51||{};
const CHX=ART_ON&&window.CH51||{};
const PET9=ART_ON&&window.PET51||null;
window.__s9art={on:ART_ON,missing:['S51','BG51','CH51','PET51','OBJ51'].filter(k=>!(ART_ON&&window[k]))};

/* ---------- 1. 新朋友（AN）和背景 ---------- */
Object.keys(CHX).forEach(k=>{if(Object.prototype.hasOwnProperty.call(AN,k))return;try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return CHX[k].f()}})}catch(e){console.log('an51',k,e)}});
// 還沒有圖的朋友：暫代（didi51 用現有的機器人 robot；小水滴、駱駝爺爺、大樹爺爺各畫一個簡單的樣子）
const SH=`<ellipse cx="50" cy="95" rx="24" ry="4" fill="#000" opacity=".12"/>`;
const CHEEK=(y)=>`<ellipse cx="36" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/><ellipse cx="64" cy="${y}" rx="4.5" ry="2.6" fill="#FF9AAE" opacity=".6"/>`;
const PH_FR={
 drop53:`${SH}<path d="M50 10 Q78 46 78 64 A28 28 0 0 1 22 64 Q22 46 50 10Z" fill="#7CC6F6"/><path d="M50 18 Q70 46 72 62 A22 22 0 0 1 50 86 Q66 70 60 46Z" fill="#5AAEE8" opacity=".5"/><ellipse cx="36" cy="50" rx="5" ry="10" fill="#FFFFFF" opacity=".65"/>@E(41,59,62)${CHEEK(70)}<path d="M45 74 Q50 78 55 74" stroke="#2A4A6A" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
 camel54:`${SH}<ellipse cx="52" cy="66" rx="30" ry="18" fill="#D8A868"/><ellipse cx="48" cy="48" rx="13" ry="11" fill="#E0B478"/><rect x="28" y="76" width="7" height="18" rx="3.5" fill="#C89858"/><rect x="40" y="78" width="7" height="16" rx="3.5" fill="#C89858"/><rect x="60" y="78" width="7" height="16" rx="3.5" fill="#C89858"/><rect x="72" y="76" width="7" height="18" rx="3.5" fill="#C89858"/>
  <path d="M74 62 Q86 44 82 26" stroke="#E0B478" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="84" cy="24" rx="12" ry="9" fill="#E8BE84"/><ellipse cx="80" cy="15" rx="3" ry="4" fill="#C89858"/><circle cx="86" cy="22" r="2.6" fill="#2A1A14"/><circle cx="86.8" cy="21.2" r=".9" fill="#fff"/><ellipse cx="94" cy="27" rx="2" ry="1.4" fill="#A87848"/><ellipse cx="86" cy="29" rx="3" ry="1.8" fill="#FF9AAE" opacity=".6"/><path d="M78 32 Q84 35 90 32" stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9"/>`,
 tree55:`${SH}<rect x="42" y="56" width="16" height="38" rx="6" fill="#B07A4A"/><path d="M44 92 Q36 94 30 92 M56 92 Q64 94 70 92" stroke="#B07A4A" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="36" r="28" fill="#7FCB7A"/><circle cx="30" cy="46" r="16" fill="#6FBF6A"/><circle cx="70" cy="46" r="16" fill="#6FBF6A"/><circle cx="40" cy="22" r="9" fill="#FFFFFF" opacity=".25"/>
  <circle cx="45" cy="70" r="2.6" fill="#3A2214"/><circle cx="55" cy="70" r="2.6" fill="#3A2214"/><circle cx="45.8" cy="69.2" r=".9" fill="#fff"/><circle cx="55.8" cy="69.2" r=".9" fill="#fff"/><path d="M40 64 Q45 61 48 64 M52 64 Q55 61 60 64" stroke="#EAF4EA" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M46 77 Q50 80 54 77" stroke="#3A2214" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="41" cy="75" rx="3" ry="1.8" fill="#FF9AAE" opacity=".6"/><ellipse cx="59" cy="75" rx="3" ry="1.8" fill="#FF9AAE" opacity=".6"/>`};
const PH_AN=(c1,c2)=>`<ellipse cx="50" cy="90" rx="26" ry="5" fill="#000" opacity=".12"/><ellipse cx="50" cy="66" rx="26" ry="24" fill="${c1}"/><circle cx="50" cy="40" r="22" fill="${c1}"/><circle cx="34" cy="22" r="8" fill="${c2}"/><circle cx="66" cy="22" r="8" fill="${c2}"/>@E(42,58,40)<ellipse cx="50" cy="50" rx="6" ry="4" fill="${c2}"/><ellipse cx="38" cy="50" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><ellipse cx="62" cy="50" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/>`;
const helpers=new Set();CH9.forEach(c=>{const D=D9[c];helpers.add(D.helper0);D.levels.forEach(L=>helpers.add(L[1]))});(FIN9.f||[]).forEach(([k])=>helpers.add(k));(DATA.PT||[]).forEach(p=>helpers.add(p[3]));
let phN=0;helpers.forEach(k=>{if(!k||Object.prototype.hasOwnProperty.call(AN,k))return;
 if(k==='didi51'&&Object.prototype.hasOwnProperty.call(AN,'robot')){try{Object.defineProperty(AN,k,{configurable:true,enumerable:true,get(){return AN.robot}})}catch(e){}return}
 if(PH_FR[k]){try{AN[k]=PH_FR[k]}catch(e){}return}
 const cs=[['#F2B48A','#A8643A'],['#B8D8F0','#4A7AA8'],['#F4C8E0','#B85A8A'],['#CDE8B0','#5A8A3A']][phN++%4];try{AN[k]=PH_AN(cs[0],cs[1])}catch(e){}});
const veil=(k,fn)=>function(W,H){let d='';try{d=fn(W,H)}catch(e){console.log('bg51',k,e)}
 if(window.__mkVeil){d+=`<rect x="-400" y="0" width="${W+800}" height="${H}" fill="#FFFFFF" opacity=".22"/>`}return d};
const BGKEYS=[...new Set(CH9.map(c=>D9[c].bg).concat(Object.keys(BG9)))];
BGKEYS.forEach(k=>{if(BG9[k])CHBG[k]=veil(k,BG9[k]);else{const fb=SZ.fallbackBG[k]||'cloud';if(!CHBG[k]&&CHBG[fb])CHBG[k]=(W,H)=>CHBG[fb](W,H)}});
try{if(window.RD40BG)BGKEYS.forEach(k=>{if(CHBG[k])RD40BG[k]=(W,H)=>CHBG[k](W,H)})}catch(e){}
try{const _d9=decor2;decor2=function(id){if(BGKEYS.includes(id)&&CHBG[id]){let own=false;try{own=CHAPTERS[S.ch].bg===id&&!S.pmode}catch(e){}
  if(!own){const fn=CHBG[id];delete CHBG[id];try{return _d9(id)}finally{CHBG[id]=fn}}}return _d9(id)}}catch(e){}

/* ---------- 2. 題庫和標籤顏色（題目上的 emoji 有美術就換成第九季的物件圖） ---------- */
Object.assign(QTAG,DATA.QTAG);
let Q9use=Q9.map(q=>JSON.parse(JSON.stringify(q)));
try{if(typeof A9.quizIcons==='function'){const r=A9.quizIcons(Q9use);if(Array.isArray(r))Q9use=r}}catch(e){console.log('s9 quizIcons',e)}
const Q9_0=QUIZ.length;Q9use.forEach(q=>QUIZ.push(q));window.__s9Q0=Q9_0;

/* ---------- 3. 獎品（S9D[c].prize：pet、dress／boy、items、room） ---------- */
const PZ=c=>D9[c].prize||{};
const GIFT={};const ROOM9=[];
const NAME9=id=>(ITEM[id]||{}).name||'';
// 暫代圖：寵物小駱駝（坐著，頭在 .pbhead）
const PH_PET=a=>`<svg viewBox="0 0 120 120" ${a||''} aria-hidden="true"><ellipse cx="60" cy="108" rx="34" ry="5" fill="#000" opacity=".12"/>
 <ellipse cx="58" cy="86" rx="30" ry="19" fill="#E0B478"/><ellipse cx="54" cy="68" rx="12" ry="10" fill="#E8BE84"/><rect x="36" y="94" width="10" height="13" rx="5" fill="#C89858"/><rect x="66" y="94" width="10" height="13" rx="5" fill="#C89858"/>
 <path d="M80 82 Q92 64 88 46" stroke="#E8BE84" stroke-width="14" fill="none" stroke-linecap="round"/>
 <g class="pbhead"><ellipse cx="88" cy="40" rx="17" ry="14" fill="#F0C890"/><ellipse cx="80" cy="28" rx="4" ry="6" fill="#C89858"/><ellipse cx="96" cy="28" rx="4" ry="6" fill="#C89858"/>
  <circle cx="82" cy="38" r="3.4" fill="#2A1A14"/><circle cx="94" cy="38" r="3.4" fill="#2A1A14"/><circle cx="83" cy="37" r="1.2" fill="#fff"/><circle cx="95" cy="37" r="1.2" fill="#fff"/>
  <ellipse cx="88" cy="47" rx="6" ry="3.4" fill="#D8A060"/><path d="M84 50 Q88 53 92 50" stroke="#6A4428" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="77" cy="45" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/><ellipse cx="99" cy="45" rx="4" ry="2.4" fill="#FF9AAE" opacity=".6"/></g></svg>`;
const PH_BADGE=(a='')=>`<svg ${a} viewBox="0 0 200 200" aria-hidden="true"><path d="M70 150 L56 196 L76 186 L86 200 L96 156Z" fill="#3A9A7A"/><path d="M130 150 L144 196 L124 186 L114 200 L104 156Z" fill="#4A7AC8"/>
 <circle cx="100" cy="92" r="80" fill="#FFD24D"/><circle cx="100" cy="92" r="66" fill="#5AAEE8"/><path d="M64 70 Q80 54 98 62 Q110 76 96 88 Q80 92 70 100 Q58 92 64 70Z M110 104 Q128 96 140 108 Q144 128 126 136 Q112 130 110 104Z M118 52 Q134 50 142 64 Q130 70 118 62Z" fill="#8FE08A"/>
 <path d="M100 6 L106 22 L122 22 L110 32 L114 48 L100 38 L86 48 L90 32 L78 22 L94 22Z" fill="#FFF3B0"/><circle cx="74" cy="60" r="7" fill="#FFFFFF" opacity=".45"/></svg>`;
const PH_MINI=(k,a='')=>{const c=['#FFE8B0','#C8F0E8','#D8ECFF','#FFE4C0','#FFD8D0'][k]||'#E8F2FF';const ic=SZ.icons[k]||'⭐';const inner=(()=>{try{return hasIA(ic)?`<svg x="22" y="18" width="56" height="56" viewBox="0 0 64 64">${String(ICONART[ic]).replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`:`<text x="50" y="58" font-size="34" text-anchor="middle">${ic}</text>`}catch(e){return ''}})();
 return `<svg ${a} viewBox="0 0 100 100" aria-hidden="true"><path d="M34 76 L26 98 L38 92 L44 100 L50 80Z M66 76 L74 98 L62 92 L56 100 L50 80Z" fill="#3A9A7A"/><circle cx="50" cy="46" r="40" fill="#FFD24D"/><circle cx="50" cy="46" r="33" fill="${c}"/>${inner}</svg>`};
CH9.forEach(c=>{const P=PZ(c);const g=[];
 if(P.pet){ITEMS.push({id:P.pet[0],slot:'pet',name:P.pet[1],price:0,chapter:c});g.push(P.pet[0])}
 if(P.dress||P.boy){const it=ISBOY?(P.boy||P.dress):(P.dress||P.boy);ITEMS.push({id:it[0],slot:'dress',name:it[1],price:0,chapter:c});g.push(it[0])}
 (P.items||[]).forEach(x=>{if(x[0]==='head'&&ART_ON&&!(A9.HEAD&&A9.HEAD[x[1]]))return;if(x[0]==='head'&&!ART_ON)return;ITEMS.push({id:x[1],slot:x[0],name:x[2],price:0,chapter:c});g.push(x[1])});
 if(P.room)ROOM9.push([P.room[0],P.room[1],P.room[2],c]);
 GIFT[c]=g});
// 衣服：有美術就用，沒有就借第六季的（暫代）
CH9.forEach(c=>{const P=PZ(c);try{if(P.dress){const d=P.dress[0];if(A9.DRESS&&A9.DRESS[d])DRESS[d]=Object.assign({},A9.DRESS[d]);else if(!DRESS[d]&&DRESS.dress37)DRESS[d]=Object.assign({},DRESS.dress37)}
  if(P.boy){const b=P.boy[0];if(A9.BOY&&A9.BOY[b])BFIT[b]=Object.assign({},A9.BOY[b],{n:P.boy[1],chapter:c});else if(!BFIT[b]&&BFIT.b_vest37)BFIT[b]=Object.assign({},BFIT.b_vest37,{n:P.boy[1],chapter:c})}}catch(e){console.log('dress51',e)}});
ITEMS.forEach(i=>{ITEM[i.id]=i});
try{if(ART_ON&&typeof A9.hook==='function'&&window['__'+SZ.artNS.toLowerCase()+'hooked']!==1)A9.hook()}catch(e){console.log('s51hook',e)}
// 寵物：走 ICONPET → ICONART（accOverlay、寵物成長 pet19 都自動對）
const PETS9=CH9.map(c=>PZ(c).pet).filter(Boolean).map(p=>p[0]);
PETS9.forEach(id=>{try{const key='i:s9pet_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{if(PET9&&typeof PET9[id]==='function')return PET9[id]('','',2)}catch(e){console.log('pet51',e)}return PH_PET('')}});
  ICONPET[id]=key;
  if(!ACCANCH[id])ACCANCH[id]=Object.assign({h:[88,26],n:[84,58],s:1},(PET9&&PET9.anchor)||{});
  if(window.__p19&&__p19.K&&!__p19.K[id])__p19.K[id]=(PET9&&PET9.p19)||{hd:'pb',pv:[88,44]}}catch(e){console.log('pet9reg',e)}});
// 房間：新的一格「探險角落」earth9（第 51 章發光地球儀、第 55 章月曆；兩個都有就可以選「地球儀和月曆」）
// 分類標籤只在第九季打開時才加（在 SCREENS.room 那一刻判斷）
const EARTH9=['earth9','探險角落'];
if(ROOM9.length&&!ROOMITEMS.earth9)ROOMITEMS.earth9=[['none','空空的角落',0]];
ROOM9.forEach(r=>{if(!ROOMITEMS[r[0]])r[0]='toy'});
ROOM9.forEach(([s,v,nm,c])=>{RMPRIZE.push([s,v,nm,c]);if(ROOMITEMS[s])ROOMITEMS[s].push([v,nm,999])});
const BOTH9='earth9both',BOTHN='地球儀和月曆';
if(ROOM9.length>=2&&ROOMITEMS.earth9){const lastC=Math.max(...ROOM9.map(r=>r[3]));RMPRIZE.push(['earth9',BOTH9,BOTHN,lastC]);ROOMITEMS.earth9.push([BOTH9,BOTHN,999])}
// 位置：月曆放 E 分配表的 H5（畫框下面），地球儀放床邊小櫃子上（跟 ART9 的 S51.ROOMPOS 一樣；有 ART9 就用它的）
const RPOS=Object.assign({cal9:[294,136,50],globe9:[250,222,46]},(A9.ROOMPOS)||{});
let gK=0;const gid=()=>'s9g'+(++gK).toString(36)+Math.random().toString(36).slice(2,5);
const PH_ROOM={
 globe9:()=>{const u=gid();return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${u}o" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#3A8AD8"/></radialGradient><radialGradient id="${u}l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".7"/><stop offset="1" stop-color="#FFF3B0" stop-opacity="0"/></radialGradient></defs>
  <circle cx="50" cy="42" r="40" fill="url(#${u}l)"/><path d="M26 60 A30 30 0 0 0 74 60" stroke="#C8A070" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="47" y="72" width="6" height="14" fill="#C8A070"/><ellipse cx="50" cy="88" rx="20" ry="6" fill="#B08858"/>
  <circle cx="50" cy="42" r="26" fill="url(#${u}o)"/><g class="s9spin"><path d="M36 30 Q44 24 52 30 Q56 38 48 42 Q40 44 36 38Z M56 48 Q66 44 70 52 Q68 62 60 62 Q54 58 56 48Z M58 24 Q66 24 68 30 Q62 32 58 28Z" fill="#8FE08A"/></g><circle cx="40" cy="32" r="6" fill="#FFFFFF" opacity=".5"/></svg>`},
 cal9:()=>`<svg viewBox="0 0 100 100"><rect x="14" y="12" width="72" height="80" rx="8" fill="#FFFDF4"/><rect x="14" y="12" width="72" height="20" rx="8" fill="#FF8FA8"/><rect x="14" y="24" width="72" height="8" fill="#FF8FA8"/><circle cx="32" cy="12" r="4" fill="#C8A070"/><circle cx="68" cy="12" r="4" fill="#C8A070"/>
  ${[0,1,2,3].map(r=>[0,1,2,3,4].map(k=>`<rect x="${20+k*12.5}" y="${40+r*12}" width="9" height="8" rx="2" fill="${r===2&&k===3?'#FFD24D':'#E0E8F4'}"/>`).join('')).join('')}<circle cx="61.5" cy="64" r="7" fill="none" stroke="#FF6F91" stroke-width="2.4"/></svg>`};
const phRoom=id=>{const f=PH_ROOM[id];return typeof f==='function'?f():''};
const roomArt9=id=>{try{if(typeof A9.roomPlace==='function'){const r=A9.roomPlace(id);if(r)return r;const p=RPOS[id];return A9.roomPlace(id,p[0],p[1],p[2])}}catch(e){console.log('room51',e)}
 const p=RPOS[id];const svg=phRoom(id);return svg.replace('<svg ',`<svg class="s9rm s9rm-${id}" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[2]}" `)};
const earthTabOn=()=>{try{return S.screen==='room'&&!!document.querySelector('.tab[data-s="earth9"][aria-selected="true"]')}catch(e){return false}};
const earthVal=()=>{try{if(earthTabOn()){const o=document.querySelector('.ropts .ropt.p88sel[data-v]');if(o)return o.dataset.v}}catch(e){}return roomGet('earth9')};
if(ROOM9.length){const _rs9=roomSVG;roomSVG=function(){const R=_rs9.apply(this,arguments);try{const v=earthVal();
  if(v===BOTH9){ROOM9.forEach(r=>{R.bg=(R.bg||'')+roomArt9(r[1])})}else if(v&&v!=='none'&&ROOM9.some(r=>r[1]===v))R.bg=(R.bg||'')+roomArt9(v)}catch(e){console.log('room9',e)}return R}}
const XS='xmlns="http://www.w3.org/2000/svg"';
const thumb9one=id=>{try{if(typeof A9.roomThumb==='function'){const t=A9.roomThumb(id);if(t)return t}}catch(e){}return phRoom(id).replace('<svg ',`<svg ${XS} `)};
const inner9=svg=>String(svg||'').replace(/^\s*<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
const vb9=svg=>(String(svg||'').match(/viewBox="([^"]+)"/)||[0,'0 0 100 100'])[1];
const EMPTY9=`<svg ${XS} viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" rx="14" fill="#E8F4FF"/><path d="M0 74 H100" stroke="#C8D8E8" stroke-width="3"/><rect x="22" y="62" width="56" height="8" rx="4" fill="#E6CDA8"/><path d="M38 44 h24" stroke="#B8CCE0" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 7"/></svg>`;
function thumb9(v){if(v===BOTH9){const a=thumb9one('globe9'),b=thumb9one('cal9');
  return `<svg ${XS} viewBox="0 0 200 100"><svg x="0" y="0" width="100" height="100" viewBox="${vb9(a)}">${inner9(a)}</svg><svg x="100" y="0" width="100" height="100" viewBox="${vb9(b)}">${inner9(b)}</svg></svg>`}
 if(v==='globe9'||v==='cal9')return thumb9one(v);return EMPTY9}
const fill9=(host,v,wide)=>{if(!host)return;host.innerHTML=`<span class="s9tn${wide?' s9w':''}">${thumb9(v)}</span>`};
function scrollRight9(){try{const scr=document.querySelector('.rmscroll');if(!scr||scr.scrollWidth<=scr.clientWidth+4)return;const x=scr.scrollWidth-scr.clientWidth;try{scr.scrollTo({left:x,behavior:RM()?'auto':'smooth'})}catch(e){scr.scrollLeft=x}}catch(e){}}
if(ROOM9.length){const _rm9=SCREENS.room;SCREENS.room=function(sel){
  try{const want=s9Open(CI0);const k=ROOMSLOTS.findIndex(x=>x[0]==='earth9');if(want&&k<0)ROOMSLOTS.push(EARTH9);else if(!want&&k>=0)ROOMSLOTS.splice(k,1);if(!want&&sel==='earth9')sel='bed'}catch(e){}
  const r=_rm9.call(this,sel);
  try{const tab=document.querySelector('.tab[data-s="earth9"]');if(tab){const ti=tab.querySelector('.p88ti');if(ti)fill9(ti,roomGet('earth9'),roomGet('earth9')===BOTH9)}
   if(sel==='earth9'){document.querySelectorAll('.ropts .ropt[data-v]').forEach(b=>{const v=b.dataset.v;const th=b.querySelector('.p88th');if(th)fill9(th,v,v===BOTH9);else if(!b.querySelector('.s9tn'))b.insertAdjacentHTML('afterbegin',`<span class="s9tn s9sm">${thumb9(v)}</span>`);
     b.addEventListener('click',()=>{requestAnimationFrame(()=>requestAnimationFrame(scrollRight9))})});
    requestAnimationFrame(()=>requestAnimationFrame(scrollRight9));setTimeout(scrollRight9,400)}}catch(e){console.log('room9thumb',e)}
  return r}}
window.__s9GIFT=GIFT;

/* ---------- 4. 大地圖第十一段、章節 ---------- */
CH9.forEach((c,k)=>{const D=D9[c];const col=DATA.QTAG[D.tag]||'#B8C8F0';
 WORLD.push({i:c-1,ic:()=>art(icOr(SZ.chic[k],SZ.icons[k])),c:D.wc||[col,'#2A3A7A'],name:D.name})});
ARCS.push({t:SZ.arcT,n:SZ.arc,from:CI0,ic:()=>art(icOr(SZ.ic,SZ.icFB)),say:SZ.arcSay});
CH9.forEach(c=>{const D=D9[c];
 const lv=D.levels.map(L=>L_(L[0],L[1],D.bg,L[3].slice(),L[4],L[5]));
 CHAPTERS.push({name:D.name,title:D.title,levels:lv,bg:D.bg,mix:[...S2MIX,'quiz:'+D.tag,'pin','m20','eword'],
  firstSay:D.firstSay,letter:D.letter_p,prize:PZ(c).pet?[PZ(c).pet[0]]:[],gems:10,prizeName:'',endText:D.endText,s9:c});
 const C=CHAPTERS[CHAPTERS.length-1];const P=PZ(c);
 const on=P.dress||P.boy?(ISBOY?(P.boy||P.dress):(P.dress||P.boy)):null;if(on&&!P.pet)C.outfitName=on[1];
 if(ISBOY){C.letter=D.letter_b;C.boyLetter=1;try{DRAGON_SAY.add(voiceT(C.letter.replace(/<br>/g,'')))}catch(e){}}
 else{try{PRINCE_LETTERS.add(C.letter.replace(/<br>/g,''))}catch(e){}}});
const S9NEXT=`下一站：第${SZ.cn}季「${SZ.arcT}」！`;
const S9AD=`這是第${SZ.cn}季的冒險內容，請爸爸媽媽到家長專區看看喔！`;

/* ---------- 4a. 題型保險：T9 的題型還沒進來時，換成現有題型（出題那一刻才判斷） ---------- */
const FBK=new Set(Object.keys(DATA.FB||{}));
// 寫字：W9 的 ㄞㄟㄠㄡ、l～s 還沒進來（__WR.CH 沒有那個字）時，換成聽注音／小寫三層樓；R: 只留有資料的字
const wrHas=c=>{try{return !!(window.__WR&&__WR.CH&&__WR.CH[c])}catch(e){return false}};
const loHas=c=>{try{return !!(window.__LO7&&__LO7[c])&&typeof BUILD.low8==='function'}catch(e){return false}};
function fbWrite(code){const p=String(code).split(':');const t=p[0];if(t!=='write'&&t!=='R')return null;const L=String(p[1]||'').split('|').filter(Boolean);
 if(!L.length||L.every(wrHas))return null;const ok=L.filter(wrHas);if(t==='R'&&ok.length)return 'R:'+ok.join('|')+':3';
 const c=L[0];if(/^[ㄅ-ㄩ]$/.test(c))return typeof BUILD.zhuyin==='function'?'zhuyin:hear7:auto':null;
 const lo=L.filter(loHas);if(lo.length)return 'low8:'+lo.join('|');return typeof BUILD.letter==='function'?'letter:s7floor:a|b|c|d':null}
function fb9(code){const t=String(code||'').split(':')[0];if(t==='write'||t==='R'){try{if(inS9(S.ch)&&!S.pmode)return fbWrite(code)}catch(e){}return null}if(!FBK.has(t))return null;
 if(typeof BUILD[t]==='function')return null;
 let tag='';try{const c=S.ch+1;tag=(D9[c]&&D9[c].tag)||''}catch(e){}
 if(!tag){try{const m=String(code).match(/:(5[1-5])\b/);tag=m?D9[+m[1]].tag:D9[SZ.c0].tag}catch(e){tag=D9[SZ.c0].tag}}
 let f=String(DATA.FB[t]||'quiz:{tag}').replace('{tag}',tag);
 // 時鐘：第八季的 clock8 只收整點半點，可以就用它
 if(t==='clock9'){const m=String(code).match(/^clock9:(\d+):(\d+)/);if(m&&typeof BUILD.clock8==='function'&&(m[2]==='00'||m[2]==='30'))f=`clock8:${+m[1]}:${m[2]}`}
 const ft=f.split(':')[0];
 return typeof BUILD[ft]==='function'?f:'quiz:'+tag}
window.__s9fb=fb9;
{const _rq9=renderQ;renderQ=function(){try{if(Array.isArray(S.qs)){const cur=S.qs[S.q];const f=typeof cur==='string'?fb9(cur):null;if(f){console.log('s9: 題型還沒有，先用',cur,'→',f);S.qs[S.q]=f}}}catch(e){console.log('s9fb',e)}return _rq9.apply(this,arguments)}}

/* ---------- 5. 開場故事頁 ---------- */
const FRIEND9={'滴滴':'drop53','小水滴滴滴':'drop53','小水滴':'drop53','駱駝爺爺':'camel54','大樹爺爺':'tree55'};
try{if(window.__ST19SPK){Object.assign(__ST19SPK,FRIEND9);if(!__ST19SPK['嘀嘀'])__ST19SPK['嘀嘀']='didi51'}}catch(e){}
const pgBg9=(c,i,n,main)=>{try{if(!ART_ON||!window.BG51_OPEN)return main;if(i===0&&BG9[BG51_OPEN[c]])return BG51_OPEN[c];if(i>=n-1)return main;const L=(window.BG51_STORY||{})[c]||[];const k=L.length?L[(i-1)%L.length]:'';return BG9[k]?k:main}catch(e){return main}};
const SAYERS=(()=>{const s=new Set(['火花','嘀嘀',...Object.keys(FRIEND9)]);CH9.forEach(c=>{String(D9[c].story_b||'').replace(/([一-鿿]{1,4})說：/g,(_,n)=>{if(!/^[他她它]$/.test(n))s.add(n)})});return [...s].sort((a,b)=>b.length-a.length)})();
const SAYRE=new RegExp(`(?=(?:${SAYERS.join('|')})說：)`);
function talk9(t){if(!ISBOY||!/火花說：/.test(t))return [t];const seg=t.split(SAYRE).filter(Boolean);const o=[];
 seg.forEach(s=>{if(o.length)o.push({pause:200});o.push(s.startsWith('火花說：')?{zh:s.slice(4),who:'dragon'}:s)});return o}
const _story9=SCREENS.story;
SCREENS.story=function(){if(!inS9(S.ch))return _story9.apply(this,arguments);
 const c=S.ch+1,D=D9[c];const bg=k=>`<svg class="bg" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice">${sbg(k)}</svg>`;
 const ver=ISBOY?D.story_b:D.story_p;const T=D.story.slice();T.splice(D.storyAt,0,ver);const hp=D.helper0||'robot';
 const fireB=()=>{try{if(S.look.pet==='dragon')return myPet();return petSVG('dragon','','')}catch(e){return myPet()}};
 const P=T.map((t,k)=>({t,a:()=>k===D.storyAt?`${princess(S.look)}<span class="bob">${ISBOY?fireB():prince()}</span>`:k===T.length-1?`${myPet('class="small"')}${princess(S.look)}<span class="bob">${animal(hp)}</span>`:`${princess(S.look)}<span class="bob">${animal(hp)}</span>`}));
 let i=0;
 function render(){const p=P[i];
  screen.innerHTML=`<div class="story s4story s5story s6story s7story s8story s9story"><button class="skip" id="skip">跳過</button><div class="scard">
   <div class="scene">${bg(pgBg9(c,i,P.length,D.bg))}<div class="actors">${p.a()}</div></div><p class="stext">${p.t}</p>
   <div class="sdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
   <button class="btn" id="next">${i<P.length-1?'下一頁':'去換裝'}</button></div></div>`;
  say(talk9(p.t));
  $('#next').onclick=()=>{if(i<P.length-1){i++;sfx('pop');render()}else go('guide')};
  $('#skip').onclick=()=>go('guide')}
 render()};

/* ---------- 6. 每一關先從那一關主題的題目抽；還沒玩到第九季的，一般問答不抽第九季的題目 ---------- */
{const _qz9=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{const c=S.ch+1;const D=inS9(S.ch)?D9[c]:null;
   if(D&&fcat===D.tag&&S.qs&&S.qs.__lv!==undefined&&D.lv&&D.lv[S.level]&&D.lv[S.level].length&&!S.pmode){
    const base=D.lv[S.level].map(k=>k+Q9_0).filter(k=>QUIZ[k]&&QUIZ[k][0]===D.tag);
    const seen=S.qs.__u9||(S.qs.__u9=[]);let i;const F=(D.first||{})[String(S.level)];
    if(S.qs.indexOf('quiz:'+D.tag)===S.q&&F!=null&&!seen.length)i=F+Q9_0;
    else{let pool=base.filter(x=>!S.usedQ.includes(x)&&!seen.includes(x));
     if(!pool.length){S.usedQ=S.usedQ.filter(x=>!base.includes(x));pool=base.filter(x=>!seen.includes(x))}
     if(!pool.length){const all=QUIZ.map((q,k)=>k).filter(k=>QUIZ[k][0]===D.tag&&!seen.includes(k));pool=all.length?all:base}
     i=pick(pool)}
    if(i!=null&&QUIZ[i]){seen.push(i);
     const keep=S.usedQ.filter(x=>x!==i);S.usedQ=keep.concat(QUIZ.map((q,k)=>k).filter(k=>k!==i&&QUIZ[k][0]===D.tag&&!keep.includes(k)));
     try{return _qz9.apply(this,arguments)}finally{S.usedQ=keep.concat([i])}}}}catch(e){console.log('q51lv',e)}
  return _qz9.apply(this,arguments)}}
const appOk=i=>{try{return typeof window.__appOpen==='function'?!!window.__appOpen(i):true}catch(e){return false}};
const s9Open=i=>{try{return appOk(i)&&(IS_APPX()||(typeof s3Ok==='function'?!!s3Ok():!!V2.s3pw))}catch(e){return false}};
const s9QOk=()=>{try{if(inS9(S.ch)&&!S.pmode)return true;if(IS_APPX())return s9Open(CI0)&&S.chDone>=CI0;return S.chDone>=CI0}catch(e){return false}};
window.__s9QOk=s9QOk;window.__s9Open=s9Open;
{const _qz9g=BUILD.quiz;BUILD.quiz=function(play,sp,fcat){
  try{if(!fcat&&!s9QOk()&&Array.isArray(S.usedQ)&&Q9.length){const SS=new Set();for(let k=Q9_0;k<Q9_0+Q9.length;k++)SS.add(k);
    let keep=S.usedQ.filter(x=>!SS.has(x));
    if(!QUIZ.some((q,k)=>!SS.has(k)&&!keep.includes(k)))keep=[];
    S.usedQ=keep.concat([...SS]);
    try{return _qz9g.apply(this,arguments)}finally{const add=S.usedQ.filter(x=>!SS.has(x)&&!keep.includes(x));S.usedQ=keep.concat(add)}}}catch(e){console.log('q51gen',e)}
  return _qz9g.apply(this,arguments)}}

/* ---------- 9. 破關小劇場（第 51～54 章各一句；第 55 章用季完結大結局） ---------- */
try{const A=k=>()=>animal(k),I=e=>()=>art(e);const TH=window.TH93;
 const isAN=k=>{try{return !!k&&Object.prototype.hasOwnProperty.call(AN,k)}catch(e){return false}};
 const OBK={'i:globe8':'i:s51globe','🌊':'i:s51sea','⛰️':'i:s51mount','🏜️':'i:s51desert'};
 if(TH&&TH.T93){CH9.slice(0,4).forEach((c,k)=>{const D=D9[c];if(!D.theater)return;const h=D.helper0||'robot';const X=(DATA.TH||{})[c];
  TH.T93[c-1]=X?{line:D.theater,o:X.o||'50% 60%',tint:X.tint||'day',deco:(X.deco||[]).map(([k2,an,x,y,sz])=>[isAN(k2)?A(k2):I(icOr(OBK[k2],k2)),an,x,y,sz])}:{line:D.theater,o:'50% 60%',tint:'day',deco:[[A(h),'bob',84,56,14],[I(SZ.icons[k]),'pop',16,16,8]]}});
 TH.BIG[CIL]='chend'}}catch(e){console.log('th51',e)}

/* ---------- 10. 第五十章大結局：接到第九季 ---------- */
{const _ce50=SCREENS.chend;SCREENS.chend=function(){const r=_ce50.apply(this,arguments);
 try{if(S.ch===CI0-1&&$(SZ.prevFin)&&CHAPTERS[CI0]){const ln=$(`${SZ.prevFin} ${SZ.prevP}`);
   if(appOk(CI0)){if(ln)ln.textContent=S9NEXT;const eb=$(`${SZ.prevFin} .endbtns`);
    if(eb&&!$('#nextch9')){const b=document.createElement('button');b.className='btn';b.id='nextch9';b.textContent=`前往第${SZ.cn}季`;eb.insertBefore(b,eb.firstChild);
     const gc=$('#gcert');if(gc)gc.className='btn2';
     b.onclick=()=>{clearEnd();hush();setCh(CI0);if(S.prog>=NL)S.prog=0;S.walkFrom=null;save();go(S.prog===0?'story':'guide')}}}
   else if(ln)ln.textContent=S9AD}}catch(e){console.log('fin8to9',e)}
 return r}}
// 第八季大結局最後念的那一句（「…下一段冒險，敬請期待！」）：第九季打開了就改成「下一站」
{const E8=(()=>{try{return window.__s8.D8[SZ.c0-1].endText}catch(e){return ''}})();const E8N='謝謝你當了這麼棒的安全小隊員！下一站：第九季「星光地球探險」！';
 if(E8){const _say8e=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.includes(E8)&&appOk(CI0)&&S.ch===CI0-1)parts=parts.map(p=>p===E8?E8N:p)}catch(e){}return _say8e.call(this,parts,opt)}}}

/* ---------- 11. 章末禮物（第 51～54 章；第 55 章的信和禮物之後接季完結） ---------- */
{const _rw9=REWARD.chapter;REWARD.chapter=function(card,finish){if(!inS9(S.ch))return _rw9.apply(this,arguments);
 const c=S.ch+1,C=CHAPTERS[S.ch],ids=GIFT[c]||[];
 card.innerHTML=`<div class="scroll">${C.letter}<span class="sign">—— 王子</span>${sealSVG()}</div><button class="btn" id="next">看看禮物</button>`;
 say([{zh:C.letter.replace(/<br>/g,''),who:'prince'}]);
 $('#next',card).onclick=()=>{ids.forEach(id=>{if(!owns(id))S.owned.push(id)});S.newPrize=ids.slice();
  ids.forEach(id=>{const it=ITEM[id];if(!it)return;if(it.slot==='dress')S.look.dress=id;if(it.slot==='prop')S.look.prop=id;if(it.slot==='petacc')S.look.petacc=id});
  const n=C.gems||10;S.wallet+=n;save();try{renderBar()}catch(e){}
  const room=ROOM9.filter(r=>r[3]===c);
  const nl=ids.map(NAME9).filter(Boolean).concat(room.map(r=>r[2]));const names=nl.length>1?nl.slice(0,-1).join('、')+'和'+nl[nl.length-1]:(nl[0]||'');const it0=ITEM[ids[0]]||{};
  const roomPic=room.length?`<span class="s9rmc">${(()=>{try{if(typeof A9.roomThumb==='function')return A9.roomThumb(room[0][1])}catch(e){}return phRoom(room[0][1])})()}</span>`:'';
  const pic=it0.slot==='pet'?`<span class="bob">${petSVG(ids[0],'')}</span>${princess(S.look)}`:roomPic?`${princess(S.look)}${roomPic}`:`${princess(S.look)}<span class="bob">${myPet('class="small"')}</span>`;
  card.innerHTML=`<div class="petshow">${pic}</div><h2>${names?`得到${names}！`:'好棒！'}</h2><p class="small">還有 ${n} 顆寶石！</p><button class="btn" id="cont">太棒了！</button>`;
  sfx('gem');confetti();say([names?`得到${names}了！`:'好棒！',{pause:200},'還有十顆寶石！']);$('#cont',card).onclick=finish}}}
const NEWPET='你得到新的衣服和寵物了！點「換裝間」，可以換上新衣服喔！';
function s9CatchUp(){let ch=false;CH9.forEach(c=>{if(S.chDone>=c)(GIFT[c]||[]).forEach(id=>{if(!owns(id)){S.owned.push(id);ch=true}})});if(ch)save()}
window.__s9CatchUp=s9CatchUp;
{const _say9=say;say=function(parts,opt){try{if(Array.isArray(parts)&&inS9(S.ch)&&parts.includes(NEWPET)){const g=D9[S.ch+1].gift;const k=parts.indexOf(NEWPET);parts=parts.slice(0,k).concat(g?[g]:[],parts.slice(k+1));if(!parts.length)return Promise.resolve()}}catch(e){}return _say9.call(this,parts,opt)}}

/* ---------- 12. 第九季完結：頒獎典禮＋獎狀「星光地球探險家」 ---------- */
const CERT9K=()=>SZ.certKey+(window.HERO||'princess');window.CERT9K=CERT9K;
const cert9Date=()=>{const c=V2[CERT9K()];if(!c||!c.d)return '';const [y,m,d]=c.d.split('-');return `${y} 年 ${+m} 月 ${+d} 日`};
const cert9Give=()=>{if(V2[CERT9K()])return false;const n=new Date();V2[CERT9K()]={d:`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`};save2();return true};
const FIN9_END=D9[SZ.c0+4].endText;
const S9BADGE=(a='')=>{try{if(typeof A9.BADGE==='function')return A9.BADGE(a)}catch(e){}return PH_BADGE(a)};window.S9BADGE=S9BADGE;
function certHTML9(o){try{if(typeof A9.certHTML==='function')return A9.certHTML(o)}catch(e){console.log('cert51',e)}const nm=(o.name||'').trim();const F=FIN9;
 return `<div class="card certcard cert3 cert9 cert9ph" role="dialog" aria-label="${esc9(F.cert_title)}獎狀"><div class="certin"><div class="certrib">獎　狀</div>
  <div class="certtt">${esc9(F.cert_title)}</div><div class="certto">頒給：<b>${nm?esc9(nm):esc9(F.cert_to)}</b></div>
  <div class="certbody">${(F.cert_body||[]).map(s=>s==='<br>'?'<br>':`<span>${esc9(s)}</span>`).join('')}</div>
  <div class="certart"><span>${o.hero}</span><span class="c3badge">${S9BADGE()}</span><span class="u">${o.pet}</span></div>
  <div class="certfoot"><div><div class="certsig">${esc9(F.cert_sign)}</div><div class="certdt">${o.date||''}</div></div><span class="c3mini">${S9BADGE()}</span></div></div>
  <button class="btn" id="certok">好棒！</button></div>`}
function cert9Show(after){const old=$('.certov');if(old)old.remove();
 const ov=overlay(screen,certHTML9({name:S.name||'',hero:princess(S.look),pet:myPet(),date:cert9Date()}));ov.classList.add('certov');
 const ok=$('#certok',ov);if(ok)ok.onclick=()=>{hush();ov.remove();if(after)after()};
 say([FIN9.c1,{pause:200},FIN9.c2,{pause:200},FIN9.c3]);return ov}
window.cert9Show=cert9Show;
const capOK=n=>{try{if(IS_APPX()&&typeof window.__bkCap==='function')return __bkCap()>=n;return true}catch(e){return false}};
const cert9Visible=()=>{try{return !!V2[CERT9K()]&&capOK(SZ.c0+4)}catch(e){return false}};
window.__cert9Visible=cert9Visible;
{const _cp8=certPick;certPick=function(){if(!cert9Visible())return _cp8.apply(this,arguments);
 const K=f=>{try{const k=typeof f==='function'?f():null;return !!(k&&V2[k])}catch(e){return false}};
 const vis=f=>{try{return typeof f==='function'&&!!f()}catch(e){return false}};
 const T7=(window.S7FIN&&window.S7FIN.cert_title)||'城市小旅行家',T8=(window.S8FIN&&window.S8FIN.cert_title)||'星光安全小隊員';
 const L=[[K(typeof CERTK==='function'?CERTK:null),'2','星光小勇士','第二季'],[K(typeof CERT3K==='function'?CERT3K:null),'3','星光小幫手','第三季'],
  [K(window.CERT4K),'4','星光太空探險隊','第四季'],[K(window.CERT5K)&&capOK(35),'5','星光小管家','第五季'],[K(window.CERT6K)&&capOK(40),'6','大自然小守護者','第六季'],
  [vis(window.__cert7Visible),'7',T7,'第七季'],[vis(window.__cert8Visible),'8',T8,'第八季'],[true,'9',FIN9.cert_title,`第${SZ.cn}季`]].filter(x=>x[0]);
 const open=s=>s==='9'?cert9Show():s==='8'?window.cert8Show():s==='7'?window.cert7Show():s==='6'?cert6Show():s==='5'?cert5Show():s==='4'?cert4Show():s==='3'?cert3Show():certShow();
 if(L.length<=1){hush();return open('9')}
 const seal=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="#E8505A"/><circle cx="50" cy="50" r="36" fill="none" stroke="#FFE7B0" stroke-width="3" stroke-dasharray="4 4"/><path d="${certStarD(50,50,22,10)}" fill="#FFE27A"/></svg>`;
 const bd=f=>{try{return f()||seal}catch(e){return seal}};
 const ic={'2':seal,'3':bd(()=>S25BADGE()),'4':bd(()=>S4BADGE()),'5':bd(()=>S5BADGE()),'6':bd(()=>window.S6BADGE()),'7':bd(()=>window.S7BADGE()),'8':bd(()=>window.S8BADGE()),'9':S9BADGE()};
 const n=L.length;
 const ov=overlay(screen,`<div class="card certpick${n>2?' cp3':''}${n>3?' cp4':''}${n>4?' cp5':''}${n>5?' cp6':''}${n>6?' cp7':''}${n>7?' cp8':''}"><h2>想看哪一張？</h2><div class="cprow">
  ${L.map(([,s,t,nn])=>`<button class="cpbtn" data-s="${s}"><span class="cpic">${ic[s]}</span><b>${esc9(t)}</b><small>${nn}</small></button>`).join('')}</div>
  <button class="btn2" id="cpno">關閉</button></div>`);
 say(['你想看哪一張？']);
 $$('.cpbtn',ov).forEach(b=>b.onclick=()=>{sfx('pop');hush();ov.remove();open(b.dataset.s)});
 $('#cpno',ov).onclick=()=>{hush();ov.remove();sfx('pop')}}}
{const _w9=SCREENS.world;SCREENS.world=function(){const r=_w9.apply(this,arguments);try{if(cert9Visible()){let b=$('#wcert');
 if(!b){const sp=$('.whead .phsp');if(sp){b=document.createElement('button');b.className='btn2 small';b.id='wcert';b.textContent='🏅 獎狀';sp.replaceWith(b)}}
 if(b)b.onclick=()=>{sfx('pop');certPick()}}}catch(e){console.log('cert9',e)}return r}}
let fin9Tok=0,fin9Cert=0;
function grandFinale9(){clearEnd();const tok=++fin9Tok;const live=()=>tok===fin9Tok&&S.screen==='chend';
 const calm=RM()||!!S.lite;const first=cert9Give();fin9Cert=0;
 screen.innerHTML=`<div class="ending grand fin4 fin9"><svg class="fin9bg" aria-hidden="true"></svg>
  <div class="gparade">${(FIN9.f||[]).map(([k],j)=>`<span class="gfr" data-k="${k}" style="animation-delay:${(1.2+j*.22).toFixed(2)}s">${animal(k)}</span>`).join('')}</div>
  <div class="trio"><div class="walkin">${princess(S.look)}</div><div class="fromdoor">${prince()}</div><div class="walkin u" style="animation-delay:.3s">${myPet()}</div></div>
  <h2 class="endh">${esc9(FIN9.h)}</h2><p class="endp">${esc9(FIN9.p)}</p>
  <div class="endbtns"><button class="btn" id="gcert">看獎狀</button><button class="btn2" id="again">再玩一次</button><button class="btn2" id="endworld">大地圖</button><button class="btn2" id="home">回首頁</button></div>
  <p class="s9">${esc9(FIN9.next||FIN9_END)}</p></div>`;
 fin9Bg();
 const T=(ms,f)=>endTimers.push(setTimeout(f,calm?0:ms));
 if(!calm){for(let k=0;k<10;k++)T(1800+k*900,()=>{if(!live()||fin9Cert)return;burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.06+Math.random()*.28),46);if(k%3===0)sfx('gem')});
  T(3000,()=>{if(live()&&!fin9Cert)confetti()});T(3400,()=>$$('.fin9 .trio > div,.fin9 .gfr').forEach(d=>{const s=d.firstElementChild||d;s.classList.add('jig')}))}
 const cert=()=>{if(!live())return;fin9Cert=1;clearEnd();hush();cert9Show(()=>{if(live())say([FIN9_END])})};
 $('#gcert').onclick=cert;
 $('#again').onclick=()=>{fin9Tok++;clearEnd();hush();S.prog=0;S.walkFrom=null;save();go('guide')};
 $('#endworld').onclick=()=>{fin9Tok++;clearEnd();hush();go('world')};
 $('#home').onclick=()=>{fin9Tok++;clearEnd();hush();go('title')};
 (async()=>{const sw=a=>Promise.all([say(a),wait(calm?300:1800)]);const stop=()=>!live()||fin9Cert;
  const talk=async(sel,a)=>{const el=$(sel);if(el){el.classList.add('gtalk');if(!calm)burstEl(el,14)}await sw(a);if(el)el.classList.remove('gtalk')};
  await sw([FIN9.h,{pause:200},FIN9.p]);if(stop())return;
  for(const [k,t] of (FIN9.f||[])){if(stop())return;await talk(`.fin9 .gfr[data-k="${k}"]`,[t])}
  if(stop())return;await talk('.fin9 .fromdoor',[ISBOY?{zh:FIN9.dr,who:'dragon'}:{zh:FIN9.pr,who:'prince'}]);
  if(stop())return;if(!first){await sw([FIN9_END]);return}
  if($('.certov'))return;cert()})()}
window.grandFinale9=grandFinale9;
function fin9Bg(){const fe=$('.fin9'),g=fe&&$('.fin9bg',fe);if(!g)return;const r=fe.getBoundingClientRect();if(!r.width||!r.height)return;
 let W=Math.round(500*r.width/r.height),H=500;if(r.height>r.width){W=400;H=Math.round(400*r.height/r.width)}const key=W+'x'+H;if(g.dataset.k===key)return;
 g.dataset.k=key;g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.setAttribute('preserveAspectRatio','xMidYMax slice');
 try{const k=D9[SZ.c0+4].bg;const f=(window.BG51_FIN&&BG9[BG51_FIN])||BG9[k]||CHBG[k];g.innerHTML=f?f(W,H):''}catch(e){}}
{let t9=0;addEventListener('resize',()=>{clearTimeout(t9);t9=setTimeout(()=>{try{if($('.fin9'))fin9Bg()}catch(e){}},150)})}
{const _ce9=SCREENS.chend;SCREENS.chend=function(){if(S.ch===CIL)return grandFinale9();return _ce9.apply(this,arguments)}}

/* ---------- 13. 自由練習 ---------- */
DATA.PT.forEach(([k,n,e,h,bg,qs])=>PTOPICS.push([k,n,e,h,bg,qs.slice()]));
const PT9=Object.fromEntries(DATA.PT.map(x=>[x[0],x[6]]));
const CLS9=t=>['pin9','pin8','tone8','zhuyin'].includes(t)?'zy':['low8','case8','letter'].includes(t)?'en':['month9','tall9','temp9','chart9','clock9','count','measure','shape','clock','add','sub','compare'].includes(t)?'ma':'li';
try{if(window.__PCHN)Object.assign(__PCHN,PT9);const CT=window.__PCATS;if(CT){DATA.PT.forEach(([k,,,,,qs])=>{const t=String(qs[0]||'').split(':')[0];const id=CLS9(t);const c=CT.find(x=>x.id===id);if(c&&!c.ks.includes(k))c.ks.push(k)})}}catch(e){console.log('pcat9',e)}
{const _pp9=SCREENS.practice;SCREENS.practice=function(){const r=_pp9.apply(this,arguments);try{Object.entries(PT9).forEach(([k,c])=>{const i=c-1;
  const ok=s9Open(i)&&S.chDone>i;
  if(!ok){const b=document.querySelector(`.tcard[data-k="${k}"]`);if(b)b.remove()}})}catch(e){console.log('pt9',e)}return r}}

/* ---------- 14. 圖鑑：第九季的朋友；寶物「地球探險家徽章」一排 ---------- */
try{DATA.DEX.forEach(d=>{if(!DEX.some(x=>x[0]===d[0]))DEX.push(d)})}catch(e){}
const BADGE_ROW=FIN9.badge_row||'地球探險家徽章';
{const _dx9=SCREENS.dex;SCREENS.dex=function(tab){const r=_dx9.apply(this,arguments);try{if((tab||'ani')!=='tre')return r;const body=$('#dbody');if(!body||$('.trow.s9b',body))return r;
  const B=CH9.map(c=>({c:c-1,ok:S.chDone>c-1&&s9Open(c-1)}));if(!B.some(x=>x.ok)&&S.chDone<CI0)return r;
  const mini=k=>{try{if(typeof A9.MINI==='function')return A9.MINI(k)}catch(e){}return PH_MINI(k)};
  const row=document.createElement('div');row.className='trow s9b';row.innerHTML=`<h3>${art(icOr(SZ.ic,SZ.icFB))}${BADGE_ROW}</h3><div class="titems">${B.map((x,k)=>`<button class="titem${x.ok?'':' unk'}" data-c="${x.c}"><span class="tpic">${x.ok?`<span class="s9mini">${mini(k)}</span>`:WICON.stamp}</span><small>${x.ok?wName(x.c):'？'}</small></button>`).join('')}</div>`;
  body.appendChild(row);
  $$('.titem',row).forEach(b=>b.onclick=()=>{const c=+b.dataset.c;if(b.classList.contains('unk')){say([FIN9.badge_no||'這個徽章還沒拿到喔！']);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');return}
   b.classList.remove('jig');void b.offsetWidth;b.classList.add('jig');sfx('gem');burstEl(b,16);say([(FIN9.badge||[])[c-CI0]||`這是${wName(c)}的${BADGE_ROW}！`])})}catch(e){console.log('dex9',e)}return r}}

/* ---------- 15. 網頁版密碼標題；App：stage11「第五十一～五十五章」（完整版 full＝STAGES 全部的段，m9_pay290） ---------- */
{let want=-1;const _sh9=show;show=function(name,arg){try{want=S.ch;if(name==='title'||name==='chend')s9CatchUp()}catch(e){}return _sh9.apply(this,arguments)};
 const _g9=s3Gate;s3Gate=function(then){const r=_g9.apply(this,arguments);try{if(want>=CI0){const h=$('.s3gate h2');if(h)h.textContent=`第${SZ.cn}季搶先玩`}}catch(e){}return r};window.__s3Gate=s3Gate}
try{if(typeof STAGES!=='undefined'&&!STAGES.some(s=>s[0]===SZ.stage))STAGES.push([SZ.stage,SZ.stageName,CI0,CI0+5])}catch(e){console.log(SZ.stage,e)}
const SEG9=Object.assign({id:SZ.stage,r:SZ.stageName,arc:`第${SZ.cn}季・${SZ.arcT}`,from:SZ.c0,learn:[],extra:'',park:[]},DATA.SEG||{});
window.__S9SEG=SEG9;
{const _ih9=window.__iapShopHook;window.__iapShopHook=function(ov,price){const r=_ih9?_ih9.apply(this,arguments):undefined;try{const d=$('.f3intro',ov);if(!d||$('.f3seg[data-seg="s9"]',d))return r;
  let own=false;try{own=!!stageOpen(SZ.stage)}catch(e){}const g=SEG9;
  const items=ITEMS.filter(x=>x.chapter>=SZ.c0&&x.chapter<=SZ.c0+4&&['pet','dress','prop'].includes(x.slot));
  const sec=document.createElement('section');sec.className='f3seg'+(own?' own':'');sec.dataset.seg='s9';
  sec.innerHTML=`<div class="f3sh"><div><small>${g.r}</small><b>${g.arc}</b></div>${own?'<span class="f3tag">已解鎖 ✓</span>':''}</div>
   <div class="f3scs">${[0,1,2,3,4].map(i=>{const C=CHAPTERS[g.from-1+i];let bg='';try{bg=sbg(C.bg)}catch(e){}return `<figure class="f3sc" data-c="${g.from+i}"><span class="f3sv"><svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg></span><figcaption>${esc9(C.name)}</figcaption></figure>`}).join('')}</div>
   <div class="f3sub">學什麼</div><ul class="f3ul">${g.learn.map(t=>`<li>${esc9(t)}</li>`).join('')}</ul>
   <div class="f3sub">新的寵物、衣服和道具</div><div class="f3its">${items.map(it=>`<figure class="f3it"><span class="f3iv">${(()=>{try{return still(it.slot==='pet'?petSVG(it.id,''):princess({...S.look,[it.slot]:it.id},'',VB[it.slot]))}catch(e){return ''}})()}</span><figcaption>${esc9(it.name)}</figcaption></figure>`).join('')}</div>
   ${g.park&&g.park.length?`<div class="f3sub">遊樂園新遊戲</div><div class="f3pks">${g.park.map(([e,n,fb])=>`<span class="f3pk"><span class="pic">${art(hasIA(e)?e:fb)}</span>${esc9(n)}</span>`).join('')}</div>`:''}<p class="f3ex">${esc9(g.extra)}</p>`;
  const s8=$('.f3seg[data-seg="s8"]',d);const how=$('.f3how',d);if(s8&&s8.nextSibling)d.insertBefore(sec,s8.nextSibling);else if(how)d.insertBefore(sec,how);else d.appendChild(sec);
  }catch(e){console.log('intro9',e)}return r}}
// App：還沒打開的第五十一～五十五章，「完成第五十一章…」這類字樣不顯示
if(IS_APPX()){try{const CN9={};CH9.forEach(c=>{CN9[chCN(c)]=c});const RE9=new RegExp(`第(${Object.keys(CN9).join('|')})章`);
 const lockT=t=>{const m=String(t).match(RE9);return !!(m&&!appOk(CN9[m[1]]-1))};
 const sweep=()=>{try{$$('.opt[data-id]').forEach(b=>{if(b.style.display==='none')return;const it=ITEM[b.dataset.id];if(it&&it.chapter>=SZ.c0&&!appOk(it.chapter-1)&&!owns(it.id))b.style.display='none'});
  $$('button,[role="button"],.pbtn,.rmitem,.citem,li').forEach(b=>{if(b.style.display==='none'||b.classList.contains('wnode')||b.closest('.overlay .card.left')||b.classList.contains('pcard')||b.classList.contains('gzci'))return;const t=b.textContent||'';if(t.length<80&&lockT(t))b.style.display='none'})}catch(e){}};
 let sw9=0;new MutationObserver(()=>{if(sw9)return;sw9=requestAnimationFrame(()=>{sw9=0;sweep()})}).observe(document.body,{childList:true,subtree:true});
 const RE9S=new RegExp(`完成第(${Object.keys(CN9).join('|')})章`);
 const _sl9=say;say=function(parts,opt){try{if(Array.isArray(parts)&&parts.some(p=>typeof p==='string'&&RE9S.test(p)&&lockT(p)))return Promise.resolve()}catch(e){}return _sl9.call(this,parts,opt)}}catch(e){console.log('applock9',e)}}

/* ---------- 16. 家長說明的字數；給爸爸媽媽（S9PARENT，完成第五十五章以後家長專區多一列） ---------- */
{const _pp9b=parentPanel;parentPanel=function(){const r=_pp9b.apply(this,arguments);try{if(window.__WR9&&__WR9.ready){const ov=$$('.overlay').pop();if(ov)$$('p.small',ov).forEach(p=>{p.textContent=p.textContent.replace('ㄚㄛㄜㄝ、A～Z、a～k','ㄚㄛㄜㄝ、ㄞㄟㄠㄡ、A～Z、a～s')})}}catch(e){}return r}}
if(DATA.PARENT&&typeof homeHub==='function'){const PA=DATA.PARENT;const _hb9=homeHub;homeHub=function(){const r=_hb9.apply(this,arguments);try{if(!V2[CERT9K()])return r;const ov=$$('.overlay').pop();const card=ov&&$('.card.hub',ov);if(!card||$('.hrow[data-k="s9parent"]',card))return r;
  const b=document.createElement('button');b.className='hrow';b.dataset.k='s9parent';b.innerHTML=`<span class="hic">${art('📮')}</span><span class="htx"><b>${esc9(PA.t)}</b><small>這一季學了什麼、在家可以一起做</small></span><i>›</i>`;
  const ref=$('.hrow[data-k="s8parent"]',card)||$('.hrow[data-k="s7parent"]',card)||$('.hrow[data-k="guide"]',card)||$('.hrow',card);ref?ref.after(b):card.appendChild(b);
  b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();const o2=overlay(screen,`<div class="card left s9pa"><h2>${esc9(PA.t)}</h2>${(PA.p||[]).map(t=>`<p>${esc9(t)}</p>`).join('')}${PA.note?`<p class="small">${esc9(PA.note)}</p>`:''}<button class="btn" id="s9pax">回家長專區</button></div>`);$('#s9pax',o2).onclick=()=>{o2.remove();homeHub()}}}catch(e){console.log('parent9',e)}return r}}
// 遊樂園接口：購買項目代號、季號；火箭飛行聽注音加進第九季學過的韻母
window.__S9STAGE=SZ.stage;window.__S9C0=SZ.c0;
{const _r29=window.__r26extra;window.__r26extra=kind=>{const o=typeof _r29==='function'?_r29(kind):[];try{if(kind==='zy')CH9.forEach(c=>{if(S.chDone>c-1)String(D9[c].learn||'').split('').forEach(x=>{if(/^[ㄅ-ㄩ]$/.test(x))o.push(x)})})}catch(e){}return o}}

/* ---------- 17. 樣式（淡入、移動、亮光；沒有放大縮小） ---------- */
const st=document.createElement('style');st.textContent=`
.fin9{background:#1A3A5A}
.fin9 .fin9bg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
.fin9 .gfr.gtalk,.fin9 .fromdoor.gtalk{transform:translateY(-8px);filter:drop-shadow(0 0 10px rgba(255,230,140,.95));transition:transform .3s}
.fin9 .gparade{order:1}.fin9 .trio{order:2}.fin9 .endh{order:3}.fin9 .endp{order:4}.fin9 .endbtns{order:5}.fin9 .s9{order:6}
.cert9ph .certin{background:linear-gradient(180deg,#F4FBFF,#DDF0FF)}.cert9ph .certrib{background:linear-gradient(90deg,#3A9A7A,#5AAEE8)}.cert9ph .certtt{color:#1A4A7A;text-shadow:0 2px 0 #D8ECFF}.cert9ph .c3badge svg{height:100%;width:auto}
.certpick.cp8 .cprow{display:grid;grid-template-columns:repeat(4,auto);justify-content:center;gap:10px}
.s9pa p{margin:6px 0;line-height:1.6}.s9pa{max-width:560px}
.s9tn{display:flex;align-items:center;justify-content:center;width:100%;height:100%}.s9tn svg{width:100%;height:100%;display:block}.s9tn.s9sm{width:44px;height:44px;margin-right:6px;flex:0 0 auto}
.petshow .s9rmc{display:inline-block;width:clamp(80px,22vmin,150px);height:clamp(80px,22vmin,150px)}.petshow .s9rmc svg{width:100%;height:100%}
.s9b .s9mini{display:block;width:100%;height:100%}.s9b .s9mini svg{width:100%;height:100%;display:block;filter:drop-shadow(0 2px 3px rgba(20,10,60,.35))}
.s9rm .s9spin{animation:s9spin 9s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes s9spin{0%{transform:translateX(-4px);opacity:.85}50%{transform:translateX(4px);opacity:1}100%{transform:translateX(-4px);opacity:.85}}
@media (prefers-reduced-motion:reduce){.fin9 .gfr.gtalk{transition:none}.s9rm .s9spin{animation:none}}
body.lite .s9rm .s9spin{animation:none}`;document.head.appendChild(st);

/* ---------- 18. 重新打開時回到第五十一～五十五章 ---------- */
try{const c=window.__svCh41;
 if(typeof c==='number'&&c>=CI0&&c<CHAPTERS.length&&c!==S.ch&&c<=Math.max(S.chDone||0,0)&&s9Open(c)
  &&(typeof window.__chOpen!=='function'||window.__chOpen(c))){setCh(c);try{save()}catch(e){}}}catch(e){console.log('ch51restore',e)}
try{if(S.screen==='title'&&!document.querySelector('.overlay'))setTimeout(()=>{try{if(S.screen==='title'&&!document.querySelector('.overlay'))show('title')}catch(e){}},0)}catch(e){}
window.__s9={SZ,CI0,CIL,CH9,D9,Q9_0,GIFT,ROOM9,grandFinale9,cert9Show,inS9,fb9,art:window.__s9art,DATA,PH:{pet:PH_PET,badge:PH_BADGE,mini:PH_MINI,room:PH_ROOM}};
}catch(e){console.log('m8tc',e);window.__s9err=String(e&&e.stack||e)}
}).toString()+')()')})();
