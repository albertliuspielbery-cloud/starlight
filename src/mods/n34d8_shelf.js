/* ================= 3.3 圖鑑「寶物收藏」、故事屋「我的冒險」、故事書內頁（n34d8_shelf.js，D33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 *  1 寶物收藏：一排寶物＝一個奶油色的展示架，每一格圖放大、名字看得清楚、整個詞才換行；還沒拿到的是淡淡的影子。點了念什麼、哪些有拿到都照原本。
 *  2 我的冒險：一章一本書，跟「故事書」同一套（書背、書頁、奶油色書名牌、章的圓章）。「我的舞蹈」還沒有作品的時候，換成一張「我的小舞台」小票，不再是一個虛線框。
 *  3 故事書內頁：整個詞才換行，最後一行不會只剩一個字。
 * window.__d34oldsh=1 看改之前的樣子（比對用）。沒有新台詞。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)];const PH=e=>{try{window.PH34&&PH34(e)}catch(_){}};const OFF=()=>!!window.__d34oldsh;
/* ---------- 1. 寶物收藏 ---------- */
const CL=[['#FF9AC0','#E8648E','#FFE4EE'],['#7FC4F4','#4A94D8','#DFF1FF'],['#FFC266','#E8972E','#FFF0D2'],['#8ED27A','#5CA84E','#E4F6DC'],['#B8A4F4','#8468D0','#EDE6FF'],['#FF9A7A','#EE6E50','#FFE6DC'],['#6FD0C0','#3EA494','#DDF6F0']];
function dex(){if(OFF()||S.screen!=='dex')return;const b=$1('#dbody');if(!b||!$1('.trow',b))return;b.classList.add('d34tr');$a('.trow',b).forEach((r,i)=>{if(r.dataset.d34)return;r.dataset.d34='1';const c=CL[i%CL.length];r.style.setProperty('--c1',c[0]);r.style.setProperty('--c2',c[1]);r.style.setProperty('--c3',c[2]);const n=$a('.titem',r).length;r.classList.toggle('many',n>10);if(n>10){let k=0;$a('.titem.unk',r).forEach(x=>x.classList.toggle('d34h',++k>6))}/* 一長排的徽章（寶物徽章）：還沒拿到的先看到接下來六個，不要一整面一樣的影子 */$a('.titem small',r).forEach(PH)})}
/* ---------- 1b. 動物朋友：認識的是奶油色的名字；還沒遇到的也看得到牠住的地方（淡淡的）和影子 ---------- */
let aO=null;function ani(){if(OFF()||S.screen!=='dex')return;const b=$1('#dbody');if(!b||!$1('.dcard',b))return;if(b.classList.contains('d34an'))return;b.classList.add('d34an');if(aO)aO.disconnect();
 const put=d=>{const q=$1('.dpic',d);if(!q||q.dataset.d34)return;q.dataset.d34='1';try{if(window.SEA33&&SEA33.hab&&!$1('.hb33',q))q.insertAdjacentHTML('afterbegin',SEA33.hab(d.dataset.k))}catch(e){}};
 const U=$a('.dcard.unk',b);U.forEach(d=>{const n=$1(':scope>b',d);if(n){n.innerHTML='還沒<wbr>遇到'}});
 aO=typeof IntersectionObserver==='function'?new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting){put(x.target);aO.unobserve(x.target)}}),{rootMargin:'300px 0px'}):null;U.forEach(d=>aO?aO.observe(d):put(d));$a('.dcard:not(.unk)>b',b).forEach(PH)}
/* ---------- 2. 我的冒險 ---------- */
const SP=['#5FAE6E','#5C8FE0','#E07AA8','#8A6CD0','#E8A03A','#3FA8B4','#D86A5E','#7A8CE0'];
const BOOK='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 11Q15 6 24 11Q33 6 43 11V38Q33 33.500 24 38Q15 33.500 5 38Z" fill="#E8648E"/><path d="M8 11.500Q16 8 23 12.500V35Q16 31 8 34.500Z" fill="#FFFDF6"/><path d="M40 11.500Q32 8 25 12.500V35Q32 31 40 34.500Z" fill="#FFF3DC"/><path d="M11.500 17Q16 15.500 20 17.500M11.500 22.500Q16 21 20 23M28 17.500Q32 15.500 36.500 17M28 23Q32 21 36.500 22.500" stroke="#C9A27A" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M31 9V18L33.500 15.500L36 18V9.600Z" fill="#FFC93A"/></svg>';
function adv(){if(OFF()||S.screen!=='storyhouse')return;const tb=$1('#screen .sh93tabs');if(tb&&!tb.dataset.d34){tb.dataset.d34='1';tb.classList.add('d34');const ic=$1('.sh93tab[data-t="book"] .sh93ic',tb);if(ic)ic.innerHTML=BOOK}
 const g=$1('#screen .advgrid');if(g&&$1('.adv93',g)){g.classList.add('d34bk');$a('.adv93',g).forEach(b=>{if($1(':scope>.d34t',b))return;b.style.setProperty('--sp',SP[(+b.dataset.c||0)%SP.length]);const t=document.createElement('span');t.className='d34t';const h=$1(':scope>b',b),i=$1(':scope>i',b);if(h)t.appendChild(h);if(i){t.appendChild(i);PH(i)}b.appendChild(t);const a=$1('.advth',b);if(a){const q=$1('.advic',a),z=$1('.advbig',a);if(q)b.appendChild(q);if(z)b.appendChild(z)}})}
 const s=$1('#screen .r99adv');if(s&&!s.dataset.d34){s.dataset.d34='1';const has=!!$1('.r99dc[data-i]',s);s.classList.add(has?'d34has':'d34no');const nw=$1('.r99dcnew',s);if(!has&&nw){const ic=$1('.r99advi',s);nw.innerHTML=`<span class="d34si">${ic?ic.innerHTML:''}</span><b>我的小舞台</b><span class="d34go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L18 12L8 19Z" fill="#fff" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/></svg></span>`}}}
/* ---------- 3. 故事書內頁 ---------- */
function page(){if(OFF())return;const t=$1('#screen .reader .rtext');if(!t)return;const pt=innerHeight>innerWidth,s=$1(':scope>span',t);if(pt&&!s)return;const e=s||t;if(!e.dataset.w34){PH(e);e.classList.add('d34p');if(pt&&s){let z=parseFloat(getComputedStyle(t).fontSize)||24,k=0;while(z>20&&s.offsetHeight>t.clientHeight-16&&k++<14){z--;t.style.setProperty('font-size',z+'px','important')}}}}
const run=()=>{try{dex();ani()}catch(e){console.log('n34d8 dex',e)}try{adv()}catch(e){console.log('n34d8 adv',e)}try{page()}catch(e){console.log('n34d8 page',e)}};
let q=0;const later=()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;run()})};
const host=$1('#screen');if(host)new MutationObserver(()=>{const s=S.screen;if(s==='dex'||s==='storyhouse'||$1('#screen .reader'))later()}).observe(host,{childList:true,subtree:true});
for(const k of ['dex','storyhouse']){const _f=SCREENS[k];if(typeof _f==='function')SCREENS[k]=function(){const r=_f.apply(this,arguments);later();return r}}
window.SHELF34={run};
const st=document.createElement('style');st.id='d34css8';st.textContent=`
/* 寶物收藏：一排一個展示架 */
#dbody.d34tr{position:relative;z-index:1;padding:6px 2px 26px}
#dbody.d34tr .trow{position:relative;box-sizing:border-box;width:min(100%,1000px);margin:0 auto 22px;padding:12px 10px 16px;border-radius:26px;background:linear-gradient(180deg,#FFFEFA,#FFF4E2);box-shadow:0 0 0 3px #FFFFFF,0 7px 0 2px var(--c2),0 13px 18px rgba(90,55,30,.24)}
body[data-scr="dex"] #dbody.d34tr .trow h3{width:max-content;max-width:100%;box-sizing:border-box;margin:0 auto 13px;padding:4px 20px 5px 8px;border-radius:999px;background:linear-gradient(180deg,var(--c1),var(--c2));color:#FFFFFF;font-weight:800;font-size:21px;line-height:1.25;text-shadow:0 1px 2px rgba(70,30,70,.35);box-shadow:0 0 0 3px #FFFFFF,0 3px 6px rgba(90,50,40,.22)}
#dbody.d34tr .trow h3 svg{width:36px;height:36px;padding:4px;box-sizing:border-box;border-radius:50%;background:#FFFFFF;flex:none}
#dbody.d34tr .titem.d34h{display:none!important}#dbody.d34tr .titems{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 10px}
body[data-scr="dex"] #dbody.d34tr .titem{flex:none;width:calc((100% - 20px)/3);min-width:0;padding:0;gap:0;border:0;border-radius:18px;background:#FFFFFF;color:#4A2A7A;box-shadow:0 0 0 2.500px var(--c1),0 4px 0 1px var(--c2);overflow:hidden;touch-action:manipulation}
#dbody.d34tr .titem .tpic{position:relative;width:100%;height:auto;aspect-ratio:1.24;padding:9% 0 7%;box-sizing:border-box;background:radial-gradient(ellipse 46% 9% at 50% 88%,rgba(80,50,110,.17),rgba(80,50,110,0) 72%),radial-gradient(circle at 50% 44%,#FFFFFF 12%,var(--c3) 74%)}
#dbody.d34tr .titem .tpic>*{height:100%!important;width:auto!important;aspect-ratio:1;max-width:100%}#dbody.d34tr .titem .tpic>.stamp{padding:7%}
#dbody.d34tr .titem small{display:flex;align-items:center;justify-content:center;flex:1;width:100%;box-sizing:border-box;min-height:2.900em;padding:4px 4px 6px;font-size:16px;font-weight:800;line-height:1.2;color:#4A2A7A;text-wrap:balance}
body[data-scr="dex"] #dbody.d34tr .titem.unk{box-shadow:0 0 0 2.500px var(--c3),0 4px 0 1px var(--c1)}#dbody.d34tr .titem.unk .tpic{filter:none;opacity:1;background:linear-gradient(180deg,var(--c3),var(--c3))}#dbody.d34tr .titem.unk .tpic>*{filter:brightness(0) invert(1);opacity:.82}#dbody.d34tr .titem.unk small{color:#A08FB6}
#dbody.d34tr .trow.many{content-visibility:auto;contain-intrinsic-size:auto 1400px}
@media (min-width:601px) and (min-height:500px){#dbody.d34tr .trow{padding:16px 20px 22px;border-radius:32px;margin-bottom:28px}body[data-scr="dex"] #dbody.d34tr .trow h3{font-size:27px;padding:6px 28px 7px 10px;margin-bottom:18px}#dbody.d34tr .trow h3 svg{width:46px;height:46px}#dbody.d34tr .titems{gap:18px 16px}body[data-scr="dex"] #dbody.d34tr .titem{width:calc((100% - 64px)/5);border-radius:22px}#dbody.d34tr .titem small{font-size:20px;padding:6px 6px 8px}}
@media (max-height:500px){body[data-scr="dex"] #dbody.d34tr .titem{width:calc((100% - 40px)/5)}#dbody.d34tr .titem small{font-size:15px;min-height:2.500em}}
@media (max-width:380px){#dbody.d34tr .titem small{font-size:15px}}
/* 王子的信：每一封的蠟封顏色不一樣 */
#dbody.d34tr .titem[data-kind="letter"]:not(.unk):nth-child(2) .tpic svg{filter:hue-rotate(38deg)}#dbody.d34tr .titem[data-kind="letter"]:not(.unk):nth-child(3) .tpic svg{filter:hue-rotate(300deg)}#dbody.d34tr .titem[data-kind="letter"]:not(.unk):nth-child(4) .tpic svg{filter:hue-rotate(230deg)}#dbody.d34tr .titem[data-kind="letter"]:not(.unk):nth-child(5) .tpic svg{filter:hue-rotate(130deg)}
/* 動物朋友 */
body[data-scr="dex"] #dbody.d34an{position:relative;z-index:1;padding-bottom:26px}
body[data-scr="dex"] #dbody.d34an .dcard.dcard{padding:0;gap:0;border:0;border-radius:18px;background:linear-gradient(180deg,#FFFEF9,#FFF3DF);color:#4A2A7A;box-shadow:0 0 0 3px #FFFFFF,0 5px 0 2px #E2C08A,0 9px 13px rgba(90,55,30,.2);overflow:hidden;touch-action:manipulation}
#dbody.d34an .dgrid{gap:16px 13px}
#dbody.d34an .dcard .dpic{margin:0;border-radius:18px 18px 0 0}
#dbody.d34an .dcard b{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;padding:5px 3px 0;font-size:19px;font-weight:800;line-height:1.2;color:#4A2A7A;text-align:center}#dbody.d34an .dcard small{padding:0 3px 7px;font-size:15px;font-weight:700;color:#A0662A}
body[data-scr="dex"] #dbody.d34an .dcard.unk{box-shadow:0 0 0 3px #FFFFFF,0 5px 0 2px #DCD0E4,0 9px 13px rgba(90,55,30,.12)}
#dbody.d34an .dcard.dc33.unk .dpic{filter:none;opacity:1;background:#FFFDF8}#dbody.d34an .dcard.unk .hb33{opacity:.42}#dbody.d34an .dcard.dc33.unk .db33{filter:brightness(0) invert(.36) sepia(.35) hue-rotate(215deg) saturate(1.6);opacity:.34}
#dbody.d34an .dcard.unk b{display:block;padding:7px 3px 9px;font-size:17px;font-weight:700;color:#8E7CA8;word-break:keep-all}#dbody.d34an .dcard.unk small{display:none}
@media (min-width:601px) and (min-height:500px){#dbody.d34an .dgrid{gap:22px 18px}#dbody.d34an .dcard b{font-size:21px;padding-top:7px}#dbody.d34an .dcard small{font-size:16px;padding-bottom:9px}#dbody.d34an .dcard.unk b{font-size:18px;padding:11px 3px 13px}}
/* 故事屋的兩個分頁：沒選的也看得清楚 */
.sh93tabs.d34 .sh93tab{background:#EFE2CC;border-color:#FFF6E2;color:#6A4A2E;font-weight:800;box-shadow:0 4px 0 #C9A878}.sh93tabs.d34 .sh93tab.on{background:linear-gradient(180deg,#FFFDF2,#FFE9B0);border-color:#FFC24A;color:#7A3A10;box-shadow:0 4px 0 #E89A2A,0 0 14px 2px rgba(255,214,110,.55)}
/* 我的冒險：一章一本書 */
.sgrid.advgrid.d34bk:not([hidden]){box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:20px 20px;padding:10px 18px 26px 2px}
.d34bk .scover.adv93{position:relative;display:block;padding:0;aspect-ratio:3/4;min-height:0;height:auto;border:0;border-radius:7px 14px 14px 7px;background:var(--sp,#6A5AC0);box-shadow:2px 2px 0 #FFF9EC,4px 3px 0 #E9DBC0,6px 5px 0 #FFF9EC,7px 6px 0 #D8C6A6,0 12px 18px rgba(14,6,40,.45);overflow:visible;content-visibility:auto;contain:layout style}
.d34bk .adv93 .advth{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;border-radius:7px 14px 14px 7px}
.d34bk .adv93::before{content:"";position:absolute;z-index:2;left:0;top:0;bottom:0;width:9.500%;border-radius:7px 0 0 7px;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(255,255,255,.28) 34%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.28) 96%,rgba(255,255,255,.35)),var(--sp,#6A5AC0);pointer-events:none}
.d34bk .adv93::after{content:"";position:absolute;z-index:2;inset:0;border-radius:7px 14px 14px 7px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.3),inset 0 3px 0 rgba(255,255,255,.28);pointer-events:none}
.d34bk .adv93 .d34t{position:absolute;z-index:3;left:14%;right:5%;top:5%;min-height:25%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:5px 6px;box-sizing:border-box;border-radius:12px;background:linear-gradient(180deg,#FFFDF5,#FFF2D8);box-shadow:0 0 0 2px var(--sp,#6A5AC0),0 4px 8px rgba(30,12,60,.28)}
.d34bk .adv93 .d34t b{margin:0;color:var(--sp,#6A5AC0);font-size:15px;font-weight:800;line-height:1.2;filter:brightness(.72)}.d34bk .adv93 .d34t i{display:block;margin:0;color:#4A2E78;font-style:normal;font-size:18px;font-weight:700;line-height:1.2;text-align:center;text-wrap:balance}
.d34bk .adv93>.advic{position:absolute;z-index:3;left:auto;right:6%;bottom:5%;width:34%;max-width:66px;aspect-ratio:1;display:flex;padding:1.500%;box-sizing:border-box;border-radius:50%;background:#FFFDF4;box-shadow:0 0 0 2.500px var(--sp,#6A5AC0),0 3px 6px rgba(30,12,60,.35)}.d34bk .adv93>.advic svg,.d34bk .adv93>.advic .emoji{width:100%;height:100%}
.d34bk .adv93>.advbig{position:absolute;z-index:4;left:13%;right:auto;top:auto;bottom:7%;padding:3px 10px;border-radius:999px;background:#FF6F8F;color:#fff;font-style:normal;font-size:14px;font-weight:800;box-shadow:0 0 0 2px #FFF9EC,0 3px 6px rgba(60,20,60,.35)}
@media (max-width:520px){.sgrid.advgrid.d34bk:not([hidden]){grid-template-columns:repeat(2,1fr);gap:18px 20px}}
/* 我的舞蹈 */
.r99adv.d34no .r99advh{display:none}.r99adv.d34no .r99advrow{justify-content:center;padding:4px 6px 12px;overflow:visible}
.r99adv.d34no .r99dcnew.r99dcnew{flex:0 1 320px;flex-direction:row;align-items:center;justify-content:center;gap:10px;height:auto;min-height:58px;padding:5px 12px;border:3px solid #F4C65E;border-radius:20px;background:linear-gradient(180deg,#FFFEF8,#FFF0D2);color:#4A2A7A;font:inherit;box-shadow:0 4px 0 #D9A44A,0 8px 14px rgba(20,8,40,.35);opacity:1}.r99adv.d34no .r99dcnew b{font-size:20px;font-weight:800;color:#4A2A7A}.d34si{width:42px;height:42px;display:block}.d34si svg{width:100%;height:100%}.d34go{width:34px;height:34px;padding:7px;box-sizing:border-box;border-radius:50%;background:linear-gradient(#B98CFF,#8A5AE0)}.d34go svg{display:block;width:100%;height:100%}
.r99adv.d34has .r99advh b{padding:3px 14px;border-radius:999px;background:#FFF6E2;color:#6A3E9A;font-weight:800}.r99adv.d34has .r99dc{border:3px solid #FFFFFF;background:linear-gradient(#FFFEF8,#FFEFD2);box-shadow:0 4px 0 #D9A44A}
/* 故事書的字 */
.rtext .d34p,.rtext.d34p{text-wrap:balance}
`;document.head.appendChild(st);later();
}catch(e){console.log('n34d8',e);window.__d34sherr=String(e&&e.stack||e)}}).toString()+')()')})();
