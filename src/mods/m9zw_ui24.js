/* ================= 2.4 手機直放重排、字幕框統一（m9zw_ui24.js）—— 2026-11-28 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 說明：dev/ui24.md（給別的代理看：新畫面要加什麼 class）。測試：qa/v24/ui24/（tour.js 截圖＋自動檢查、qtypes.js 題型總覽）。
 * 1. 手機直放（iPhone 390×844、SE 375×667）重排：首頁、大地圖、章節地圖、闖關（題目框、答案卡、主角）、過關卡、遊樂園大門和四區、
 *    換裝間、房間、寵物小屋、故事屋、自由練習。用滿直的空間、可點至少 44pt、最小字 14px、不擋住、不超出畫面。
 *    規則全部包在 @media (orientation:portrait) and (max-width:520px) 裡：iPad（橫、直）、手機橫放 844×390 一律不動。
 * 2. 字幕框統一成兩種：「題目框」（闖關題目、小遊戲的提問）、「對話泡泡」（故事、角色說話）；喇叭一律在框內右邊。
 *    只改顏色、邊框、圓角、字，不改位置大小（不會把小遊戲的場景擠壞）。
 * 3. 不用 transform:scale 縮整個畫面；角色不做放大縮小動畫；沒有新台詞、不用裝置語音。
 * 給新畫面用的 class：u24col、u24grow、u24stack、u24scene、u24ans、u24ans1、u24tools、u24q、u24t、u24spk（見 dev/ui24.md）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(window.__u24off)return;  // 測試用：改前／改後對照（只有測試程式會設）
const PP=()=>{try{return innerWidth<=520&&innerHeight>innerWidth}catch(e){return false}};
/* ---------- body.u24p：手機直放（給 JS 判斷用；CSS 用同一個媒體查詢） ---------- */
function mark(){try{const on=PP();if(document.body.classList.contains('u24p')!==on)document.body.classList.toggle('u24p',on)}catch(e){}}
addEventListener('resize',()=>{mark();setTimeout(mark,250)});addEventListener('orientationchange',()=>setTimeout(mark,300));mark();
/* ---------- 答案卡：字很長的（句子）改成一張一行 ---------- */
const nrm=t=>String(t||'').replace(/\s+/g,'');
function ansFix(root){try{root=root||document;
 root.querySelectorAll('.stage .play .quiz,.stage .play .u24ans').forEach(q=>{const cards=[...q.children].filter(c=>c.tagName==='BUTTON'||c.classList.contains('qcard'));if(!cards.length)return;
  let mx=0;cards.forEach(c=>{const l=c.querySelector('.lbl');const t=nrm(l?l.textContent:'');if(t.length>mx)mx=t.length});
  const long=mx>=7;if(q.classList.contains('u24long')!==long)q.classList.toggle('u24long',long);
  const n=cards.length;q.dataset.u24n=String(n)})}catch(e){console.log('u24 ans',e)}}
if(typeof renderQ==='function'){const _rq=renderQ;renderQ=function(){const r=_rq.apply(this,arguments);try{ansFix();requestAnimationFrame(()=>ansFix())}catch(e){}return r}}
/* ---------- 喇叭 .u24spk：沒有自己的 onclick 時，重念這個畫面最近一次 say() 的那句（不用裝置語音） ---------- */
const SH=[];
if(typeof say==='function'){const _s=say;say=function(parts,opt){try{if(parts!=null&&!(opt&&opt.__u24)){const a=(Array.isArray(parts)?parts:[parts]).filter(x=>x!=null&&x!=='');if(a.length){SH.push({scr:S.screen,parts:a,opt});if(SH.length>12)SH.shift()}}}catch(e){}return _s.apply(this,arguments)}}
function replay24(){try{const m=SH.filter(h=>h.scr===S.screen);const h=m[m.length-1];if(!h)return;try{hush()}catch(e){}say(h.parts,Object.assign({},h.opt||{},{__u24:1}))}catch(e){console.log('u24 replay',e)}}
window.__u24={replay:replay24};
document.addEventListener('click',e=>{try{const b=e.target&&e.target.closest&&e.target.closest('.u24spk');if(!b||b.onclick||b.dataset.own)return;e.preventDefault();e.stopPropagation();try{sfx('pop')}catch(_){}replay24()}catch(_){}},true);
const SPK=()=>{try{return ICON.speaker('#2A2266')}catch(e){return ''}};
/* 腳踏車小路：原本沒有「再聽一次」，補一顆在題目框裡右邊 */
function bikeSpk(){try{if(S.screen!=='bike8')return;const bub=document.getElementById('bk8bub');if(!bub||!bub.parentElement)return;
 if(bub.nextElementSibling&&bub.nextElementSibling.classList.contains('u24spk'))return;
 const b=document.createElement('button');b.type='button';b.className='u24spk u24bk';b.setAttribute('aria-label','再聽一次');b.innerHTML=SPK();bub.after(b);bub.classList.add('u24bkb')}catch(e){console.log('u24 bike',e)}}
if(SCREENS.bike8){const _b=SCREENS.bike8;SCREENS.bike8=function(){const r=_b.apply(this,arguments);try{bikeSpk();setTimeout(bikeSpk,300)}catch(e){}return r}}
/* ---------- 樣式 ---------- */
const st=document.createElement('style');st.id='ui24css';st.textContent=`
/* ===== 2. 字幕框兩種（全尺寸）：只改外觀，不改位置大小 ===== */
/* 題目框（跟闖關題目框同一款）：深紫玻璃 var(--glass)、金邊 2px、圓角 26、白字、重點字金色 */
:is(#ch5bub,#f26say,#bk8bub,#vn6bub,.ph8q,#rv181 .rvbub,.u24q){background:var(--glass,rgba(38,32,94,.72))!important;border:2px solid var(--goldline,rgba(255,217,138,.7))!important;border-radius:26px!important;color:#FFF8EC!important;box-shadow:0 6px 18px rgba(0,0,0,.22)!important;text-shadow:none!important}
:is(#ch5bub,#f26say,#bk8bub,#vn6bub,.ph8q,#rv181 .rvbub,.u24q) p{color:inherit}
:is(#ch5bub,#f26say,#bk8bub,#vn6bub,.ph8q,#rv181 .rvbub,.u24q) :is(b,strong,em){color:#FFE27A}
#rv181 .rvbub:before{border-right-color:var(--goldline,rgba(255,217,138,.7))!important}
/* 對話泡泡（跟故事泡泡同一款）：奶油白、金邊 2px、圓角 24、深紫字 */
:is(.st19bub,#pg5bub,#fmbub,#gl8bub,#petbub,.gzbub,.u24t){background:linear-gradient(180deg,#FFFDF4,#FFF2CF)!important;border:2px solid #E8B850!important;border-radius:24px!important;color:#4A2E7A!important;box-shadow:0 5px 0 rgba(140,90,20,.28),0 8px 18px rgba(10,6,40,.22)!important;text-shadow:none!important}
.st19say.st19sp.talk .st19bub{box-shadow:0 0 0 4px rgba(255,210,77,.75),0 5px 0 rgba(140,90,20,.35)!important}
.st19bub::before{border-width:2px!important}
.gztour .gzbub:before{border-right-color:#E8B850!important}
.u24q,.u24t{position:relative;display:flex;align-items:center;gap:10px;padding:10px 12px 10px 18px;font-size:clamp(20px,2.6vw,28px);line-height:1.4;box-sizing:border-box}
.u24t{font-size:clamp(18px,2.2vw,24px)}
.u24q>.u24spk,.u24t>.u24spk{margin-left:auto;flex:none}
.u24spk{width:64px;height:64px;min-width:64px;border-radius:50%;border:0;padding:0;background:linear-gradient(180deg,#FFF0B8,#FFC24D);box-shadow:0 0 16px rgba(255,200,80,.5),0 3px 0 rgba(185,122,26,.55);display:grid;place-items:center;cursor:pointer;color:#2A2266}
.u24spk svg{width:30px;height:30px}
.u24spk:active{transform:translateY(2px)}
.bk8top{position:relative;align-items:center}
.bk8top .u24spk.u24bk{position:relative;flex:none;align-self:center;margin:-6px 0 -6px 8px;z-index:2}
@media (max-width:600px),(max-height:500px){.u24spk{width:52px;height:52px;min-width:52px;position:relative}.u24spk::before{content:'';position:absolute;inset:-4px;border-radius:50%}.u24spk svg{width:26px;height:26px}}

@media (orientation:portrait) and (max-width:520px){
 .u24spk{width:52px;height:52px;min-width:52px;position:relative}.u24spk::before{content:'';position:absolute;inset:-4px;border-radius:50%}.u24spk svg{width:26px;height:26px}
 .u24q{font-size:22px}.u24t{font-size:20px}
 /* ===== 給新畫面的共用版型 ===== */
 .u24col{display:flex!important;flex-direction:column!important;height:100%;min-height:0;box-sizing:border-box;gap:10px}
 .u24col>.u24grow,.u24grow{flex:1 1 auto!important;min-height:0!important}
 .u24stack{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:10px}
 .u24stack>*{width:100%!important;max-width:none!important;min-width:0}
 .u24scene{width:100%!important;max-width:none!important;height:auto;max-height:55vh;aspect-ratio:auto}
 .u24ans{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;width:100%!important;box-sizing:border-box;justify-items:stretch}
 .u24ans>*{width:100%!important;max-width:none!important;min-width:0!important;min-height:120px;box-sizing:border-box}
 .u24ans>*:last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 6px)!important}
 .u24ans.u24ans1{grid-template-columns:1fr!important}
 .u24ans.u24ans1>*{min-height:72px}
 .u24ans.u24ans1>*:last-child:nth-child(odd){grid-column:auto;width:100%!important}
 .u24tools{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;overflow-y:hidden;gap:8px;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:4px 2px}
 .u24tools::-webkit-scrollbar{display:none}
 .u24tools>*{flex:0 0 auto!important;min-width:48px;min-height:48px}

 /* ===== 闖關畫面：題目框滿寬、小幫手頭像縮進框裡左邊、喇叭在框內右邊 ===== */
 .stage:not(.wr99c):not(.wr99n):not(:has(.g7wrap.fxbG,.b7wrap.fxbB,.h7tab.fxbM))>.talk{gap:0!important}
 .stage:not(.wr99c):not(.wr99n):not(:has(.g7wrap.fxbG,.b7wrap.fxbB,.h7tab.fxbM))>.talk>.helper{position:absolute!important;left:9px;top:50%;width:46px!important;margin-top:-25px;z-index:3;pointer-events:none}
 .stage:not(.wr99c):not(.wr99n):not(:has(.g7wrap.fxbG,.b7wrap.fxbB,.h7tab.fxbM))>.talk>.bubble{padding:8px 8px 8px 62px!important;min-height:72px;gap:8px!important}
 .stage:not(.wr99c):not(.wr99n):not(:has(.g7wrap.fxbG,.b7wrap.fxbB,.h7tab.fxbM))>.talk>.bubble::before{display:none!important}
 .stage>.talk .bubble>.speak{width:56px!important;height:56px!important;flex:none}
 .stage>.talk .prompt{font-size:22px!important;line-height:1.38!important}
 .stage>.talk .prompt .qtag{font-size:14px!important}
 /* 主角、寵物那一排維持原本大小（家長 11/28 決定），答題區用題目框省下來的空間 */
 /* 三選一、四選一卡片：一排兩張（卡片變寬，字不用擠成三行）。
    答題區只有卡片的（.quiz 是唯一的子元素）：卡片再變高、圖變大；字長的（句子）一張一行。
    上面還有題目圖、時鐘、排序格的：只變寬，不變高（不會把答題區撐爆）。 */
 .stage .play .quiz{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px!important;width:100%;max-width:344px;margin-inline:auto;box-sizing:border-box;flex-wrap:initial!important;align-content:center;grid-auto-rows:auto}
 .stage .play>:not(.quiz)~.quiz>.qcard,.stage .play .quiz:not(:only-child)>.qcard{max-height:150px}
 .stage .play .quiz>.qcard{width:auto!important;max-width:none!important;min-width:0!important;flex:none!important;aspect-ratio:auto!important}
 .stage .play .quiz>.qcard.sq{aspect-ratio:auto!important;min-height:clamp(92px,12.5vh,108px)}
 .stage .play .quiz>.qcard .lbl{font-size:17px!important;line-height:1.25!important;padding:0 4px!important}
 .stage .play .quiz>.qcard:last-child:nth-child(odd){grid-column:1/-1;justify-self:center;width:calc(50% - 6px)!important}
 .stage .play>.quiz:only-child{gap:14px!important}
 .stage .play>.quiz:only-child>.qcard{min-height:clamp(104px,17.5vh,150px)!important;aspect-ratio:auto!important;padding:10px 6px!important;gap:4px!important}
 .stage .play>.quiz:only-child>.qcard .emo{font-size:clamp(50px,8.4vh,72px)!important}
 .stage .play>.quiz:only-child>.qcard .num{font-size:clamp(40px,6.6vh,56px)!important}
 .stage .play>.quiz:only-child>.qcard .num.t{font-size:clamp(28px,4.6vh,40px)!important}
 .stage .play>.quiz:only-child>.qcard .lbl{font-size:18px!important}
 .stage .play>.quiz:only-child>.qcard:last-child:nth-child(odd){width:calc(50% - 7px)!important}
 .stage .play>.quiz.u24long:only-child{grid-template-columns:1fr;gap:10px!important}
 .stage .play>.quiz.u24long:only-child>.qcard{flex-direction:row!important;justify-content:flex-start!important;min-height:clamp(76px,11vh,96px)!important;padding:8px 14px!important;gap:12px!important}
 .stage .play>.quiz.u24long:only-child>.qcard .emo{font-size:clamp(44px,7vh,58px)!important;flex:none}
 .stage .play>.quiz.u24long:only-child>.qcard .lbl{text-align:left!important;font-size:19px!important;flex:1;min-width:0}
 .stage .play>.quiz.u24long:only-child>.qcard:last-child:nth-child(odd){grid-column:auto;justify-self:stretch;width:auto!important}
 /* 注音氣球、蝴蝶：變大 */
 .stage .play .flutter{gap:10px 18px!important;max-width:344px}
 .stage .play .flutter>.bal{width:clamp(92px,28vw,118px)!important}
 .stage .play .flutter>.bal span{font-size:clamp(44px,13vw,56px)!important}
 /* 翻牌：滿寬 */
 .stage .play .memgrid{width:100%!important;max-width:344px}
 /* 數字、注音方塊 */
 .stage .play>.tiles:only-child:not(.exsym)>.tile,.stage .play>.s3eq~.tiles>.tile,.stage .play>.tenwrap~.tiles>.tile{width:clamp(80px,24vw,104px)!important}

 /* ===== 大地圖：每段 5 章改成一排 3 個、下一排 2 個（圓章變大、章名一行） ===== */
 .world .warow{grid-template-columns:repeat(6,minmax(0,1fr))!important;row-gap:12px!important;column-gap:4px!important;--wb:76px}
 .world .warow>.wnode{grid-column:span 2;--wb:76px;gap:3px}
 .world .warow>.wnode:nth-of-type(4):nth-last-of-type(2){grid-column:2/span 2}
 .world .warow>.wnode:nth-of-type(5):last-of-type{grid-column:4/span 2}
 .world .warow>.wnode:nth-of-type(4):last-of-type{grid-column:3/span 2}
 .world .warow>.rd41road{display:none!important}
 .world .wnode .wname{font-size:16px!important;white-space:normal!important;letter-spacing:0!important;line-height:1.15!important;text-wrap:balance;max-width:100%;overflow-wrap:anywhere}
 .world .wnode .wsub,.world .wnode .wsub .wstar{font-size:15px!important}
 .world .wbadge .wn22{min-width:26px;height:26px;border-radius:13px;font-size:16px;line-height:26px;left:-6px;top:-6px}
 .world .wnode .wok,.world .wnode .wsos,.world .wnode .wquest{min-width:26px!important;min-height:26px!important;font-size:15px!important}
 .world .arch b{font-size:18px!important}

 /* ===== 遊樂園四區：卡片撐滿直的空間、圖變大 ===== */
 .park.gzon:not(.gzgate)>.pgrid{flex:1 1 auto;align-content:center!important;grid-auto-rows:minmax(150px,210px)!important;margin-top:4px!important;padding-bottom:8px}
 .park.gzon:not(.gzgate)>.pgrid>.pcard:not(.gzoff){min-height:150px;justify-content:center}
 .park.gzon:not(.gzgate)>.pgrid>.pcard .pic{width:92px!important;height:92px!important}
 .park.gzon:not(.gzgate)>.pgrid>.pcard .pic>svg{width:92px!important;height:92px!important}
 .park.gzon:not(.gzgate)>.pgrid>.pcard>b{font-size:19px!important}
 .park.gzon:not(.gzgate)>.pgrid>.pcard>span:not(.pic):not(.lk):not(.gznew){font-size:15px!important;line-height:1.25}

 /* ===== 換裝間：「穿好了！」大鈕、「教學」鈕可點範圍 ===== */
 .ward #done{min-height:56px!important;min-width:180px;font-size:24px!important}
 .ward #wardhelp{position:relative;min-height:36px}
 .ward #wardhelp::before{content:'';position:absolute;left:-4px;right:-4px;top:50%;height:48px;transform:translateY(-50%)}

 /* ===== 首頁：「念給我聽」喇叭、取名字鈕可點範圍 ===== */
 .title #hspk{position:relative}
 .title #hspk::before{content:'';position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%}
 .title .namechip{min-height:44px}
 /* ===== 彈出卡（通知、過關、獎勵）：金色大鈕至少 52 高 ===== */
 .overlay>.card .row>.btn,.overlay>.card>.btn,.overlay>.card .row>.btn2,.overlay>.card>.btn2{min-height:52px}
 .overlay .card :is(.btn,.btn2){min-height:48px}
 .overlay>.card .row>.btn,.overlay>.card>.btn{font-size:22px}
 /* ===== 故事屋繪本：圖變大、字 20、按鈕 56 高 ===== */
 .reader.r99 .rscene{width:100%!important;max-height:46vh}
 .reader.r99 .rtext{font-size:21px!important;line-height:1.5}
 .reader.r99 .rnav>button{min-height:56px}
 /* ===== 房間：場景變高（左右滑著看），點東西比較好點 ===== */
 .rwrap.room2:not(.deco):not(.p88fitw) .rmscroll .rscene2{height:min(68vh,620px)!important}
 /* ===== 自由練習：分類一排兩個、卡片變大，撐滿直的空間 ===== */
 body[data-scr="practice"] .pmroot{flex:1 1 auto;min-height:0}
 body[data-scr="practice"] .pmcats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;flex:1 1 auto;grid-auto-rows:minmax(clamp(104px,15.5vh,132px),1fr)}
 body[data-scr="practice"] .pmcats>.pmcat{min-height:clamp(104px,15.5vh,132px)}
 body[data-scr="practice"] .pmcats>.pmcat .cic{width:76px!important;height:76px!important}
 body[data-scr="practice"] .pmcats>.pmcat>b{font-size:22px!important}
 /* ===== 存錢小豬：說話泡泡和小豬並排，下面的「我的寶石」不會掉到畫面外 ===== */
 .pg5 .pg5main{gap:8px!important;padding-top:2px!important}
 .pg5 .pg5left{flex-direction:row!important;align-items:center!important;justify-content:center;gap:10px;width:100%}
 .pg5 .pg5left>.pg5bub{flex:1 1 auto;min-width:0;font-size:16px!important;padding:8px 12px!important}
 .pg5 .pg5left>.pg5pig{flex:none;width:min(34vw,17vh,140px)!important}
 .pg5 .pg5box,.pg5 .pg5goal,.pg5 .pg5tray{padding:8px 10px!important}
 .pg5 .pg5right>.pg5tray{order:-1}
 #screen>.dball.pg5{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
 /* ===== 小小廚師：食材名字 14 ===== */
 .ch5 .ch5it b{font-size:14px!important;white-space:nowrap}
 /* ===== 房間：可以點的家具，可點範圍至少 44 ===== */
 .rscene2 .rtbowl::before{content:'';position:absolute;left:50%;top:50%;width:max(100%,48px);height:max(100%,48px);transform:translate(-50%,-50%)}
 .rscene2 .rmhit::before{content:'';position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}
 /* 12-01 IT9：佈置房間的分類名字 12→14 */
 .p88tl{font-size:14px!important}
 /* ===== 小小攝影師：左右箭頭、閃光燈 44 以上，下面的小地圖可點範圍加高 ===== */
 .ph8arr{width:44px!important;height:56px!important;margin-top:-28px!important}
 .ph8flash{width:46px!important;height:46px!important}
 .ph8map{overflow:visible!important}
 .ph8map::before{content:'';position:absolute;left:0;right:0;top:50%;height:44px;transform:translateY(-50%)}
 /* ===== 小小農場：「新」字 14 ===== */
 .g22farm .fmseeds.g22many .fmseed .g22nw{font-size:14px!important}
 /* ===== 腳踏車小路：題目框和喇叭同一排 ===== */
 .bk8top>#bk8bub{flex:1 1 calc(100% - 72px)!important;min-width:0}
 .bk8top>.bk8got{flex-basis:100%;justify-content:center}
 /* ===== 章節地圖：禮物牌上的關卡小數字（3、6、9）原本 9px，放大到 14px ===== */
 .g22plq .row span{width:24px;height:24px}.g22plq .row span svg{width:20px;height:20px}
 .g22plq .row span i{width:18px;height:18px;font-size:14px;line-height:18px;right:-8px;bottom:-6px}
 /* ===== 章節地圖：「換裝間」鈕 ===== */
 .map .maprow #toWard{min-height:40px;font-size:16px!important;padding:.3em 1em!important}
 /* ===== 2.4 整合（ITOLD 12/01）：第 1～40 章動手玩在手機直放太小：量身高的積木 21px→約 43px、翻牌圖下的字 11→14px、拼圖號碼 13→14px ===== */
 .h22stk{--u:clamp(30px,min(11.5vw,calc(44vh / var(--mx))),44px)!important}
 .h22pic small{font-size:14px}
 .h22pt i{font-size:14px}
}
/* 12-01 IT9：手機橫放的三選一答案卡太窄（80px），「變得很冷」「七塊，叫七大洲」會折兩三行 → 卡片最少 120 寬 */
@media (orientation:landscape) and (max-height:500px){.stage .play .quiz>.qcard:not(.eapc):not(.eaw){min-width:120px!important;flex-shrink:0}}
`;document.head.appendChild(st);
}catch(e){console.log('m9zw_ui24',e)}}).toString()+')()')})();
