/* ================= 2.7 寵物部位小動作（n27k_petmove.js）—— 2026-12-04 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 從 petSVG 一處做（包在最外層）：每隻寵物至少 2 種部位小動作——眨眼、尾巴搖、頭輕輕歪、翅膀／鰭拍一拍（有的才做），
 * 每種動作的週期不同、每隻出場時起點隨機，所以會輪流、隨機出現；平常大部分時間不動，動作小。
 * 不做整隻放大縮小（只轉部位、眨眼只壓扁眼睛那一小塊）；原本的 .bob 整張上下晃改小。
 * 原本圖裡已經有的部位（.blink .tail .nod .pbwag .pbflap .pwing）直接用；沒有的照每隻的圖補包一層 <g>（只包，不改圖案）。
 * 效能：畫面上同時超過 8 隻時，只有最大的 8 隻會動。prefers-reduced-motion、body.lite 全部停掉。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof petSVG!=='function')return;
// 找一個元素（從 i 的 '<' 開始）結束的位置
function elEnd(s,i){const re=/<(\/?)([a-zA-Z]+)\b[^>]*?(\/?)>/g;re.lastIndex=i;let d=0,m;
 while((m=re.exec(s))){if(m[1])d--;else if(!m[3])d++;if(d<=0)return re.lastIndex}return -1}
// 從 i 開始連續 n 個兄弟元素包一層 <g>
function wrapN(s,i,n,cls,ox,oy){if(i<0)return s;let e=i;for(let k=0;k<n;k++){const j=s.indexOf('<',e);if(j<0||s[j+1]==='/')break;if(k===0&&j!==i)return s;const x=elEnd(s,j);if(x<0)return s;e=x}
 return s.slice(0,i)+`<g class="${cls}" style="transform-origin:${ox}px ${oy}px">`+s.slice(i,e)+'</g>'+s.slice(e)}
const at=(s,str)=>s.indexOf(str);
// 包到 </svg> 前為止（樹懶的頭）
function wrapRest(s,i,cls,ox,oy){if(i<0)return s;const e=s.lastIndexOf('</svg>');if(e<i)return s;return s.slice(0,i)+`<g class="${cls}" style="transform-origin:${ox}px ${oy}px">`+s.slice(i,e)+'</g>'+s.slice(e)}
// 每隻要補的部位
const EXTRA={
 kitty:s=>wrapN(s,at(s,'<path d="M68 86 C86 88'),s.indexOf('<path d="M80 80 L86 76')>0?2:1,'g7tl',70,84),
 leopardcat:s=>wrapN(s,at(s,'<path d="M68 86 C86 88'),s.indexOf('<path d="M80 80 L86 76')>0?2:1,'g7tl',70,84),
 pigeon:s=>{s=wrapN(s,at(s,'<path d="M70 66 L94 58'),1,'g7tl',72,68);return wrapN(s,at(s,'<path d="M34 62 Q52 50'),2,'g7wg',40,64)},
 dolphin:s=>{s=wrapN(s,at(s,'<path d="M50 34 L60 24'),1,'g7tl',51,37);return wrapN(s,at(s,'<path d="M28 40 Q30 48'),1,'g7wg',30,41)},
 penguin:s=>{s=wrapN(s,at(s,'<path d="M16.6 26.4 C12.2'),2,'g7wl',16,28);return wrapN(s,at(s,'<path d="M47.4 26.4 C51.8'),2,'g7wr',48,28)},
 bluebird:s=>{s=wrapN(s,at(s,'<path d="M30 28 Q44 26 48 38'),2,'g7wg',32,31);return wrapN(s,at(s,'<path d="M44 34 L60 26'),2,'g7tl',46,38)},
 cloudy:s=>wrapN(s,at(s,'<ellipse cx="50" cy="44" rx="6.5"'),6,'g7bl',60,44),
 stardrake:s=>wrapN(s,at(s,'<ellipse cx="50" cy="44" rx="6.5"'),4,'g7bl',60,44),
 sloth36:s=>wrapRest(s,at(s,'<ellipse cx="60" cy="46" rx="27"'),'g7hd',60,66)};
// 坐姿寵物的頭（.pbhead 有自己的 transform，不能直接動它，外面包一層）
function wrapHead(s){const i=s.indexOf('<g class="pbhead');if(i<0||s.lastIndexOf('g7hd',i)>i-40&&s.lastIndexOf('g7hd',i)>=0)return s;
 const vb=/viewBox="([^"]+)"/.exec(s);const w=vb?+vb[1].split(/[\s,]+/)[2]:100;return wrapN(s,i,1,'g7hd',w>=110?60:50,w>=110?68:64)}
const rnd=d=>'-'+(Math.random()*d).toFixed(2)+'s';
function deco(kind,s){if(typeof s!=='string'||s.indexOf('<svg')!==0||s.indexOf('g7pm')>0)return s;
 try{const f=EXTRA[kind];if(f)s=f(s)}catch(e){}
 try{s=wrapHead(s)}catch(e){}
 const tagEnd=s.indexOf('>');let tag=s.slice(0,tagEnd);
 const vars=`--g7a:${rnd(4.4)};--g7b:${rnd(5.8)};--g7c:${rnd(7.4)};--g7d:${rnd(6.6)};`;
 if(/\sclass="/.test(tag))tag=tag.replace(/\sclass="/,' class="g7pm ');else tag+=' class="g7pm"';
 if(/\sstyle="/.test(tag))tag=tag.replace(/\sstyle="/,` style="${vars}`);else tag+=` style="${vars}"`;
 tag+=` data-g7k="${String(kind||'').replace(/[^\w-]/g,'')}"`;
 sched();return tag+s.slice(tagEnd)}
{const _ps=petSVG;petSVG=function(kind,acc,a){const s=_ps.apply(this,arguments);try{return deco(kind,s)}catch(e){return s}}}
window.__g27pm={deco,wrapN,elEnd};
// 同時很多隻：只讓最大的 8 隻動
let T=0;function sched(){if(T)return;T=setTimeout(()=>{T=0;check()},120)}
function check(){try{const L=[...document.querySelectorAll('svg.g7pm')];const vis=[];
 L.forEach(sv=>{const r=sv.getBoundingClientRect();const a=r.width*r.height;if(a>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)vis.push([a,sv]);else sv.classList.remove('g7on')});
 vis.sort((x,y)=>y[0]-x[0]);vis.forEach(([a,sv],i)=>sv.classList.toggle('g7on',i<8&&a>900))}catch(e){}}
setInterval(check,2500);
const P='svg.g7pm.g7on ';
const CSS=`
${P}.blink,${P}.g7bl{animation:g7bl 4.4s linear infinite!important;animation-delay:var(--g7a,0s)!important;transform-box:fill-box!important;transform-origin:50% 50%!important}
@keyframes g7bl{0%,93%,100%{transform:scaleY(1)}95.5%,96.5%{transform:scaleY(.12)}}
${P}.tail,${P}.pbwag,${P}.g7tl,${P}.rd4sw{animation:g7tl 5.8s ease-in-out infinite!important;animation-delay:var(--g7b,0s)!important}
@keyframes g7tl{0%,66%,100%{transform:rotate(0deg)}72%{transform:rotate(9deg)}78%{transform:rotate(-6deg)}84%{transform:rotate(8deg)}90%{transform:rotate(-3deg)}95%{transform:rotate(0deg)}}
${P}.nod,${P}.g7hd{animation:g7hd 7.4s ease-in-out infinite!important;animation-delay:var(--g7c,0s)!important}
@keyframes g7hd{0%,58%,100%{transform:rotate(0deg)}66%,82%{transform:rotate(5deg)}90%{transform:rotate(-1deg)}}
${P}.pwing{animation:g7pw 6.6s ease-in-out infinite!important;animation-delay:var(--g7d,0s)!important}
@keyframes g7pw{0%,70%,100%{transform:translateY(0)}76%{transform:translateY(-2.5px)}82%{transform:translateY(0)}88%{transform:translateY(-2px)}94%{transform:translateY(0)}}
${P}.pbflap,${P}.g7wl,${P}.g7wg{animation:g7wl 6.6s ease-in-out infinite!important;animation-delay:var(--g7d,0s)!important}
${P}.pbflap2,${P}.g7wr{animation:g7wr 6.6s ease-in-out infinite!important;animation-delay:var(--g7d,0s)!important}
@keyframes g7wl{0%,70%,100%{transform:rotate(0deg)}76%{transform:rotate(14deg)}82%{transform:rotate(2deg)}88%{transform:rotate(12deg)}94%{transform:rotate(0deg)}}
@keyframes g7wr{0%,70%,100%{transform:rotate(0deg)}76%{transform:rotate(-14deg)}82%{transform:rotate(-2deg)}88%{transform:rotate(-12deg)}94%{transform:rotate(0deg)}}
svg.g7pm:not(.g7on) .g7tl,svg.g7pm:not(.g7on) .g7hd,svg.g7pm:not(.g7on) .g7wl,svg.g7pm:not(.g7on) .g7wr,svg.g7pm:not(.g7on) .g7wg,svg.g7pm:not(.g7on) .g7bl,
svg.g7pm:not(.g7on) .blink,svg.g7pm:not(.g7on) .tail,svg.g7pm:not(.g7on) .nod,svg.g7pm:not(.g7on) .pbwag,svg.g7pm:not(.g7on) .pbflap,svg.g7pm:not(.g7on) .pbflap2,svg.g7pm:not(.g7on) .pwing,svg.g7pm:not(.g7on) .rd4sw{animation:none!important}
.bob:has(>svg.g7pm){animation-name:g7bob!important}
@keyframes g7bob{50%{transform:translateY(-3px)}}
svg.g7pm.x91d .x91bre{animation:none!important}
body.lite svg.g7pm,body.lite svg.g7pm.g7pm.g7pm.g7pm *{animation:none!important}
@media (prefers-reduced-motion:reduce){svg.g7pm,svg.g7pm.g7pm.g7pm.g7pm *{animation:none!important}.bob:has(>svg.g7pm){animation:none!important}}`;
{const st=document.createElement('style');st.id='g27pm';st.textContent=CSS;document.head.appendChild(st)}
}catch(e){console.log('n27k_petmove',e)}}).toString()+')()')})();
