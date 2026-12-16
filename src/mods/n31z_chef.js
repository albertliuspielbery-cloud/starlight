// 3.1（遊戲 7.1.0）主對話：小小廚師版面修正 —— 2026-12-15 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室）
// 1. 2.9 把盤子 svg 設成 z-index:1，蓋住了「數一數／是什麼形狀」的選項，點了沒反應（12/14 女兒 iPad）。選項改到最上層。
// 2. 題目只出現一次（上方字幕已經有，選項上面那行藏起來）；問問題時盤子往下讓位，選項不疊在點心上。
// 3. 上方步驟列做完的不再變淡，改成打勾。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
 const css=`.ch5.gb9chef .ch5nums{z-index:3}
.ch5.gb9chef .ch5nums p{display:none}
.ch5.gb9chef.n31ask .ch5board{padding-top:96px;box-sizing:border-box}
@media (max-width:560px),(max-height:520px){.ch5.gb9chef.n31ask .ch5board{padding-top:78px}}
.ch5.gb9chef .ch5ci.done{opacity:1;position:relative}
.ch5.gb9chef .ch5ci.done::after{content:'';position:absolute;right:-3px;bottom:-3px;width:14px;height:14px;border-radius:50%;background:#6FE3A8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3.5 7.2 L6 9.6 L10.5 4.6' stroke='%23fff' stroke-width='2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat;box-shadow:0 0 0 2px #fff}
.ch5.gb9chef .ch5it.g26form span svg{width:72%;height:72%}
.ch5.gb9chef .ch5it.g26form{animation:n31pop .35s ease-out both}
@keyframes n31pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.ch5.gb9chef .ch5it.g26form{animation:none}}
body.lite .ch5.gb9chef .ch5it.g26form{animation:none}`;
 const st=document.createElement('style');st.id='n31chef';st.textContent=css;document.head.appendChild(st);
 // 問問題時（#ch5nums 裡有按鈕）幫 .ch5 加 n31ask
 let mo=null;const watch=()=>{try{const n=document.getElementById('ch5nums'),root=document.querySelector('#screen .ch5');if(!n||!root)return;
  const upd=()=>root.classList.toggle('n31ask',!!n.querySelector('button'));upd();
  if(mo)mo.disconnect();mo=new MutationObserver(upd);mo.observe(n,{childList:true,subtree:true})}catch(e){console.log('n31z_chef watch',e)}};
 if(typeof SCREENS!=='undefined'&&SCREENS.chef5&&!SCREENS.chef5.__n31){const _c=SCREENS.chef5;SCREENS.chef5=function(){const r=_c.apply(this,arguments);try{setTimeout(watch,0)}catch(e){}return r};SCREENS.chef5.__n31=1}
}catch(e){console.log('n31z_chef',e)}}).toString()+')()')})();
