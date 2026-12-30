/* ================= 3.4（7.4.1）家長專區選單的字：在詞和詞中間換行，不留一個字在下一行（n36e1_hub.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） ================= */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
/* 有頓號的短列：在頓號後面也可以換行（遊戲設定的分類列、iCloud 那一列） */
window.SEG36L=v=>String(v).replace(/[^，。・／、]+[，。・／、]?/g,x=>'<span class="sg36">'+x+'</span>');
/* 在標點後面（，。・／）換行：一小段一小段放，數字和單位不拆開 */
const SEG=window.SEG36=el=>{if(!el||el.dataset.sg36||el.querySelector('svg,img,button'))return;el.dataset.sg36='1';const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),L=[];let t;while(t=w.nextNode())L.push(t);
 if(L.length!==1)return;const v=L[0].nodeValue.replace(/(\d) (?=[顆個張元章關])/g,'$1\u00a0').replace(/([\u3400-\u9fff]) (?=\d)/g,'$1\u00a0');const P=v.match(/（[^）]*）|[^，。・／（]+[，。・／]?」?/g)||[v];if(P.length<2){L[0].nodeValue=v;return}
 const f=document.createDocumentFragment();P.forEach(x=>{const s=document.createElement('span');s.className='sg36';s.textContent=x;f.appendChild(s);if(x.length>12&&window.PH34)PH34(s)});L[0].parentNode.replaceChild(f,L[0])};
if(typeof homeHub!=='function')return;const _h=homeHub;
const run=()=>{try{const c=$('.overlay>.card.hub');if(!c)return;c.querySelectorAll('.htx small:not(.ic36ln),:scope>p.small').forEach(SEG)}catch(e){console.log('n36e1',e)}};
homeHub=function(){const r=_h.apply(this,arguments);run();setTimeout(run,80);return r};window.__homeHub=homeHub;
const css=document.createElement('style');css.id='e1css';css.textContent='.sg36{display:inline-block}.hub .htx small,.hub>p.small,.s8tx small,.s8link small{text-wrap:balance}.hub>p.small{align-self:stretch}';document.head.appendChild(css);
}catch(e){console.log('n36e1',e)}}).toString()+')()')})();
