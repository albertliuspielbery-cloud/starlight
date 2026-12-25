/* ================= 3.3 章節地圖換新樣子 G7（n34z1_a33map.js）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 只換樣子：關卡的位置、點了去哪、走路、獎盃牌、語音都照原本的 SCREENS.map，畫好以後才來改顏色和名牌。
 *  1 路：奶油色的小路＋橘色點點，白天晚上都看得到。
 *  2 圓章：深藍底換成淡淡的天空藍、白邊、腳下有影子；還沒打開的變淡、掛小鎖頭；下一關金色。
 *  3 關卡名字：奶油色小牌子，自己量寬度，不碰到框、不碰到隔壁；太長的在好斷的地方分兩行。
 *  4 下面那行話和「換裝間」放進一張奶油色的卡片；獎盃牌也換成奶油色。
 *  5 直放時主角站在現在這一關旁邊。
 * window.__a34oldmap=1 看改之前的樣子（比對用）。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
const NS='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
let SG=null;try{SG=new Intl.Segmenter('zh-Hant',{granularity:'word'})}catch(e){}
// 好斷的地方分兩段：挑最靠近中間的詞界
const cut=s=>{const P=[];if(SG){for(const x of SG.segment(s))if(x.index)P.push(x.index)}else for(let i=2;i<s.length-1;i++)P.push(i);const bad=i=>/^[，。！？、；：」』）…・的了嗎吧喔呢]/.test(s.slice(i))||/[「『（]$/.test(s.slice(0,i));const L=P.filter(i=>i>1&&i<s.length-1&&!bad(i));if(!L.length)return [s];L.sort((a,b)=>Math.abs(a-s.length/2)-Math.abs(b-s.length/2));return [s.slice(0,L[0]).replace(/[・\s]$/,''),s.slice(L[0]).replace(/^[・\s]/,'')]};
function road(sv){const mp=sv.querySelector('#mpath');if(!mp||mp.dataset.r7)return;mp.dataset.r7='1';const d=mp.getAttribute('d'),b=mp.nextElementSibling,t=sv.querySelector('path.trail');
 mp.setAttribute('stroke','#B98452');mp.setAttribute('stroke-width','42');mp.setAttribute('opacity','.9');
 if(b&&b!==t&&b.tagName==='path'){b.setAttribute('stroke','#FFF1D2');b.setAttribute('stroke-width','33');b.removeAttribute('stroke-dasharray')}
 if(t){t.setAttribute('stroke','#F0A23A');t.setAttribute('stroke-width','8');t.setAttribute('stroke-dasharray','1 21')}}
function medal(sv){const c0=sv.querySelector('.node .nbody circle');if(!c0)return;const id=(/url\(#([^)]+)\)/.exec(c0.getAttribute('fill')||'')||[])[1],g=id&&document.getElementById(id);if(g&&!g.dataset.r7){g.dataset.r7='1';const st=g.querySelectorAll('stop');if(st[0])st[0].setAttribute('stop-color','#EDF7FF');if(st[1])st[1].setAttribute('stop-color','#B4DAF7')}
 sv.querySelectorAll('.node').forEach(n=>{if(n.dataset.r7)return;n.dataset.r7='1';const nb=n.querySelector('.nbody'),c=nb&&nb.querySelector('circle');if(!c)return;const x=+c.getAttribute('cx'),y=+c.getAttribute('cy'),r=+c.getAttribute('r'),lock=n.classList.contains('locked'),now=!!n.querySelector('.ring');
  const sh=mk('ellipse',{cx:x,cy:y+r+2,rx:r*.82,ry:r*.2,fill:'#3A2A5A',opacity:.2});n.insertBefore(sh,n.firstChild);const w=mk('circle',{cx:x,cy:y,r:r+5.5,fill:'#FFFFFF',opacity:lock?.75:.96});nb.insertBefore(w,c);c.removeAttribute('filter');c.setAttribute('stroke-width','6');
  if(now){c.setAttribute('stroke','#FFB52E');c.style.fill='#FFE48A'}
  if(lock){c.setAttribute('stroke','#B9ABD8');c.style.fill='#E9E3F5';const s=nb.querySelector('svg');if(s)s.style.opacity='.42';const k=mk('g',{transform:`translate(${x+r*.62} ${y+r*.6})`,'aria-hidden':'true'},n);k.innerHTML='<circle r="19" fill="#7D68B8" stroke="#FFFFFF" stroke-width="3.500"/><path d="M-5.500 -1.500V-5.500A5.500 5.500 0 0 1 5.500 -5.500V-1.500" fill="none" stroke="#FFFFFF" stroke-width="3.200"/><rect x="-8.500" y="-2" width="17" height="12.500" rx="3" fill="#FFD66B"/>'}
  const nn=n.querySelector('.nnum'),nc=nn&&nn.previousElementSibling;if(nc&&nc.tagName==='circle'){nc.setAttribute('stroke','#FFFFFF');nc.setAttribute('stroke-width','3');nc.setAttribute('r','17');if(lock)nc.setAttribute('fill','#D6CCEA')}})}
function names(sv){const vb=(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number),W=vb[2],H=vb[3],port=H>W,m=sv.getScreenCTM(),k=m?Math.hypot(m.a,m.b):1;if(!(k>0))return;const fs=Math.min(port?33:34,Math.max(port?26:25,16/k));
 const cs=[...sv.querySelectorAll('.node')].map(n=>{const c=n.querySelector('.nbody circle:nth-of-type(2)')||n.querySelector('.nbody circle');return c?[+c.getAttribute('cx'),+c.getAttribute('cy'),+c.getAttribute('r'),n]:null}).filter(Boolean);
 cs.forEach(([x,y,r,n])=>{const t=n.querySelector('text.nlab');if(!t)return;const s=t.dataset.t7||(t.dataset.t7=t.textContent.trim());let g=n.querySelector('.nl7');if(g&&g.dataset.k===fs.toFixed(1))return;if(g)g.remove();g=mk('g',{class:'nl7','data-k':fs.toFixed(1)},n);
  let lo=8,hi=W-8;cs.forEach(([X,Y,R])=>{if(X===x||Math.abs(Y-y)>(port?60:90))return;const mid=(X+x)/2;if(X<x)lo=Math.max(lo,mid+3);else hi=Math.min(hi,mid-3)});
  const max=port?Math.min(hi-lo,300):Math.min(hi-lo,2*Math.min(x-lo,hi-x));const tx=mk('text',{class:'nt7','text-anchor':'middle',style:`font-size:${fs.toFixed(1)}px`},g);const ln=(a)=>{tx.innerHTML='';a.forEach((q,i)=>{const e=mk('tspan',{x:0,dy:i?(fs*1.16).toFixed(1):0},tx);e.textContent=q});return Math.max(...[...tx.children].map(e=>e.getComputedTextLength()))};
  let L=[s],w=ln(L);if(w+24>max&&s.length>4){L=cut(s);w=ln(L)}let f=fs;while(w+22>max&&f>fs*.8){f-=1;tx.style.fontSize=f+'px';w=ln(L)}
  const bw=w+24,bh=f*1.16*L.length+12;let cx=x;if(port)cx=Math.min(hi-bw/2,Math.max(lo+bw/2,x));let ty=y+r+(port?5:7);ty=Math.min(ty,H-bh-7);
  const rc=mk('rect',{x:-bw/2,y:0,width:bw,height:bh,rx:Math.min(16,bh/2),class:n.classList.contains('locked')?'nr7 lk':'nr7'});g.insertBefore(rc,tx);tx.setAttribute('y',(6+f*.86).toFixed(1));g.setAttribute('transform',`translate(${cx.toFixed(1)} ${ty.toFixed(1)})`)})}
/* 主角站的地方（直放）：站在現在這一關旁邊，腳跟圓章一樣高；左邊的關站右邊、右邊的關站左邊（左邊的關把主角和寵物左右對調，才不會壓到圓章）。橫放：第 7～10 關站在「上一關和現在這一關」中間的路上（平板在箭頭上面；手機橫放站在路上、代替箭頭），第 1～6 關照原本站在圓章上面 */
function stand(sv,walk){const tk=sv.querySelector('#token'),vb=(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number);if(!tk)return;const port=vb[3]>vb[2],cur=Math.min(S.prog,(typeof NL==='number'?NL:10)-1),c=sv.querySelector(`.node[data-i="${cur}"] .nbody circle`);if(!c||(!port&&cur<6))return;const x=+c.getAttribute('cx'),rr=+c.getAttribute('r'),L=x<vb[2]*.4,low=!port&&vb[3]===450;let to=L?`translate(${rr+30}px,84px) scale(-1,1)`:`translate(${-rr-30}px,84px)`;
 let g=tk.querySelector('.tok43,.tok431,.tok7');if(!g){g=mk('g',{class:'tok7'});while(tk.firstChild)g.appendChild(tk.firstChild);tk.appendChild(g)}
 if(!port){const b=sv.querySelector(`.node[data-i="${cur-1}"] .nbody circle`);if(!b)return;const dx=(+b.getAttribute('cx')-x)/2,dy=(+b.getAttribute('cy')-(+c.getAttribute('cy')))/2;if(low){to=`translate(${dx+26}px,${dy+70}px) scale(.85)`;sv.classList.add('hw7');const pt=g.children.length>1&&g.firstElementChild;if(pt&&!pt.classList.contains('tp7')){const w=mk('g',{class:'tp7',transform:'translate(-0.4 -18.8) scale(.8)'});g.insertBefore(w,pt);w.appendChild(pt)}}else to=`translate(${dx+31}px,${dy+28}px) scale(.85)`}
 const set=()=>{if(g.isConnected)g.style.transform=to};let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(walk&&!rm){g.style.transition='transform .45s ease-out';setTimeout(set,2056)}else{g.style.transition='none';set()}}
let tm=[];
function map7(){if(window.__a34oldmap||S.screen!=='map')return;const m=document.querySelector('#screen .map'),sv=m&&m.querySelector('.mapsvg');if(!sv)return;m.classList.add('m7');m.classList.toggle('lo7',(sv.getAttribute('viewBox')||'').endsWith(' 450'));{const q=(sv.getAttribute('viewBox')||'').split(/\s+/).map(Number);if(q[3]>q[2]){sv.style.flex='0 1 '+Math.round((sv.clientWidth)*q[3]/q[2]+6)+'px';m.classList.add('pt7')}else{sv.style.flex='';m.classList.remove('pt7')}}road(sv);medal(sv);names(sv);const tp=m.querySelector('.maptip');if(tp&&tp.dataset.p7!==tp.textContent&&Math.max(...tp.textContent.trim().split(/[，。！？]+/).map(q=>q.length+1))*(parseFloat(getComputedStyle(tp).fontSize)||17)<=tp.clientWidth){const t=tp.textContent.trim();tp.innerHTML='';t.split(/([^，。！？]+[，。！？]+)/).filter(Boolean).forEach(q=>{const e=document.createElement('span');e.className='mc7';e.textContent=q;tp.appendChild(e)});tp.dataset.p7=tp.textContent}else if(tp&&window.PH34&&tp.dataset.p7!==tp.textContent){delete tp.dataset.w34;tp.querySelectorAll('wbr').forEach(w=>w.remove());tp.normalize();window.PH34(tp);tp.dataset.p7=tp.textContent}}
const run=()=>{try{map7()}catch(e){console.log('n34z1',e)}};
if(typeof SCREENS.map==='function'){const _m=SCREENS.map;SCREENS.map=function(){let wk=false;try{wk=S.walkFrom!=null}catch(e){}const r=_m.apply(this,arguments);run();try{const sv=document.querySelector('#screen .map .mapsvg');if(sv&&!window.__a34oldmap)stand(sv,wk)}catch(e){console.log('n34z1',e)}tm.forEach(clearTimeout);tm=[60,420].map(t=>setTimeout(run,t));return r}}
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(run,460)});
const css=document.createElement('style');css.id='a34cssm';css.textContent=`
.mapsvg.hw7 .marrow{display:none}
.map.m7{gap:9px}.map.m7.pt7{justify-content:center}
.map.m7 .mapsvg{box-sizing:border-box;border:3px solid #F6D58C;border-radius:28px;box-shadow:0 0 0 2px rgba(120,80,30,.35)}
.map.m7 .node .nlab,.map.m7 .m34nl{display:none}
.map.m7 .node.locked .nbody{opacity:1}
.m7 .nt7{font-family:var(--cjk);fill:#5A3A1E}.m7 .nr7{fill:#FFFBEF;stroke:#E2A94A;stroke-width:3}.m7 .nr7.lk{fill:#EEE8F6;stroke:#C5B8DE}.m7 .node.locked .nt7{fill:#7A6A94}
.map.m7>.maprow{flex:none;flex-wrap:nowrap;justify-content:center;gap:12px;box-sizing:border-box;width:max-content;max-width:100%;margin:0 auto;padding:7px 9px 7px 20px;background:linear-gradient(180deg,#FFFEF9,#FFF1D6);border:3px solid #F4C65E;border-radius:26px;box-shadow:0 4px 0 rgba(120,80,30,.28)}
.map.m7>.maprow .maptip{flex:0 1 auto;color:#4A3560;font-size:clamp(17px,2.200vmin,21px);line-height:1.35;text-align:left;text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere}
.map.m7 .mc7{display:inline-block;white-space:nowrap}
.map.m7>.maprow .btn2.tiny{flex:none;opacity:1;min-height:46px;font-size:17px;white-space:nowrap}
.map.m7.lo7 .g22plq{zoom:.8}
.map.m7 .g22plq{color:#5A3A1E;background:linear-gradient(180deg,#FFFEF8,#FFEFCB);border-color:#F0B73E;box-shadow:0 4px 0 rgba(120,80,30,.3),inset 0 0 0 2px #FFFFFF}
.map.m7 .g22plq svg.rg>circle:first-of-type{fill:#ECE2FA;opacity:1}.map.m7 .g22plq svg.rg>circle[stroke^="rgba(255,255"]{stroke:#EFE6D2}.map.m7 .g22plq svg.rg>circle[stroke^="rgba(255,217"]{stroke:#E8D6AE}.map.m7 .g22plq svg.rg>circle[stroke="#FFD24D"]{stroke:#F5A92E}
.map.m7 .g22plq .nx b{color:#FFFFFF;text-shadow:0 0 5px #6A4AB0,0 2px 3px #6A4AB0}.map.m7 .g22plq .nx.all b{color:#FFD24D}
.map.m7 .g22plq .row span{background:#F6EEDB;border-color:#E6CD96}.map.m7 .g22plq .row span.got{background:#FFFFFF;border-color:#F0B73E}
@media (orientation:landscape) and (max-height:520px){.map.m7{gap:5px}.map.m7>.maprow{padding:2px 6px 2px 16px;border-radius:22px}.map.m7>.maprow .maptip{font-size:16px}.map.m7>.maprow .btn2.tiny{min-height:44px}}
`;document.head.appendChild(css);window.MAP7={run,cut};
}catch(e){console.log('n34z1',e)}}).toString()+')()')})();
