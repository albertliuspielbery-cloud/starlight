/* ================= 3.0 我的家（n30h_home.js）—— 2026-12-08 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * window.H30={addTrophy(id),trophies()}：第 60 章「注音字母小達人」獎盃（A30 破關時呼叫 H30.addTrophy('zy60')），放在房間牆上的書架（存 V2.h30tro＝{id:日期}，每位小朋友一份）。
 * 寵物奇異鳥 kiwi30 接上 2.8 走路系統（PET28.def）。
 * 房間裡點獎盃：亮一下、念一句（H30_tro）。動畫只有發亮，不縮放；lite／reduced-motion 不發亮。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const st=()=>{let v;try{v=V2.h30tro}catch(e){return {}}if(!v||typeof v!=='object'||Array.isArray(v))v=V2.h30tro={};return v};
const td=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
let U=0;const uid=p=>'h30'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
function trophySVG(){const g=uid('tr');return `<svg viewBox="0 0 60 70" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A0"/><stop offset=".55" stop-color="#FFC94A"/><stop offset="1" stop-color="#E09A2A"/></linearGradient></defs>
 <ellipse cx="30" cy="66" rx="18" ry="2.6" fill="#3A2A5A" opacity=".18"/><rect x="16" y="54" width="28" height="10" rx="3" fill="#8A6AD8"/><rect x="20" y="56.6" width="20" height="4.6" rx="2" fill="#B8A4F4"/>
 <path d="M26 44 H34 L36 54 H24Z" fill="url(#${g})"/><path d="M14 10 Q8 10 8 18 Q8 28 20 30" stroke="#F2B840" stroke-width="4" fill="none"/><path d="M46 10 Q52 10 52 18 Q52 28 40 30" stroke="#F2B840" stroke-width="4" fill="none"/>
 <path d="M14 6 H46 Q46 34 30 44 Q14 34 14 6Z" fill="url(#${g})"/><path d="M30 13 l2.6 5.2 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8Z" fill="#FFFFFF"/>
 <path d="M19 10 Q20 26 26 34" stroke="#FFFFFF" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/></svg>`}
window.H30={addTrophy(id){id=String(id||'zy60');const v=st();if(!v[id]){v[id]=td();try{save2()}catch(e){}}return true},trophies:()=>Object.keys(st()),svg:trophySVG};
// 房間：書架上放獎盃（4.1 房間圖的牆上書架約在左 15～27%、上 20%）
if(typeof rmEnhance==='function'){const _rm=rmEnhance;rmEnhance=function(){const r=_rm.apply(this,arguments);try{
 const sc=document.querySelector('.rscene2');if(!sc||!st().zy60)return r;if(sc.querySelector('.h30tro'))return r;
 const b=document.createElement('button');b.type='button';b.className='h30tro';b.setAttribute('aria-label','注音字母小達人獎盃');b.innerHTML=trophySVG();sc.appendChild(b);
 b.onclick=e=>{e.stopPropagation();b.classList.remove('on');void b.offsetWidth;b.classList.add('on');try{sfx('gem')}catch(_){}try{hush()}catch(_){}try{say(['這是注音字母小達人的獎盃，你好棒！'])}catch(_){}}
 }catch(e){console.log('h30 tro',e)}return r}}
// 寵物奇異鳥：接上 2.8 的走路系統（兩腳搖擺走、頭和翅膀會動；定義在 n30e 的 PET56.rig）
setTimeout(()=>{try{if(window.PET28&&typeof PET28.def==='function'&&window.PET56&&PET56.rig)PET28.def('kiwi30',Object.assign({},PET56.rig))}catch(e){console.log('h30 pet28',e)}},0);
const css=document.createElement('style');css.id='h30css';css.textContent=`.rscene2 .h30tro{position:absolute;left:22.6%;top:15.6%;width:3.6%;min-width:30px;aspect-ratio:60/70;border:0;background:none;padding:0;z-index:2;cursor:pointer}
.rscene2 .h30tro svg{width:100%;height:100%;display:block;overflow:visible}
.rscene2 .h30tro::after{content:'';position:absolute;left:50%;top:50%;width:max(44px,100%);height:max(44px,100%);transform:translate(-50%,-50%)}
.rscene2 .h30tro.on{animation:h30glow 1.2s ease-in-out 2}@keyframes h30glow{0%,100%{filter:none}50%{filter:drop-shadow(0 0 8px rgba(255,216,106,.95))}}
@media (prefers-reduced-motion:reduce){.rscene2 .h30tro.on{animation:none}}body.lite .rscene2 .h30tro.on{animation:none}`;document.head.appendChild(css);
}catch(e){console.log('n30h_home',e)}}).toString()+')()')})();
