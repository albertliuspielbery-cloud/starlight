/* 3.0 寵物小屋（2026-12-08 星光工作室 Starlight Studio，著作權與 IP 屬於星光工作室）
 * 家長 12/08 回報：平板選寵物的介面怪怪的（一長排只看得到 6 隻、最後一隻被切一半），也不知道一次可以選幾隻。
 * 1. 平板（寬高都 ≥700）：寵物改成好幾排的格子，超過 3 排可以上下捲；手機維持一排左右滑，右邊淡出提示還有。
 * 2. 「一起玩的朋友」兩格：點空格選朋友（最多 2 隻），點已選的可以換或拿掉。沒選過＝照舊每天自動換 2 隻。
 *    小海豚是水裡的動物，不放到地上陪玩（自動和選單都不出現）。
 * 存 V2.pals30（陣列；沒有這個欄位＝自動）。base 的 palsFor 用 patches/9zx_pals30.py 先問 window.PALS30。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const AQUA=['dolphin'];
const owned=()=>{try{return ITEMS.filter(x=>x.slot==='pet'&&owns(x.id)).map(x=>x.id)}catch(e){return []}};
const nm=k=>{try{const it=ITEMS.find(x=>x.id===k);return it?it.name:k}catch(e){return k}};
window.PALS30=function(cur){const own=owned();
 if(Array.isArray(V2.pals30))return V2.pals30.filter(k=>k&&k!==cur&&own.includes(k)&&!AQUA.includes(k)).slice(0,2);
 const all=own.filter(k=>k!==cur&&!AQUA.includes(k));if(!all.length)return [];const d=new Date();const off=(d.getDate()+d.getMonth()*31)%all.length;
 const r=[];for(let i=0;i<Math.min(2,all.length);i++)r.push(all[(off+i)%all.length]);return r};
const st=document.createElement('style');st.textContent=`
@media (min-width:700px) and (min-height:700px){
 .pswitch.p88sw2{flex-wrap:wrap!important;overflow-x:hidden!important;overflow-y:auto!important;justify-content:flex-start!important;max-height:226px;align-content:flex-start;padding:2px!important}
 .pswitch.p88sw2 .psw:first-child{margin-left:0!important}.pswitch.p88sw2 .psw:last-child{margin-right:0!important}}
@media (min-width:700px) and (min-height:700px) and (max-aspect-ratio:1/1){.pswitch.p88sw2{max-height:300px}}
@media (max-width:699px),(max-height:699px){.pswitch.p88sw2{-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent);scroll-snap-type:x proximity}}
.ph30fr{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:2px}
.ph30fr .lb{color:#FFE9A8;font-size:16px;font-weight:700;display:flex;align-items:center;gap:4px}
.ph30slot{width:64px;height:64px;border-radius:50%;border:2px dashed rgba(255,233,168,.75);background:rgba(255,255,255,.08);padding:5px;display:flex;align-items:center;justify-content:center;color:#FFE9A8;font-size:30px;line-height:1;cursor:pointer}
.ph30slot.on{border-style:solid;border-color:#F7C948;background:rgba(255,255,255,.14)}.ph30slot svg{width:100%;height:100%}
.ph30pick{position:fixed;inset:0;z-index:9000;background:rgba(20,10,40,.62);display:flex;align-items:center;justify-content:center;padding:16px}
.ph30pick .pn{width:min(560px,94vw);box-sizing:border-box;background:#2E1B5E;border:3px solid #F7C948;border-radius:24px;padding:16px;max-width:min(560px,94vw);max-height:86vh;overflow-y:auto;color:#fff;text-align:center}
.ph30pick h3{margin:0 0 10px;font-size:20px;color:#FFE9A8}
.ph30pick .gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:10px}
.ph30pick .gd button{min-height:88px;border-radius:18px;background:rgba(255,255,255,.1);border:2px solid transparent;color:#fff;font-size:14px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px}
.ph30pick .gd button.on{border-color:#F7C948}.ph30pick .gd button svg{width:56px;height:56px}
.ph30pick .gd button.no{font-size:16px;justify-content:center}
.ph30pick .cl{margin-top:12px;min-width:120px;min-height:48px;border-radius:24px;background:#6B4BC4;color:#fff;font-size:18px;border:0}`;
document.head.appendChild(st);
function pick(slot){const cur=S.look.pet;const list=owned().filter(k=>k!==cur&&!AQUA.includes(k));const sel=Array.isArray(V2.pals30)?V2.pals30.slice():(window.PALS30(cur)||[]);
 const o=document.createElement('div');o.className='ph30pick';
 o.innerHTML=`<div class="pn" role="dialog" aria-label="選一個朋友一起玩"><h3>選一個朋友一起玩</h3><div class="gd">${list.map(k=>`<button data-k="${k}" class="${sel[slot]===k?'on':''}" aria-label="${nm(k)}">${petSVG(k,'')}<span>${nm(k)}</span></button>`).join('')}<button class="no" data-k="">不要</button></div><button class="cl">好了</button></div>`;
 document.body.appendChild(o);
 o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===o)o.remove();return}
  if(b.classList.contains('cl')){o.remove();return}
  const k=b.dataset.k;let s2=sel.slice(0,2);while(s2.length<2)s2.push('');
  if(k&&s2[1-slot]===k)s2[1-slot]=s2[slot];s2[slot]=k;
  V2.pals30=s2.filter(Boolean);try{save2()}catch(_){}try{sfx('pop')}catch(_){}o.remove();try{go('pethouse')}catch(_){}});}
function addUI(){if(S.screen!=='pethouse')return;const side=document.querySelector('.pside');if(!side||side.querySelector('.ph30fr'))return;
 if(owned().filter(k=>k!==S.look.pet&&!AQUA.includes(k)).length<1)return;
 const cur=S.look.pet;const pals=window.PALS30(cur)||[];const auto=!Array.isArray(V2.pals30);
 const fr=document.createElement('div');fr.className='ph30fr';
 fr.innerHTML=`<span class="lb">💞 一起玩</span>`+[0,1].map(i=>{const k=pals[i];return `<button class="ph30slot${k&&!auto?' on':''}" data-i="${i}" aria-label="${k?'一起玩的朋友：'+nm(k):'選一個一起玩的朋友'}">${k?petSVG(k,''):'＋'}</button>`}).join('');
 const sw=side.querySelector('.pswitch');if(sw)sw.after(fr);else side.appendChild(fr);
 fr.querySelectorAll('.ph30slot').forEach(b=>b.onclick=()=>pick(+b.dataset.i))}
if(SCREENS.pethouse){const _p=SCREENS.pethouse;SCREENS.pethouse=function(){const r=_p.apply(this,arguments);setTimeout(addUI,30);setTimeout(addUI,400);return r}}
}catch(e){console.log('n30y_pethouse',e)}}).toString()+')()')})();
