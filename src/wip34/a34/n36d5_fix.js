/* ================= 3.4 舊小問題（n36d5_fix.js，A34）—— 2026-12-29 星光工作室 Starlight Studio（著作權與 IP 屬於星光工作室） =================
 * 1. 第 60 章「奇亞歐拉是哪一國的你好？」：澳洲和紐西蘭的國旗長得很像，同一題不要一起出現 → 澳洲換成肯亞（兩面國旗比一比的那一題是故意放在一起的，不動）。
 * 2. 故事屋字幕：平板直放也照詞換行（手機已經有了，n34d8）。
 * 3. 第 60 章大結局 iPad 橫放：「注音字母小達人」的字比按鈕寬，超出去 → 字縮到剛好放得下。
 * 4. 第 33 章故事小段，手機橫放媽媽的頭頂被切掉 → 媽媽畫小一點。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const AU='i:fl30_au',NZ='i:fl30_nz',KE=['i:fl30_ke','肯亞'];
const fixQ=L=>{let n=0;(L||[]).forEach(q=>{if(!Array.isArray(q)||!Array.isArray(q[2])||!Array.isArray(q[3]))return;const o=[q[2],...q[3]],h=k=>o.some(x=>Array.isArray(x)&&x[0]===k);if(!h(AU)||!h(NZ)||h(KE[0]))return;const i=q[3].findIndex(x=>x[0]===(q[2][0]===AU?NZ:AU));if(i>=0){q[3][i]=KE.slice();n++}});return n};
let nq=0;try{nq=fixQ(typeof QUIZ!=='undefined'?QUIZ:[])}catch(e){}try{fixQ((window.__s10data||{}).S10Q)}catch(e){}
// 字幕照詞換行
const cap=()=>{const t=document.querySelector('#screen .reader .rtext');if(!t||t.dataset.w34||t.querySelector(':scope>span')||!window.PH34)return;try{PH34(t);t.classList.add('d34p')}catch(e){}};
// 大結局的按鈕：字超出去就縮小
const fit=()=>{document.querySelectorAll('#screen .ccbd .endbtns>button').forEach(b=>{b.style.removeProperty('font-size');b.style.removeProperty('letter-spacing');if(b.scrollWidth<=b.clientWidth+1||b.clientWidth<40)return;b.style.setProperty('letter-spacing','0','important');let z=parseFloat(getComputedStyle(b).fontSize)||18,k=0;while(b.scrollWidth>b.clientWidth+1&&z>14&&k++<20){z-=1;b.style.setProperty('font-size',z+'px','important')}})};
const s=document.getElementById('screen');if(s)new MutationObserver(cap).observe(s,{childList:true});
{const _s=show;show=function(k){const r=_s.apply(this,arguments);try{if(k==='chend'||k==='finale')[120,700,1800,3600].forEach(t=>setTimeout(()=>{if(S.screen===k)fit()},t))}catch(e){}return r}}
addEventListener('resize',()=>{if(S.screen==='chend'||S.screen==='finale')setTimeout(fit,260)});
{const c=document.createElement('style');c.textContent='@media (max-height:500px) and (orientation:landscape){.st19 .scene .actors>.st27fr.w29momfr{height:117%!important}}';document.head.appendChild(c)}
window.__a34fix={nq,fit,cap};
}catch(e){console.log('n36d5',e)}}).toString()+')()')})();
