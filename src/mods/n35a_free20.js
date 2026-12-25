/* ================= 3.3（7.3.1）完整版介紹：一個畫面看完（n35a_free20.js） =================
 * 2026-12-25 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室。
 * Albert 12/25：原本的介紹太複雜（14 段、手機要滑 13 個畫面、兩顆購買鈕）；第 1～20 章永久免費。
 *  - 開放規則只剩兩條：第 1～20 章免費；第 21 章以後看有沒有「完整版」（base 的 stageOpen，patches/9zzz_free20.py）。
 *  - 這裡只畫購買畫面：重點 → 一顆購買鈕 → 恢復購買／輸入兌換碼 → 想看再點開的各季內容（點開才畫，不拖慢打開速度）。
 *  - 價格由 App Store 回傳，程式不寫。只有過了家長鎖才看得到。
 *  - 以前各季掛在 __iapShopHook 上的介紹段落都不再執行（整個換掉）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FREE=20;
const N=()=>CHAPTERS.length;
// 每季一行。新的一季沒寫在這裡也會出現（用五章的名字自動排）
const SEA={21:['星光小幫手','超市、科學實驗、種植物、環保、社區'],26:['星光大探險','火箭、月亮、星座、挖化石、南極北極'],31:['星光小管家','存錢、文具店、廚房、生日會、市集'],
 36:['星光大自然','雨林、昆蟲、小溪、颱風地震、露營'],41:['星光城市小旅行','捷運、圖書館、看醫生、動物園、美術館'],46:['星光安全小隊','消防局、派出所、游泳池、騎車、居家安全'],
 51:['星光地球探險','七大洲、高山河流、沙漠草原、火山四季'],56:['星光世界之旅','五大洲的國家、國旗和你好'],61:['星光藝術節','樂器、打拍子、畫佈景、上台演戲'],
 66:['身體小博士','五種感覺、骨頭、食物的旅行、換牙、睡覺'],71:['好朋友的心','交朋友、和好、輸了沒關係、說實話、幫忙']};
const cname=c=>{const C=CHAPTERS[c-1]||{};return C.name||(String(C.title||'').split('・')[1])||''};
const rows=()=>{const o=[];for(let c=FREE+1;c<=N();c+=5){const s=SEA[c]||['第 '+c+'～'+(c+4)+' 章',[0,1,2,3,4].map(i=>cname(c+i)).filter(Boolean).join('、')];
 o.push(`<div class="s35r" data-c="${c}"><span class="s35p"></span><span class="s35t"><b>${esc(s[0])}</b><small>${esc(s[1])}</small></span><i>${c}～${Math.min(c+4,N())}</i></div>`)}return o.join('')};
const TICK='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#6FD69B"/><path d="M6.8 12.4 10.4 16 17.4 8.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
window.__shop35=({price,all,full,fam})=>{
 const buy=all?`<div class="s35ok">${TICK}<span>${full?'已經是完整版，全部都能玩。':'全部章節都能玩。'}</span></div>`
  :price?`<button class="btn s35buy" data-buy="full"><span>購買完整版</span><b>${esc(price)}</b></button>`
  :'<div class="s35na"><span>現在連不上 App Store</span><button class="btn2 small s35re">重新連接</button></div>';
 const L=all?['之後新增的章節也包含，不用再付錢。']:['買一次，永久使用，不是訂閱。','之後新增的章節也包含。'];
 if(!all&&iapOwned().some(x=>/^(stage[5-9]|s2to6|s5to8)$/.test(x)))L.unshift('以前買過的章節會一直保留。完整版的價格不會扣掉那些。');
 if(fam)L.push('開了「家人共享」的家人也能玩。');L.push('沒有廣告。寶石、衣服、寵物都不用買。');
 return `<div class="card iapcard shop35"><h2>完整版</h2>
  <div class="s35two"><div class="s35b free"><small>永久免費</small><b>第 1～${FREE} 章</b></div><div class="s35b paid"><small>完整版</small><b>第 ${FREE+1} 章以後</b><em>現在到第 ${N()} 章</em></div></div>
  <ul class="s35l">${L.map(t=>`<li>${TICK}<span>${t}</span></li>`).join('')}</ul>
  ${buy}
  <div class="row s35row"><button class="btn2 small" id="iaprs">恢復購買</button><button class="btn2 small" id="iapcode">輸入兌換碼</button></div>
  <p class="s35n">換手機或重裝後，按「恢復購買」。</p>
  <button class="s35more" id="s35more" aria-expanded="false"><span>看第 ${FREE+1}～${N()} 章有什麼</span><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 9 L12 15 L18 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <div class="s35s" id="s35s" hidden></div>
  <button class="btn2 s35x" id="iapx">好了</button></div>`};
window.__iapShopHook=function(ov){
 ov.classList.add('s35ov');const x=ov.querySelector('#iapx');if(x){const o=x.onclick;x.onclick=function(){try{pgOK70=0}catch(e){}return o&&o.apply(this,arguments)}}
 const re=ov.querySelector('.s35re');if(re)re.onclick=()=>{try{ov.remove();window.__iapShopRaw()}catch(e){}};
 const m=ov.querySelector('#s35more'),s=ov.querySelector('#s35s');
 if(m&&s)m.onclick=()=>{try{sfx('pop')}catch(e){}const on=s.hidden;s.hidden=!on;m.setAttribute('aria-expanded',on?'true':'false');m.classList.toggle('on',on);
  if(on&&!s.firstChild){s.innerHTML=rows();const J=[...s.querySelectorAll('.s35r')];
   const step=()=>{if(!s.isConnected)return;const r=J.shift();if(!r)return;let bg='';try{bg=sbg(CHAPTERS[+r.dataset.c-1].bg)}catch(e){}
    r.querySelector('.s35p').innerHTML=`<svg viewBox="0 0 800 400" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${bg}</svg>`;setTimeout(step,16)};setTimeout(step,30)}
  if(on)setTimeout(()=>{try{m.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch(e){}},60)};
 };
const st=document.createElement('style');st.id='n35a-css';st.textContent=`
.overlay.s35ov{overflow:auto;-webkit-overflow-scrolling:touch}
.card.shop35{display:flex;flex-direction:column;align-items:stretch;gap:12px;max-width:520px;width:100%;box-sizing:border-box;text-align:left;background:linear-gradient(180deg,#372E80,#231B5A)}
.shop35>*{box-sizing:border-box}.shop35>.s35two,.shop35>.s35l,.shop35>.s35row,.shop35>.s35s,.shop35>.s35ok,.shop35>.s35na{width:100%;max-width:none;align-self:stretch}
.shop35 h2{margin:0;color:#FFD98A;text-align:center}
.s35two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.s35b{border-radius:18px;padding:12px 8px;text-align:center;display:flex;flex-direction:column;gap:2px;justify-content:center;min-width:0}
.s35b small{font-size:14px;font-weight:700}.s35b b{font-size:20px;line-height:1.3}.s35b em{font-style:normal;font-size:13px;opacity:.85}
.s35b.free{background:#E6F8EC;color:#1F6B42}.s35b.paid{background:#FFF3D2;color:#7A4A10}
.s35l{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}.s35l li{display:flex;gap:8px;align-items:center;font-size:15.5px;line-height:1.45}.s35l svg{flex:none}
.shop35 .s35buy{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:12px;width:100%;box-sizing:border-box;margin:2px 0 4px;min-height:58px;font-size:21px;white-space:nowrap}.s35buy b{font-size:21px}
.s35ok{display:flex;gap:8px;align-items:center;justify-content:center;padding:12px;border-radius:16px;background:rgba(159,240,198,.14);border:1.5px solid rgba(159,240,198,.6);color:#D6FBE6;font-weight:700}.s35ok svg{flex:none}
.s35na{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px;border-radius:16px;background:rgba(255,255,255,.08)}
.shop35 .s35row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0}.shop35 .s35row .btn2{margin:0;width:100%;min-height:48px;box-sizing:border-box}
.shop35 .s35n{margin:-4px 0 0;font-size:13.5px;line-height:1.5;opacity:.85;text-align:center}
.s35more{appearance:none;border:0;background:rgba(255,255,255,.08);color:#FFE7B0;font:inherit;font-size:16px;font-weight:700;min-height:50px;border-radius:16px;padding:8px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;width:100%;box-sizing:border-box;text-align:left}
.s35more svg{flex:none;transition:transform .2s}.s35more.on svg{transform:rotate(180deg)}
.s35s[hidden]{display:none}.s35s{display:flex;flex-direction:column;gap:8px}
.s35r{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:10px;align-items:center;background:rgba(255,255,255,.05);border-radius:14px;padding:6px 12px 6px 6px}
.s35p{display:block;width:76px;height:46px;border-radius:10px;overflow:hidden;background:rgba(255,255,255,.1)}.s35p svg{display:block}
.s35t b{display:block;font-size:16px;color:#FFE7B0}.s35t small{display:block;font-size:13px;line-height:1.4;opacity:.88}.s35r i{font-style:normal;font-size:13px;opacity:.8;white-space:nowrap}
.shop35 .s35x{align-self:center;min-width:160px;min-height:48px;margin:0}
@media (max-height:520px) and (orientation:landscape){.card.shop35{max-width:640px;gap:9px}.s35l{display:grid;grid-template-columns:1fr 1fr;gap:4px 12px}.s35l li{font-size:14px}}
/* 家長專區：三組卡片一樣寬；要捲動時「回到遊戲」下面不要再露出半張卡片 */
.overlay>.card.hub.s8hubc>.s8sec{width:100%;max-width:none;align-self:stretch;box-sizing:border-box}
.overlay>.card.hub.stkcard>.hubx{background:#2B2368;box-shadow:0 27px 0 25px #271F66,0 -12px 12px -4px rgba(39,31,102,.92)}
@media (prefers-reduced-motion:reduce){.s35more svg{transition:none}}
`;document.head.appendChild(st);
}catch(e){console.log('n35a',e)}}).toString()+')()')})();
