/* ================= 3.1 今天的小客人：每天換一位（n31d_visit.js）—— 2026-12-15 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 家長 12/15 決定：沒做完也每天換。每天換下一位；那天沒做完的那位排到下一輪再來（下一輪最前面，保留它原本是第幾輪）。
 * 接法：patches/9zzc_a31.py 在 n25g_visit.js 的 guestToday() 裡呼叫 window.__v31q.next(visit,max,今天)；LAST 改 65（第 61～65 章的客人也排進去）。
 * 排隊存在 V2.g25.visit：q31＝[[章,第幾輪],…]（今天的客人是 q31[0]）、d31／t31＝哪一天、那天的客人、c31＝沒做完要排到下一輪的、r31＝現在第幾輪、m31＝排過最大的章。
 * 舊存檔：第一輪從 visit.ch+1 開始排；第一輪都來過的，從 visit.r2 的下一位開始第二輪。之後破新的章，那一章插到最前面（第一輪）。
 * 第二輪起：明信片用主對話的 window.__v31r2（mods/n31y_round2.js）；進門說「我又來找你玩了！」；送 1 顆大寶石（BIG31.add）並說「這是我送你的大寶石！」。
 * 第一輪也送大寶石（家長 12/15 定案）：開關 window.V31.R1GEM（預設 true，每位客人做完送 1 顆）。
 * 第 61～65 章客人的資料、圖、禮物由 B31 下一階段放進 window.__v25data；還沒有時這裡放退路（名字、明信片照內容稿第三節）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const RM=()=>{try{return !!reduced||!!S.lite||document.body.classList.contains('lite')}catch(e){return false}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv2=()=>{try{save2()}catch(e){}};
const R2=()=>window.__v31r2||{};
const range=(a,b,r)=>{const o=[];for(let c=a;c<=b;c++)o.push([c,r]);return o};
const Q=window.__v31q={
 // 進度還沒確定（開機時進度保護先把 chDone 收小、之後才放回來；收起來的放在 V2['bkHold_'+主角]）：先不排、不存
 unsettled(max){try{if(typeof window.__progUnsettled==='function')return !!window.__progUnsettled();const H=V2['bkHold_'+(window.HERO==='prince'?'prince':'princess')];return !!(H&&typeof H.chDone==='number'&&H.chDone>max)}catch(e){return false}},
 next(v,max,d){try{if(!(max>=1))return null;const wait=Q.unsettled(max);
  // 今天已經排過：照舊（比目前打開的章大的先不出來）
  const today=()=>{if(v.day===d&&!(v.cur&&v.cur.day===d))return null;return Array.isArray(v.t31)&&v.t31[0]<=max?v.t31.slice():null};
  if(!Array.isArray(v.q31)){if(wait)return null;const r=+v.round||1;let q,rr;
   if(r<2&&(+v.ch||0)<max){q=range((+v.ch||0)+1,max,1);rr=1}
   else{rr=2;const s=((+v.r2||0)%max)+1;q=range(s,max,2).concat(range(1,s-1,2))}
   v.q31=q;v.r31=rr;v.m31=max;v.c31=[]}
  if(!Array.isArray(v.c31))v.c31=[];
  if(v.d31!==d){if(wait)return null;
   // 前一天的客人：做完就拿掉；沒做完排到下一輪（不管有沒有打開）
   if(v.d31&&Array.isArray(v.t31)){const t=v.t31;const k=v.q31.findIndex(x=>x[0]===t[0]&&x[1]===t[1]);if(k>=0)v.q31.splice(k,1);
    const fin=(v.cur&&v.cur.day===v.d31&&+v.cur.ch===t[0]&&(+v.cur.step||0)>=3)||(v.day===v.d31&&v.cur&&+v.cur.ch===t[0]);
    if(!fin&&!v.c31.some(x=>x[0]===t[0]))v.c31.push(t)}
   // 破了新的章：只有比第一輪走過的（visit.ch）更大的，才插到最前面（第一輪）；
   // 中間沒排進去的（以前排隊時進度還沒放回來），排到隊伍最後面，照目前第幾輪
   const m0=+v.m31||0;if(max>m0){const vc=+v.ch||0,has=c=>v.q31.some(y=>y[0]===c)||v.c31.some(y=>y[0]===c);
    const add=range(Math.max(m0,vc)+1,max,1).filter(x=>!has(x[0]));const miss=range(m0+1,Math.min(vc,max),Math.max(2,+v.r31||2)).filter(x=>!has(x[0]));
    v.q31=add.concat(v.q31,miss);v.m31=max}
   // 不刪掉比 max 大的（開機時進度可能暫時比較小）；今天的客人從打開的章裡挑
   v.q31=v.q31.filter(x=>x[0]>=1);
   if(!v.q31.some(x=>x[0]<=max)){const rr=(+v.r31||1)+1;const carry=v.c31.filter(x=>x[0]<=max);const fresh=carry.concat(range(1,max,Math.max(2,rr)).filter(x=>!carry.some(y=>y[0]===x[0])));
    v.q31=fresh.concat(v.q31.filter(x=>!fresh.some(y=>y[0]===x[0])));v.c31=v.c31.filter(x=>x[0]>max);v.r31=Math.max(2,rr)}
   // 今天已經有客人（舊的排法今天先排好了）：那位今天照舊來，從隊伍拿掉，今天不另外排
   if(v.cur&&v.cur.day===d&&+v.cur.ch>=1){const k=v.q31.findIndex(x=>x[0]===+v.cur.ch);if(k>=0)v.q31.splice(k,1);v.d31=d;v.t31=null;sv2();return null}
   const k=v.q31.findIndex(x=>x[0]<=max);v.d31=d;v.t31=k>=0?v.q31[k].slice():null;if(k>0){const t=v.q31.splice(k,1)[0];v.q31.unshift(t)}sv2()}
  return today()}catch(e){console.log('v31 next',e);return null}},
 peek(){try{return (V2.g25&&V2.g25.visit&&V2.g25.visit.q31||[]).slice(0,8)}catch(e){return []}}};

/* ---------- 第二輪送大寶石；第一輪開關 ---------- */
const V31=window.V31=window.V31||{};if(typeof V31.R1GEM!=='boolean')V31.R1GEM=true;
const bigArt=()=>{try{return window.BIG31?BIG31.art():''}catch(e){return ''}};
V31.gem2=function(p,g,then){if(!p){then&&then();return}
 const line=R2().gem||'這是我送你的大寶石！';
 p.innerHTML=`<div class="v31gem"><span class="v31g">${bigArt()}</span><p>${esc(line)}</p><button class="btn" id="v31gok" type="button">謝謝！</button></div>`;
 try{sfx('gem');if(!RM())setTimeout(()=>burstEl($('.v31g',p),20),300)}catch(e){}
 const add=()=>{if(g&&g.__g31)return;if(g)g.__g31=1;
  // 同一天同一位只送一次：畫面離開再進來也不會再加
  try{const c=V2.g25&&V2.g25.visit&&V2.g25.visit.cur;if(c){if(c.gm2===1)return;c.gm2=1;sv2()}}catch(e){}try{window.BIG31&&BIG31.add(1,'visit2')}catch(e){}};add();
 try{hush()}catch(e){}try{say([line])}catch(e){}
 const b=$('#v31gok',p);if(b)b.onclick=()=>{try{sfx('pop');hush()}catch(e){}then&&then()}};
// 做完那一刻（setStep(3)）：第一輪開關打開時也送 1 顆大寶石（安靜加，畫面上方的數字會變）
V31.done=function(c){try{if(c&&(+c.round||1)<2&&V31.R1GEM&&window.BIG31){BIG31.add(1,'visit1');try{setTimeout(()=>sfx('gem'),600)}catch(_){}}}catch(e){}};

/* ---------- 第 61～65 章客人的退路資料（B31 的 __v25data 有就用 B31 的） ---------- */
const FB={
 61:{who:'alpaca61',name:'小羊駝姊姊蹦蹦',card:['那天你把樂器輕輕拿、輕輕放，大家都好喜歡你！','我學會打小鼓了，咚咚咚，好好聽！'],reply:'我想把你的回信貼在我的小鼓上，塗一塗、貼一貼吧！',gift:'rm31_bells'},
 62:{who:'raccoon62',name:'小浣熊收收',card:['你數拍子數得好準，連休息的那一拍都沒有忘記！','我做了一對沙鈴，搖起來沙沙沙！'],reply:'我想把你的回信放進我的樂器盒，塗一塗、貼一貼吧！',gift:'cr31_shaker'},
 63:{who:'zebra63',name:'小斑馬條條',card:['謝謝你提醒我：拿剪刀的時候，尖尖的那一頭朝下；遞給別人的時候，先把剪刀合起來，圈圈那一邊給別人！','我身上的條紋，被大家畫成好多漂亮的線條了！'],reply:'我想把你的回信貼在畫架上，塗一塗、貼一貼吧！',gift:'col31_63'},
 64:{who:'fox64',name:'小狐狸毛毛',card:['那天我上台好緊張，謝謝你陪我慢慢吸氣、慢慢吐氣。','我演的小獅子，大家都拍手了！'],reply:'我想把你的回信放在後台的化妝桌上，塗一塗、貼一貼吧！',gift:'bt31_sponge'},
 65:{who:'owl_teacher',name:'貓頭鷹老師博博',card:['藝術節那天，你跳得好開心，謝幕時還記得鞠躬說謝謝！','下一次的藝術節，老師還要再看你表演！'],reply:'我想把你的回信貼在大舞台的旁邊，塗一塗、貼一貼吧！',gift:'rm31_poster'}};
const fill=()=>{try{const D=window.__v25data=window.__v25data||{};D.ch=D.ch||{};Object.keys(FB).forEach(c=>{if(!D.ch[c]&&!D.ch[+c]){const f=Object.assign({},FB[c]);f.come=f.name+'來找你玩了！';
   try{if(!(window.G25&&G25.item&&G25.item(f.gift)))delete f.gift}catch(e){delete f.gift}D.ch[c]=f}})}catch(e){console.log('v31 fb',e)}};
fill();setTimeout(fill,0);

const css=document.createElement('style');css.id='n31d-visit-css';css.textContent=`
.v31gem{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.v31g{width:clamp(110px,22vw,160px);height:clamp(110px,22vw,160px);animation:v31in .8s ease-out both}.v31g svg{width:100%;height:100%}
.v31gem p{font-size:clamp(18px,2.6vw,24px);margin:0;color:#3A2A6A;background:rgba(255,255,255,.85);border-radius:14px;padding:4px 14px}@keyframes v31in{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.v31g{animation:none}}body.lite .v31g{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n31d_visit',e);window.__v31err=String(e&&e.stack||e)}}).toString()+')()')})();
