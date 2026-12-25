/* ================= 3.3 第三輪小修 G8、G20、G25（n34aa_fix.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 *  1 關卡題目那一列：照詞換行（種子、大人、爸媽不再拆成兩行），用 n34a5 的 window.PH34；題目換字、加上「複習」「暖身」小牌子以後也會再切一次。
   H6（12/25）：題目一行放不下的，小牌子自己一行、題目從下一行開始，每行差不多長；四行以上的字縮一點（斷行在 n34a5_story.js 的 even）。
 *  共用的小提示（toast）：照詞換行、最多兩行，有結束卡的時候站到卡片上緣外面。
 *  主角的提示泡泡：會蓋到答案的時候搬到主角左邊（bubR）。
 *  2 平板的選擇題答案卡放大（206～258），答案的字照詞換行。手機的卡片大小照 2.4 沒有動。
 *  3 手機、矮的橫放：月亮會被上面的按鈕擋成缺角，只在首頁畫月亮，其他畫面只有星星。
 *  4 章節完成的那句話照詞換行。
 *  5 G35：375 寬的手機在章節地圖和關卡裡，寶石袋只留小寶石的數字，不會被喇叭蓋住；平板直放的小客人，明信片放大，中間不空。
 * 只換樣子，題目、語音都沒有動。window.__a34oldw=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const cut=p=>{if(!p||!window.PH34||window.__a34oldw)return;delete p.dataset.w34;p.querySelectorAll('wbr,br.b34').forEach(w=>w.remove());p.normalize();window.PH34(p)};
const watch=()=>{const p=document.querySelector('.stage>.talk .prompt');if(!p||p.dataset.ob34||typeof MutationObserver!=='function')return;p.dataset.ob34='1';const mo=new MutationObserver(()=>{mo.disconnect();try{cut(p)}finally{on()}}),on=()=>mo.observe(p,{childList:true,subtree:true,characterData:true});cut(p);on();p.__re34=()=>{mo.disconnect();try{cut(p)}finally{on()}}};
/* 題目列的寬度或字級變了（換題型、轉方向）：重排一次 */
const again=()=>{const p=document.querySelector('.stage>.talk .prompt');if(p&&p.__re34&&p.__w34&&!p.classList.contains('sz34')&&p.__w34!==p.clientWidth+'|'+getComputedStyle(p).fontSize)p.__re34()};let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const p=document.querySelector('.stage>.talk .prompt');if(p&&p.__re34)p.__re34()},220)});
if(typeof setPrompt==='function'){const _sp=setPrompt;setPrompt=function(){const r=_sp.apply(this,arguments);try{watch()}catch(e){console.log('n34aa',e)}return r}}
const lab=()=>{if(window.PH34&&!window.__a34oldw)document.querySelectorAll('.stage .play .quiz .qcard .lbl:not([data-w34])').forEach(e=>{if(e.textContent.length>3)window.PH34(e)})};
if(typeof renderQ==='function'){const _rq=renderQ;renderQ=function(){const r=_rq.apply(this,arguments);try{lab();Promise.resolve().then(lab);setTimeout(()=>{lab();again()},80);setTimeout(again,420)}catch(e){console.log('n34aa',e)}return r}}
const end=()=>{if(window.PH34&&!window.__a34oldw)document.querySelectorAll('#screen p,#screen h2').forEach(e=>window.PH34(e))};
['chend','finale'].forEach(k=>{if(typeof SCREENS[k]!=='function')return;const _f=SCREENS[k];SCREENS[k]=function(){const r=_f.apply(this,arguments);try{end();[60,400].forEach(t=>setTimeout(end,t))}catch(e){console.log('n34aa',e)}return r}});
/* 共用的小提示 #toast：照詞換行、最多兩行（放不下字縮一點）；有結束卡、小卡的時候站到卡片上緣外面，不蓋到標題 */
const CARD='.overlay .card,.tw33ec,.tw33be,.hs31ec,.dt32ec,.ps30ecard,.s12ecard';
{let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';document.body.appendChild(t)}
 const pos=()=>{if(window.__a34oldw||!t.textContent)return;t.style.removeProperty('top');t.classList.remove('lo34');const c0=getComputedStyle(t),h=t.offsetHeight,H=innerHeight;if(document.body.dataset.scr==='storyhouse')return;const y=parseFloat(c0.top)||70,min=Math.max(6,y-64);let hit=null;document.querySelectorAll(CARD).forEach(c=>{const b=c.getBoundingClientRect();if(b.width<120||b.height<90||getComputedStyle(c).visibility==='hidden')return;let T=b.top;c.querySelectorAll(':scope>h2,:scope>h3').forEach(e=>{const q=e.getBoundingClientRect();if(q.height)T=Math.min(T,q.top)});if(y+h+8>T&&y<b.bottom){let bb=0;c.querySelectorAll('button').forEach(e=>{const q=e.getBoundingClientRect();if(q.height)bb=Math.max(bb,q.bottom)});hit={T,B:b.bottom,bb}}});if(!hit)return;let q=hit.T-h-10;if(q<min){q=hit.B+10+h<=H-6?hit.B+10:min;if(q===min&&hit.bb){/* 手機橫放：卡片上下都滿了，小一號站在按鈕下面、壓著卡片的下緣 */t.classList.add('lo34');const h2=t.offsetHeight,z=H-hit.bb-6;if(z>=h2)q=hit.bb+5+(z-h2)/2;else t.classList.remove('lo34')}}t.style.top=Math.round(q)+'px'};
 const fit=()=>{if(window.__a34oldw||!window.PH34)return;delete t.dataset.w34;window.PH34(t);t.style.removeProperty('font-size');t.style.removeProperty('width');t.classList.remove('lo34');const n=()=>{const c=getComputedStyle(t);return Math.round((t.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom))/parseFloat(c.lineHeight))};for(let f=16;n()>2&&f>12;f--)t.style.fontSize=f+'px';if(n()>1){const g=document.createRange();g.selectNodeContents(t);const k=t.getBoundingClientRect().width/t.offsetWidth||1,L=[...g.getClientRects()].filter(q=>q.width>1);if(L.length)t.style.width=Math.ceil((Math.max(...L.map(q=>q.right))-Math.min(...L.map(q=>q.left)))/k)+43+'px'}pos();[380,900].forEach(m=>setTimeout(pos,m))};
 if(typeof MutationObserver==='function'){const mo=new MutationObserver(()=>{mo.disconnect();try{fit()}catch(e){console.log('n34aa',e)}finally{on()}}),on=()=>mo.observe(t,{childList:true});on()}}
/* 主角的提示泡泡 #petbub（「不用怕答錯，點點看吧！」）：會蓋到答案的時候，搬到主角左邊的空地；還是放不下才縮小。不會蓋到答案的照原位 */
const bubR=()=>{const b=document.getElementById('petbub'),st=b&&b.closest('.stage'),pl=st&&st.querySelector('.play'),tm=b&&b.parentNode;if(!b||!pl)return;b.classList.remove('sd34','up34');['left','top','width','font-size','visibility'].forEach(k=>b.style.removeProperty(k));if(window.__a34oldw||b.hidden||!b.offsetWidth||st.querySelector('.p34L')||st.classList.contains('q8full'))return;
 const T=tm.getBoundingClientRect(),k=T.width/tm.offsetWidth||1,P=pl.getBoundingClientRect(),S0=st.getBoundingClientRect(),bx=e=>{const q=e.getBoundingClientRect();return [q.left,q.top,q.right,q.bottom]},ov=(a,c)=>Math.max(0,Math.min(a[2],c[2])-Math.max(a[0],c[0]))*Math.max(0,Math.min(a[3],c[3])-Math.max(a[1],c[1]));
 const A=[...pl.querySelectorAll('button,[role="button"],.qcard,.tile,input')].filter(e=>e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden').map(bx).filter(q=>q[2]-q[0]>8&&(q[2]-q[0])*(q[3]-q[1])<P.width*P.height*.6);const hit=q=>A.reduce((n,a)=>n+ov(q,a),0);
 const w0=b.offsetWidth*k,h0=b.offsetHeight*k,x0=T.left+b.offsetLeft*k,y0=T.top+b.offsetTop*k;if(hit([x0,y0,x0+w0,y0+h0])<30)return;
 const pr=tm.querySelector('.pr'),pt=document.getElementById('pet');if(!pr||!pr.getBoundingClientRect().width)return;const H=bx(pr),E=pt&&pt.offsetWidth?(()=>{let q=null,n=0;for(const e of pt.querySelectorAll('path,ellipse,circle,rect,image')){if(n++>400)break;if(e.closest('defs,clipPath,mask'))continue;const z=e.getBoundingClientRect();if(z.width<1||z.height<1)continue;q=q?[Math.min(q[0],z.left),Math.min(q[1],z.top),Math.max(q[2],z.right),Math.max(q[3],z.bottom)]:[z.left,z.top,z.right,z.bottom]}const z=bx(pt);return q?[Math.max(q[0],z[0]),Math.max(q[1],z[1]),Math.min(q[2],z[2]),Math.min(q[3],z[3])]:z})():null,L=S0.left+10,hw=H[2]-H[0],hd=[H[0]+hw*.2,H[1],H[2]-hw*.2,H[1]+(H[3]-H[1])*.45],pd=E?[E[0],E[1],E[2],E[1]+(E[3]-E[1])*.6]:null;let best=null;b.classList.add('sd34');
 for(const f of [16,15,14])for(const [R,far,cap] of [[H[0]+hw*.12-12,0,999],[E?E[0]-8:0,1,999],[S0.right-10,.6,132],[S0.right-10,.6,176],[S0.right-10,.6,230]]){const up=cap<999,mw=Math.min(cap,R-L);if(mw<126)continue;b.style.fontSize=f+'px';b.style.width='max-content';let w=Math.min(b.offsetWidth*k,mw);b.style.width=w/k+'px';{const g=document.createRange();g.selectNodeContents(b);const q=[...g.getClientRects()].filter(z=>z.width>1);if(q.length>1){const z=b.offsetWidth*k/(b.getBoundingClientRect().width||1);w=Math.min(w,Math.ceil((Math.max(...q.map(e=>e.right))-Math.min(...q.map(e=>e.left)))*z)+30*k);b.style.width=w/k+'px'}}const h=b.offsetHeight*k,ln=Math.round((h/k-18)/(f*1.35));
  for(let y=up?P.top:Math.max(P.top,H[1]-h);y+h<=(up?H[1]-8:S0.bottom-4);y+=4){const q=[R-w,y,R,y+h],v=hit([q[0]-2,q[1]-3,q[2]+2,q[3]+3])*50+ov(q,hd)*20+(pd?ov(q,pd)*6:0)+(16-f)*260+far*300+Math.max(0,ln-2)*900+(up?H[1]-8-y-h:Math.abs(y+h/2-(H[1]+(H[3]-H[1])*.36)))*3;if(!best||v<best.v)best={v,x:q[0],y,w,f,up,hit:hit(q)}}}
 if(!best){b.classList.remove('sd34');['width','font-size'].forEach(k=>b.style.removeProperty(k));return}b.style.fontSize=best.f+'px';b.style.width=best.w/k+'px';b.style.left=(best.x-T.left)/k+'px';b.style.top=(best.y-T.top)/k+'px';b.classList.toggle('up34',!!best.up);/* 手機橫放整個排滿、哪裡都會蓋到答案：只念，不顯示（跟聽寫題、大冒險一樣） */if(best.hit>220&&innerHeight<=520)b.style.visibility='hidden'};
{let cur=null,mo=null,tb=0;const watchB=()=>{const b=document.getElementById('petbub');if(!b||b===cur||typeof MutationObserver!=='function')return;cur=b;if(mo)mo.disconnect();const on=()=>mo.observe(b,{childList:true,attributes:true,attributeFilter:['hidden']});mo=new MutationObserver(()=>{mo.disconnect();try{if(!b.hidden&&!window.__a34oldw&&window.PH34){delete b.dataset.w34;window.PH34(b)}bubR();clearTimeout(tb);tb=setTimeout(()=>{if(!b.hidden&&b.isConnected)try{bubR()}catch(e){}},350)}catch(e){console.log('n34aa',e)}finally{on()}});on()};
 if(typeof SCREENS.stage==='function'){const _s=SCREENS.stage;SCREENS.stage=function(){const r=_s.apply(this,arguments);try{watchB()}catch(e){console.log('n34aa',e)}return r}}addEventListener('resize',()=>setTimeout(()=>{try{bubR()}catch(e){}},240))}
const css=document.createElement('style');css.id='a34cssa';css.textContent=`
.stage>.talk .prompt.w34{word-break:keep-all;overflow-wrap:anywhere;text-wrap:pretty}
.stage>.talk .prompt.tg34>.qtag{display:table;margin:0 0 4px;vertical-align:baseline;line-height:1.3}
.stage>.talk .prompt.sz34{font-size:var(--q34)!important}
#petbub.w34{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
#petbub.sd34{right:auto;bottom:auto;margin:0;max-width:none;box-sizing:border-box;line-height:1.35;padding:7px 13px}
#petbub.sd34::after{right:-18px;top:calc(50% - 9px);border:9px solid transparent;border-left-color:#FFF2CF}
#petbub.sd34.up34::after{right:26px;top:100%;border:9px solid transparent;border-top-color:#FFF2CF}
#toast.w34{box-sizing:border-box;width:max-content;max-width:min(560px,calc(100vw - 124px));padding:9px 20px 10px;border-radius:24px;line-height:1.35;text-align:center;word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
#toast.w34.lo34{padding:3px 16px 4px;font-size:15px;white-space:nowrap;width:max-content!important;max-width:none}
body[data-scr="storyhouse"] #toast.w34{max-width:min(560px,calc(100vw - 52px))}
body:is([data-scr="chend"],[data-scr="finale"]) #screen :is(p,h2).w34{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
@media (max-width:600px),(max-height:520px){body:not([data-scr="title"]) #sky>svg :is([mask*="mmk"],[filter*="#mg"]){display:none}}
.stage .play .quiz .qcard .lbl.w34{word-break:keep-all;overflow-wrap:anywhere;text-wrap:balance}
@media (max-width:380px){body:is([data-scr="map"],[data-scr="stage"]) #bar #wallet .w31b{display:none!important}}
@media (min-width:700px) and (min-height:900px) and (orientation:portrait){
 #screen .v25st .v25pnl{width:min(720px,92%);top:18px;gap:18px}
 #screen .v25st .v25pnl .v25pc:not(.back) .v25pci{aspect-ratio:2/1.150}
 #screen .v25st .v25pnl .v25pc .v25pct{padding:18px 26px 16px;gap:8px}#screen .v25st .v25pnl .v25pc .v25pct p{font-size:26px}#screen .v25st .v25pnl .v25pc .v25sig{font-size:22px!important}
 #screen .v25st .v25pnl .v25pc .v25stamp{width:72px;right:14px;top:14px}#screen .v25st .v25pnl .v25pc .v25pct p.l1{padding-right:80px}
 #screen .v25st .v25pnl .v25tip{font-size:24px;padding:9px 22px}#screen .v25st .v25pnl .v25btns .btn,#screen .v25st .v25pnl .v25btns .btn2{min-height:72px;min-width:200px;font-size:28px}
}
@media (min-width:700px) and (min-height:600px){
 .stage .play>.quiz:only-child:has(>.qcard .lbl){gap:clamp(16px,2.100vw,26px)}
 .stage .play>.quiz:only-child>.qcard:not(.eapc):not(.eaw):has(.lbl){width:clamp(206px,min(21.500vw,31vh),258px);aspect-ratio:.92;padding:14px 12px;gap:10px}
 .stage .play>.quiz:only-child:has(>.qcard:nth-child(4))>.qcard:not(.eapc):not(.eaw):has(.lbl){width:clamp(196px,min(19vw,29vh),232px)}
 .stage .play>.quiz:only-child:has(>.qcard:nth-child(5))>.qcard:not(.eapc):not(.eaw):has(.lbl){width:clamp(160px,min(15.500vw,24vh),190px)}
 .stage .play>.quiz:only-child>.qcard:not(.eapc):not(.eaw):has(.lbl) .emo{font-size:clamp(104px,min(12.500vw,16vh),138px)!important}
 .stage .play>.quiz:only-child>.qcard:not(.eapc):not(.eaw) .lbl{font-size:clamp(22px,2.250vw,27px)!important;line-height:1.3!important}
}
@media (min-width:700px) and (min-height:900px) and (orientation:portrait){
 .stage .play>.quiz:only-child>.qcard:not(.eapc):not(.eaw):has(.lbl){width:clamp(206px,28.500vw,250px)}
 .stage .play>.quiz:only-child:has(>.qcard:nth-child(4)):not(:has(>.qcard:nth-child(5))){max-width:min(100%,600px);margin-inline:auto}
}
`;document.head.appendChild(css);
}catch(e){console.log('n34aa',e)}}).toString()+')()')})();
