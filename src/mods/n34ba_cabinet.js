/* ================= 3.3 收藏櫃（n34ba_cabinet.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src10/cab.js，用 qa/v33/b33/tools/asm10.py 組成，不要直接改。
 * 我的家的收藏櫃：上面玻璃展示格、下面 13 個抽屜（分類小圖重畫）；點寶貝放大看。空的格子放淡淡的小圖，不寫還差幾個。
 * 分類、收藏、新的記號、語音都是 n29e_home.js 原本的，沒有動；沒有新台詞、不改存檔。 */
(function(){if(typeof window.__ev!=='function')return;window.__ev('('+(function(){try{
if(typeof SCREENS!=='object')return;
/* ---- a0_lib：共用小工具（照 3.2 B32 複製，id 前綴 a34） ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
let U=0;const uid=p=>'a34'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
// 同一張場景（BG61 外層打開 SHR31）裡，顏色一樣的漸層、剪裁只定義一次（id 少、字串小，升級工具也比較快）
let SHR31=null;const shareId=(key,p)=>{if(!SHR31)return [uid(p),true];if(SHR31[key])return [SHR31[key],false];const id=uid(p);SHR31[key]=id;return [id,true]};
const stops=st=>st.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!=null?` stop-opacity="${op}"`:''}/>`).join('');
const lg=(id,st,x2=0,y2=1,x1=0,y1=0)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops(st)}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,r=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(st)}</radialGradient>`;
const T=(x,y,s,c,ex='')=>`<g transform="translate(${n(x)} ${n(y)})${s!==1?` scale(${(+s).toFixed(3)})`:''}"${ex}>${c}</g>`;
const A=(c,dl,du)=>` class="${c}" style="animation-delay:${dl||0}s${du?`;animation-duration:${du}s`:''}"`;
const D2R=Math.PI/180;
const starP=(cx,cy,R,r,k=5,rot=-90)=>{let d='';for(let i=0;i<k*2;i++){const a=(rot+i*180/k)*D2R,rr=i%2?r:R;d+=(i?'L':'M')+n(cx+rr*Math.cos(a))+' '+n(cy+rr*Math.sin(a))}return d+'Z'};
const star5=(cx,cy,R)=>starP(cx,cy,R,R*.382,5);
const mixc=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const P=p(a),Q=p(b);return '#'+P.map((v,i)=>Math.round(v+(Q[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lt=(c,t=.35)=>mixc(c,'#FFFFFF',t),dk=(c,t=.2)=>mixc(c,'#3A2A5A',t);
const shd=(cx,cy,rx,ry,op=.16)=>`<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="#3A2A5A" opacity="${op}"/>`;
const R=(x,y,w,h,f,rx=0,ex='')=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx?` rx="${n(rx)}"`:''} fill="${f}"${ex}/>`;
const C=(x,y,r,f,ex='')=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"${ex}/>`;
const E=(x,y,rx,ry,f,ex='')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${ex}/>`;
const P=(d,f,ex='')=>`<path d="${d}" fill="${f}"${ex}/>`;
const SL=(d,c,w,ex='')=>`<path d="${d}" stroke="${c}" stroke-width="${n(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"${ex}/>`;
const hi=(x,y,rx,ry,op=.55,rot=0)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="#FFFFFF" opacity="${op}"${rot?` transform="rotate(${rot} ${n(x)} ${n(y)})"`:''}/>`;
const rng=seed=>{let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}};
const svgW=(vb,inner,cls='',ex='')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"${cls?` class="${cls}"`:''} aria-hidden="true"${ex}>${inner}</svg>`;
// 雲
const cloud=(x,y,s,c='#FFFFFF',op=1)=>T(x,y,s,`<path d="M-60 0 Q-62 -22 -38 -24 Q-30 -46 -6 -40 Q8 -58 30 -42 Q56 -46 56 -22 Q76 -18 70 0Z" fill="${c}" opacity="${op}"/><path d="M-50 -5 Q-10 1 58 -5" stroke="#DCE6F4" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>`);
// 小鳥（遠遠的）
const bird=(x,y,s,c='#6A5A8A')=>T(x,y,s,`<path d="M-8 0 Q-4 -5 0 0 Q4 -5 8 0" stroke="${c}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
// 眼睛（亮晶晶）
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}"/><ellipse cx="${n(x+rx*.32)}" cy="${n(y-ry*.36)}" rx="${n(rx*.42)}" ry="${n(ry*.4)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.35)}" cy="${n(y+ry*.4)}" r="${n(rx*.18)}" fill="#FFFFFF" opacity=".8"/>`;
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px;transform-box:view-box">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const happyEyes=(x1,x2,y,w,c='#2A1E36')=>SL(`M${n(x1-w)} ${n(y+w*.4)} Q${n(x1)} ${n(y-w*.7)} ${n(x1+w)} ${n(y+w*.4)} M${n(x2-w)} ${n(y+w*.4)} Q${n(x2)} ${n(y-w*.7)} ${n(x2+w)} ${n(y+w*.4)}`,c,w*.5);
const cheek=(x,y,r=3.4,op=.55)=>E(x,y,r,r*.62,'#FF9FB0',` opacity="${op}"`);
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>SL(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}`,c,sw);
const openM=(x,y,w=4,h=4,c='#6A2A3A')=>P(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.6)} ${n(x+w)} ${n(y)}Z`,c)+E(x,y+h*.75,w*.45,h*.3,'#FF8FA0');
const G0=typeof window!=='undefined'?window:globalThis;

/* ================= G9 收藏櫃：真的木頭櫃子 —— 上面玻璃展示格（每一格放一件寶貝），下面一格一格的抽屜（13 種分類） =================
 * 開關、分類、點寶貝放大、新的記號、語音都是 n29e 原本的；這裡只換樣子、把展示格排滿整排。 */
const clA=(v,a,b)=>Math.max(a,Math.min(b,v));
const htA=(x,y,r)=>`M${n(x)} ${n(y+r)} C${n(x-r*1.5)} ${n(y)} ${n(x-r*.9)} ${n(y-r*1.1)} ${n(x)} ${n(y-r*.35)} C${n(x+r*.9)} ${n(y-r*1.1)} ${n(x+r*1.5)} ${n(y)} ${n(x)} ${n(y+r)}Z`;
const svA=(s,vb='0 0 64 64')=>`<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
const CHEVA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8 L12 16 L19 8" stroke="#fff" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* ---- 13 種分類的小圖（64×64） ---- */
const ICA={
 wish36:()=>shd(32,59,15,2.6)+SL('M32 3 V11','#C98A3A',2.4)+C(32,11,2.6,'none',' stroke="#E8B450" stroke-width="2"')+P('M32 13 Q35.500 13 38 19 L42 27 L51 28.500 Q58 30 53.500 35.500 L46 43 L47.500 52.500 Q48.500 59.500 42 56.500 L32 51 L22 56.500 Q15.500 59.500 16.500 52.500 L18 43 L10.500 35.500 Q6 30 13 28.500 L22 27 L26 19 Q28.500 13 32 13Z','#E8A92C')+P('M32 15.500 Q34.500 15.500 36.500 20.500 L40.500 29 L49.500 30.500 Q54.500 31.500 51 35 L43.500 42 L45 50.500 Q45.500 55 41.500 53 L32 48 L22.500 53 Q18.500 55 19 50.500 L20.500 42 L13 35 Q9.500 31.500 14.500 30.500 L23.500 29 L27.500 20.500 Q29.500 15.500 32 15.500Z','#FFDF66')+hi(25,30,4,2.2,.8,-34)+P(starP(52,14,5.500,1.600,4),'#FFFFFF')+P(starP(11,48,4,1.200,4),'#FFFFFF'),
 write:()=>shd(32,58,20,3)+`<g transform="rotate(-10 26 34)">${R(9,14,32,40,'#8FD0F8',6)}</g><g transform="rotate(7 38 34)">${R(20,12,34,43,'#FFFFFF',6)+R(20,12,34,43,'none',6,' stroke="#FF9AC0" stroke-width="3"')+SL('M36 20 L29 31 H45 Q46 45 36 48.5','#F0588E',4.6)}</g>`,
 photo:()=>shd(32,56,23,3)+R(6,18,52,36,'#7C6BD8',8)+R(6,18,52,11,'#9A8AEC',8)+R(20,11,20,11,'#7C6BD8',4)+R(45,22,8,5,'#FFE27A',2)+C(32,38,14,'#FFFFFF')+C(32,38,10.6,'#5EB8F0')+C(32,38,5.6,'#2E6FB8')+hi(28,33.4,3.2,2.2,.9,-30),
 fossil:()=>shd(32,58,21,3)+P('M8 40 Q6 22 22 13 Q42 5 54 20 Q63 36 52 49 Q40 60 22 56 Q10 53 8 40Z','#D9B98A')+P('M12 39 Q11 25 24 17 Q41 10 51 22 Q58 36 49 46 Q38 55 23 52 Q13 49 12 39Z','#F1DDB6')+SL('M33 35 Q36 30 31 28 Q24 28 24 36 Q25 45 35 45 Q46 43 45 31 Q42 20 29 20 Q17 23 17 35','#B4844E',4)+[[38,42],[43,35],[40,26],[31,23],[21,28]].map(([x,y])=>C(x,y,1.3,'#8E6236')).join(''),
 recipe:()=>shd(32,58,22,3)+P('M8 16 Q20 9 32 16 V54 Q20 47 8 54Z','#FFFFFF')+P('M56 16 Q44 9 32 16 V54 Q44 47 56 54Z','#FFF3DC')+P('M8 16 Q20 9 32 16 M56 16 Q44 9 32 16','none',' stroke="#F2994A" stroke-width="3"')+P('M8 54 Q20 47 32 54 Q44 47 56 54 L56 58 Q44 51 32 58 Q20 51 8 58Z','#F2994A')+C(20,30,7,'#FF6F61')+P('M19 24 Q19 19 24 18 Q25 23 19 24Z','#6FC060')+SL('M39 25 H50 M39 32 H50 M39 39 H47','#E0B07A',2.6),
 stamp:()=>shd(32,58,19,3)+P(Array.from({length:4},(_,s)=>'').join('')+'M12 10 '+Array.from({length:8},(_,i)=>`a2.5 2.5 0 0 0 5 0`).join(' ')+' V54 '+Array.from({length:8},()=>'a2.5 2.5 0 0 0 -5 0').join(' ')+'Z','#FFFFFF')+R(16,16,32,32,'#8FD8F8',2)+P('M16 40 Q26 28 34 38 Q41 30 48 37 V48 H16Z','#8BD07E')+C(40,24,4.6,'#FFD84E')+P(htA(26,26,5),'#FF7F9E'),
 model33:()=>shd(32,58,23,3)+R(8,38,18,18,'#6FA8F0',3)+R(38,38,18,18,'#FF8FA8',3)+R(24,34,16,22,'#FFD45E',3)+P('M28 56 V48 Q32 42 36 48 V56Z','#C98A3A')+R(10,28,14,11,'#8ED27A',3)+R(40,28,14,11,'#B79CF2',3)+P('M22 34 L32 18 L42 34Z','#FF8A6A')+SL('M32 18 V9','#C98A3A',2.4)+P('M32 8 L42 12 L32 16Z','#FF6F91')+[[13,43],[43,43]].map(([x,y])=>C(x+4,y+4,3,'#FFFFFF',' opacity=".85"')).join(''),
 dent32:()=>shd(32,59,16,3)+P('M14 20 Q14 9 25 10 Q32 13 39 10 Q50 9 50 21 Q50 32 45 38 Q44 55 39 55 Q35 54 34 43 Q32 39 30 43 Q29 54 25 55 Q20 55 19 38 Q14 32 14 20Z','#FFFFFF',' stroke="#A8DCEB" stroke-width="2.6"')+C(25,25,2.6,'#3A3A5A')+C(39,25,2.6,'#3A3A5A')+SL('M27 31 Q32 36 37 31','#E0708E',2.6)+E(20.6,30,2.8,1.8,'#FFB3C7')+E(43.4,30,2.8,1.8,'#FFB3C7')+P(starP(52,12,7,2.1,4),'#FFD84E')+P(starP(11,42,5,1.5,4),'#FFD84E'),
 bag31:()=>shd(32,57,22,3)+`<g transform="rotate(-8 32 34)">${P('M12 18 Q32 10 52 18 Q58 34 52 50 Q32 58 12 50 Q6 34 12 18Z','#FF8FB0')+P('M32 13.8 Q46 15 52 18 Q58 34 52 50 Q46 53 32 54.2Z','#FFD05E')+SL('M32 15 V53 M9 34 H55','#FFFFFF',2.4,' stroke-dasharray="4 4"')+P(star5(20,25,5),'#FFFFFF')+P(htA(43,43,4.6),'#FFFFFF')+hi(20,18.6,6,2,.5,-8)}</g>`,
 pass30:()=>shd(32,59,19,3)+R(13,8,38,48,'#4A66C8',6)+R(13,8,7,48,'#3A52A8',4)+C(35,28,10.6,'none',' stroke="#FFD86B" stroke-width="2.6"')+P('M25 28 H45 M35 18 Q28 28 35 38 M35 18 Q42 28 35 38','none',' stroke="#FFD86B" stroke-width="2"')+R(26,45,18,3.4,'#FFD86B',1.7)+`<g transform="rotate(14 48 48)">${C(48,48,9.4,'#FF7F98')+C(48,48,6.8,'none',' stroke="#FFFFFF" stroke-width="1.4"')+P(star5(48,48.4,4.4),'#FFFFFF')}</g>`,
 maze33:()=>shd(32,58,22,3)+R(9,30,46,26,'#C07A3E',5)+P('M9 34 Q9 14 32 14 Q55 14 55 34Z','#D8924E')+R(9,31,46,5,'#8E5426')+R(15,17,5,39,'#FFD45E',1)+R(44,17,5,39,'#FFD45E',1)+R(26,29,12,14,'#FFD45E',3)+C(32,34,2.4,'#7A4A1E')+R(30.9,34,2.2,5,'#7A4A1E')+E(24,15,3.8,5.4,'#7FCF74',' transform="rotate(-38 24 15)"')+E(38,13,3.8,5.4,'#5DB45A',' transform="rotate(32 38 13)"'),
 trip:()=>shd(32,60,13,2.6)+`<g transform="rotate(24 32 32)">${P('M24 47 L14 56 L17 39Z M40 47 L50 56 L47 39Z','#FF8A6A')+P('M32 4 Q47 17 43 48 H21 Q17 17 32 4Z','#FFFFFF')+P('M32 4 Q39 10 41.4 20 H22.6 Q25 10 32 4Z','#FF6F91')+C(32,29,6.4,'#5EB8F0')+C(32,29,6.4,'none',' stroke="#FFD45E" stroke-width="2.4"')+R(22,43,20,5,'#B79CF2',2)+P('M26 48 Q32 66 38 48Z','#FFC93F')+P('M29 48 Q32 58 35 48Z','#FF8A4A')}</g>`+P(starP(10,14,5,1.5,4),'#FFD84E')+P(starP(54,44,4,1.2,4),'#FFD84E'),
 cam32:()=>shd(32,58,22,3)+R(8,22,48,34,'#F2A65A',7)+R(8,32,48,5,'#D9853A')+P('M24 22 V16 Q24 11 29 11 H35 Q40 11 40 16 V22','none',' stroke="#9A5E2C" stroke-width="4"')+R(15,20,5,37,'#C06A2A',2)+R(44,20,5,37,'#C06A2A',2)+C(32,43,7.6,'#FFFFFF')+P('M32 37 Q38 40 32 49 Q26 40 32 37Z','#FF6F91')+C(32,41.4,2,'#FFFFFF')+R(29,31,6,7,'#FFD86B',1.6),
 gift:()=>shd(32,58,21,3)+R(11,30,42,26,'#8FD0F8',4)+R(8,21,48,12,'#6DB8E8',4)+R(27,21,10,35,'#FFFFFF')+R(27,21,10,35,'#FF7F9E',0,' opacity=".9"')+P('M32 21 Q16 21 15 12 Q18 4 27 9 Q31 13 32 21Z M32 21 Q48 21 49 12 Q46 4 37 9 Q33 13 32 21Z','#FF7F9E')+C(32,19,4.4,'#FFB3C7')+hi(16,38,2,6,.5)};
const paleA=s=>String(s).replace(/#([0-9A-Fa-f]{6})\b/g,m=>mixc(m,'#F1DDBB',.78));
/* ---- 家裡的牆（櫃子後面，蓋滿整個畫面） ---- */
function pageA(W,H){const g=uid('cp'),fy=H*.9;let d=`<defs>${lg(g,[[0,'#FFE9D2'],[1,'#FFF4E0']])}${lg(g+'f',[[0,'#EBC493'],[1,'#D3A06C']])}</defs>`+R(0,0,W,fy,`url(#${g})`);for(let x=0;x<W;x+=50)d+=R(x,0,23,fy,'#FFFFFF',0,' opacity=".34"');let i=0;for(let y=36;y<fy-24;y+=70)for(let x=(i++%2?62:18);x<W;x+=116)d+=i%2?P(star5(x,y,6),'#FFD98A',' opacity=".7"'):P(htA(x,y,5),'#FFB9C6',' opacity=".6"');
 d+=R(0,fy-12,W,13,'#FFFFFF')+R(0,fy,W,H-fy,`url(#${g}f)`);for(let y=fy+14;y<H;y+=15)d+=R(0,y,W,1.4,'#B07F50',0,' opacity=".32"');
 if(W>1050){[-1,1].forEach(q=>{const x=q<0?W*.045:W*.955;d+=T(x,fy+18,1.5,shd(0,1,22,3)+P('M-15 0 L-18 -28 H18 L15 0Z',q<0?'#8FCBF4':'#FFB3C9')+R(-20,-33,40,7,q<0?'#6DB8E4':'#FF8FB0',3)+[[-22,-66,-34],[20,-72,30],[-4,-88,-6],[24,-48,52],[-27,-44,-54]].map(([a,b,r])=>SL(`M${a*.2} -32 Q${a*.4} -48 ${a} ${b}`,'#5DAA5A',2.4)+E(a,b,9,21,'#6FC060',` transform="rotate(${r} ${a} ${b})"`)).join(''))})}
 return svgW(`0 0 ${n(W)} ${n(H)}`,d,'',' preserveAspectRatio="none"')}
function bgA(){let e=document.getElementById('b33cbg');if(!e){e=document.createElement('div');e.id='b33cbg';const sky=document.getElementById('sky');if(sky&&sky.parentNode)sky.parentNode.insertBefore(e,sky.nextSibling);else document.body.insertBefore(e,document.body.firstChild)}const k=innerWidth+'x'+innerHeight;if(e.dataset.k!==k){e.dataset.k=k;e.innerHTML=pageA(innerWidth,innerHeight)}}
// 字縮到一行；真的放不下才分兩行（在「的」、標點後面換）
const fitA=els=>{const L=[...els].filter(e=>e.clientWidth>8);const M=L.map(e=>{e.style.whiteSpace='nowrap';e.style.removeProperty('font-size');if(e.dataset.t!=null)e.textContent=e.dataset.t;return [e,e.scrollWidth,e.clientWidth,parseFloat(getComputedStyle(e).fontSize)||15]});M.forEach(([e,s,w,f])=>{if(s<=w)return;const q=Math.floor(f*w/(s+1)*10)/10-.2;if(q>=13)e.style.setProperty('font-size',q+'px','important');else{const t=e.textContent;e.dataset.t=t;e.style.setProperty('font-size',Math.min(f,14.5)+'px','important');e.style.whiteSpace='normal';e.style.textWrap='balance';let p=t.match(/[^的：、，]+[的：、，]*/g)||[t];if(p.length<2&&t.length===4)p=[t.slice(0,2),t.slice(2)];if(p.length>1)e.innerHTML=p.map(x=>`<span style="display:inline-block">${x.replace(/[&<>]/g,'')}</span>`).join('')}})};
function cabA(d){if(d.dataset.b10)return;d.dataset.b10='1';const root=d.closest('.h29'),p=d.querySelector('.h29cabp'),hd=d.querySelector('.h29cabh'),tabs=d.querySelector('.h29tabs'),sh=d.querySelector('.h29shelf');if(!root||!p||!hd||!tabs||!sh)return;bgA();root.classList.add('b10on');document.body.classList.add('b33cabon');d.classList.add('b10c');
 const box=document.createElement('div');box.className='b10w';sh.before(box);box.appendChild(sh);const cv=document.createElement('i');cv.className='b10m off';cv.innerHTML=CHEVA;cv.setAttribute('aria-hidden','true');box.appendChild(cv);p.appendChild(tabs);   // 展示格在上，抽屜在下
 tabs.querySelectorAll('.h29tab').forEach(b=>{const f=ICA[b.dataset.g];if(f){const ti=b.querySelector('.ti');if(ti)ti.innerHTML=svA(f())}});
 const cur=()=>(tabs.querySelector('.h29tab.on')||{dataset:{}}).dataset.g;
 const chev=()=>cv.classList.toggle('off',sh.scrollTop+sh.clientHeight>=sh.scrollHeight-12);
 const lay=()=>{if(!d.isConnected)return;const land=innerWidth>innerHeight&&innerHeight<560,W=box.clientWidth-8,H=box.clientHeight-8;if(W<60||H<60)return;
  // 抽屜：最後一排不要只有一格
  const N=tabs.children.length,tw=land?tabs.clientWidth:p.clientWidth-20,cs=(tw>=620?[7,8,6,5]:[5,4,6]).find(c=>N%c===0||N%c>=2)||5;p.style.setProperty('--tc',cs);
  const g=sh.querySelector('.b10g');if(!g)return;const its=[...g.querySelectorAll('.h29it')],n0=its.length,C0=Math.max(3,Math.round(W/(W>=560?150:122))),r=Math.max(1,Math.round(H/(W>=560?158:land?118:128))),rows=Math.max(r,Math.ceil(n0/C0)),k=C0+'_'+r+'_'+n0+'_'+cur();g.style.setProperty('--cc',C0);g.style.setProperty('--ch',(H/r).toFixed(2)+'px');
  if(g.dataset.k!==k){g.dataset.k=k;g.querySelectorAll('.b10e').forEach(e=>e.remove());const f=ICA[cur()]||ICA.gift,s=svA(paleA(f()));let h='';for(let i=n0;i<rows*C0;i++)h+=`<span class="b10e" aria-hidden="true"><span class="pic">${s}</span></span>`;g.insertAdjacentHTML('beforeend',h)}fitA(g.querySelectorAll('.h29it .nm'));fitA(tabs.querySelectorAll('.tn'));chev()};
 const dress=()=>{let g=sh.querySelector('.h29grid');const em=sh.querySelector('.h29empty');if(g&&!g.classList.contains('b10g'))g.classList.add('b10g');else if(em&&!sh.querySelector('.b10g')){g=document.createElement('div');g.className='h29grid b10g';sh.insertBefore(g,em);em.classList.add('b10s')}sh.scrollTop=0;lay()};
 new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(a=>a.nodeType===1&&!a.classList.contains('b10g'))))dress()}).observe(sh,{childList:true});sh.addEventListener('scroll',chev,{passive:true});dress();requestAnimationFrame(lay);
 const ro=()=>{if(!d.isConnected){removeEventListener('resize',ro);return}bgA();setTimeout(lay,30)};addEventListener('resize',ro);
}
new MutationObserver(m=>{for(const r of m)for(const a of r.addedNodes)if(a.nodeType===1&&a.classList&&a.classList.contains('h29cab')){try{cabA(a)}catch(e){console.log('b33 cab',e)}}
 if(document.body.classList.contains('b33cabon')&&!document.querySelector('#screen .h29cab')){document.body.classList.remove('b33cabon');document.querySelectorAll('.h29.b10on').forEach(e=>e.classList.remove('b10on'))}}).observe(document.getElementById('screen')||document.body,{childList:true,subtree:true});
const cssA=document.createElement('style');cssA.id='b33cabcss';cssA.textContent=`
#b33cbg{display:none;position:fixed;inset:0;z-index:0;pointer-events:none}#b33cbg svg{width:100%;height:100%;display:block}body.b33cabon #b33cbg{display:block}body.b33cabon .ub22l{visibility:hidden}
.h29.b10on>.phead,.h29.b10on>.h29vp{visibility:hidden}
.h29cab.b10c{background:none;padding:2px 8px 10px;align-items:stretch;box-shadow:none!important}
.b10c .h29cabp{position:relative;width:min(980px,100%);height:100%;max-height:none;margin:0 auto;gap:9px;padding:8px 12px 20px;border-radius:30px 30px 16px 16px;background:repeating-linear-gradient(90deg,rgba(120,64,20,0) 0 34px,rgba(120,64,20,.10) 34px 36px),linear-gradient(180deg,#E3A867,#CF8E4E);border:4px solid #9C5F2C;box-shadow:inset 0 0 0 3px #F3C489,0 10px 0 -2px #8A5226,0 18px 26px rgba(90,50,20,.32)}
.b10c .h29cabp::after{content:'';position:absolute;left:18px;right:18px;bottom:6px;height:7px;border-radius:5px;background:#A8682F;box-shadow:inset 0 2px 0 #C98A4C}
.b10c .h29cabh{min-height:50px;flex:none}.b10c .h29cabh b{font-size:25px;letter-spacing:.12em;text-indent:.12em;color:#7A3E0A;padding:3px 34px 5px;border-radius:16px;background:linear-gradient(180deg,#FFF6D8,#FFD982);border:3px solid #B87A3A;box-shadow:0 3px 0 #9C5F2C,inset 0 0 0 2px #FFFDF2;text-shadow:0 1px 0 #FFFFFF}
.b10c .h29cabh b::before,.b10c .h29cabh b::after{content:'';position:absolute}
.b10c .h29x{width:48px;height:48px;top:1px;right:0;background:#5A3FA8;border:3px solid #FFD98A;color:#FFF6DC;font-size:20px;box-shadow:0 3px 0 rgba(70,30,10,.4)}
/* 玻璃展示格 */
.b10w{position:relative;flex:1 1 0;min-height:0;border-radius:18px;padding:4px;box-sizing:border-box;background:#8A5226;box-shadow:inset 0 3px 6px rgba(50,20,0,.45),0 0 0 2px #F3C489}
.b10w::after{content:'';position:absolute;inset:4px;border-radius:14px;pointer-events:none;z-index:2;background:linear-gradient(112deg,rgba(255,255,255,0) 0 12%,rgba(255,255,255,.13) 12.2% 19%,rgba(255,255,255,0) 19.2% 23%,rgba(255,255,255,.09) 23.2% 26%,rgba(255,255,255,0) 26.2%)}
.b10c .h29shelf{height:100%;min-height:0;padding:0;border-radius:14px;background:#F6DDB2;overflow-y:auto;overflow-x:hidden;scrollbar-width:none;scroll-snap-type:y mandatory}.b10c .h29shelf::-webkit-scrollbar{display:none}
.b10g.h29grid{display:grid;grid-template-columns:repeat(var(--cc,3),minmax(0,1fr));grid-auto-rows:var(--ch,120px);gap:0}
.b10g .h29it,.b10g .b10e{position:relative;box-sizing:border-box;min-width:0;border:0;border-radius:0;padding:7px 5px 14px;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;scroll-snap-align:start;background:linear-gradient(180deg,#B9773F 0 0) left/3px 100% no-repeat,linear-gradient(180deg,#D99A5A,#B9773F) bottom/100% 9px no-repeat,radial-gradient(ellipse 62% 56% at 50% 40%,#FFFDF2 0,#FFF1D0 52%,#F3D6A4 100%);box-shadow:inset 0 9px 9px -6px rgba(110,60,20,.42)}
.b10g .h29it:nth-child(1),.b10g .b10e:nth-child(1){background-size:0 0,100% 9px,auto}
.b10g .pic{flex:1 1 0;min-height:0;width:100%!important;height:auto!important;display:flex;align-items:center;justify-content:center;border-radius:0;position:relative}.b10g .pic svg{width:auto!important;height:100%!important;max-width:100%;display:block;filter:drop-shadow(0 4px 3px rgba(110,60,20,.3))}
.b10g .pic.gi,.b10c .h29bigc .pic.gi{background:none!important}.b10g .pic.gi svg{background:var(--c);border-radius:50%;padding:2px}
.b10g .h29it .nm{flex:none;box-sizing:border-box;width:calc(100% - 6px);max-width:150px;overflow:hidden;border-radius:9px;padding:1px 4px 2px;background:linear-gradient(180deg,#FFFDF4,#FFE9B8);border:2px solid #D79A4E;color:#6A3208;font-size:15px;font-weight:700;line-height:1.2}
.b10g .h29it .nw{right:4px;top:5px;z-index:1;font-size:14px;padding:1px 8px;border-radius:10px;background:#FF5F8F;box-shadow:0 0 0 2px #FFFFFF}.b10g .h29it:active .pic{transform:translateY(3px)}.b10g .h29it:focus-visible{outline:4px solid #7A56C8;outline-offset:-5px}
.b10g .b10e{justify-content:center;padding-bottom:16px}.b10g .b10e .pic{flex:none;height:52%!important;opacity:.62}.b10g .b10e .pic svg{filter:none}
.b10c .h29shelf{position:relative}.b10c .h29empty.b10s{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:0;pointer-events:none}.b10c .b10s .h29sil{display:none}.b10c .b10s p{width:auto;max-width:88%;margin:0;padding:9px 18px 11px;border-radius:20px;background:linear-gradient(180deg,#FFFDF6,#FFF1DA);border:4px solid #E2AE72;box-shadow:0 4px 0 #C98E56;color:#7A3E0A;font-size:clamp(17px,4.6vw,22px);line-height:1.3;text-wrap:balance}
.b10m{position:absolute;left:50%;margin-left:-24px;bottom:-9px;width:48px;height:24px;border-radius:14px;background:#7A56C8;box-shadow:0 2px 6px rgba(50,20,100,.35),0 0 0 3px #FFF8E8;display:grid;place-items:center;pointer-events:none;z-index:4;transition:opacity .2s;animation:b10m 1.6s ease-in-out infinite}.b10m svg{width:20px;height:20px}.b10m.off{opacity:0}@keyframes b10m{50%{translate:0 4px}}
/* 抽屜 */
.b10c .h29tabs{flex:none;display:flex;flex-wrap:wrap;justify-content:center;gap:7px 6px;overflow:visible;padding:2px 0 0}
.b10c .h29tab{flex:0 0 auto;width:calc((100% - (var(--tc,5) - 1)*6px)/var(--tc,5));min-width:0;min-height:0;box-sizing:border-box;padding:4px 3px 5px;gap:0;border:3px solid #A8682F;border-radius:14px;background:linear-gradient(180deg,#FFE7BE,#F4C688);box-shadow:inset 0 0 0 2px #FFF4DC,0 3px 0 #8A5226;color:#6A3208;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.b10c .h29tab .ti{width:44px;height:44px;border-radius:0;background:none}.b10c .h29tab .tn{display:block;width:100%;text-align:center;overflow:hidden;font-size:15px;font-weight:700;line-height:1.2}
.b10c .h29tab.on{border-color:#F2952B;background:linear-gradient(180deg,#FFFBE8,#FFDD7E);box-shadow:inset 0 0 0 2px #FFFFFF,0 0 0 3px #FFE27A,0 5px 8px rgba(90,40,0,.35);transform:translateY(-2px)}.b10c .h29tab:active{transform:translateY(2px)}.b10c .h29tab:focus-visible{outline:4px solid #7A56C8;outline-offset:2px}
.b10c .h29tab .tc{right:2px;top:2px;min-width:20px;height:20px;box-sizing:border-box;padding:0 5px;border-radius:10px;background:#7A56C8;color:#FFFFFF;font-size:13px;line-height:20px;text-align:center;font-family:var(--latin)}.b10c .h29tab .tf{left:3px;top:3px;width:13px;height:13px;background:#FF4F7F;box-shadow:0 0 0 2px #FFFFFF}
/* 拿出來看 */
.b10c .h29big{position:fixed;inset:0;z-index:40;background:rgba(74,38,12,.62);border-radius:0;box-shadow:none!important}.b10c .h29bigc{position:relative;padding:20px 24px 18px;gap:9px;border:5px solid #C98A4A;border-radius:30px;background:radial-gradient(ellipse 64% 48% at 50% 38%,#FFFFFF 0,#FFF6DE 55%,#FFE7BC 100%);box-shadow:inset 0 0 0 3px #FFFDF2,0 0 0 4px #FFF1DA,0 16px 34px rgba(50,20,0,.45);max-width:min(92%,520px);box-sizing:border-box}
.b10c .h29bigc .pic{width:min(46vh,60vw,340px);height:min(46vh,60vw,340px)}.b10c .h29bigc .pic svg{filter:drop-shadow(0 8px 6px rgba(110,60,20,.3))}.b10c .h29bigc .pic.gi svg{background:var(--c);border-radius:50%}.b10c .h29bigc b{color:#6A3208;font-size:25px;line-height:1.25;text-align:center;padding:4px 20px 6px;border-radius:14px;background:linear-gradient(180deg,#FFFDF4,#FFE9B8);border:3px solid #D79A4E;text-wrap:balance}
.b10c .h29bigc .h29ok{background:linear-gradient(#FFD98A,#F2A53C);color:#6A3208;font-weight:700;border:0;box-shadow:0 4px 0 #C97F2A}
@media (min-width:700px) and (min-height:600px){.h29cab.b10c{padding:4px 20px 22px}.b10c .h29cabp{padding:12px 20px 26px;gap:14px}.b10c .h29cabh b{font-size:31px;padding:4px 46px 7px}.b10c .h29cabh{min-height:58px}.b10c .h29x{width:54px;height:54px}.b10c .h29tabs{gap:10px 9px}.b10c .h29tab{width:calc((100% - (var(--tc,7) - 1)*9px)/var(--tc,7));padding:6px 4px 7px;border-radius:18px}.b10c .h29tab .ti{width:58px;height:58px}.b10c .h29tab .tn{font-size:18px}.b10c .h29tab .tc{font-size:15px;min-width:24px;height:24px;line-height:24px;border-radius:12px}.b10g .h29it .nm{font-size:17px}.b10g .h29it,.b10g .b10e{padding:9px 8px 17px}}
@media (orientation:landscape) and (max-height:560px){.h29cab.b10c{padding:0 6px 8px}.b10c .h29cabp{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:5px 10px;padding:5px 10px 14px;border-radius:22px 22px 14px 14px;width:100%}.b10w{grid-column:1;grid-row:1/3}.b10c .h29cabh{grid-column:2;grid-row:1;min-height:44px}.b10c .h29cabh b{font-size:19px;padding:2px 22px 3px}.b10c .h29x{width:44px;height:44px;top:0;font-size:18px}.b10c .h29tabs{grid-column:2;grid-row:2;align-content:center;gap:6px 5px;padding:0}.b10c .h29tab{width:calc((100% - (var(--tc,5) - 1)*5px)/var(--tc,5));padding:2px 2px 3px;border-width:2px;border-radius:12px}.b10c .h29tab .ti{width:clamp(28px,10vh,38px);height:clamp(28px,10vh,38px)}.b10c .h29tab .tn{font-size:13px}.b10g .h29it .nm{font-size:13.5px}.b10g .h29it,.b10g .b10e{padding:5px 4px 12px}.b10c .h29bigc{padding:12px 20px;gap:6px}.b10c .h29bigc .pic{width:44vh;height:44vh}.b10c .h29bigc b{font-size:20px}}
.lite .b10m{animation:none}@media (prefers-reduced-motion:reduce){.b10m{animation:none}.b10c .h29tab.on{transform:none}}
`;document.head.appendChild(cssA);

}catch(e){console.log("n34ba",e);window.__n34baerr=String(e&&e.stack||e)}}).toString()+')()')})();
