/* ================= 3.3 走遊戲以後的小修（n34e8_tidy.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子，玩法、句子、寶石都沒有動。
 *  1 跳格子、積木塔的結束條：深紫換成奶油底、紫色抬頭、金邊；按鈕一行一顆，不斷字。小牙醫留著綠色，底色深一點，字才清楚。
 *  2 積木塔「再蓋一張」：進場的動畫會蓋掉置中，結束時往左跳半個寬度；換一個不碰置中的動畫。
 *  3 腳踏車兜風的結束卡：純白方框換成一樣的奶油卡。
 *  4 故事屋：「故事書」的書換一本看得清楚的；「用了 1 顆寶石」放到下面，不蓋書名。
 *  5 手作小工坊玩的時候，步驟和星星加一條底；手作、廚師、挖化石玩的背景加圓角外框。
 *  6 有視窗時，清單的「往下看」箭頭收起來；7 我的小舞台手機直放，第二排舞步卡不再被切到。
 *  8 挖化石在山洞裡，拿掉飛來飛去的小鳥、蝴蝶和樹葉。
 * window.__e34cold=1 看改之前的樣子（比對用，要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const HD='color:#fff;font-weight:400;text-align:center;text-shadow:0 2px 0 rgba(70,30,130,.55);background:radial-gradient(60% 120% at 50% 0,rgba(255,240,190,.55),rgba(255,240,190,0)),linear-gradient(180deg,#B98CF2,#8D5FDB)';
const CARD='background:linear-gradient(180deg,#FFFEF9,#FFF3DC);color:#4A3560;border:4px solid #F4C65E;border-radius:30px;box-shadow:0 0 0 3px rgba(255,244,206,.55),0 12px 28px rgba(40,18,90,.36)';
/* 打開的書：紅色書皮、白色書頁、藍色書籤 */
const BOOK='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M5 17Q19 9 32 17Q45 9 59 17V51Q45 44 32 51Q19 44 5 51Z" fill="#E8586A" stroke="#A8324A" stroke-width="2.4" stroke-linejoin="round"/><path d="M9.500 15.500Q21 9.500 32 16.500V46Q21 39.500 9.500 45Z" fill="#FFFFFF" stroke="#D9A9A0" stroke-width="1.4" stroke-linejoin="round"/><path d="M54.500 15.500Q43 9.500 32 16.500V46Q43 39.500 54.500 45Z" fill="#FFF6E2" stroke="#D9A9A0" stroke-width="1.4" stroke-linejoin="round"/><path d="M14 22Q21 19 27.500 22.500M14 28Q21 25 27.500 28.500M14 34Q21 31 27.500 34.500" fill="none" stroke="#8A78C8" stroke-width="2.4" stroke-linecap="round"/><path d="M43 21.500l2.300 4.700 5.200.7-3.800 3.600.9 5.100-4.600-2.500-4.600 2.500.9-5.100-3.800-3.600 5.200-.7Z" fill="#FFC93A" stroke="#E08A1E" stroke-width="1.200" stroke-linejoin="round"/></svg>';
const icon=()=>{if(window.__e34cold||S.screen!=='storyhouse')return;const e=document.querySelector('#screen .sh93tab[data-t="book"] .sh93ic');if(e&&!e.dataset.e34){e.dataset.e34='1';e.innerHTML=BOOK}};
{const f=SCREENS.storyhouse;if(typeof f==='function')SCREENS.storyhouse=function(){const r=f.apply(this,arguments);try{icon();Promise.resolve().then(icon);setTimeout(icon,200)}catch(e){}return r}}
/* 對話框、小牙醫結束條：只在標點或詞的中間斷行（字一換就重新切一次，字的內容不變） */
const cut=(e,cls)=>{const L=e.children.length?[]:e.textContent.trim().match(/[^，。！？、]+[，。！？、]*/g)||[];if(L.length>1)e.innerHTML=L.map(x=>`<span class="sg38">${x.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</span>`).join('');return L.length>1};
const ph=e=>{try{if(!e)return;if(cut(e)&&/flex/.test(getComputedStyle(e).display)){const w=document.createElement('span');w.className='sg39';while(e.firstChild)w.appendChild(e.firstChild);e.appendChild(w)}if(window.PH34){delete e.dataset.w34;PH34(e)}}catch(x){}};
const BUB={chef5:'#ch5bub',fossil26:'#f26say',bike8:'#bk8bub',vine6:'#vn6bub',dent32:'.dt32stage'};
Object.keys(BUB).forEach(k=>{const f=SCREENS[k];if(typeof f!=='function')return;SCREENS[k]=function(){const r=f.apply(this,arguments);if(window.__e34cold)return r;let n=0;const go=()=>{if(S.screen!==k)return;const e=document.querySelector('#screen '+BUB[k]);if(!e){if(n++<20)setTimeout(go,300);return}if(e.__p34)return;e.__p34=1;
 const run=()=>{mo.disconnect();if(k==='dent32'){const h=e.querySelector('.dt32ec h3');if(h&&!h.dataset.w34){h.dataset.w34='1';cut(h)}}else ph(e.querySelector('p')||e);if(e.isConnected)mo.observe(e,{childList:true,subtree:k!=='dent32',characterData:k!=='dent32'})};const mo=new MutationObserver(run);run()};go();return r}});
const css=document.createElement('style');css.id='n34e8-css';css.textContent=`
/* 1 跳格子、積木塔、小牙醫 */
#screen .hs31ec,#screen .tw33ec{box-sizing:border-box;${CARD};padding:0 16px 14px;overflow:hidden}
#screen .hs31ec{width:min(92%,480px)}
#screen .hs31ec h3,#screen .tw33ec h3{margin:0 -16px 8px;padding:7px 14px 9px;line-height:1.25;white-space:nowrap;${HD}}
#screen .hs31ec p,#screen .tw33ec p{color:#4A3560;text-wrap:balance}#screen .hs31nb1 small{color:#6A4A96;font-size:16px}
#screen .hs31ec .hs31gem,#screen .tw33ec .tw33gem{color:#C8551E;font-weight:700}
#screen .hs31eb,#screen .tw33ec .tw33eb{flex-wrap:wrap;gap:10px}#screen .hs31eb :is(.btn,.btn2){white-space:nowrap;flex:0 0 auto;margin:0}
#screen .dt32ec{box-sizing:border-box;width:min(92%,480px);background:linear-gradient(180deg,#2C8674,#1F6757);border:4px solid #BFEBDD}
#screen .dt32ec small{color:#FFFFFF;font-size:16px}
/* 2 積木塔：進場動畫不碰置中 */
@keyframes e34up{from{translate:0 26px;opacity:0}to{translate:0 0;opacity:1}}#screen .tw33be{animation:e34up .4s ease-out backwards}
/* 3 腳踏車兜風 */
#screen .rdend{background:radial-gradient(circle at 50% 42%,rgba(255,238,190,.20),rgba(44,24,100,.46) 78%)}
#screen .rdend>.rdcard{${CARD};padding:0 18px 14px}#screen .rdend>.rdcard>h2{margin:0 -18px 8px;padding:7px 14px 9px;line-height:1.25;border-radius:24px 24px 0 0;${HD}}
#screen .rdend .rdel{color:#4A3560;text-wrap:balance}#screen .rdend .rdgot figure{background:#FFFFFF;box-shadow:0 0 0 2px #F0DDB4;color:#4A3560}#screen .rdend .rdgot figure.sp{background:#FFF1C4;box-shadow:inset 0 0 0 3px #FFC63A}
/* 4 故事屋：用了幾顆寶石放下面 */
body[data-scr="storyhouse"] #toast{top:auto;bottom:calc(172px + env(safe-area-inset-bottom,0px))}
@media (min-width:601px){body[data-scr="storyhouse"] #toast{left:calc(26px + env(safe-area-inset-left,0px));bottom:calc(22px + env(safe-area-inset-bottom,0px));transform:none;animation-name:e34tst}}@keyframes e34tst{0%{opacity:0}12%,80%{opacity:1}100%{opacity:0}}
/* 5 手作的步驟、玩的背景 */
#screen .cr23>.cr23top:not([hidden]){align-self:center;width:max-content;max-width:100%;box-sizing:border-box;padding:3px 18px 4px;border-radius:999px;background:rgba(58,36,120,.86);box-shadow:0 0 0 2px rgba(255,226,160,.75)}
#screen .cr23 .cr23dots i::before{color:rgba(255,255,255,.42)}
#screen>:is(.cr23,.ch5,.f26).v22bgon:not(.m34rt){border-radius:26px;box-shadow:0 0 0 4px rgba(255,255,255,.75)}#screen>.ch5.v22bgon:not(.m34rt){overflow:hidden}
@media (max-height:500px) and (orientation:landscape){#screen :is(.hs31ec,.dt32ec){display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:18px;row-gap:2px;align-items:center;justify-items:center;width:min(96%,560px);max-height:96%;padding-bottom:10px}#screen :is(.hs31ec,.dt32ec)>*{grid-column:2;margin:2px 0}#screen :is(.hs31ec,.dt32ec)>h3{grid-column:1/-1;justify-self:stretch;font-size:20px}#screen .hs31ec>h3{margin:0 -16px 6px;padding:3px 14px 5px}#screen :is(.hs31nb1,.dt32nb1){grid-column:1!important;grid-row:2/span 3;width:96px}#screen :is(.hs31ec,.dt32ec) p{font-size:18px}}
#screen :is(#ch5bub,#f26say,#bk8bub,#vn6bub){text-wrap:balance}.sg38{display:inline-block}.sg39{display:block;flex:1 1 auto;min-width:0;text-align:center;text-wrap:balance}
/* 6 有視窗的時候，清單的「往下看」箭頭收起來 */
body:has(.overlay) .m34pn{visibility:hidden}
/* 8 挖化石在山洞裡：沒有小鳥、蝴蝶、樹葉 */
#screen .f26.gc9fs>.gc9amb,#screen .f26.gc9fs .gc9fly{display:none!important}
/* 7 我的小舞台手機直放：加長、骰子排一排，舞步卡兩排都看得到 */
@media (max-width:600px) and (orientation:portrait){#screen .r99ed .r99top{height:clamp(110px,24.500vh,300px)}#screen .r99ed .r99side{display:grid;grid-template-columns:repeat(2,44px);gap:6px;align-content:center}#screen .r99ed .r99side>button{width:44px;height:44px}#screen .r99ed .r99row{align-items:center}#screen .r99ed .r99scr{gap:7px;scroll-snap-type:y proximity}#screen .r99ed .r99tray{gap:7px;padding:7px}}
@media (prefers-reduced-motion:reduce){#screen .tw33be{animation:none}}
`;document.head.appendChild(css);if(window.__e34cold)css.disabled=true;
}catch(e){console.log('n34e8',e);window.__e348=String(e&&e.stack||e)}}).toString()+')()')})();
