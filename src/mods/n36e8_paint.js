/* ================= 塗色頁的背景（n36e8_paint.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * Albert 12/30：塗色本的背景要跟畫紙分開，不要很混雜。
 * 塗色本每一張圖（各分類、空白畫紙、寶石畫冊）點進去畫的那一頁：原本後面是條紋牆、紫色護牆板、木地板和三團顏料，跟工具混在一起。
 * 換成一整片安靜的深色，跟塗色本清單同一組顏色，照早上、白天、黃昏、晚上變；沒有星星、沒有圖案。畫紙、工具、顏料的位置和大小都不動。
 * window.__calm36=0 可以看舊的樣子。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const md=()=>window.__calm36!==0;
const css=document.createElement('style');css.id='e8css';css.textContent=`
.e8bg{display:none;position:fixed;left:0;right:0;top:0;bottom:calc(-1 * var(--sbleed,0px));z-index:0;pointer-events:none;background:linear-gradient(180deg,#171B5A,#2A2C7C)}
body.t36-day>.e8bg{background:linear-gradient(180deg,#174489,#2C6DB6)}body.t36-dawn>.e8bg{background:linear-gradient(180deg,#2C2E74,#62518F)}body.t36-dusk>.e8bg{background:linear-gradient(180deg,#421A50,#83395C)}
body.c87on>.e8bg{display:block}body.c87on>#c43bg{display:none!important}
body.c87on #screen .c87head .gtitle.gtitle{color:#FFE9A8;-webkit-text-fill-color:#FFE9A8;text-shadow:0 2px 4px rgba(8,10,44,.5)}
body.c87on #screen .park.c87 .c43frame::before,body.c87on #screen .park.c87 .c43frame::after{display:none}body.c87on .ub22 .ub22l{visibility:hidden}
body.c87on #screen .c89shades .c89sd:not(.on) i{box-shadow:inset -3px -4px 0 rgba(0,0,0,.12),0 0 0 2.5px rgba(255,255,255,.92),0 3px 7px rgba(8,10,44,.35)}
body.c87on #screen .park.c87[data-tool="brush"][data-pt="marker"] .c87sizes{opacity:0}
body.c87on #screen .c43undo.c43undo:disabled{opacity:1!important;background:#CDCBE6!important;border-color:#B9B6DA!important;color:#6A6699!important}body.c87on #screen .c43undo.c43undo:disabled b{color:#6A6699!important;opacity:1}body.c87on #screen .c43undo.c43undo:disabled svg{opacity:.55}
`;
const put=()=>{let e=document.querySelector('body>.e8bg');if(!e){const a=document.getElementById('c43bg')||document.getElementById('sky');if(!a||!a.parentNode)return;e=document.createElement('div');e.className='e8bg';e.setAttribute('aria-hidden','true');a.parentNode.insertBefore(e,a.nextSibling)}};
const cs=()=>{const m=md();if(m&&!css.isConnected)document.head.appendChild(css);else if(!m&&css.isConnected)css.remove();if(m)put()};cs();setInterval(cs,4000);
{const _c=colorPic;colorPic=function(){const r=_c.apply(this,arguments);try{cs()}catch(e){}return r}}
}catch(e){console.log('n36e8',e)}}).toString()+')()')})();
