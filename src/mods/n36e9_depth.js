/* ================= 前景和背景分開（n36e9_depth.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * Albert 12/30：故事底色要和圖片、文字有跳色才清楚；關卡也是前景、後景糊在一起。
 *  1 關卡：場景上面蓋一層深色的紗（像舞台把後面的燈調暗），題目、氣球、卡片、主角和寵物都在紗的前面，不變暗。
 *    題目列改成不透明，後面的彩旗不會透過來；主角和寵物後面有一圈柔柔的光。飄的光點少一半。
 *  2 故事：圖是亮的，文字區用深色底、白字；圖本來就暗的（晚上、太空、海底、山洞），文字區維持米色底、深色字。圖和文字中間有一條金邊。
 *  顏色跟選單同一組，照早上、白天、黃昏、晚上變。沒有用模糊，也沒有動畫，不會變慢。
 * window.__calm36=0 可以看舊的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const md=()=>window.__calm36!==0;
/* 量過 75 章實際畫面的亮度：關卡場景本來就暗的（紗薄一點）、故事圖是夜景的（文字區用米色底）。數字是章數減一 */
const DKL=new Set([15,26,27,34]),DKS=new Set([0,1,2,3,4,5,6,7,8,9,10,26,27,34]);
const css=document.createElement('style');css.id='e9css';css.textContent=`
body{--d9:48,46,140;--d9b:#34338C;--d9c:#1A1C5E;--d9m:#282876}
body.t36-day{--d9:30,88,170;--d9b:#2A66B4;--d9c:#143F80;--d9m:#1F539A}
body.t36-dawn{--d9:92,78,166;--d9b:#5C4F9C;--d9c:#2C2B70;--d9m:#443D86}
body.t36-dusk{--d9:118,56,122;--d9b:#80396A;--d9c:#421A50;--d9m:#612A5D}
body:not(#_) .stage>.rd40sbg>i{background:linear-gradient(180deg,rgba(var(--d9),.72),rgba(var(--d9),.62) 40%,rgba(var(--d9),.5))!important}
body:not(#_) .stage>.rd40sbg.d9k>i{background:linear-gradient(180deg,rgba(var(--d9),.44),rgba(var(--d9),.3) 36%,rgba(var(--d9),.24))!important}
body:not(#_) .stage>.motes>i:nth-child(2n){display:none}
body:not(#_) .stage>.talk .bubble{background:linear-gradient(180deg,var(--d9b),var(--d9c));border-color:#FFD98A;box-shadow:0 7px 16px rgba(6,8,40,.4),inset 0 2px 0 rgba(255,255,255,.16)}
body:not(#_) .stage>.cast>#team::before{content:'';position:absolute;z-index:-1;left:-7%;right:-7%;bottom:-5%;height:92%;pointer-events:none;background:radial-gradient(50% 50% at 50% 56%,rgba(255,238,200,.36),rgba(255,238,200,.15) 55%,rgba(255,238,200,0))}
body:not(#_) .stage>.play .bal span{text-shadow:0 0 3px rgba(72,30,104,.8),0 2px 0 rgba(72,30,104,.55),0 0 10px rgba(72,30,104,.35)}
/* 背景變深以後，半透明的白格子、直接寫在背景上的字要清楚 */
body:not(#_) .stage>.play :is(.s9bal,.s9sl,.s9pile,.s9th,.s9ts,.s9tok,.s9cc,.s8wal,.s8slot,.s8col,.s11dk,.s11os,.s9cake:not(.on),.s9ms:not(.fix):not(.bd)){background-color:rgba(255,255,255,.88)}
body:not(#_) .stage>.play :is(.s9per small,.s8slot small){color:#FFF6DC;text-shadow:0 1px 3px rgba(10,10,50,.7)}
body:not(#_) .stage>.play .s11pvn{background:#FFFDF6;border:3px solid #FFD98A;border-radius:20px;padding:2px 20px 4px;align-self:center}
body:not(#_) .stage>.play .s12carrow>svg :is(path,line,polyline){stroke:#FFDF72}
body:not(#_) .stage>.cast .qdots{background:rgba(12,14,54,.62)}

body:not(#_) #screen .st19.b34:not(.d9l) .st19side{background:radial-gradient(120% 80% at 50% 26%,var(--d9b),var(--d9m) 46%,var(--d9c))}
body:not(#_) #screen .st19.b34:not(.d9l) .st19side::before{border-color:rgba(255,217,138,.5)}
body:not(#_) #screen .st19.b34:not(.d9l) .st19say:not(.st19sp) .st19text{color:#FFFFFF;text-shadow:0 1px 2px rgba(6,8,40,.45)}
body:not(#_) #screen .st19.b34:not(.d9l) .st19nm{color:#FFD76A;text-shadow:0 1px 2px rgba(6,8,40,.45)}
body:not(#_) #screen .st19.b34:not(.d9l) .st19tip{color:#FFE27A;text-shadow:0 1px 2px rgba(6,8,40,.45)}
body:not(#_) #screen .st19.b34:not(.d9l) .st19av{box-shadow:0 0 0 3px rgba(255,236,186,.28),0 4px 10px rgba(6,8,40,.45)}
body:not(#_) #screen .st19.b34 .st19side::after{content:'';position:absolute;pointer-events:none;background:linear-gradient(90deg,#D9A02E,#FFF0B8 22%,#EDBE58 50%,#FFF0B8 78%,#D9A02E);box-shadow:0 0 10px rgba(6,8,40,.45)}
body:not(#_) #screen .st19.b34.pt .st19side::after{left:0;right:0;top:-3px;height:6px}
body:not(#_) #screen .st19.b34:not(.pt) .st19side::after{top:0;bottom:0;left:-3px;width:6px;background:linear-gradient(180deg,#D9A02E,#FFF0B8 22%,#EDBE58 50%,#FFF0B8 78%,#D9A02E)}
`;
const cs=()=>{const m=md();if(m&&!css.isConnected)document.head.appendChild(css);else if(!m&&css.isConnected)css.remove()};cs();window.__d9cs=cs;
/* 暗的場景：紗薄一點 */
{const R=window.RD40BG;if(R&&R.stageBackdrop){const _s=R.stageBackdrop;R.stageBackdrop=function(stage){const r=_s.apply(this,arguments);try{const d=stage&&stage.querySelector(':scope>.rd40sbg');if(d)d.classList.toggle('d9k',DKL.has(S.ch))}catch(e){}return r}}}
/* 故事頁：每畫一頁都會叫 __st19lo（n34a5），在這裡先標好這一章是亮的還是暗的 */
let CUR=0;if(typeof SCREENS.story19==='function'){const _s=SCREENS.story19;const f=function(a){CUR=a&&typeof a.c==='number'?a.c:S.ch;return _s.apply(this,arguments)};Object.assign(f,_s);SCREENS.story19=f}
{const _f=window.__st19lo;if(_f)window.__st19lo=root=>{try{if(root)root.classList.toggle('d9l',DKS.has(CUR))}catch(e){}return _f(root)}}
}catch(e){console.log('n36e9',e)}}).toString()+')()')})();
