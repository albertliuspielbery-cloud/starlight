/* ================= 3.3 總測找到的三個小地方（n34da_fix.js，D33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 *  1 我的小舞台：跳完舞「跳得好漂亮！」那張卡出來以後，右上角 ✕ 原本按了沒反應 → 現在等於「改一改」（回去排舞步）；從「我的冒險」看的，等於「回我的冒險」。
 *  2 分類題：東西的名字和「1 / 6」原本是白字，在亮的場景上看不到 → 奶油色牌子、深色字。
 *  3 我的畫冊按「去塗色本畫畫」，在塗色本按返回 → 回我的畫冊（從遊樂園進去的照原本回遊樂園）。
 * 玩法、寶石、存檔、說的話都沒有動。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>(r||document).querySelector(s);
/* ---------- 1 ---------- */
document.addEventListener('click',e=>{const x=e.target&&e.target.closest&&e.target.closest('.r99x');if(!x)return;const s=x.closest('.r99show');if(!s||!s.classList.contains('ended'))return;const b=$1('.r99end [data-a="edit"]',s)||$1('.r99end [data-a="back"]',s);if(!b)return;e.preventDefault();e.stopImmediatePropagation();b.click()},true);
/* ---------- 3 ---------- */
let from=0;const lab=()=>{if(!from||S.screen!=='coloring')return;const b=$1('#screen>.park>.phead #pback');if(!b)return;const t='回我的畫冊',sp=b.classList.contains('p88back')?b.querySelector('span:last-child'):null;if((sp||b).textContent!==t){if(sp)sp.textContent=t;else b.textContent=t}if(b.getAttribute('aria-label')!==t)b.setAttribute('aria-label',t);b.onclick=()=>{from=0;try{hush()}catch(e){}go('album')}};
{const _s=show;show=function(n){const p=S.screen;if(n==='coloring'){if(p==='album')from=1;else if(p!=='coloring')from=0}else from=0;const r=_s.apply(this,arguments);if(from){lab();[0,60,300].forEach(t=>setTimeout(lab,t))}return r}}
{const _c=SCREENS.coloring;if(typeof _c==='function')SCREENS.coloring=function(){const r=_c.apply(this,arguments);if(from){lab();setTimeout(lab,60)}return r}}
/* ---------- 2 ---------- */
const st=document.createElement('style');st.id='d34cssa';st.textContent=`
.sortstage .sortitem .lbl{display:inline-block;box-sizing:border-box;max-width:86vw;padding:3px 18px 5px;border-radius:18px;background:linear-gradient(180deg,#FFFEF8,#FFF1D6);color:#4A2A7A;font-size:clamp(21px,2.900vw,28px);font-weight:800;line-height:1.3;box-shadow:0 0 0 3px #FFFFFF,0 4px 0 2px #E6C27C,0 8px 12px rgba(50,30,80,.22)}
.sortstage .sortcount{margin-top:7px;padding:1px 12px;border-radius:999px;background:rgba(74,42,122,.86);color:#FFF3C8;font-size:17px;line-height:1.45}
.sortstage .sortcount:empty,.sortstage .sortitem:empty{display:none}
`;document.head.appendChild(st);
window.FIX34D={lab,from:()=>from};
}catch(e){console.log('n34da',e);window.__d34faerr=String(e&&e.stack||e)}}).toString()+')()')})();
