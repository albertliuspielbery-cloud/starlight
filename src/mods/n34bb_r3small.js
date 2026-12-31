/* ================= 3.3 四個小修（n34bb_r3small.js，B33）—— 2026-12-24 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室） =================
 * 原始碼 qa/v33/b33/src11/small.js，用 qa/v33/b33/tools/asm11.py 組成，不要直接改。
 * 1. 小小農場：整頁是同一座園子（晚上是亮亮的藍夜），種子放在木架上。2. 公主房間：一打開主角在中間。
 * 3. 塗色本：分類圖示重畫、繩子不穿過標題。4. 故事屋：往下捲標題列是木樑。
 * 5. 我的家：屋子旁邊浮著的紅屋簷拿掉。6. 恐龍博物館、貼紙簿：紫色標題帶。7. 塗色（平板）：返回鈕的字不壓到工具。只改樣子，玩法、存檔、語音都沒動。 */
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

/* ================= G10 四個小修 ================= */
const clB=(v,a,b)=>Math.max(a,Math.min(b,v));
const pageDiv=id=>{let e=document.getElementById(id);if(!e){e=document.createElement('div');e.id=id;const sky=document.getElementById('sky');if(sky&&sky.parentNode)sky.parentNode.insertBefore(e,sky.nextSibling);else document.body.insertBefore(e,document.body.firstChild)}return e};
const wrapS=(k,after)=>{const f0=SCREENS[k];if(typeof f0!=='function')return;const f=function(){const r=f0.apply(this,arguments);try{after.apply(this,arguments)}catch(e){console.log('n34bb '+k,e)}return r};Object.assign(f,f0);SCREENS[k]=f};
/* ---------- 1. 小小農場：整頁是同一座園子（白天藍天、晚上亮亮的藍夜），種子放在木架上 ---------- */
function farmPage(W,H,nt,q,st){if(window.MINI5&&MINI5.on()){try{return MINI5.farm(W,H,nt,q,st)}catch(e){console.log('farm5',e)}}const g=uid('fp'),D=(a,b)=>nt?b:a,s=clB(q.h/540,.55,1.25),X=f=>q.x+q.w*f,y0=q.y+q.h*(st?.5:.56),o=(v)=>` opacity="${v}"`;
 let d=`<defs>${lg(g+'s',nt?[[0,'#2C489E'],[.55,'#5272CC'],[.86,'#8EA4EA'],[1,'#F4C6DA']]:[[0,'#7CCBF7'],[.6,'#BDE8FF'],[1,'#FFF3D8']])}${lg(g+'g',nt?[[0,'#5FBE8E'],[.45,'#3F9C7C'],[1,'#2F7F6C']]:[[0,'#A9E080'],[.45,'#84CB66'],[1,'#63B356']])}${lg(g+'p',nt?[[0,'#D9C2A4'],[1,'#BFA283']]:[[0,'#FBE7C2'],[1,'#EFCF9C']])}${lg(g+'w',[[0,'#E3A867'],[1,'#BE7D40']])}${rg(g+'l',[[0,'#FFF0A8'],[.35,'#FFE07A'],[1,'#FFD45E']]).replace(/<stop offset="1"[^>]*>/,'<stop offset="1" stop-color="#FFD45E" stop-opacity="0"/>')}</defs>`;
 d+=R(0,0,W,y0+4,`url(#${g}s)`);
 if(nt)for(let i=0;i<34;i++){const x=(i*137.5+23)%W,y=((i*71.3)%100)/100*(y0*.74)+8,r=i%5?1.5:3.6;d+=r>2?P(starP(x,y,r*1.7,r*.5,4),'#FFF6D0',i<10?' class="b11tw"':''):C(x,y,r,'#FFFFFF',o(.85))}
 const cl=(x,y,k,a)=>T(x,y,k,P('M-62 18 Q-66 -8 -36 -8 Q-28 -34 2 -28 Q30 -38 42 -12 Q68 -12 64 18Z',D('#FFFFFF','#9FB2F0'),o(a)));d+=cl(W*.2,y0*.36,s,D(.95,.6))+cl(W*.62,y0*.22,s*.8,D(.9,.5))+cl(W*.44,y0*.09,s*.6,D(.8,.42));
 // 遠山、田
 const wave=(y,a,w,ph)=>{let p=`M0 ${H} L0 ${n(y)}`;for(let x=0;x<=W+w;x+=w/4)p+=` L${n(x)} ${n(y-Math.sin((x+ph)/w*Math.PI)*a)}`;return p+` L${W} ${H}Z`};
 d+=P(wave(y0-40*s,34*s,330*s,40),D('#BFE6C4','#6E92CE'))+P(wave(y0-18*s,24*s,260*s,190),D('#A5DC9A','#5B9CB0'));
 const tree=(x,y,k,c,c2,ap)=>T(x,y,k,R(-7,-40,14,42,D('#B5793F','#8A6A52'),5)+C(-20,-56,26,c)+C(20,-54,26,c)+C(0,-76,30,c)+C(-8,-84,12,c2,o(.8))+(ap?[[-24,-50],[10,-44],[24,-64],[-4,-70]].map(([a,b])=>C(a,b,5,D('#FF6B5E','#FF8F86'))).join(''):''));
 const tc=D('#7CCB6A','#4E9E84'),tc2=D('#A6E08E','#74C2A0');[[.02,.7,1],[.5,.62,0],[.98,.8,1]].forEach(([f,k,a])=>{d+=tree(X(f),y0+4*s,k*s*1.1,tc,tc2,a)});
 // 紅穀倉（晚上窗戶亮著）
 const wn=(x,y,w,h)=>R(x,y,w,h,D('#CDEEFF','#FFE48A'),3)+P(`M${x+w/2} ${y} V${y+h} M${x} ${y+h/2} H${x+w}`,'none',' stroke="#FFFFFF" stroke-width="2.6"')+R(x,y,w,h,'none',3,' stroke="#FFFFFF" stroke-width="3"');
 d+=T(X(st?.26:.22),y0+6*s,s*(st?1:1.25),(nt?E(0,-8,96,60,`url(#${g}l)`,o(.55)):'')+P('M-58 0 V-62 L-42 -92 L0 -112 L42 -92 L58 -62 V0Z',D('#F0705E','#D9606A'))+P('M-66 -58 L-46 -96 L0 -118 L46 -96 L66 -58','none',` stroke="${D('#FFFFFF','#F3E6F6')}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`)+R(-23,-44,46,44,D('#D9563F','#B84A58'))+P('M-23 -44 L23 0 M23 -44 L-23 0 M-23 -44 H23 V0 H-23Z','none',' stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"')+wn(-11,-86,22,20)+wn(-51,-46,18,20)+wn(33,-46,18,20));
 // 風車
 d+=T(X(st?.72:.7),y0-4*s,s*.8,P('M-20 0 L-12 -92 H12 L20 0Z',D('#FFF6E4','#E3DCF6'))+P('M-15 -90 L0 -112 L15 -90Z',D('#7FBCF0','#7C8FE8'))+R(-7,-26,14,26,D('#C98A4A','#9A7050'),6)+`<g transform="translate(0 -92)"><g class="b11ml">${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${P('M-4 0 L-11 -52 H9 L3 0Z','#FFFFFF')+P('M-3 -4 L-8 -48 M3 -14 H-6 M5 -28 H-8 M7 -42 H-9','none',' stroke="#B9C7EE" stroke-width="2"')}</g>`).join('')}</g>${C(0,0,6,'#FFC94A')}</g>`);
 // 草地、圍籬、小路
 d+=P(`M0 ${n(y0+4*s)} Q${W*.25} ${n(y0-8*s)} ${W*.5} ${n(y0+2*s)} T${W} ${n(y0)} V${H} H0Z`,`url(#${g}g)`);
 const fy=y0+20*s,fc=D('#FFFFFF','#E6E4FA'),fd=D('#DCE6EE','#B7BCE6');let f=R(-10,fy-24*s,W+20,5*s,fd,2)+R(-10,fy-11*s,W+20,5*s,fd,2);for(let x=10;x<W+20;x+=26*s)f+=P(`M${n(x)} ${n(fy)} V${n(fy-31*s)} L${n(x+6*s)} ${n(fy-38*s)} L${n(x+12*s)} ${n(fy-31*s)} V${n(fy)}Z`,fc);d+=f;
 for(let i=0;i<5;i++)d+=E(W*(.12+i*.2),y0+q.h*(.13+.1*(i%3)),W*.16,8*s,D('#BDEB95','#6FCB9C'),o(.45));
 const px=X(st?.62:.5),yb=H;d+=P(`M${n(px-13*s)} ${n(fy)} Q${n(px-10*s)} ${n(y0+q.h*.2)} ${n(px-52*s)} ${n(y0+q.h*.38)} T${n(px-110*s)} ${yb} H${n(px+90*s)} Q${n(px+20*s)} ${n(y0+q.h*.42)} ${n(px+34*s)} ${n(y0+q.h*.22)} T${n(px+15*s)} ${n(fy)}Z`,`url(#${g}p)`);
 // 菜圃：高麗菜、紅蘿蔔
 const bed=(x,y,w,k)=>{let b=E(x,y+4*s,w/2,11*s,D('#A9713F','#75604F'))+E(x,y+1*s,w/2-4,8*s,D('#C08850','#8C735C'));const m=Math.max(2,Math.floor(w/(28*s)));for(let i=0;i<m;i++){const cx=x-w/2+w*(i+.5)/m;b+=T(cx,y,s*.9,k?P('M0 0 Q-13 -12 -9 -24 M0 0 Q0 -16 0 -28 M0 0 Q13 -12 9 -24','none',` stroke="${D('#58B25A','#66C894')}" stroke-width="4.4" stroke-linecap="round"`)+E(0,1,6,5,'#FF9A4A'):C(-7,-6,9,D('#79C96A','#62BE90'))+C(7,-6,9,D('#79C96A','#62BE90'))+C(0,-10,10,D('#B4E69A','#9ADFB4'))+P('M-5 -10 Q0 -15 5 -10','none',` stroke="${D('#79C96A','#62BE90')}" stroke-width="2"`))}return b};
 d+=bed(X(st?.12:.36),y0+44*s,q.w*(st?.24:.16),0)+bed(X(st?.9:.84),y0+42*s,q.w*(st?.2:.2),1);
 // 燈柱和一串燈
 const lamp=x=>(nt?C(x,y0-96*s,70*s,`url(#${g}l)`,o(.75)):'')+R(x-3.4*s,y0-88*s,6.8*s,116*s,D('#A9713F','#8A6448'),3)+P(`M${n(x-13*s)} ${n(y0-88*s)} L${n(x-9*s)} ${n(y0-112*s)} H${n(x+9*s)} L${n(x+13*s)} ${n(y0-88*s)}Z`,D('#FFF3C0','#FFE98F'),` stroke="#8A5A34" stroke-width="${n(3*s)}" stroke-linejoin="round"`)+P(`M${n(x-14*s)} ${n(y0-111*s)} L${n(x)} ${n(y0-126*s)} L${n(x+14*s)} ${n(y0-111*s)}Z`,'#C5783C');
 const lx=[X(.045),X(.955)],ly=y0-108*s,sag=30*s;d+=P(`M${n(lx[0])} ${n(ly)} Q${n((lx[0]+lx[1])/2)} ${n(ly+sag*2)} ${n(lx[1])} ${n(ly)}`,'none',` stroke="${D('#A9713F','#6A5A8C')}" stroke-width="${n(2.4*s)}"`);const bn=Math.max(6,Math.round(q.w/(52*s)));for(let i=1;i<bn;i++){const t=i/bn,x=lx[0]+(lx[1]-lx[0])*t,y=ly+sag*4*t*(1-t);if(nt)d+=C(x,y+8*s,15*s,`url(#${g}l)`,o(.8));d+=E(x,y+8*s,5.4*s,7*s,nt?['#FFE88A','#FFC4D8','#BFE8FF','#D0F2B0'][i%4]:['#FF9AB8','#FFD84A','#7FC8FF','#A6E08E'][i%4])}
 d+=lamp(lx[0])+lamp(lx[1]);
 // 花盆的矮木台、花
 const by=q.y+q.h*.955;d+=E(q.x+q.w/2,by+20*s,q.w*.5,8*s,'#1E4A3A',o(.16))+R(X(.05),by+8*s,12*s,16*s,'#9C5F2C',3)+R(X(.95)-12*s,by+8*s,12*s,16*s,'#9C5F2C',3)+R(X(.02),by-3*s,q.w*.96,13*s,`url(#${g}w)`,5)+R(X(.03),by-2*s,q.w*.94,3*s,'#F6CB92',2);
 const fl=(x,y,k,c)=>T(x,y,k,P('M0 0 V-15','none',` stroke="${D('#4FA84F','#4FB487')}" stroke-width="3"`)+E(5,-5,6,3,D('#6FC060','#62C094'),' transform="rotate(-28 5 -5)"')+[0,72,144,216,288].map(a=>E(0,-23,4.4,6,c,` transform="rotate(${a} 0 -17)"`)).join('')+C(0,-17,3.6,'#FFC63A'));
 const cs=['#FF9AC0','#FFFFFF','#FFE27A','#C9B0FF','#FF9A8A'];for(let i=0;i<16;i++){const x=(i*W/15.2+9*(i%3)),y=y0+q.h*(.13+((i*37)%30)/100);if(Math.abs(x-px)<56*s)continue;d+=fl(x,y,s*(.62+.1*(i%3)),cs[i%5])}
 if(nt)for(let i=0;i<7;i++){const x=X(.08+i*.14),y=y0+q.h*(.02+((i*29)%26)/100);d+=`<g class="b11ff" style="animation-delay:-${i*.7}s">${C(x,y,11*s,`url(#${g}l)`)+C(x,y,2.8*s,'#FFF9CF')}</g>`}
 else [[.44,.1,'#FF8FC8'],[.86,.2,'#7FB8FF']].forEach(([a,b,c],i)=>{d+=`<g class="b11ff" style="animation-delay:-${i*1.6}s">${T(X(a),y0+q.h*b-60*s,s,E(-7,-4,7,9,c,' transform="rotate(-24 -7 -4)"')+E(7,-4,7,9,c,' transform="rotate(24 7 -4)"')+E(0,0,2,8,'#7A5A4A'))}</g>`});
 return svgW(`0 0 ${n(W)} ${n(H)}`,d,'',' preserveAspectRatio="none"')}
let fRO=null;
wrapS('farm',()=>{const root=document.querySelector('#screen .farm'),sc=root&&root.querySelector('.fmscene');if(!sc)return;root.classList.add('b11f');const nt=root.classList.contains('night');
 const f=()=>{if(!sc.isConnected||S.screen!=='farm')return;const a=sc.getBoundingClientRect();if(a.width<60||a.height<60)return;const st=a.width/a.height<1.35,W=innerWidth,H=innerHeight,e=pageDiv('b33fbg'),ph=!nt&&window.TOD36&&TOD36.phase?TOD36.phase():'',k=[W,H,nt?1:0,ph,st?1:0,...[a.left,a.top,a.width,a.height].map(v=>Math.round(v/3))].join();if(e.dataset.k===k)return;e.dataset.k=k;e.innerHTML=farmPage(W,H,nt,{x:a.left,y:a.top,w:a.width,h:a.height},st);if((ph==='dawn'||ph==='dusk')&&TOD36.paintDOM)TOD36.paintDOM(e,ph,()=>'out')};
 f();setTimeout(f,60);setTimeout(f,420);if(fRO)fRO.disconnect();if(typeof ResizeObserver==='function'){fRO=new ResizeObserver(()=>requestAnimationFrame(f));fRO.observe(sc)}
 // 提示框：在標點後面換行，一個詞不拆成兩半
 const bub=sc.querySelector('.fmbub');if(bub){const cut=()=>{const t=bub.textContent;if(!t||bub.dataset.t===t&&bub.querySelector('.b11w'))return;bub.dataset.t=t;bub.innerHTML=(t.match(/[^，。！？、；]+[，。！？、；」]*|[，。！？、；」]+/g)||[t]).map(w=>`<span class="b11w">${w.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</span>`).join('')};cut();new MutationObserver(cut).observe(bub,{childList:true,characterData:true,subtree:true})}});
/* ---------- 2. 公主房間：一打開主角就在畫面中間（她自己滑過以後就不動） ---------- */
wrapS('room',sel=>{if(sel)return;const scr=document.querySelector('#screen .rmscroll');if(!scr)return;let mine=false;const hand=()=>{mine=true};['pointerdown','touchstart','wheel'].forEach(k=>scr.addEventListener(k,hand,{passive:true,once:true}));
 const mid=()=>{if(mine||!scr.isConnected||S.screen!=='room')return;const w=scr.closest('.rwrap'),p=scr.querySelector('.rpr');if(!p||w&&w.classList.contains('deco')||scr.scrollWidth<=scr.clientWidth+4)return;const a=scr.getBoundingClientRect(),b=p.getBoundingClientRect();if(b.width<10)return;const x=clB(scr.scrollLeft+b.left+b.width/2-a.left-a.width/2,0,scr.scrollWidth-scr.clientWidth);if(Math.abs(x-scr.scrollLeft)>2)scr.scrollLeft=x};
 mid();requestAnimationFrame(()=>requestAnimationFrame(mid));[90,400,760].forEach(t=>setTimeout(mid,t))});
/* ---------- 3. 塗色本：分類圖示重畫（沒有黑框）、標題是木牌、繩子不穿過標題 ---------- */
const hB=(x,y,r)=>`M${n(x)} ${n(y+r)} C${n(x-r*1.5)} ${n(y)} ${n(x-r*.9)} ${n(y-r*1.1)} ${n(x)} ${n(y-r*.35)} C${n(x+r*.9)} ${n(y-r*1.1)} ${n(x+r*1.5)} ${n(y)} ${n(x)} ${n(y+r)}Z`;
const ICB={
 animal:()=>shd(32,59,19,3)+P('M45 50 Q60 50 57 36 Q55 30 52 34 Q54 43 44 44Z','#F59A45')+P('M20 58 Q16 40 32 37 Q48 40 44 58Z','#FFB866')+E(32,51,7.6,7.6,'#FFF1DC')+E(25,57.6,5,3,'#FFF1DC')+E(39,57.6,5,3,'#FFF1DC')+P('M15 24 L15 7 L27 14Z M49 24 L49 7 L37 14Z','#FFB866')+P('M18 18 L18 12 L23 15Z M46 18 L46 12 L41 15Z','#FF9FB4')+E(32,26,18.4,15,'#FFC47C')+P('M32 11.4 V17 M26 12.4 L27 17 M38 12.4 L37 17','none',' stroke="#EE8E38" stroke-width="2.6" stroke-linecap="round"')+C(25,26,2.7,'#4A3050')+C(39,26,2.7,'#4A3050')+C(25.8,25,.9,'#FFFFFF')+C(39.8,25,.9,'#FFFFFF')+P('M30 30 H34 L32 32.4Z','#F0708E')+SL('M28 34.4 Q30 36.4 32 34 Q34 36.4 36 34.4','#B0623E',1.7)+E(20.4,31,2.8,1.8,'#FFA08E')+E(43.6,31,2.8,1.8,'#FFA08E'),
 food:()=>shd(32,59,17,3)+P('M16 34 H48 L43 57 Q42 59 40 59 H24 Q22 59 21 57Z','#7FC4F2')+P('M24 35 L27 58 M32 35 V58 M40 35 L37 58','none',' stroke="#FFFFFF" stroke-width="2.6" opacity=".75"')+P('M12 34 Q9 25 18 24 Q17 14 27 15 Q32 7 38 15 Q48 14 46 24 Q55 26 52 34 Q50 39 45 36 Q41 40 37 36 Q32 40 27 36 Q23 40 19 36 Q14 39 12 34Z','#FFA9C9')+hi(22,24,4.6,2.6,.7,-24)+C(33,11,5,'#FF5A6E')+SL('M33 7 Q34 3 39 3','#6FB45A',2.2)+[[27,25,'#FFE27A'],[38,22,'#8FE0B0'],[43,30,'#FFE27A'],[33,31,'#B79CF2'],[21,31,'#8FD0F8']].map(([x,y,c])=>R(x-2.4,y-1,4.8,2.2,c,1.1)).join(''),
 nature:()=>shd(32,59,22,2.6)+[['#FF7F8E',26],['#FFB45E',21.4],['#FFE27A',16.8],['#8BD88A',12.2],['#8FC4F6',7.6]].map(([c,r])=>P(`M${32-r} 38 A${r} ${r} 0 0 1 ${32+r} 38`,'none',` stroke="${c}" stroke-width="5"`)).join('')+[[10,40],[54,40]].map(([x,y])=>C(x-5,y,5.6,'#FFFFFF')+C(x+4,y,6.4,'#FFFFFF')+C(x,y-4,6,'#FFFFFF')+E(x,y+4,10,3,'#E4F0FF')).join('')+SL('M32 58 V46','#5DB45A',3)+E(37,54,5,2.6,'#6FC060',' transform="rotate(-28 37 54)"')+[0,72,144,216,288].map(a=>E(32,37.6,3.6,5,'#FF9AC0',` transform="rotate(${a} 32 43)"`)).join('')+C(32,43,3.2,'#FFD45E'),
 car:()=>shd(32,56,26,3)+P('M6 47 V38 Q6 32 13 31 L18 20 Q20 16 25 16 H39 Q43 16 46 20 L52 31 Q59 32 59 39 V47 Q59 50 56 50 H9 Q6 50 6 47Z','#FF7466')+P('M21 30 L25 21 H31 V30Z M35 21 H40 L46 30 H35Z','#CDEEFF')+R(6,38,53,3.4,'#FFFFFF',0,' opacity=".6"')+[18,47].map(x=>C(x,50,7.4,'#5B5570')+C(x,50,3.6,'#E6E2F2')).join('')+E(56,37,2.6,3,'#FFE27A')+E(8.6,37,2,2.6,'#FFC2B4')+hi(24,18.6,5,1.4,.6),
 helper:()=>shd(32,59,22,3)+R(14,30,36,28,'#FFF1D8',4)+P('M8 32 L32 11 L56 32 Q53 36 49 33 L32 18.6 L15 33 Q11 36 8 32Z','#FF7F72')+R(43,13,7,12,'#C98A5A',2)+R(27,40,12,18,'#C98A4A',4)+C(36,50,1.4,'#FFE27A')+[[18,37],[41,37]].map(([x,y])=>R(x,y,7,8,'#8FD0F8',2)+P(`M${x+3.5} ${y} V${y+8} M${x} ${y+4} H${x+7}`,'none',' stroke="#FFFFFF" stroke-width="1.4"')).join('')+P(hB(32,28.6,4.6),'#FF8FB0')+C(10,55,5,'#7ACB70')+C(55,55,5.6,'#7ACB70'),
 castle:()=>shd(32,59,24,3)+R(8,28,13,30,'#D9C8FF',2)+R(43,28,13,30,'#D9C8FF',2)+R(19,33,26,25,'#EFE4FF',2)+P('M19 33 V28 H24 V31 H29 V28 H35 V31 H40 V28 H45 V33Z','#EFE4FF')+P('M5 29 L14.5 10 L24 29Z','#FF8FB8')+P('M40 29 L49.5 10 L59 29Z','#7FBCF0')+P('M26 58 V46 Q32 38 38 46 V58Z','#B9804E')+SL('M14.5 10 V4 M49.5 10 V4','#B9804E',2)+P('M14.5 3 L22 5.6 L14.5 8.4Z','#FFD45E')+P('M49.5 3 L57 5.6 L49.5 8.4Z','#FF8FB8')+[[14.5,38],[49.5,38]].map(([x,y])=>R(x-2.6,y,5.2,8,'#A48BEA',2.6)).join('')+P(star5(32,36.6,3.4),'#FFD45E'),
 adv:()=>shd(32,60,18,2.6)+P('M37 7 Q17 10 15 30 Q15 50 36 53 Q26 45 26 30 Q26 15 37 7Z','#FFD860')+C(20.6,28,2,'#7A5230')+SL('M19.6 35 Q22.4 38 25.4 35.6','#C98A2A',2)+E(18.6,33,2,1.4,'#FFAE7A')+P(star5(47,17,7.4),'#FF9AC0')+P(star5(52,37,5.4),'#8FD0F8')+P(star5(39,31,4.4),'#B79CF2')+C(18,55,6,'#EAF3FF')+C(28,53,8,'#FFFFFF')+C(39,55,7,'#EAF3FF')+E(29,58.4,18,3.4,'#FFFFFF'),
 home25:()=>shd(32,59,21,3)+R(12,32,40,26,'#FFB3CC',4)+R(9,24,46,11,'#FF8FB4',4)+R(27.6,24,9,34,'#FFF1C0')+P('M32 24 Q18 24 17 15 Q20 8 28 13 Q31 17 32 24Z M32 24 Q46 24 47 15 Q44 8 36 13 Q33 17 32 24Z','#FFD45E')+C(32,22,4,'#FFE9A0')+P(hB(20,46,4.6),'#FFFFFF')+P(hB(44.6,46,4.6),'#FFFFFF'),
 alb31:()=>shd(32,59,21,3)+R(11,9,42,49,'#F0709E',6)+R(15,12,38,43,'#FFFFFF',4)+R(11,9,8,49,'#D9558A',4)+R(23,16,26,34,'#FFEAF4',4)+P('M28 27 L32 22 H41 L45 27 L36.5 39Z','#7FD8F5')+P('M28 27 H45 M32 22 L36.5 39 L41 22','none',' stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"')+C(29,45,2.6,'#FFD45E')+C(36.4,45,2.6,'#8BD88A')+C(43.8,45,2.6,'#B79CF2'),
 blank:()=>shd(32,59,19,3)+R(13,8,36,48,'#FFFFFF',5,' stroke="#CDB9F6" stroke-width="3"')+P('M21 20 H40 M21 28 H36','none',' stroke="#E6DCFB" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 6"')+`<g transform="rotate(38 42 42)">${R(37.6,22,9.4,28,'#FF8FB8',2)+R(37.6,28,9.4,5,'#FFFFFF',0,' opacity=".7"')+P('M37.6 50 L42.3 60 L47 50Z','#FFE0C0')+P('M40.7 56.6 L42.3 60 L43.9 56.6Z','#FF6FA8')+R(37.6,17,9.4,6,'#FFD45E',2)}</g>`};
wrapS('coloring',()=>{const pk=document.querySelector('#screen .park.c43list');if(!pk)return;pk.classList.add('b11c');pk.querySelectorAll('.c47tab').forEach(t=>{const k=t.dataset.b?'blank':t.dataset.c,f=ICB[k],i=t.querySelector('.ic');if(f&&i)i.innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true">${f()}</svg>`})});
/* ---------- 樣式 ---------- */
const SIGN='width:max-content;max-width:100%;flex:0 1 auto;margin:0 auto;padding:3px 20px 5px;box-sizing:border-box;border-radius:15px;background:linear-gradient(180deg,#FFF6D8,#FFD982)!important;border:3px solid #B87A3A;box-shadow:0 3px 0 #9C5F2C,inset 0 0 0 2px #FFFDF2;color:#7A3E0A!important;-webkit-text-fill-color:#7A3E0A;text-shadow:0 1px 0 #FFFFFF!important;line-height:1.25';
const cssB=document.createElement('style');cssB.id='b33r3css';cssB.textContent=`
#b33fbg{display:none;position:fixed;inset:0;z-index:0;pointer-events:none}#b33fbg svg{width:100%;height:100%;display:block}body[data-scr="farm"] #b33fbg{display:block}body[data-scr="farm"] #sky{visibility:hidden}
.b11f .phead .gtitle,.b11c>.phead .gtitle,body[data-scr="storyhouse"] #screen>.park:not(.reader)>.phead .gtitle{${SIGN}}
.farm.b11f .fmscene{border-radius:0;overflow:visible;background:none;box-shadow:none;border:0}.farm.b11f .fmscene>svg.bg,.farm.b11f .fmscene>.h29life{display:none}.farm.b11f.night .fmscene::after{display:none}.farm.b11f .fmbub .b11w{display:inline-block;max-width:100%}
@media (orientation:portrait) and (max-width:560px){.farm.b11f .fmscene .fmsky{top:-54px;right:3%;width:50px}.farm.b11f.b33lock .fmscene .fmbub.fmbub{max-width:calc(97% - var(--b33c,68px) - 10px)!important;width:max-content}}
@media (orientation:landscape) and (max-height:500px){.farm.b11f .fmscene .fmsky{width:40px;right:0;top:3%}.farm.b11f.b33lock .fmscene .fmbub.fmbub{width:max-content;max-width:calc(98% - var(--b33c,84px) - 56px - var(--b33s,46px))!important}}@media (orientation:landscape) and (max-height:500px) and (max-width:760px){.farm.b11f .fmscene .fmsky{width:32px;right:-6px}}
@media (min-width:561px) and (min-height:501px){.farm.b11f.b33lock .fmscene .fmbub.fmbub{width:max-content;max-width:min(60%,calc(98% - var(--b33c,84px) - 10px - var(--b33s,90px)))!important}}
.farm.b11f .fmpot.empty svg{filter:drop-shadow(0 4px 3px rgba(40,60,20,.25))}
.farm.b11f .dq{position:relative;z-index:1;box-sizing:border-box;width:auto;align-self:stretch;margin:6px 12px 0;padding:13px 12px 14px!important;border-radius:20px;background:repeating-linear-gradient(90deg,rgba(120,64,20,0) 0 46px,rgba(120,64,20,.12) 46px 48px),linear-gradient(180deg,#E8B273,#CF8E4E);border:4px solid #9C5F2C;box-shadow:inset 0 0 0 3px #F6CB92,0 6px 0 #7F4A20,0 14px 18px rgba(30,40,30,.28)}
.farm.b11f .fmseed{border-color:#E2AE72;background:linear-gradient(180deg,#FFFDF4,#FFEFCB);color:#6A3208;box-shadow:0 4px 0 #A8682F}.farm.b11f .fmseed svg{filter:drop-shadow(0 2px 1px rgba(110,60,20,.22))}.g22farm.b11f .fmseed.g22new{border-color:#FF8FC8;box-shadow:0 4px 0 #A8682F,0 0 0 3px rgba(255,143,200,.75)}
.farm.b11f .fmseed.sel{border-color:#FF6FAE;transform:translateY(-5px)}
.farm.b11f .g22st i,.farm.b11f .fmsteps i{border-color:#FFFFFF;box-shadow:0 1px 3px rgba(30,60,40,.4)}
@media (max-width:560px){.farm.b11f .fmscene{margin:0 6px}.farm.b11f .dq{margin:4px -40px 0;padding:14px 46px 10px!important;border-radius:22px 22px 0 0;border-width:4px 0 0;box-shadow:inset 0 3px 0 #F6CB92,0 -3px 8px rgba(30,40,30,.2)}.farm.b11f .dq::after{content:'';position:absolute;left:0;right:0;top:100%;height:90px;background:repeating-linear-gradient(90deg,rgba(120,64,20,0) 0 46px,rgba(120,64,20,.12) 46px 48px),#CF8E4E}
 .g22farm.b11f .fmseeds.g22many .fmseed svg{width:46px}.g22farm.b11f .fmseeds.g22many .fmseed b{font-size:15px}}
@media (orientation:landscape) and (max-height:500px){.farm.b11f.b33lock .fmscene .h32fshop{left:calc(2% + 46px)}.farm.b11f.b33lock .fmscene .fmbub{left:calc(2% + var(--b33c,84px) + 56px)!important}body[data-scr="coloring"] .ub22 .ub22l{visibility:hidden}body[data-scr="farm"] .farm.b11f .dq{align-self:center!important;height:auto!important;max-height:100%;margin:0 4px!important;padding:8px 8px 10px!important;border-width:3px;border-radius:18px}}
.b11tw{transform-box:fill-box;transform-origin:50% 50%;animation:b11tw 3.2s ease-in-out infinite}.b11tw:nth-of-type(2n){animation-delay:-1.4s}@keyframes b11tw{50%{opacity:.35}}.b11ff{animation:b11ff 6s ease-in-out infinite}@keyframes b11ff{25%{transform:translate(9px,-10px)}50%{transform:translate(-4px,-18px);opacity:.75}75%{transform:translate(-11px,-6px)}}.b11ml{animation:b11ml 26s linear infinite}@keyframes b11ml{to{transform:rotate(360deg)}}
.lite :is(.b11tw,.b11ff,.b11ml){animation:none}@media (prefers-reduced-motion:reduce){.b11tw,.b11ff,.b11ml{animation:none}}
/* 澆水壺掛在花盆上面的空中，不蓋住主角的臉；平板橫放種子和澆水排成一排 */
#screen .farm.b11f:not(.b33stack) .fmscene .fmcan{left:38%;right:auto;bottom:59%;width:min(11%,92px)}
@media (min-width:900px) and (min-height:600px) and (orientation:landscape){.farm.b11f .dq.g22both{flex-direction:row;gap:30px;justify-content:center}}
/* 塗色本 */
body[data-scr="coloring"] #c43bg path[stroke="#B58A5E"],body[data-scr="coloring"] #c43bg path[stroke="#B58A5E"]~g{display:none}
.b11c .c47tab .ic{background:none!important;box-shadow:none!important;border-radius:0;overflow:visible}.b11c .c47tab b{color:#6A3208}
.c47port.b11c .c47tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 7px;margin-top:4px}.c47port.b11c .c47tab{flex:0 0 calc((100% - 28px)/5);box-sizing:border-box}
#screen .c47.b11c:not(.c47port) .c47tabs{display:flex;justify-content:center;gap:8px;margin-bottom:4px}#screen .c47.b11c:not(.c47port) .c47tab{flex:1 1 0;max-width:124px}
#screen .c47land.b11c .c47tabs{gap:6px;padding-top:9px}#screen .c47land.b11c .c47tab{flex-direction:column;gap:0;min-height:54px;padding:2px 2px 3px}#screen .c47land.b11c .c47tab .ic{width:31px;height:31px}#screen .c47land.b11c .c47tab b{font-size:14px!important}.c47land.b11c>.phead .gtitle{font-size:19px;padding:1px 16px 2px}
/* 塗色：返回鈕下面的字不壓到「倒顏料」 */
body.c87Lt .ub22 .ub22l{visibility:hidden}
/* 房間：手機直放標題不被「佈置房間」蓋到 */
@media (max-width:600px) and (orientation:portrait){body[data-scr="room"] #screen>.park>.phead>#pback{width:52px!important;min-width:0!important;padding:0!important;overflow:hidden;white-space:nowrap;flex:0 0 52px}body[data-scr="room"] #screen>.park>.phead .gtitle{flex:0 0 auto;margin:0 auto;font-size:18px;padding:3px 12px 5px;white-space:nowrap}}
/* 我的家：屋子旁邊浮著的紅屋簷拿掉 */
.h29bg path[d="M-40 0 L60 0 L90 40 L-40 40Z"],.h29bg path[d="M-40 34 L88 34"]{display:none}
/* 恐龍博物館、動物朋友貼紙簿：紫色標題帶，跟其他小視窗一樣；格子排中間 */
.p23ov>.card:is(.p23mus,.p23book){padding:0 0 14px!important;gap:10px}.p23ov>.card:is(.p23mus,.p23book)>.p23mh{box-sizing:border-box;width:100%;margin:0;padding:8px 16px 10px;border-radius:24px 24px 0 0;background:radial-gradient(60% 120% at 50% 0,rgba(255,240,190,.5),rgba(255,240,190,0)),linear-gradient(180deg,#B98CF2,#8D5FDB)}
.p23ov>.card:is(.p23mus,.p23book)>.p23mh h2{color:#FFFFFF!important;-webkit-text-fill-color:#FFFFFF;margin:0;text-shadow:0 2px 0 rgba(80,30,140,.45)}body #screen .p23ov.overlay>.card:is(.p23mus,.p23book)>.p23mh small,body .p23ov.overlay>.card:is(.p23mus,.p23book)>.p23mh>div>small{color:#FFF6D2!important;-webkit-text-fill-color:#FFF6D2!important;font-weight:700;text-shadow:0 1px 0 rgba(80,30,140,.5)}.p23ov>.card:is(.p23mus,.p23book)>.p23mh .p23mi{background:#FFFDF4;border-radius:14px;padding:4px;box-shadow:0 0 0 2px #F0CC84}
.p23ov>.card:is(.p23mus,.p23book)>:not(.p23mh){width:calc(100% - 28px);box-sizing:border-box}.p23mus .p23mg:not([hidden]),.p23book .p23bg:not([hidden]){display:flex;flex-wrap:wrap;justify-content:center}.p23mus .p23mg>.p23ms,.p23book .p23bg>.p23bs{box-sizing:border-box;flex:0 0 calc((100% - 50px)/6)}
@media (max-width:520px){.p23mus .p23mg>.p23ms,.p23book .p23bg>.p23bs{flex-basis:calc((100% - 12px)/3)}}@media (max-height:500px){.p23mus .p23mg>.p23ms,.p23book .p23bg>.p23bs{flex-basis:calc((100% - 30px)/6)}.p23ov>.card:is(.p23mus,.p23book)>.p23mh{padding:4px 12px 5px}}
/* 故事屋：往下捲的時候標題列是一根木樑 */
body[data-scr="storyhouse"] #screen>.park.stk.stkon:not(.reader)>.phead:not(.c431up){border-radius:0 0 14px 14px;background:linear-gradient(180deg,rgba(255,224,170,.35) 0 3px,rgba(255,224,170,0) 3px),repeating-linear-gradient(90deg,rgba(90,44,12,0) 0 70px,rgba(90,44,12,.16) 70px 72px),linear-gradient(180deg,#C98A4E,#A5652F);box-shadow:0 0 0 4px #A5652F,0 4px 0 4px #7A4319,0 14px 16px -2px rgba(20,8,0,.5)}
`;document.head.appendChild(cssB);

}catch(e){console.log("n34bb",e);window.__n34bberr=String(e&&e.stack||e)}}).toString()+')()')})();
