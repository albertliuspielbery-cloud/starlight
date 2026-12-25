/* ================= 3.3 第三輪小修 G30（n34cb_fix5.js，C33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 英文動一動上面三步「看我做／一起做／換你做」：還沒輪到的原本淡到看不見，改成奶油色底、紫色字；正在做的還是金黃色。
 * 2. 腳踏車兜風的提示用切詞換行，不會斷在「停下／來」。
 * 3. 小小攝影師，手機橫放：場景原本只有中間一條、動物很小；改成標題放到上面那一排、拍好的照片和快門放到右邊，場景用滿高度（大約大一半）。玩法、題目、鏡頭大小比例都不變。window.__cboff=1 看修前。 
 * 4. 世界大拼圖，平板直放（G34）：地圖在木框裡，下面的拼圖片放大、排兩三排，不留一大片空桌子。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS==='undefined'||window.__cboff)return;
document.addEventListener('pointerdown',e=>{const c=e.target&&e.target.closest&&e.target.closest('.pz9pc'),v=c&&c.querySelector('.pz9pv');if(!v)return;const q=v.getBoundingClientRect();c.style.setProperty('--gx',(e.clientX-q.left-q.width/2).toFixed(0)+'px');c.style.setProperty('--gy',(e.clientY-q.top-q.height/2).toFixed(0)+'px')},true);
const s=document.createElement('style');s.id='n34cb-css';s.textContent=`
.easteps span{background:#FFFBEF;color:#5B3FA0;border-color:#D9C8F2;font-weight:700;box-shadow:0 2px 5px rgba(40,24,90,.16)}.easteps span.on{background:linear-gradient(#FFE79A,#FFCB52);color:#4A2470;border-color:#fff;box-shadow:0 0 0 2px #F2A93A,0 3px 10px rgba(180,110,20,.35)}
@media (max-height:520px) and (orientation:landscape){
.ph8:has(>#ph8menu[style*="none"]){flex-direction:row;gap:8px}
.ph8:has(>#ph8menu[style*="none"])>.phead{position:absolute!important;left:50%;top:-52px;transform:translateX(-50%);height:46px;min-height:0;margin:0;padding:0;z-index:6;width:auto;max-width:calc(100% - 320px);display:flex;align-items:center}.ph8:has(>#ph8menu[style*="none"])>.phead .gtitle{margin:0;white-space:nowrap;font-size:24px}.ph8:has(>#ph8menu[style*="none"])>.phead .phsp{display:none}
.ph8:has(>#ph8menu[style*="none"])>.ph8stage{min-height:0;min-width:0;margin:0 0 6px 6px;align-self:stretch}
.ph8:has(>#ph8menu[style*="none"])>.ph8bar{flex-direction:column;justify-content:space-between;align-items:center;width:92px;padding:2px 4px 8px;gap:6px}
.ph8:has(>#ph8menu[style*="none"])>.ph8bar .ph8strip{flex:0 0 auto;flex-wrap:wrap;gap:5px;align-content:flex-start}.ph8:has(>#ph8menu[style*="none"])>.ph8bar .ph8slot{flex:0 0 42px;width:42px}
.ph8:has(>#ph8menu[style*="none"])>.ph8bar .ph8shut{width:74px;height:74px}.ph8:has(>#ph8menu[style*="none"])>.ph8bar .ph8shut svg{width:46px;height:46px}}
/* 世界大拼圖，平板直放：拼圖片放大、排成兩三排，把書桌用滿 */
@media (orientation:portrait) and (min-width:521px){.pz9.b33pz .pz9play{justify-content:center;gap:clamp(18px,3vh,40px);padding-bottom:1.5vh;box-sizing:border-box}
.pz9.b33pz .pz9play:not(.land) .pz9tray{gap:clamp(12px,1.7vh,20px);max-width:min(92%,720px)}
.pz9.b33pz .pz9play .pz9pc{flex:0 0 calc(33.3% - 20px);box-sizing:border-box;padding:8px 8px 6px;border-radius:24px}.pz9.b33pz .pz9play .pz9pv,.pz9.b33pz .pz9play .pz9pc[data-k="an"] .pz9pv{width:100%;height:clamp(76px,9.6vh,120px)}.pz9.b33pz .pz9play .pz9pc small{font-size:clamp(18px,2.8vmin,24px);line-height:1.4}
.pz9.b33pz .pz9play .pz9pc:first-child:nth-last-child(-n+4),.pz9.b33pz .pz9play .pz9pc:first-child:nth-last-child(-n+4)~.pz9pc{flex-basis:calc(50% - 24px)}.pz9.b33pz .pz9play .pz9pc:first-child:nth-last-child(-n+4) .pz9pv,.pz9.b33pz .pz9play .pz9pc:first-child:nth-last-child(-n+4)~.pz9pc .pz9pv{height:clamp(100px,13.5vh,168px)}
.pz9.b33pz .pz9play .pz9tag{min-height:clamp(66px,7.4vh,92px);min-width:clamp(170px,27vw,230px);font-size:clamp(24px,3.6vmin,32px)}
/* 拖的時候只剩那一洲的形狀，大小跟地圖差不多，中心對準手指（放開時看的就是手指的位置） */
.pz9.b33pz .pz9play .pz9pc.s9drag{background:none;border-color:transparent;box-shadow:none!important}.pz9.b33pz .pz9play .pz9pc.s9drag small{visibility:hidden}.pz9.b33pz .pz9play .pz9pc.s9drag .pz9pv{transform:translate(var(--gx,0px),var(--gy,0px));filter:drop-shadow(0 6px 5px rgba(60,30,20,.35))}.pz9.b33pz .pz9play .pz9pc.s9drag:first-child:nth-last-child(-n+4) .pz9pv,.pz9.b33pz .pz9play .pz9pc:first-child:nth-last-child(-n+4)~.pz9pc.s9drag .pz9pv{transform:translate(var(--gx,0px),var(--gy,0px)) scale(.75)}}
.pz9.b33pz .gc9sea:not(.sea33){visibility:hidden}
`;document.head.appendChild(s);
}catch(e){console.log('n34cb',e)}}).toString()+')()')})();
