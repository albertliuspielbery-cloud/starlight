/* ================= 3.3 我的小舞台：人和寵物都在畫面裡、卡片不蓋到頭（n34ec_stage.js）—— 2026-12-25 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 玩法、舞步、音樂、存檔、句子都沒有動。patches/9zzu_e33.py 在表演開始、出結束卡時叫 window.R99FIT34。
 *  1 表演中：量主角、舞伴、寵物真正畫出來的寬度，太寬就一起縮小、放中間，披風和寵物都看得到；下面的舞步卡一排放得下。
 *  2 跳完的卡片：上面的天空放得下就放在頭的上面；手機橫放改成人在左邊、卡片在右邊；都放不下就先讓人退到前面、縮小一點。不蓋頭，也不蓋右上角的 ✕。
 *  3 排舞步：手機直放時上面的小舞台讓出位置，4、6、8 格下面的舞步卡都看得到；平板橫放的小舞台裡獨角獸不切到。
 *  4 星光舞台：出結束卡的時候，指路的小手一定收起來。
 * window.__e34cold=1 看改之前的樣子（要在打開畫面前設）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const $1=(s,r)=>r.querySelector(s),$a=(s,r)=>[...r.querySelectorAll(s)];
const calm=()=>{try{return R99.rm()||R99.lite()}catch(e){return false}};
const safe=()=>{const p=document.createElement('div');p.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';document.body.appendChild(p);const c=getComputedStyle(p),r=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft].map(parseFloat);p.remove();return {t:r[0]||0,r:r[1]||0,b:r[2]||0,l:r[3]||0}};
// 真正看得到的範圍（披風、皇冠、尾巴會畫到 svg 外面，所以一塊一塊量；跳舞時才出現的亮光現在是透明的，不算）
const ink=(els)=>{let l=1e9,t=1e9,r=-1e9,b=-1e9;const go1=x=>{const n=x.tagName;if(/^(defs|clipPath|mask|symbol|style|title)$/.test(n)||x.classList.contains('rj-plt'))return;const c=getComputedStyle(x);if(+c.opacity<.06||c.display==='none'||c.visibility==='hidden')return;if(x.children.length){for(const k of x.children)go1(k);return}if(!/^(path|circle|ellipse|rect|polygon|image|use)$/.test(n)||(c.fill==='none'&&c.stroke==='none'))return;const q=x.getBoundingClientRect();if(q.width<1||q.height<1)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);b=Math.max(b,q.bottom)};els.forEach(e=>e&&go1(e));return {l,t,r,b,w:r-l,h:b-t}};
const parts=d=>$a('.r99cast>div>svg',d);
const rest=d=>{$a('.r99h svg,.r99pt svg',d).forEach(n=>{try{R99.set(n,null)}catch(e){}});const p=$1('.r99pe',d);if(p)p.classList.remove('hop','hop1')};
const put=(c,o)=>{c.style.setProperty('height',Math.round(o.h)+'px');c.style.setProperty('bottom',Math.round(o.b)+'px');c.style.setProperty('left',Math.round(o.x)+'px');c.style.setProperty('right',Math.round(-o.x)+'px')};
const clear=c=>['height','bottom','left','right'].forEach(k=>c.style.removeProperty(k));
/* 表演中：左右都留一點空，手張開、披風甩起來也在畫面裡 */
function show(d){if(window.__e34cold)return;const c=$1('.r99cast',d);if(!c)return;clear(c);const s=safe(),W=innerWidth,H0=c.offsetHeight,b0=parseFloat(getComputedStyle(c).bottom)||0;const u=ink(parts(d));if(!(u.w>0)||!H0)return;
 const room=W-s.l-s.r-16,need=u.w+H0*.16,k=Math.min(1,room/need);const h=H0*k,mid=(u.l+u.r)/2;put(c,{h,b:b0,x:0});const v=ink(parts(d));put(c,{h,b:b0,x:s.l+(W-s.l-s.r)/2-(v.l+v.r)/2});
 const n=$a('.r99strip .r99sc',d).length;d.style.setProperty('--sn',n);d.__fit={h}}
/* 跳完：先決定卡片放哪裡，再決定人站哪裡 */
function end(d,card){if(window.__e34cold)return;const c=$1('.r99cast',d),x=$1('.r99x',d);if(!c)return;const old=ink(parts(d));rest(d);const s=safe(),W=innerWidth,H=innerHeight;
 if(!d.__fit)show(d);const h0=c.offsetHeight,b0=parseFloat(getComputedStyle(c).bottom)||0;let x0=parseFloat(c.style.left)||0;const xr=x?x.getBoundingClientRect():{left:W,bottom:0};
 card.classList.add('fit34');card.style.cssText='';let u=ink(parts(d));const gap=12;const cw=()=>card.offsetWidth,ch=()=>card.offsetHeight;
 const wide=W>H*1.15;let top=s.t+14;if((W+cw())/2>xr.left-6)top=Math.max(top,xr.bottom+8);
 const over=u.t-gap-top-ch();   // 頭上面的天空還剩多少
 if(over>=0){card.style.top=Math.round(top+Math.min(over*.6,over))+'px'}
 else if(wide&&H<600){card.classList.add('side34');const w=cw(),R=W-s.r-16,cl=R-w,rm=cl-gap-s.l-12,foot=s.b+18,hh=H-s.t-foot-16;let k=Math.min(rm/(u.w+4),hh/u.h,1.5),v;/* 人和人之間疊多少是固定的，不會跟著放大，所以放大後再量，太寬就再縮 */for(let i=0;i<5;i++){put(c,{h:h0*k,b:foot,x:x0});v=ink(parts(d));if(v.w<=rm)break;k*=Math.max(.8,(rm-2)/v.w)}x0+=s.l+12+(rm-v.w)/2-v.l;put(c,{h:h0*k,b:foot+Math.max(0,v.b-(H-foot)),x:x0});
  const t1=xr.bottom+8,free=H-s.b-8-t1;card.style.left=Math.round(cl)+'px';card.style.top=Math.round(t1+Math.max(0,(free-ch())/2))+'px'}
 else{// 直放放不下：人往前站，還不夠就縮小
  const lo=s.b+26,down=Math.min(b0-lo,-over);let b=b0-Math.max(0,down),left=-over-Math.max(0,down),k=1;if(left>0)k=Math.max(.55,(u.h-left)/u.h);put(c,{h:h0*k,b,x:0});let v=ink(parts(d));put(c,{h:h0*k,b,x:s.l+(W-s.l-s.r)/2-(v.l+v.r)/2});card.style.top=Math.round(top)+'px'}
 // 換位置的時候用走的，不要瞬間跳過去
 const n=ink(parts(d));d.__end=card;if(!calm()&&old.w>0&&(Math.abs(n.l-old.l)>4||Math.abs(n.b-old.b)>4||Math.abs(n.h-old.h)>14)){const z=old.h/n.h,ox=(n.l+n.r)/2,oy=n.b,q=c.getBoundingClientRect();c.style.transformOrigin=`${ox-q.left}px ${oy-q.top}px`;try{c.animate([{transform:`translate(${(old.l+old.r)/2-ox}px,${old.b-oy}px) scale(${z.toFixed(3)})`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.4,0,.3,1)'})}catch(e){}card.classList.add('late34')}}
window.R99FIT34={show,end,ink};
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{const d=document.querySelector('.r99show');if(!d)return;show(d);const c=d.querySelector('.r99end');if(c){c.classList.remove('side34','late34');end(d,c)}}catch(e){console.log('n34ec',e)}},160)});
const css=document.createElement('style');css.id='n34ec-css';css.textContent=`
/* 表演、結束卡 */
.r99show.ended .r99big{display:none}
.r99show .r99strip{gap:5px;padding:8px 9px}.r99show .r99strip .r99sc{width:min(56px,(100vw - 72px - (var(--sn,4) - 1)*5px)/var(--sn,4))}
#screen .r99end.fit34{transform:none;left:0;right:0;margin:0 auto}#screen .r99end.fit34.side34{right:auto;margin:0;width:min(46vw,400px)}
.r99end.fit34{animation:e34cd .34s cubic-bezier(.3,1.3,.5,1) both}.r99end.fit34.late34{animation-delay:.3s}@keyframes e34cd{0%{transform:translateY(-18px) scale(.94);opacity:0}100%{transform:none;opacity:1}}
.r99show.rm .r99end.fit34,body.lite .r99end.fit34{animation:none}@media (prefers-reduced-motion:reduce){.r99end.fit34{animation:none}}
@media (max-width:600px) and (orientation:portrait){.r99show .r99pe{margin-left:-11%}}
/* 結束卡裡的舞步小卡排成一排，不要多一張掉到下一排 */
#screen .r99end .r99mini{flex-wrap:nowrap;gap:5px}#screen .r99end .r99mini .r99sc{flex:0 1 auto;min-width:0}
/* 排舞步：手機直放 */
@media (max-width:600px) and (orientation:portrait){#screen .r99ed .r99body .r99top.r99top{flex:1 1 0;height:auto;min-height:96px;max-height:300px}#screen .r99ed .r99body .r99ctl.r99ctl,#screen .r99ed .r99body .r99scr.r99scr{flex:0 1 auto}}
@media (max-width:600px) and (max-height:700px) and (orientation:portrait){#screen .r99ed .r99body.r99body{gap:6px}#screen .r99ed .r99body .r99scr.r99scr{gap:5px;padding-bottom:6px}#screen .r99ed .r99scr .r99row.r99row{padding:5px;gap:6px}#screen .r99ed .r99row .r99slots.r99slots{gap:5px}#screen .r99ed .r99scr .r99tray.r99tray{padding:5px 7px}}
@media (orientation:landscape) and (max-height:380px){#screen .r99ed .r99body .r99scr.r99scr{gap:3px;padding-bottom:2px}}
@media (orientation:landscape) and (max-height:430px){#screen .r99ed .r99row .r99slots.r99slots[data-n="8"] .r99slot.r99slot{height:44px}#screen .r99ed .r99body .r99row:has(.r99slots[data-n="8"]){row-gap:3px}#screen .r99ed .r99row .r99slots.r99slots[data-n="8"]{row-gap:4px}}
/* 平板橫放：預覽的小舞台裡，獨角獸的鼻子也要在框裡 */
@media (orientation:landscape) and (min-width:900px){.r99ed .r99stage .r99cast .r99pe{margin-left:-10%}}
/* 星光舞台 */
#screen:has(>.overlay) .idolst .ihand{display:none!important}
`;document.head.appendChild(css);if(window.__e34cold)css.disabled=true;
}catch(e){console.log('n34ec',e);window.__e34c=String(e&&e.stack||e)}}).toString()+')()')})();
