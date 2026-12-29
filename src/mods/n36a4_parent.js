/* ================= 3.4 家長專區：留個評分、畫面的白天和晚上（n36a4_parent.js）—— 2026-12-29 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 1. 「留個評分」放在說明那一組（過了家長鎖才看得到），打開商店的評論頁。照 Apple 規定：不送東西、不限定幾顆星、不自己做評分視窗、不會自己跳出來。文字 12/29 家長同意。
 * 2. 遊戲設定「聲音與畫面」多一項：畫面的白天和晚上（跟著時間／固定白天／固定晚上），存 V2.tod36：auto／day／night。首頁也跟著變（n36b_home.js，四個時段都是深色）。
 * 沒有給孩子聽的句子。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const URLR='https://apps.apple.com/app/id6820335492?action=write-review';
const IC='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 12 H52 Q58 12 58 18 V42 Q58 48 52 48 H34 L22 58 V48 H12 Q6 48 6 42 V18 Q6 12 12 12Z" fill="#8FD3FF"/><path d="M12 12 H52 Q58 12 58 18 V22 H6 V18 Q6 12 12 12Z" fill="#fff" opacity=".35"/><path d="M32 18 l3.7 7.6 8.3 1.1 -6 5.8 1.5 8.2 -7.500 -4 -7.500 4 1.500 -8.200 -6 -5.800 8.300 -1.100Z" fill="#FFF6D8"/></svg>';
function page(){const ov=overlay(screen,`<div class="card r36c"><span class="r36i">${IC}</span><h2>孩子又長大了一點</h2><p>這張獎狀，是孩子一題一題答出來的。用到現在覺得如何，想請您照實給個分數，給其他爸媽參考。</p><div class="row"><button class="btn" id="r36go" type="button">留個評分</button><button class="btn2" id="r36no" type="button">回家長專區</button></div></div>`);
 $('#r36go',ov).onclick=()=>{try{sfx('pop')}catch(e){}try{window.open(URLR,'_blank')}catch(e){location.href=URLR}};$('#r36no',ov).onclick=()=>{ov.remove();try{homeHub()}catch(e){}}}
try{if(typeof homeHub==='function'){const _h=homeHub;homeHub=function(){const r=_h.apply(this,arguments);try{const app=(()=>{try{return !!IS_APP}catch(e){return !!window.__APP}})();const ov=$$('.overlay').pop(),card=ov&&$('.card.hub',ov);
 if(app&&card&&(S.chDone|0)>=1&&!$('.hrow[data-k="rate36"]',card)){const b=document.createElement('button');b.className='hrow';b.dataset.k='rate36';b.innerHTML=`<span class="hic">${IC}</span><span class="htx"><b>留個評分</b><small>用到現在覺得如何，給其他爸媽參考</small></span><i>›</i>`;const x=$('#hubx',card);x?x.before(b):card.appendChild(b);
  const put=()=>{const sec=$('.s8sec[data-sec="help"]',card);if(!sec||b.parentNode===sec)return;const ab=sec.querySelector('.hrow[data-k="about"]');ab?ab.before(b):sec.appendChild(b)};put();setTimeout(put,0);setTimeout(put,60);b.onclick=()=>{try{sfx('pop')}catch(e){}ov.remove();page()}}}catch(e){console.log('r36 hub',e)}return r};window.__homeHub=homeHub}}catch(e){}
/* 畫面的白天和晚上 */
const cur=()=>{const v=V2.tod36;return v==='day'||v==='night'?v:'auto'};
try{if(typeof parentPanel==='function'){const _p=parentPanel;parentPanel=function(){const r=_p.apply(this,arguments);try{const ov=$$('.overlay').pop(),card=ov&&$('.card',ov);if(card&&!$('#tod36',card)){const d=document.createElement('div');d.id='tod36';
  d.innerHTML=`<span class="lab">畫面的白天和晚上</span><div class="seg">${[['auto','跟著時間'],['day','固定白天'],['night','固定晚上']].map(([k,n])=>`<button type="button" data-t="${k}" aria-pressed="${cur()===k}">${n}</button>`).join('')}</div><p class="small">首頁、遊樂園、大地圖、我的家會跟著真的時間變成早上、白天、黃昏、晚上。首頁不管什麼時間都是深色的，也都看得到星星。</p>`;
  const done=[...card.children].reverse().find(x=>x.tagName==='BUTTON')||null;done?card.insertBefore(d,done):card.appendChild(d);
  $$('[data-t]',d).forEach(b=>b.onclick=()=>{V2.tod36=b.dataset.t;try{save2()}catch(e){}$$('[data-t]',d).forEach(x=>x.setAttribute('aria-pressed',x===b));try{sfx('pop')}catch(e){}try{window.dispatchEvent(new Event('tod36'))}catch(e){}})}}catch(e){console.log('tod36 set',e)}return r}}}catch(e){}
const css=document.createElement('style');css.id='r36css';css.textContent=`.r36c{max-width:min(calc(100vw - 32px),480px);text-align:center}.r36i{display:block;width:84px;height:84px;margin:0 auto 4px}.r36i svg{width:100%;height:100%}.r36c p{line-height:1.7}`;document.head.appendChild(css);
}catch(e){console.log('n36a4',e)}}).toString()+')()')})();
