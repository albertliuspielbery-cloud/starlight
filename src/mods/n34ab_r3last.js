/* ================= 3.3 R3 最後一輪的小修（n34ab_r3last.js，A33）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 *  1 挖化石：拼恐龍的時候，挖到的瓶蓋、石頭、鈕扣收起來（以前那兩個黃圈會留在影子上，孩子會拖錯地方）。
 *  2 挖化石：句子只在標點後面換行、最多三行；主角一直看得到——直放、平板站在沙坑後面（小手機站在工具左邊），手機橫放站在沙坑左邊。同一局裡大小不變。
 *  3 圖鑑的名字、寶物的名字、佈置房間的分類，照詞換行。
 *  4 腳踏車小路：地圖上和結束卡戴的，就是她剛剛戴好的那一頂綠色星星安全帽（圖跟 n34c7_helmet.js 同一頂）。兜風自己選的顏色不變。
 * 只換樣子和位置：挖的方法、題目、語音、寶石、存檔都沒有動。window.__abold=1 看改之前（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>(r||document).querySelector(s),$a=(s,r)=>[...(r||document).querySelectorAll(s)],OFF=()=>!!window.__abold;
/* ---------- 1、2 挖化石 ---------- */
const LOW=()=>innerHeight<=500&&innerWidth>innerHeight;
function dig(root){if(root.__ab||OFF())return;const bd=$1('#f26board',root),sy=$1('.f26say',root),p=$1('#f26say',root),sd=$1('.f26side',root);if(!bd||!sy||!p)return;root.__ab=1;root.classList.add('ab3');
 const hr=document.createElement('div');hr.className='ab3h';hr.setAttribute('aria-hidden','true');try{hr.innerHTML=princess(S.look)}catch(e){}root.insertBefore(hr,sy);
 // 句子：一段一段（標點後面）排，最多三行；放不下字縮一點
 const fit=()=>{p.style.removeProperty('font-size');p.classList.remove('ab3n');const sp=$a('.sg38',p),box=$1('.sg39',p)||p;if(sp.length<2)return;p.classList.add('ab3n');const f0=parseFloat(getComputedStyle(p).fontSize)||17,W=()=>box.clientWidth+1,rows=()=>new Set(sp.map(e=>Math.round(e.getBoundingClientRect().top/4))).size,over=()=>sp.some(e=>e.offsetWidth>W());let f=f0;while((rows()>3||over())&&f>14){f-=.5;p.style.setProperty('font-size',f+'px','important')}if(over())p.classList.remove('ab3n')};
 // 主角：位置照「句子三行的時候」算，句子變短變長她都不會變大變小
 let hMax=0,key='',side=0;const put=()=>{if(!root.isConnected)return;if(!root.matches('.digging,.building')){hr.hidden=true;return}const R0=root.getBoundingClientRect(),z=R0.width/(root.offsetWidth||1)||1,B=e=>{const q=e.getBoundingClientRect();return {x:(q.left-R0.left)/z,y:(q.top-R0.top)/z,w:q.width/z,h:q.height/z}},b=B(bd),s=B(sy);if(b.h<50)return;const k=[innerWidth,innerHeight].join();if(k!==key){key=k;hMax=0;side=0}
  let h,x,y;if(LOW()){const free=b.x-10;h=Math.min(free/.7,b.h*.98);x=Math.max(2,(b.x-8-h*.7)/2);y=b.y+b.h+6-h}
  else{const lh=parseFloat(getComputedStyle(p).lineHeight)||24;hMax=Math.max(hMax,s.h,innerWidth<700?lh*3+14:0);const g=b.y-s.y-hMax;h=Math.max(g-2,30)*1.24;x=b.x+(innerWidth<600?12:40);y=b.y+h*.18-h;
   // 上面站不下（小手機、有瀏海的手機）：站到工具和數量的左邊，全身都看得到
   const tl=$1('.p23tools',root),ct=$1('.f26count',root);if(innerWidth<=600&&innerHeight>innerWidth&&tl&&ct&&(side||h<120)){side=1;const a=B(tl),c=B(ct);y=a.y-3;h=c.y+c.h+5-y;x=b.x-7;root.style.setProperty('--abw',Math.round(h*.7-1)+'px')}}
  root.classList.toggle('ab3s',!!side);
  hr.hidden=h<40;hr.style.cssText=`left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;height:${h.toFixed(1)}px;width:${(h*.7).toFixed(1)}px`};
 let q=0;const go=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{fit();put()}catch(e){console.log('n34ab dig',e)}})};
 new MutationObserver(go).observe(p,{childList:true,subtree:true,characterData:true});new MutationObserver(go).observe(root,{attributes:true,attributeFilter:['class']});
 if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(()=>{if(!root.isConnected){ro.disconnect();return}go()});[root,bd,sy].forEach(e=>ro.observe(e))}go()}
/* ---------- 3 名字照詞換行 ---------- */
const BR={'櫻花鉤吻鮭':'櫻花|鉤吻鮭'};
const nm=e=>{const t=e.textContent.trim();if(!t||e.dataset.ab===t)return;if(e.children.length&&$a('*',e).some(c=>c.nodeName!=='WBR'))return;e.dataset.ab=t;if(BR[t]){e.textContent='';BR[t].split('|').forEach((x,i)=>{if(i)e.appendChild(document.createElement('wbr'));e.appendChild(document.createTextNode(x))});e.dataset.w34='1';e.classList.add('w34')}else if(window.PH34){$a('wbr',e).forEach(w=>w.remove());e.normalize();delete e.dataset.w34;window.PH34(e)}};
const names=()=>{if(OFF())return;if(S.screen==='dex')$a('#dbody .dcard>b,#dbody .titem>small').forEach(nm);else if(S.screen==='room')$a('#screen .rside .tabs .tab').forEach(t=>{const L=[t,...$a('span,b',t)].filter(e=>e.textContent.trim()&&![...e.children].some(c=>c.nodeName!=='WBR')&&!e.closest('svg'));L.slice(-1).forEach(nm)})};
/* ---------- 4 腳踏車小路的安全帽 ---------- */
const HELM=u=>`<defs><linearGradient id="${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FEAD8"/><stop offset="1" stop-color="#2FB8A6"/></linearGradient></defs><path d="M37 42Q36 66.500 55 76.500M83 42Q84 66.500 65 76.500" stroke="#8E6FE0" stroke-width="3.200" fill="none" stroke-linecap="round"/><rect x="52.500" y="72.500" width="15" height="9" rx="3" fill="#FFD24D" stroke="#E0A020" stroke-width="1.100"/><path d="M31 42Q28 4 60 3Q92 4 89 42Q90 46 85 45Q74 37 60 37Q46 37 35 45Q30 46 31 42Z" fill="url(#${u})"/><path d="M46 8Q43 20 44 32Q48 31 51 31Q50 18 54 6ZM74 8Q77 20 76 32Q72 31 69 31Q70 18 66 6Z" fill="#1E8A7C" opacity=".5"/><path d="M33 40Q46 32 60 32Q74 32 87 40L88.500 45Q74 37 60 37Q46 37 31.500 45Z" fill="#FFFFFF" opacity=".88"/><path d="M60 11l2.400 5 5.500.7-4 3.800 1 5.500-4.900-2.700-4.900 2.700 1-5.500-4-3.800 5.500-.7z" fill="#FFE27A"/><ellipse cx="40" cy="18" rx="3.600" ry="7" fill="#FFFFFF" opacity=".6" transform="rotate(28 40 18)"/>`;
let un=0;const wrap=()=>{const R=window.RIDE33;if(!R||typeof R.mini!=='function'||R.mini.__ab)return;const f=R.mini;R.mini=function(){const h=f.apply(this,arguments);if(OFF()||!h)return h;try{const d=document.createElement('div');d.innerHTML='<svg>'+h+'</svg>';const g=$1('.rdhelm',d);if(!g)return h;g.innerHTML=HELM('abh'+(++un));return d.firstElementChild.innerHTML}catch(e){return h}};R.mini.__ab=1};
/* ---------- 什麼時候套 ---------- */
let t1=0;const scan=()=>{if(S.screen==='fossil26'){const r=$1('#screen>.dball.f26');if(r)dig(r)}else if(S.screen==='bike8')wrap();else if(S.screen==='dex'||S.screen==='room'){names();cancelAnimationFrame(t1);t1=requestAnimationFrame(names);setTimeout(names,120)}};
const sc=document.getElementById('screen');if(sc)new MutationObserver(scan).observe(sc,{childList:true});
['fossil26','bike8','dex','room'].forEach(k=>{const f=SCREENS[k];if(typeof f!=='function')return;const g=function(){if(k==='bike8')wrap();const r=f.apply(this,arguments);try{scan()}catch(e){console.log('n34ab',e)}return r};SCREENS[k]=Object.assign(g,f)});
const css=document.createElement('style');css.id='n34ab-css';css.textContent=`
.ab3:not(.digging) .gc9junk{display:none!important}
.ab3>.e5hr{display:none!important}.ab3h{position:absolute;z-index:1;pointer-events:none}.ab3h[hidden]{display:none}.ab3h svg{width:100%;height:100%;display:block}
#screen .ab3 #f26say.ab3n .sg38{white-space:nowrap}#f26say.ab3n .sg38 wbr{display:none}#screen .ab3 #f26say .sg39{line-height:1.32}
@media (max-width:600px) and (orientation:portrait){#screen .ab3:not(.m34rt) .f26say{margin-left:8px;margin-right:8px;gap:6px}#screen .ab3.e5dg #f26say{padding:6px 7px}.ab3:not(.m34rt) .f26main.f26main{gap:12px}#screen .ab3.e5dg .f26tray.f26tray{flex-basis:116px!important}}
@media (max-width:380px) and (orientation:portrait){#screen .ab3.e5dg #f26say{padding:6px 4px}#screen .ab3 .f26say>.r26ib{width:50px;height:50px;min-width:50px}}
@media (min-width:700px) and (orientation:portrait){#screen .ab3.e5dg:not(.m34rt) .f26main{margin-top:min(clamp(26px,(100vh - 640px)*.6,190px),150px)!important}#screen .ab3.e5dg .f26tray.f26tray{min-height:150px}}
.ab3s .p23tools,.ab3s .f26count{margin-left:var(--abw,70px)!important}.ab3s .p23tools{gap:10px}.ab3s .p23tool{font-size:17px;padding-inline:4px;gap:3px;white-space:nowrap}.ab3s .f26count{gap:5px!important;padding-inline:6px!important}.ab3s .f26dots.f26dots{gap:0!important}.ab3s .f26dots.f26dots i::before{font-size:14px!important}#screen .ab3s.e5dg .f26count span{font-size:15px}
@media (orientation:landscape) and (max-height:500px){.ab3:not(.m34rt) .f26main .f26bw{margin-left:58px}#screen .ab3:not(.m34rt) .f26say{margin-left:58px}}
#dbody.d34an .dcard:not(.unk)>b.w34{display:block;text-wrap:balance}#dbody .titem>small.w34{text-wrap:balance}
#screen .rside .tabs .tab .w34,#screen .rside .tabs .tab.w34{text-wrap:balance}
`;document.head.appendChild(css);window.__ab3={names,wrap};
}catch(e){console.log('n34ab',e);window.__aberr=String(e&&e.stack||e)}}).toString()+')()')})();
