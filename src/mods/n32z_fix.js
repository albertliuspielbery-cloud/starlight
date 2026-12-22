/* 3.2 審查後的小修（2026-12-22 星光工作室 Starlight Studio）
 * 1. 手作小工坊選單：手機橫放「開始做！」「我的作品」固定在下面看得到，中間的選項自己捲。
 *    原因：n29e 的 .cr23.h29up>*{position:relative} 蓋過選單原本的 absolute，選單被往下推出畫面（大冒險的注音卡是同一種錯）。
 * 2. 大地圖打開時，自動捲到現在這一章（以前都停在第一段，要自己往下滑）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const css=document.createElement('style');css.id='n32z-css';css.textContent=`
.cr23.h29up>.cr23menu{position:absolute;inset:0;z-index:3;overflow:hidden}
.cr23menu .cr23mc{max-height:100%;overflow:hidden}
.cr23menu .cr23opts{flex:0 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;align-content:start;grid-auto-rows:max-content;padding:3px}
.cr23menu .cr23mh,.cr23menu .cr23row2{flex:none}
@media (orientation:portrait) and (max-height:900px){.cr23menu .cr23row2{flex-wrap:nowrap;gap:8px}.cr23menu .cr23go,.cr23menu .cr23gal{min-width:0;flex:1 1 0;padding-left:8px;padding-right:8px}}
@media (max-height:480px) and (orientation:landscape){
 .cr23.h29up>.cr23menu{padding:4px 8px}
 .cr23menu .cr23mc{padding:8px 12px;gap:6px}
 .cr23menu .cr23mh{display:none}
 .cr23menu .cr23row2{margin:0}
 .cr23menu .cr23go,.cr23menu .cr23gal{min-height:46px;padding-top:4px;padding-bottom:4px}
}`;document.head.appendChild(css);
const _w=SCREENS.world;SCREENS.world=function(mode){const r=_w.apply(this,arguments);
 if(mode!=='intro'){try{const ns=[...document.querySelectorAll('.wnode')];let c=ns.findIndex(x=>x.classList.contains('now'));if(c<0)c=Math.min(ns.length-1,S.chDone|0);
   ns.forEach((x,i)=>x.style.setProperty('--dl',(Math.min(10,Math.abs(i-c))*.04).toFixed(2)+'s'))}catch(e){}   // 從現在這一章開始往外冒出來，不用等前面六十幾個
  const f=()=>{try{if(S.screen!=='world')return;const n=document.querySelector('.wnode.now')||[...document.querySelectorAll('.wnode.open,.wnode.done')].pop();if(!n)return;const b=n.getBoundingClientRect();if(b.top>=80&&b.bottom<=innerHeight-20)return;n.scrollIntoView({block:'center'})}catch(e){}};requestAnimationFrame(f);setTimeout(f,120)}
 return r}
}catch(e){console.log('n32z_fix',e)}}).toString()+')()')})();
