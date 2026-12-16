/* ================= 3.1 寵物 蜜蜂嗡嗡、小倉鼠豆豆（n31g_pets.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 圖在 n31e_art.js（PET61）。這個檔：
 * 1. 接上 2.8 寵物走路系統（PET28.def）：蜜蜂用新的步態「buzz 飛」，倉鼠是正面坐姿、走路時站起來（PET28.quad）。
 * 2. 蜜蜂「飛」的部位動作：翅膀快速拍（部位）、身體上下輕飄、往前飛時身體往前傾、轉彎時身體傾斜一下、停在花上時翅膀收起來慢慢拍；觸角晃、眨眼。
 *    倉鼠：鬍鬚抖、鼻子動、捧著種子啃、眨眼。全部只動部位，整隻不放大縮小；lite／reduced-motion：翅膀慢拍、不飄、其他停。
 * 3. petSVG 認得 bee31、hamster31（ICONPET；別人已經登記就不重複）。
 * 4. 呼叫 S61.hook()：小學運動服 gym31／b_gym31 登記進衣櫃、黃色通學帽 cap31 畫在頭上。
 * 寵物小屋的「換蜜蜂」流程、停在花上的位置、豆豆的頒獎，下一階段再接（介面見 dev/art31_api.txt）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const KS=['bee31','hamster31'];
// petSVG 認得新寵物（A31 先登記了就不動）
try{KS.forEach(id=>{if(typeof ICONPET==='undefined'||ICONPET[id])return;const key='i:p31_'+id;
  Object.defineProperty(ICONART,key,{configurable:true,get(){try{const P=window.PET61;if(P&&typeof P[id]==='function')return P[id]('')}catch(e){console.log('p31 art',e)}return ICONART['🐝']||ICONART['🐹']||''}});
  ICONPET[id]=key})}catch(e){console.log('p31 iconpet',e)}
setTimeout(()=>{try{const P=window.PET61;if(!P)return;
  KS.forEach(id=>{try{if(typeof ACCANCH!=='undefined'&&!ACCANCH[id]&&P.anchor[id])ACCANCH[id]=Object.assign({},P.anchor[id]);if(window.__p19&&__p19.K&&!__p19.K[id]&&P.p19[id])__p19.K[id]=P.p19[id]}catch(e){}});
  if(window.PET28&&typeof PET28.def==='function'){
   PET28.def('bee31',Object.assign({},P.rig.bee31));
   PET28.def('hamster31',Object.assign({},P.rig.hamster31,{walk:PET28.quad({c:'#F2B872',c2:'#FFF4E2',sh:'#D8965A',tail:'none',foot:'#FFB0C0',y:74,deco:'<ellipse cx="44" cy="68" rx="7" ry="3" fill="#FFFFFF" opacity=".25"/>'})}))}
  if(window.S61&&typeof S61.hook==='function')S61.hook()}catch(e){console.log('p31 def',e)}},0);
// 蜜蜂：換到以後重開遊戲也在寵物清單裡（A31 的 BIG31 只在換的那一刻放進 ITEMS）
const beeItem=()=>{try{if(owns('bee31')&&!ITEMS.some(x=>x.id==='bee31')){const it={id:'bee31',slot:'pet',name:'小蜜蜂嗡嗡',price:0,big31:10};ITEMS.push(it);if(typeof ITEM!=='undefined')ITEM.bee31=it}}catch(e){}};
beeItem();setTimeout(beeItem,0);
// 寵物小屋：還沒換到蜜蜂時，選寵物那排最後多一格「蜜蜂剪影＋大寶石×10」，點了走 BIG31.buy('bee31')
function beeTile(){try{if(S.screen!=='pethouse'||!window.BIG31||owns('bee31'))return;const side=document.querySelector('.pside');if(!side||side.querySelector('.p31bee'))return;
 const sil=window.PET61?PET61.sil('bee31',''):'';const gem=(()=>{try{return BIG31.art?BIG31.art(20):''}catch(e){return ''}})();
 const b=document.createElement('button');b.type='button';b.className='p31bee';b.setAttribute('aria-label','小蜜蜂嗡嗡（用大寶石換）');
 b.innerHTML=`<span class="p31s">${sil}</span><span class="p31g">${gem}<b>×10</b></span>`;
 const sw=side.querySelector('.pswitch');if(sw)sw.appendChild(b);else side.appendChild(b);
 b.onclick=()=>{try{sfx('pop')}catch(_){}try{BIG31.buy('bee31',{host:document.getElementById('screen')||undefined,onDone:()=>{try{beeItem();if(owns('bee31')){S.look.pet='bee31';saveP();SCREENS.pethouse()}}catch(e){}}})}catch(e){console.log('p31 buy',e)}}}catch(e){console.log('p31 tile',e)}}
// 寵物小屋：蜜蜂停下來的時候，腳下長出一朵大花，蜜蜂停在花上（翅膀收起來）；飛起來花就淡掉
const PERCH_B=`<g class="b31perch" aria-hidden="true"><path d="M58 104 Q53 124 60 150" stroke="#5DAA5A" stroke-width="5" fill="none"/><ellipse cx="44" cy="128" rx="14" ry="6" fill="#7CC46A" transform="rotate(-30 44 128)"/>`+[0,60,120,180,240,300].map(a=>{const x=(58+Math.cos(a*Math.PI/180)*22).toFixed(1),y=(98+Math.sin(a*Math.PI/180)*9).toFixed(1);return `<ellipse cx="${x}" cy="${y}" rx="15" ry="9" fill="${a%120?'#FF9AB8':'#FFB8CC'}"/>`}).join('')+`<ellipse cx="58" cy="96" rx="15" ry="7" fill="#FFCB4D"/></g>`;
const PERCH_F=`<g class="b31perch" aria-hidden="true">`+[[-26,4,-14],[26,4,14],[0,8,0]].map(([a,b,r],i)=>`<ellipse cx="${58+a}" cy="${100+b}" rx="17" ry="9" fill="${i===2?'#FFB8CC':'#FF9AB8'}" transform="rotate(${r} ${58+a} ${100+b})"/>`).join('')+`</g>`;
function beePerch(){try{if(S.screen!=='pethouse')return;const sv=document.querySelector('#pbig svg[data-pk="bee31"]');if(!sv||sv.querySelector('.b31perch'))return;const fly=sv.querySelector('.b31fly');if(!fly)return;
 sv.classList.add('p31house');fly.insertAdjacentHTML('beforebegin',PERCH_B);fly.insertAdjacentHTML('afterend',PERCH_F)}catch(e){console.log('p31 perch',e)}}
try{new MutationObserver(()=>{if(S.screen==='pethouse')beePerch()}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
if(SCREENS.pethouse){const _p=SCREENS.pethouse;SCREENS.pethouse=function(){beeItem();const r=_p.apply(this,arguments);setTimeout(beeTile,60);setTimeout(beeTile,500);setTimeout(beePerch,80);return r}}
// ---------- CSS ----------
const BA='[data-pk="bee31"]',B='svg'+BA,ON=':is(.g7on,.p8demo,.p31on)';
const css=`
${B} .b31wgL,${B} .b31wgR,${B} .b31an,${B} .b31fly{will-change:transform}
${B}${ON} .b31wgL{animation:b31wl .14s ease-in-out infinite alternate}
${B}${ON} .b31wgR{animation:b31wr .14s ease-in-out infinite alternate}
@keyframes b31wl{from{transform:rotate(10deg)}to{transform:rotate(-30deg)}}
@keyframes b31wr{from{transform:rotate(-12deg)}to{transform:rotate(36deg)}}
${B}${ON} .b31fly{animation:b31hov 1.9s ease-in-out infinite}
@keyframes b31hov{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-1.5deg)}}
${B}${ON} .b31an{animation:b31an 2.6s ease-in-out infinite}${B}${ON} .b31an2{animation-delay:-1.1s;animation-duration:2.2s}
@keyframes b31an{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(8deg)}}
${B}${ON} .b31lg{animation:b31lg 1.9s ease-in-out infinite}
@keyframes b31lg{0%,100%{transform:translateY(0)}50%{transform:translateY(1px)}}
${B}${ON} .b31sh{animation:b31sh 1.9s ease-in-out infinite}
@keyframes b31sh{0%,100%{opacity:1}50%{opacity:.7}}
/* 往前飛（走路＝飛）：身體往前傾、飄高一點、翅膀更快 */
svg.p8r.p8w${BA}${ON}:not(.p8tn) .b31fly{animation:b31go .56s ease-in-out infinite}
@keyframes b31go{0%,100%{transform:translateY(-6px) rotate(7deg)}50%{transform:translateY(-11px) rotate(4deg)}}
svg.p8r.p8w${BA}${ON} .b31wgL,svg.p8r.p8w${BA}${ON} .b31wgR{animation-duration:.08s}
svg.p8r.p8w${BA}${ON} .b31sh{animation:none;opacity:.6}
/* 轉彎：身體傾斜一下（頭先轉，2.8 系統處理鏡像） */
svg.p8r.p8tn${BA} .b31fly{animation:none!important;transform:translateY(-8px) rotate(-13deg);transition:transform .12s ease-out}
/* 停在花上：翅膀收起來，偶爾拍兩下；身體不飄 */
${B} .b31landed{animation:none!important}
${B}${ON} .b31landed .b31wgL{animation:b31restL 3.2s ease-in-out infinite}
${B}${ON} .b31landed .b31wgR{animation:b31restR 3.2s ease-in-out infinite}
@keyframes b31restL{0%,70%,100%{transform:rotate(14deg)}76%,88%{transform:rotate(-14deg)}82%,94%{transform:rotate(12deg)}}
@keyframes b31restR{0%,70%,100%{transform:rotate(-16deg)}76%,88%{transform:rotate(18deg)}82%,94%{transform:rotate(-14deg)}}
svg.p31house .b31perch{opacity:0;transition:opacity .35s ease-out}
svg.p31house:not(.p8w):not(.p8tn) .b31perch{opacity:1;transition:opacity .5s ease-in .45s}
svg.p31house:not(.p8w):not(.p8tn) .b31fly{animation:none!important;transform:translateY(5px);transition:transform .5s ease-in .3s}
svg.p31house${ON}:not(.p8w):not(.p8tn) .b31wgL{animation:b31restL 3.2s ease-in-out infinite}svg.p31house${ON}:not(.p8w):not(.p8tn) .b31wgR{animation:b31restR 3.2s ease-in-out infinite}
svg.p31house:not(.p8w):not(.p8tn) .b31sh{opacity:0}
/* 倉鼠：鬍鬚抖、鼻子動、捧種子啃 */
svg[data-pk="hamster31"]${ON} .h31wh{animation:h31wh 2.8s ease-in-out infinite}
svg[data-pk="hamster31"]${ON} .h31wh2{animation-name:h31wh2;animation-delay:-.1s}
@keyframes h31wh{0%,72%,100%{transform:rotate(0)}78%{transform:rotate(7deg)}84%{transform:rotate(-4deg)}90%{transform:rotate(5deg)}}
@keyframes h31wh2{0%,72%,100%{transform:rotate(0)}78%{transform:rotate(-7deg)}84%{transform:rotate(4deg)}90%{transform:rotate(-5deg)}}
svg[data-pk="hamster31"]${ON} .h31ns{animation:h31ns 1.7s ease-in-out infinite}
@keyframes h31ns{0%,60%,100%{transform:translateY(0)}66%,78%{transform:translateY(-.9px)}72%,84%{transform:translateY(.3px)}}
svg[data-pk="hamster31"]${ON} .h31nib{animation:h31nib 2.4s ease-in-out infinite}
@keyframes h31nib{0%,45%,100%{transform:translateY(0) rotate(0)}50%,60%,70%,80%{transform:translateY(-2px) rotate(-3deg)}55%,65%,75%{transform:translateY(-.4px) rotate(2deg)}}
svg.p8r.p8w[data-pk="hamster31"] .h31nibw{display:none}
@media (prefers-reduced-motion:reduce){${B} .b31fly,${B} .b31an,${B} .b31lg,${B} .b31sh,svg[data-pk="hamster31"] *{animation:none!important}
 ${B} .b31wgL{animation:b31wl .8s ease-in-out infinite alternate!important}${B} .b31wgR{animation:b31wr .8s ease-in-out infinite alternate!important}}
body.lite ${B} .b31fly,body.lite ${B} .b31an,body.lite ${B} .b31lg,body.lite ${B} .b31sh,body.lite svg[data-pk="hamster31"] *{animation:none!important}
body.lite ${B}${ON} .b31wgL{animation:b31wl .8s ease-in-out infinite alternate!important}body.lite ${B}${ON} .b31wgR{animation:b31wr .8s ease-in-out infinite alternate!important}`;
const st=document.createElement('style');st.id='p31css';st.textContent=css+`
.p31bee{position:relative;flex:0 0 64px;width:64px;height:64px;min-width:0;box-sizing:border-box;border-radius:18px;border:2px dashed rgba(255,233,168,.8);background:rgba(255,255,255,.08);padding:4px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.p31bee .p31s svg{width:46px;height:46px;opacity:.85}.p31bee .p31g{position:absolute;right:0;bottom:-6px;display:flex;align-items:center;gap:1px;background:#2E1B5E;border:2px solid #F7C948;border-radius:12px;padding:0 5px;color:#FFE9A8;font-size:14px;line-height:20px}.p31bee .p31g svg{width:16px;height:16px}`;document.head.appendChild(st);
}catch(e){console.log('n31g_pets',e)}}).toString()+')()')})();
