/* ================= 3.3 小手機的三個小修（n34eb_g33.js）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只有樣式，沒有動玩法、句子、寶石、存檔。
 *  1 首頁：小手機橫放（667×375）原本被當成直放，主角縮成一小塊。改成跟大一點的手機橫放一樣：左邊城堡和主角、右邊按鈕。
 *  2 闖關上面那排：375 寬的手機，寶石數和喇叭分開。
 *  3 手作、廚師的選單：左右滑的箭頭移到上面那一排的中間，不蓋住下面那排的價錢。
 *  4 結束卡的「新食譜」牌子：名字很長時在冒號後面換行，不凸出卡片。
 * window.__e34cold=1 看改之前的樣子（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const css=document.createElement('style');css.id='n34eb-css';css.textContent=`
@media (orientation:landscape) and (max-height:500px) and (max-width:720px){
.title.home2{display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);align-items:center;align-content:stretch;justify-content:normal;gap:14px;padding-top:0}
.title.h28.home2 .art{width:auto;height:min(66vh,480px)!important}.title.home2 .art .pr{left:7%!important;height:94%!important}.title.h28.home2 .art .petw{flex:0 0 auto;height:50%;margin-right:-5%}.title.h28 .art svg.castleback{transform:translateX(-5%);bottom:-2%}
.title.h28.home2 .panel{width:auto;padding-top:46px}.title.h28.home2 .logo{margin-top:0}.title.h28.home2 .logo h1{font-size:42px}
.title.h28.home2 .actions{margin-top:10px;gap:12px}.title.h28.home2 .actions #go{height:70px;font-size:29px}.title.h28 .tiles{gap:10px}.title.h28 .tiles>.tile{height:80px!important}}
@media (orientation:portrait) and (max-width:385px){body #bar .icons{gap:4px!important}body #bar #btnHome{margin-left:4px!important}body #bar .icons .ibtn{width:44px!important;height:44px!important}}
@media (orientation:portrait) and (max-width:365px){body #bar .icons{gap:2px!important}body #bar #btnHome{margin-left:2px!important}body #bar .lefty{gap:3px!important}body #bar #prog{font-size:14px;padding-left:5px!important;padding-right:5px!important}body #bar #wallet{font-size:15px;padding-left:4px!important;padding-right:6px!important}}
.m34k:not(.low) .m34kw:has(>.sc) .m34ka{top:calc(24.500% - 4px)}
.overlay .gb9got{box-sizing:border-box;max-width:100%}.overlay .gb9got b{min-width:0;word-break:keep-all;overflow-wrap:anywhere;line-height:1.35}
@media (max-width:430px){.overlay .gb9got{padding:6px 12px;gap:8px}.overlay .gb9got :is(span,.gb9shop){width:48px;height:48px}.overlay .gb9got b{font-size:17px}}
`;document.head.appendChild(css);if(window.__e34cold)css.disabled=true;
}catch(e){console.log('n34eb',e);window.__e34b=String(e&&e.stack||e)}}).toString()+')()')})();
