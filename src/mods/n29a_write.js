// 2.9 W29 描描寫寫（2026-12-05 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
// 原因：自由練習最後都走 m99x 的 wrBuild → bP → learned()，只從寫字紀錄 BAG.w 亂挑；有一個字被標「需要再練」(back) 時
// 六成機率又挑到它，還會在下一題插入同一個字的虛線題，所以一直出同一個字（家長看到的是 ㄚ）。
// 改：開始先選「注音」或「英文」（不混）；一輪 5 個不同的字，只出到目前章節學過的（最近學的、寫不穩的機會多一點）；
//     寫完就換下一個字，不重複；寫完一個字得到那個字的字卡（KEEP29 cat 'write'）。
// 掛勾在 patches/9z_w29.py（__w29pick、__w29done）。綜合練習（注音類／英文類）裡的寫字題也照分類出、不重複。
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const ZYR=/[ㄅ-ㄯ]/,ENR=/^[A-Za-z]$/;
const kindOf=c=>ZYR.test(c)?'zy':ENR.test(c)?'en':'';
const WRc=()=>window.__WR&&window.__WR.CH||{};
const hasW=c=>!!WRc()[c];
// ---- 每個字是第幾章學的（排「最近學的」用） ----
function chMap(){const m={};const put=(ch,s)=>{String(s||'').split('').forEach(c=>{if(c.trim()&&!(c in m))m[c]=+ch})};
 try{if(typeof S4D!=='undefined')Object.keys(S4D).forEach(k=>put(k,S4D[k].learn))}catch(e){}
 try{if(typeof S5D!=='undefined')Object.keys(S5D).forEach(k=>put(k,S5D[k].learn))}catch(e){}
 try{if(typeof S6D!=='undefined')Object.keys(S6D).forEach(k=>put(k,S6D[k].learn))}catch(e){}
 try{const s7=window.__s7;if(s7&&s7.D7)Object.keys(s7.D7).forEach(k=>put(k,s7.D7[k].learn))}catch(e){}
 try{const s8=window.__s8;if(s8&&s8.D8)Object.keys(s8.D8).forEach(k=>put(k,s8.D8[k].learn))}catch(e){}
 try{const D=window.__s9data&&window.__s9data.S9D;if(D)Object.keys(D).forEach(k=>put(k,D[k].learn))}catch(e){}
 return m}
const chOK=ch=>{try{return S.chDone>=ch||(S.ch===ch-1&&(S.progs[ch-1]||0)>=8)}catch(e){return false}};
// ---- 學過的字：各季「學過」的規則（第四～六季照原本的函式）＋第七～九季完成的章節＋真的寫過的字（BAG.w） ----
function pool(kind){const set=new Set();const add=a=>{(a||[]).forEach(c=>{if(c&&hasW(c))set.add(c)})};
 ['__s4Learned','__s5Learned','__s6Learned'].forEach(f=>{try{if(typeof window[f]==='function')add(window[f]())}catch(e){}});
 const M=chMap();Object.keys(M).forEach(c=>{if(M[c]>=41&&chOK(M[c]))set.add(c)});
 try{const w=BAG&&BAG.w;if(w)Object.keys(w).forEach(c=>{const r=w[c];if(r&&r.st&&Object.keys(r.st).length)set.add(c)})}catch(e){}
 return [...set].filter(c=>hasW(c)&&(!kind||kindOf(c)===kind))}
// ---- 挑一輪：不重複；最近學的、寫不穩的、上一輪沒出過的機會多一點 ----
function weight(c,M,maxCh,last){let w=1;const ch=M[c]||0;
 if(ch&&maxCh&&ch>=maxCh-4)w+=1.5;                                  // 最近五章學的
 try{const lv=window.__WR.wLevel(c),r=(BAG.w||{})[c];if(r&&r.back)w+=2;if(lv==='try')w+=2;else if(lv==='mid'||lv==='no')w+=1;else if(lv==='ok')w*=.6}catch(e){}
 if(last&&last.includes(c))w*=.35;                                   // 上一輪寫過的少一點
 return w}
function pickRound(kind,n){const P=pool(kind);const M=chMap();const maxCh=Math.max(0,...P.map(c=>M[c]||0));
 const last=(V2.w29&&V2.w29.last&&V2.w29.last[kind])||[];const out=[];const rest=P.slice();
 while(out.length<n&&rest.length){const ws=rest.map(c=>weight(c,M,maxCh,last));const tot=ws.reduce((a,b)=>a+b,0);let x=Math.random()*tot,i=0;for(;i<rest.length-1;i++){x-=ws[i];if(x<=0)break}
  out.push(rest.splice(i,1)[0])}
 return out}
const W29=window.__w29={on:false,kind:'',list:[],pool,pickRound,chMap,kindOf};
const saveLast=()=>{try{V2.w29=V2.w29&&typeof V2.w29==='object'?V2.w29:{};V2.w29.last=V2.w29.last||{};V2.w29.last[W29.kind]=W29.list.slice();V2.w29.kind=W29.kind;save2()}catch(e){}};
// ---- wrBuild 的掛勾：這一題寫哪個字 ----
window.__w29pick=function(){try{
 if(W29.on&&S.pmode&&/^write4?$/.test(S.pmode.k)){const c=W29.list[S.q];if(c)return c;
  const used=W29.list.slice(0,S.q);const p=pool(W29.kind).filter(x=>!used.includes(x));return p.length?p[Math.floor(Math.random()*p.length)]:null}
 // 綜合練習：注音類只出注音、英文類只出英文；同一輪不重複
 const pm=S.pmode;if(pm&&/^mix:/.test(pm.k)){const k=pm.k==='mix:zy'?'zy':pm.k==='mix:en'?'en':'';pm.__w29u=pm.__w29u||[];
  let p=pool(k).filter(x=>!pm.__w29u.includes(x));if(!p.length)p=pool(k);const c=pickRound(k,1).find(x=>p.includes(x))||p[0];if(c)pm.__w29u.push(c);return c||null}
 }catch(e){console.log('w29pick',e)}return null};
// ---- 字卡收集品 ----
let gid=0;
function cardSVG(c){const C=WRc()[c];if(!C)return '';const u='w29'+(++gid)+Math.random().toString(36).slice(2,6);const zy=C.kind==='zy';
 const P=(C.P||C.forms[0]||[]).map(E=>(E.points||E).map(p=>p.map(v=>v.toFixed?v.toFixed(1):v).join(',')).join(' '));
 const gx=x=>14+x*.72,gy=y=>(zy?20:24)+y*.72;
 const lines=zy?`<rect x="14" y="20" width="72" height="72" rx="6" fill="none" stroke="#F2D7A8" stroke-width="1.2"/><path d="M50 22V90M16 56H84" stroke="#F2D7A8" stroke-width="1" stroke-dasharray="3 3"/>`
  :[12,38,64,90].map((y,i)=>`<path d="M16 ${gy(y)}H84" stroke="${i===2?'#E7B7C9':'#F2D7A8'}" stroke-width="1.1" ${i===1?'stroke-dasharray="3 3"':''}/>`).join('');
 const pl=P.map(p=>`<polyline points="${p}" transform="translate(${zy?14:14} ${zy?20:24}) scale(.72)" fill="none" stroke="url(#${u}i)" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 120"><defs><linearGradient id="${u}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDF6"/><stop offset="1" stop-color="#FFF1D6"/></linearGradient><linearGradient id="${u}i" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100"><stop offset="0" stop-color="#FF7FB0"/><stop offset="1" stop-color="#8A63E8"/></linearGradient><linearGradient id="${u}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE89A"/><stop offset="1" stop-color="#FFB52E"/></linearGradient></defs>
<rect x="4" y="4" width="92" height="112" rx="14" fill="${zy?'#FFC2D4':'#BFDDFF'}"/><rect x="8" y="8" width="84" height="104" rx="11" fill="url(#${u}p)"/>${lines}${pl}
<path d="M50 99l3 6 6.5.9-4.7 4.6 1.1 6.5-5.9-3.1-5.9 3.1 1.1-6.5-4.7-4.6 6.5-.9z" fill="url(#${u}s)"/><ellipse cx="26" cy="14" rx="9" ry="3" fill="#FFFFFF" opacity=".7"/></svg>`}
W29.cardSVG=cardSVG;
const cardId=c=>(kindOf(c)==='zy'?'zy':/[A-Z]/.test(c)?'up':'lo')+'_'+c.codePointAt(0).toString(16);
const cardName=c=>kindOf(c)==='zy'?`注音字卡 ${c}`:/[A-Z]/.test(c)?`英文字卡 大寫 ${c}`:`英文字卡 小寫 ${c}`;
W29.cardId=cardId;
window.__w29done=function(c,stars,stage,q){try{if(!q||q.test||!q.practice||!S.pmode)return;if(!(W29.on||/^mix:/.test(S.pmode.k)))return;
 if(!window.KEEP29)return;const r=window.KEEP29.add('write',cardId(c),{name:cardName(c),svg:cardSVG(c)});
 if(r==='new'){const box=q.box;setTimeout(()=>{try{if(!box||!box.isConnected)return;const t=document.createElement('div');t.className='w29new';t.innerHTML=`<span>${cardSVG(c)}</span><b>新字卡！</b>`;box.appendChild(t)}catch(e){}},700)}}catch(e){console.log('w29done',e)}};
// ---- 開始選單：選注音或英文 ----
const css=document.createElement('style');css.id='w29css';css.textContent=`
.w29ov{z-index:60}
.w29ov .card.w29pick{background:linear-gradient(180deg,#4B3596,#2E1F6B);color:#fff;border-radius:28px;padding:22px 22px 24px;max-width:min(720px,94vw);width:auto;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.25),0 0 0 4px #FFD98A}
.w29pick h2{margin:0 0 14px;font-size:clamp(22px,4.2vw,30px);font-weight:400;color:#FFF3C4;letter-spacing:.06em}
.w29pick .w29row{display:flex;gap:clamp(12px,3vw,24px);justify-content:center}
.w29pick .w29opt{flex:1 1 0;min-width:0;max-width:300px;min-height:44px;border:0;border-radius:24px;background:#fff;color:#3A2A6A;padding:14px 10px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 6px 0 rgba(0,0,0,.2),0 0 0 4px transparent;cursor:pointer;font:inherit}
.w29pick .w29opt:focus-visible,.w29pick .w29opt.sel{box-shadow:0 6px 0 rgba(0,0,0,.2),0 0 0 5px #FFD24A}
.w29pick .w29opt[disabled]{opacity:.5;filter:saturate(.5)}
.w29pick .w29opt svg{width:clamp(120px,24vw,250px);height:auto;display:block}
.w29pick .w29opt b{font-size:clamp(22px,4vw,30px);font-weight:400;letter-spacing:.08em}
.w29pick .w29opt small{font-size:16px;color:#7A6AB0}
.w29pick .w29opt .bob{animation:w29bob 2.4s ease-in-out infinite}
.w29pick .w29opt:nth-child(2) .bob{animation-delay:-1.2s}
@keyframes w29bob{50%{transform:translateY(-5px)}}
body.lite .w29pick .bob{animation:none}
@media (prefers-reduced-motion:reduce){.w29pick .bob{animation:none}}
.wr99 .w29new{position:absolute;right:4%;top:6%;display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none;animation:w29in .5s ease-out both}
.wr99 .w29new span svg{width:clamp(48px,9vw,70px);height:auto;display:block;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18))}
.wr99 .w29new b{font-size:16px;font-weight:400;color:#C2468A;background:#FFF4C9;border-radius:999px;padding:2px 10px}
@keyframes w29in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
body.lite .wr99 .w29new,.wr99.rm .w29new{animation:none}
@media (max-height:500px){.w29ov .card.w29pick{padding:12px 16px 14px}.w29pick h2{margin-bottom:8px}.w29pick .w29opt svg{width:clamp(120px,36vh,170px)}.w29pick .w29opt{padding:8px 10px}}
`;document.head.appendChild(css);
const T={ask:'你想寫注音，還是寫英文呢？',zy:'我們來寫注音！',en:'我們來寫英文！'};W29.T=T;
function optArt(kind,chars){const u='w29o'+(++gid)+Math.random().toString(36).slice(2,6);const zy=kind==='zy';
 const c3=chars.slice(0,3);while(c3.length<3)c3.push(zy?['ㄅ','ㄆ','ㄇ'][c3.length]:['A','b','C'][c3.length]);
 const P=c3.map((c,i)=>{const C=WRc()[c];if(!C)return '';const x=4+i*48,y=zy?24:20;
  return (C.P||C.forms[0]).map(E=>`<polyline points="${(E.points||E).map(p=>p.join(',')).join(' ')}" transform="translate(${x} ${y}) scale(.5)" fill="none" stroke="url(#${u}i)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}).join('');
 return `<svg viewBox="0 0 190 110" aria-hidden="true"><defs><linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${zy?'#FFE3EC':'#E3F0FF'}"/><stop offset="1" stop-color="${zy?'#FFC7D8':'#C6E0FF'}"/></linearGradient><linearGradient id="${u}i" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100"><stop offset="0" stop-color="${zy?'#FF5E98':'#3F8CF0'}"/><stop offset="1" stop-color="#7A5CE0"/></linearGradient><linearGradient id="${u}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFD54A"/><stop offset="1" stop-color="#FFB02E"/></linearGradient></defs>
<rect x="2" y="4" width="186" height="100" rx="20" fill="url(#${u}b)"/><ellipse cx="40" cy="14" rx="22" ry="5" fill="#fff" opacity=".6"/><g class="bob">${P}</g>
<g transform="translate(166 74) rotate(-35) scale(.85)"><rect x="-6" y="-30" width="12" height="44" rx="4" fill="url(#${u}p)"/><path d="M-6 14 L0 26 L6 14Z" fill="#FFE2B8"/><path d="M-2 22 L0 26 L2 22Z" fill="#7A5CE0"/><rect x="-6" y="-36" width="12" height="8" rx="3" fill="#FF8FB8"/><rect x="-3.5" y="-26" width="2.5" height="34" rx="1.2" fill="#fff" opacity=".55"/></g></svg>`}
function sayT(t){try{const r=say([t]);if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function chooser(go1){const host=document.getElementById('screen')||document.body;
 const zyP=pool('zy'),enP=pool('en');
 const ov=overlay(host,`<div class="card w29pick" role="dialog" aria-label="描描寫寫"><h2>描描寫寫</h2><div class="w29row">
  <button class="w29opt" type="button" data-k="zy" ${zyP.length?'':'disabled'}>${optArt('zy',zyP.slice(-3))}<b>注音</b></button>
  <button class="w29opt" type="button" data-k="en" ${enP.length?'':'disabled'}>${optArt('en',enP.slice(-3))}<b>英文</b></button></div></div>`);
 ov.classList.add('w29ov');sayT(T.ask);
 let done=false;
 ov.addEventListener('click',e=>{if(e.target!==ov||done)return;done=true;try{sfx('pop')}catch(_){}ov.remove()});
 ov.querySelectorAll('.w29opt').forEach(b=>b.onclick=()=>{if(done||b.disabled)return;done=true;b.classList.add('sel');try{sfx('ding22')}catch(e){}
  const k=b.dataset.k;sayT(T[k]);setTimeout(()=>{ov.remove();go1(k)},380)});
 return ov}
W29.chooser=chooser;
// ---- 接到「描描寫寫」卡片 ----
{const _sp=startPractice;startPractice=function(k){
  if((k==='write4'||k==='write')&&!W29.__go){try{if(PTOPICS.some(t=>t[0]===k)){chooser(kind=>{W29.__go=true;try{W29.start(k,kind)}finally{W29.__go=false}});return}}catch(e){console.log('w29 start',e)}}
  if(!(k==='write4'||k==='write'))W29.on=false;
  return _sp.apply(this,arguments)}}
W29.start=function(k,kind){const list=pickRound(kind,5);W29.on=true;W29.kind=kind;W29.list=list;
 const r=startPractice(k);try{if(list.length){S.qs=list.map(()=>'wfree');const L0=LEVELS&&LEVELS[0];if(L0){L0.qs=S.qs.slice()}}saveLast()}catch(e){console.log('w29 qs',e)}return r};
{const _ep=endPractice;endPractice=function(){W29.on=false;return _ep.apply(this,arguments)}}
// 自由練習用到 'wfree' 以外的入口（例如舊版 'wp'）也一樣不重複
}catch(e){console.log('n29a_write',e)}}).toString()+')()')})();
