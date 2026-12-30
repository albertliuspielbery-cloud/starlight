/* ================= 換頁的星星（n36f0_wipe.js）—— 2026-12-30 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * Albert 12/30：轉場的星星動畫也優化，但不要複雜。
 * 原本是一顆小星星放大七十倍蓋滿整個畫面（顏色從黃到紫到藍，邊緣會糊、會有鋸齒）。
 * 換成：畫面輕輕暗下來，中間一顆乾淨的金色星星「啵」一下出現，新畫面淡淡打開、星星散開。顏色跟著早上、白天、黃昏、晚上。
 * 時間跟原本一樣（進 0.38 秒、出 0.42 秒），換頁的程式沒有動。只有透明度和大小在變，不會變慢。window.__calm36=0 看舊的。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const n=v=>+v.toFixed(2);
const star=(cx,cy,R,r,k,q)=>{const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r:R;P.push([cx+Math.cos(a)*z,cy+Math.sin(a)*z])}const mx=(a,b,t)=>[n(a[0]+(b[0]-a[0])*t),n(a[1]+(b[1]-a[1])*t)];let d='';for(let i=0;i<10;i++){const p=P[i],a=P[(i+9)%10],b=P[(i+1)%10],t=i%2?q:k;d+=(i?'L':'M')+mx(p,a,t).join(' ')+'Q'+n(p[0])+' '+n(p[1])+' '+mx(p,b,t).join(' ')}return d+'Z'};
const SP='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0Q10.900 9.100 20 10Q10.900 10.900 10 20Q9.100 10.900 0 10Q9.100 9.100 10 0Z" fill="#FFF3C0"/></svg>';
const HTML=`<i class="w9v"></i><div class="w9s"><i class="w9g"></i><svg class="w9k" viewBox="0 0 120 120" aria-hidden="true"><defs><radialGradient id="w9ga" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFF8CE"/><stop offset=".45" stop-color="#FFDF72"/><stop offset="1" stop-color="#FFB536"/></radialGradient><linearGradient id="w9gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFDEB" stop-opacity=".95"/><stop offset=".6" stop-color="#FFF0A8" stop-opacity=".25"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></linearGradient></defs>`
 +`<path d="${star(60,63,52,29,.36,.3)}" fill="url(#w9ga)" stroke="#F2A02A" stroke-width="3" stroke-linejoin="round"/><path d="${star(60,61,39,21.500,.38,.3)}" fill="url(#w9gb)"/><path d="M41 44.500Q46.500 43.500 49.500 41Q51.500 38 53 32.500" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></svg>${[1,2,3,4,5].map(i=>`<b class="p${i}">${SP}</b>`).join('')}</div>`;
const css=document.createElement('style');css.id='f0css';css.textContent=`
body:not(#_) #wipe>svg{display:none}
#wipe .w9v{position:absolute;inset:0;opacity:0;background:radial-gradient(75vmax 75vmax at 50% 50%,var(--d9b,#34338C),var(--d9m,#282876) 42%,var(--d9c,#1A1C5E))}
#wipe .w9s{position:relative;grid-area:1/1;width:clamp(124px,35vmin,230px);aspect-ratio:1;opacity:0;transform:scale(.2)}
#wipe .w9g{position:absolute;inset:-62%;background:radial-gradient(50% 50% at 50% 50%,rgba(255,226,140,.55),rgba(255,226,140,.18) 48%,rgba(255,226,140,0))}
body:not(#_) #wipe .w9k{position:absolute;inset:0;width:100%;height:100%;display:block;transform:none;animation:none}
#wipe .w9s b{position:absolute;width:15%;height:15%;opacity:0}#wipe .w9s b svg{width:100%!important;height:100%!important;display:block;transform:none!important;animation:none!important}
#wipe .p1{left:-14%;top:8%}#wipe .p2{left:94%;top:-4%;width:20%!important;height:20%!important}#wipe .p3{left:106%;top:62%}#wipe .p4{left:12%;top:102%;width:11%!important;height:11%!important}#wipe .p5{left:-24%;top:58%;width:11%!important;height:11%!important}
#wipe.on .w9v{animation:w9vi .27s ease-out forwards}#wipe.on .w9s{animation:w9si .38s ease-out forwards}#wipe.on .w9s b{animation:w9bi .22s ease-out .16s forwards}
#wipe.off .w9v{animation:w9vo .4s ease-in-out both}#wipe.off .w9s{animation:w9so .34s ease-in both}#wipe.off .w9s b{animation:w9bo .34s ease-out both}
@keyframes w9vi{from{opacity:0}to{opacity:1}}@keyframes w9vo{from{opacity:1}to{opacity:0}}
@keyframes w9si{0%{opacity:0;transform:scale(.2) rotate(-46deg)}35%{opacity:1}72%{opacity:1;transform:scale(1.09) rotate(5deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@keyframes w9so{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.5) rotate(10deg)}}
@keyframes w9bi{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}@keyframes w9bo{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.5)}}
@media (prefers-reduced-motion:reduce){#wipe.on .w9v,#wipe.on .w9s,#wipe.on .w9s b,#wipe.off .w9v,#wipe.off .w9s,#wipe.off .w9s b{animation:none!important}}
`;
const cs=()=>{const w=document.getElementById('wipe');if(!w)return;const m=window.__calm36!==0;if(m&&!css.isConnected){document.head.appendChild(css);if(!w.querySelector('.w9s'))w.insertAdjacentHTML('beforeend',HTML)}else if(!m&&css.isConnected){css.remove();w.querySelectorAll('.w9v,.w9s').forEach(e=>e.remove())}};cs();window.__f0cs=cs;
}catch(e){console.log('n36f0',e)}}).toString()+')()')})();
