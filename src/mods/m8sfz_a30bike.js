/* ================= 3.0 腳踏車小路新事件（A30 第 2 輪；m8sfz_a30bike.js）—— 2026-12-08 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 兩個新事件（照 2.9 的做法：畫面會動、不改原本玩法、沒有輸、不倒數）：
 *   1. 小鴨過馬路：騎到一半停下來，鴨媽媽帶三隻小鴨走過小路，走完了孩子點「可以走了」才繼續。
 *   2. 球滾到路邊：球滾到小路旁邊停住，不要自己去撿，按一下鈴請大人幫忙；兔子大人走過來把球撿走，孩子點「可以走了」才繼續。
 *   簡單：每趟一個事件（騎過第 2 段路時）；中等、困難：兩個都有（第 2 段、第 3 段），先後隨機。和原本「走路的人」「斑馬線」不在同一段。
 * 做法：腳踏車小路的程式（mods/m8sg_bike8.js）不改檔。這個檔名排在它前面，先包住 window.__ev，
 *   m8sg 載入時在它的程式字串上做三個字串取代（排路線、騎到那一段時呼叫 window.__BK30）；找不到對應字串就照原本的程式跑（只在 console 記一筆）。
 * 台詞：lines/OG30_old.tsv（BK30 開頭的句子）；沒錄音只出字幕框。lite／減少動態：鴨子、球、大人直接移到位置，鈴不閃。 */
(function(){try{
const LN={duck:'小鴨要過馬路了，停下來等一等。',duckok:'小鴨都過去了！可以走了，就點一下。',
 ball:'球滾到路邊了！不要自己去撿，按鈴請大人幫忙。',bell:'按一下鈴，請大人來幫忙。',adult:'謝謝你按鈴叫我！球我來撿。',ballok:'球撿好了！可以走了，就點一下。'};
const NS='http://www.w3.org/2000/svg';
const N1=v=>(+v).toFixed(1);
const anim=(c,dur,f)=>new Promise(res=>{const s0=performance.now();const st=now=>{if(!c.live()){res();return}const k=Math.min(1,(now-s0)/Math.max(1,dur));try{f(k)}catch(e){}if(k<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)});
const ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
const duckling=()=>`<g><ellipse cx="0" cy="0" rx="9" ry="2.4" fill="#2A4A2A" opacity=".14"/><g class="bk30w"><ellipse cx="0" cy="-8" rx="8.5" ry="7" fill="#FFE98F"/><path d="M-8 -9 Q-12 -12 -9 -5Z" fill="#FFE07A"/><circle cx="5" cy="-17" r="5.6" fill="#FFE98F"/><path d="M9.6 -17.6 L14.4 -16.4 L9.8 -14.6Z" fill="#FF9A3C"/><circle cx="6.6" cy="-18.4" r="1.2" fill="#3A2A5C"/><ellipse cx="5.6" cy="-14.8" rx="1.6" ry="1" fill="#FFB3C8" opacity=".8"/><path d="M-2 -1 L-2 1 M3 -1 L3 1" stroke="#FF9A3C" stroke-width="1.6" stroke-linecap="round"/></g></g>`;
const ballSVG=()=>`<g><ellipse cx="0" cy="12" rx="12" ry="2.8" fill="#2A4A2A" opacity=".16"/><g class="bk30spin"><circle cx="0" cy="0" r="12.5" fill="#FFFFFF"/><path d="M-12.5 0 A12.5 12.5 0 0 1 12.5 0Z" fill="#FF8FB8"/><path d="M-4 -12 Q2.6 0 -4 12" fill="none" stroke="#7FB8FF" stroke-width="3.6"/><circle cx="-4.4" cy="-6" r="2.6" fill="#fff" opacity=".7"/></g></g>`;
const bellSVG=`<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#FFF3C4"/><path d="M14 32 Q15 16 24 14 Q33 16 34 32Z" fill="#FFC93C"/><rect x="12" y="31" width="24" height="4.4" rx="2.2" fill="#F2A93B"/><circle cx="24" cy="38" r="3.2" fill="#F2A93B"/><circle cx="24" cy="12.4" r="2.4" fill="#F2A93B"/><path d="M19 20 Q20 17 23 16" stroke="#FFF6D8" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
function layer(c){let g=c.svg.querySelector('#bk30ev');if(!g){g=document.createElementNS(NS,'g');g.id='bk30ev';c.svg.appendChild(g)}return g}
function put(el,p,flip){el.setAttribute('transform',`translate(${N1(p[0])} ${N1(p[1])})${flip?' scale(-1 1)':''}`)}
// 鴨媽媽帶三隻小鴨走過小路（垂直小路的方向）
async function ducks(c,P,n){const g=layer(c);const flip=Math.abs(n[0])>.3&&n[0]<0;const fam=[];
 const mk=(html)=>{const e=document.createElementNS(NS,'g');e.setAttribute('class','bk30duck');e.innerHTML=html;g.appendChild(e);return e};
 fam.push(mk(c.walker('duck')));for(let i=0;i<3;i++)fam.push(mk(duckling()));
 const S=78,gap=[0,26,44,62];const at=(i,k)=>{const s=-S-gap[i]+k*(2*S+62);return [P[0]+n[0]*s,P[1]+n[1]*s]};
 fam.forEach((e,i)=>put(e,at(i,0),flip));
 const pT=c.tell(LN.duck);
 if(c.RM())fam.forEach((e,i)=>put(e,at(i,1),flip));
 else await anim(c,4600,k=>fam.forEach((e,i)=>put(e,at(i,k),flip)));
 if(!c.live())return;try{tone(880,0,.08,'square',.03);tone(990,.12,.08,'square',.03)}catch(e){}
 await pT;if(!c.live())return;
 fam.forEach(e=>e.classList.add('out'));await c.wait(c.RM()?150:500);if(!c.live())return;
 await c.waitOk(LN.duckok)}
// 球滾到路邊：按鈴請大人撿
async function ball(c,P,n){const g=layer(c);const b=document.createElementNS(NS,'g');b.setAttribute('class','bk30ball');b.innerHTML=ballSVG();g.appendChild(b);
 const from=[P[0]+n[0]*100,P[1]+n[1]*100],to=[P[0]+n[0]*34,P[1]+n[1]*34];const sp=b.querySelector('.bk30spin');
 const pT=c.tell(LN.ball);
 if(c.RM())put(b,to);else await anim(c,1300,k=>{const e=1-Math.pow(1-k,3);put(b,[from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e]);if(sp)sp.setAttribute('transform',`rotate(${N1(-e*540)})`)});
 if(!c.live())return;await pT;if(!c.live())return;
 // 鈴：自己的大鈴（有彩虹腳踏車鈴的話，那個也會發亮、點了也算）
 await new Promise(res=>{const bt=document.createElement('button');bt.type='button';bt.className='bk30bell';bt.setAttribute('aria-label','按鈴請大人幫忙');bt.innerHTML=bellSVG;c.hud.appendChild(bt);
  const rb=c.hud.querySelector('.bk8bell');if(rb)rb.classList.add('bk30glow');let said=0;
  const hint=setInterval(()=>{if(!c.live()||!bt.isConnected){clearInterval(hint);return}if(said<2){said++;c.tell(LN.bell)}},8000);
  const hit=e=>{try{e&&e.stopPropagation()}catch(_){}clearInterval(hint);bt.onclick=null;if(rb){rb.classList.remove('bk30glow');rb.removeEventListener('click',hit,true)}try{c.ring()}catch(_){}
   bt.classList.add('rang');setTimeout(()=>bt.remove(),c.RM()?100:600);res()};
  bt.onclick=hit;if(rb)rb.addEventListener('click',hit,true)});
 if(!c.live())return;
 // 兔子大人走過來撿球，再走回去
 const ad=document.createElementNS(NS,'g');ad.setAttribute('class','bk30duck');ad.innerHTML=c.walker('bunny');g.appendChild(ad);
 const far=[P[0]+n[0]*150,P[1]+n[1]*150],near=[P[0]+n[0]*46,P[1]+n[1]*46];const flipIn=Math.abs(n[0])>.3&&n[0]>0;
 put(ad,far,flipIn);const pA=c.tell(LN.adult);
 if(c.RM())put(ad,near,flipIn);else await anim(c,1600,k=>{const e=ease(k);put(ad,[far[0]+(near[0]-far[0])*e,far[1]+(near[1]-far[1])*e],flipIn)});
 if(!c.live())return;await c.wait(c.RM()?100:300);
 const hold=()=>{const t=(ad.getAttribute('transform')||'').match(/translate\(([-\d.]+) ([-\d.]+)\)/);if(t)put(b,[+t[1]+n[0]*-2,+t[2]-34])};hold();
 if(c.RM())put(ad,far,!flipIn);else await anim(c,1600,k=>{const e=ease(k);put(ad,[near[0]+(far[0]-near[0])*e,near[1]+(far[1]-near[1])*e],!flipIn);hold()});
 if(!c.live())return;ad.classList.add('out');b.classList.add('out');await pA;if(!c.live())return;
 await c.waitOk(LN.ballok)}
const BK30={LN,ver:'2026-12-08',
 // 排事件（騎過第幾段沒有斑馬線、沒有走路的人的路時發生）
 plan(G){const k=Math.random()<.5?['ducks','ball']:['ball','ducks'];G.ev30n=0;G.ev30=[{kind:k[0],at:2,done:false}];if(G.diff!=='easy')G.ev30.push({kind:k[1],at:3,done:false})},
 at(G){if(!G||!Array.isArray(G.ev30))return null;G.ev30n=(G.ev30n||0)+1;return G.ev30.find(x=>!x.done&&G.ev30n>=x.at)||null},
 async run(ev,c){ev.done=true;try{const A=c.A,B=c.B;const d=[B[0]-A[0],B[1]-A[1]];const L=Math.hypot(d[0],d[1])||1;const u=[d[0]/L,d[1]/L];const n=[-u[1],u[0]];const P=c.lerp(A,B,.72);
  if(ev.kind==='ducks')await ducks(c,P,n);else await ball(c,P,n)}catch(e){console.log('bk30 run',e);try{c.okB.hidden=true}catch(_){}}
  try{const g=c.svg.querySelector('#bk30ev');if(g)g.innerHTML='';c.hud.querySelectorAll('.bk30bell').forEach(x=>x.remove())}catch(e){}}};
window.__BK30=BK30;
// m8sg 載入時，在它的程式字串上加三個掛勾（不改檔）
const REP=[
 ["G.peds.push({e,kind:i%2?'duck':'bunny',done:false,moved:false,off:[0,0]}));","G.peds.push({e,kind:i%2?'duck':'bunny',done:false,moved:false,off:[0,0]}));try{window.__BK30&&window.__BK30.plan(G)}catch(e){}"],
 ["const ped=G.peds.find(p=>p.e===k&&!p.done);","const ped=G.peds.find(p=>p.e===k&&!p.done);const e30=(!ped&&!E.cross&&window.__BK30)?window.__BK30.at(G,k):null;"],
 ["else if(ped){await moveSeg(A,B,0,.18,170);","else if(e30){await moveSeg(A,B,0,.1,170);if(!live())return;await window.__BK30.run(e30,{A,B,svg,hud,bub,okB,tell,sayQ,waitOk,wait,live,ring,lerp,RM,walker});if(!live())return;await moveSeg(A,B,.1,1,170)}else if(ped){await moveSeg(A,B,0,.18,170);"]];
const ev0=window.__ev;if(typeof ev0!=='function')return;
window.__ev=function(code){try{if(typeof code==='string'&&code.indexOf('async function meetPed')>=0&&code.indexOf('#bk8peds')>=0&&!window.__BK30.hooked){
  const ok=REP.every(([a])=>code.split(a).length===2);
  if(ok){REP.forEach(([a,b])=>{code=code.replace(a,()=>b)});window.__BK30.hooked=true}else console.log('bk30: 腳踏車小路的程式改過了，新事件先不加')}}catch(e){console.log('bk30 hook',e)}
 return ev0.call(this,code)};
const st=document.createElement('style');st.id='bk30-css';st.textContent=`
.bk30bell{position:absolute;right:84px;bottom:0;width:76px;height:76px;border-radius:50%;border:3px solid #FFD98A;background:#FFFDF2;padding:4px;box-sizing:border-box;display:grid;place-items:center;pointer-events:auto;cursor:pointer;box-shadow:0 0 0 6px rgba(255,217,138,.45),0 4px 0 rgba(40,30,80,.25);animation:bk30pulse 1.3s ease-in-out infinite}
.bk30bell svg{width:100%;height:100%}.bk30bell.rang svg{animation:bk30ring .5s ease-in-out 1}
.bk8bell.bk30glow{box-shadow:0 0 0 6px rgba(255,217,138,.6),0 3px 0 rgba(40,30,80,.25)}
#bk30ev .bk30duck,#bk30ev .bk30ball{transition:opacity .45s}#bk30ev .out{opacity:0}
#bk30ev .bk30w,#bk30ev .bk30duck .bk8wb{animation:bk30wad .42s ease-in-out infinite alternate;transform-origin:0 -6px;transform-box:fill-box}
@keyframes bk30wad{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@keyframes bk30pulse{0%,100%{transform:none}50%{transform:translateY(-4px)}}
@keyframes bk30ring{0%,100%{transform:none}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
@media (max-width:600px){.bk30bell{width:64px;height:64px;right:72px}}
@media (prefers-reduced-motion:reduce){.bk30bell,.bk30bell.rang svg,#bk30ev .bk30w,#bk30ev .bk30duck .bk8wb{animation:none}}
body.lite .bk30bell,body.lite .bk30bell.rang svg,body.lite #bk30ev .bk30w,body.lite #bk30ev .bk30duck .bk8wb{animation:none}`;document.head.appendChild(st);
}catch(e){console.log('bk30',e)}})();
