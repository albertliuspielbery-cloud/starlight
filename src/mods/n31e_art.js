/* ================= 3.1 第十一季美術 ART31（n31e_art.js）—— 2026-12-15 星光工作室 Starlight Studio（全部原創，著作權與 IP 屬於星光工作室；圖由 Claude 用程式繪製） =================
 * 原始碼 qa/v31/b31/src/*.js，用 qa/v31/b31/tools/asm.py 組成，不要直接改。介面說明 dev/art31_api.txt。
 * 純美術：載入時只把 ART31、BG61、CH61、PET61、S61 掛在 window，不改遊戲（S61.hook() 由 n31g 呼叫）。 */
(function(G){try{
/* ---- a_lib：共用小工具（照 B30 的 a_lib，id 前綴改 a31） ---- */
const n=v=>{const x=Math.round(+v*10)/10;return Object.is(x,-0)?'0':String(x)};
let U=0;const uid=p=>'a31'+p+(++U).toString(36)+Math.random().toString(36).slice(2,5);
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
const eye=(x,y,rx,ry=rx*1.18,c='#2A1E36')=>window.A5&&A5.on()?A5.k.eye(x,y,rx,ry,c):`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}"/><ellipse cx="${n(x+rx*.32)}" cy="${n(y-ry*.36)}" rx="${n(rx*.42)}" ry="${n(ry*.4)}" fill="#FFFFFF"/><circle cx="${n(x-rx*.35)}" cy="${n(y+ry*.4)}" r="${n(rx*.18)}" fill="#FFFFFF" opacity=".8"/>`;
const eyes2=(x1,x2,y,rx,ry,c)=>`<g class="blink" style="transform-origin:${n((x1+x2)/2)}px ${n(y)}px;transform-box:view-box">${eye(x1,y,rx,ry,c)}${eye(x2,y,rx,ry,c)}</g>`;
const happyEyes=(x1,x2,y,w,c='#2A1E36')=>SL(`M${n(x1-w)} ${n(y+w*.4)} Q${n(x1)} ${n(y-w*.7)} ${n(x1+w)} ${n(y+w*.4)} M${n(x2-w)} ${n(y+w*.4)} Q${n(x2)} ${n(y-w*.7)} ${n(x2+w)} ${n(y+w*.4)}`,c,w*.5);
const cheek=(x,y,r=3.4,op=.55)=>window.A5&&A5.on()?A5.k.cheek(x,y,r,op):E(x,y,r,r*.62,'#FF9FB0',` opacity="${op}"`);
const smile=(x,y,w=4,h=3,c='#5A2A3A',sw=1.6)=>SL(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h)} ${n(x+w)} ${n(y)}`,c,sw);
const openM=(x,y,w=4,h=4,c='#6A2A3A')=>window.A5&&A5.on()?A5.k.openM(x,y,w,h*1.35,c):P(`M${n(x-w)} ${n(y)} Q${n(x)} ${n(y+h*1.6)} ${n(x+w)} ${n(y)}Z`,c)+E(x,y+h*.75,w*.45,h*.3,'#FF8FA0');
const G0=typeof window!=='undefined'?window:globalThis;

/* ---- b_css：B30 的動畫 class（改名 a31x，n31e 自己帶，不靠 n30e） ---- */
const CSS31B=`.a31xhd{animation:a31xHd 4.8s ease-in-out infinite}
@keyframes a31xHd{0%,100%{transform:rotate(-2.4deg)}50%{transform:rotate(2.4deg)}}
.a31xwv{animation:a31xWv 1.5s ease-in-out infinite}
@keyframes a31xWv{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(14deg)}}
.a31xpat{animation:a31xPat 1.1s ease-in-out infinite}@keyframes a31xPat{0%,100%{transform:rotate(0)}50%{transform:rotate(-7deg)}}
.a31xtl{animation:a31xTl 2.8s ease-in-out infinite}
@keyframes a31xTl{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a31xtk{animation:a31xTk 3.6s ease-in-out infinite}
@keyframes a31xTk{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
.a31xst{animation:a31xSt 3s ease-in-out infinite}
@keyframes a31xSt{0%,100%{opacity:.15;transform:translateY(2px)}50%{opacity:.6;transform:translateY(-3px)}}
.a31xfl{animation:a31xFl 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:0% 50%}
@keyframes a31xFl{0%,100%{transform:skewY(0deg)}50%{transform:skewY(3deg)}}
.a31xbf{animation:a31xBf 7s ease-in-out infinite alternate}
@keyframes a31xBf{0%{transform:translate(0,0)}50%{transform:translate(22px,-10px)}100%{transform:translate(44px,2px)}}
.a31xwk{animation:a31xWk 16s linear infinite alternate}
@keyframes a31xWk{from{transform:translateX(-30px)}to{transform:translateX(30px)}}
.a31xoar{animation:a31xOar 1.6s ease-in-out infinite}
@keyframes a31xOar{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(18deg)}}
.a31xhang{animation:a31xHang 3.4s ease-in-out infinite}
@keyframes a31xHang{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
.a31xflap{animation:a31xFlap .9s ease-in-out infinite}
@keyframes a31xFlap{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(16deg)}}
.a31xswim{animation:a31xSwim 8s ease-in-out infinite alternate}
@keyframes a31xSwim{from{transform:translateX(-12px)}to{transform:translateX(12px)}}
.a31xspin{animation:a31xSpin 40s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a31xSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.a31xpat,.a31xoar,.a31xhang,.a31xflap,.a31xswim,.a31xspin,.a31xhd,.a31xwv,.a31xtl,.a31xtk,.a31xst,.a31xfl,.a31xbf,.a31xwk{animation:none!important}}
body.lite .a31xpat,body.lite .a31xoar,body.lite .a31xhang,body.lite .a31xflap,body.lite .a31xswim,body.lite .a31xspin,body.lite .a31xhd,body.lite .a31xwv,body.lite .a31xtl,body.lite .a31xtk,body.lite .a31xst,body.lite .a31xfl,body.lite .a31xbf,body.lite .a31xwk{animation:none!important}`;

/* ---- b_help：場景小幫手（照 B30 f_scenes／f_scenes2 的小幫手，class 前綴改 a31x） ---- */
const sc=(W,H)=>{const Pp=H>W;return {Pp,s:Pp?Math.min(W/330,H/640):Math.min(W/800,H/450)}};
const skyBG=(W,H,c1,c2,c3)=>{const g=uid('sk');return `<defs>${lg(g,c3?[[0,c1],[.6,c2],[1,c3]]:[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const sunAt=(x,y,s)=>`<g${A('rd4tw',0,7)}>${C(x,y,50*s,'#FFF4C8',' opacity=".5"')}</g>`+C(x,y,26*s,'#FFE6A0')+C(x-7*s,y-7*s,8*s,'#FFFFFF',' opacity=".55"');
const clouds=(W,H,s,seed,k=5,y0=.06,y1=.3,op=.95)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-300+r()*(W+600),y=H*(y0+r()*(y1-y0));d+=`<g${A('rd4dr',-r()*40,40+r()*30)}>${cloud(x,y,s*(.5+r()*.5),'#FFFFFF',op)}</g>`}return d};
const birds=(x,y,s,c)=>`<g${A('rd4dr',-3,30)}>${bird(x,y,s*1.4,c)+bird(x+22*s,y+8*s,s*1.1,c)+bird(x-18*s,y+12*s,s,c)}</g>`;
const hills=(W,gy,s,c,amp,seed,op=1)=>{const r=rng(seed);let d=`M-400 ${n(gy)}`;const k=9;for(let i=0;i<=k;i++){const x=-400+(W+800)*i/k,y=gy-amp*s*(.4+r()*.8);d+=` Q${n(x-(W+800)/k/2)} ${n(y-amp*s*.3)} ${n(x)} ${n(y)}`}return P(d+` V${n(gy+40*s)} H-400Z`,c,op<1?` opacity="${op}"`:'')};
const groundB=(W,H,gy,c1,c2,curve=0)=>{const g=uid('gb');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+P(`M-400 ${n(gy)} Q${n(W/2)} ${n(gy-curve)} ${n(W+400)} ${n(gy)} V${n(H+10)} H-400Z`,`url(#${g})`)};
const tuft=(x,y,s,c='#5DAA5A')=>T(x,y,s,P('M-8 0 Q-6 -10 -3 -2 Q-1 -14 1 -2 Q4 -11 6 -1 Q8 -6 9 0Z',c));
const flower=(x,y,s,c)=>T(x,y,s,SL('M0 0 V-10','#5DAA5A',1.6)+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-12+4*Math.sin(a*D2R),3,c)).join('')+C(0,-12,2.2,'#FFE08A'));
const flowersRow=(W,H,y,s,seed,k=10,cols=['#FF9AB8','#FFCB4D','#B8A4F4','#FFFFFF'])=>{const r=rng(seed);let d='';s*=1.7;k=Math.round(k*1.4);for(let i=0;i<k;i++){const x=-300+r()*(W+600);if(x>W*.3&&x<W*.7)continue;d+=flower(x,y+r()*20*s,s*(.8+r()*.5),cols[i%cols.length])+tuft(x+12*s,y+14*s+r()*10*s,s)}return d};
const butterfly=(x,y,s,c,dl=0)=>(s*=1.6,0)||`<g${A('a31xbf',dl,7+dl)}>${T(x,y,s,E(-4,-2,4.4,3.4,c,' transform="rotate(-25 -4 -2)"')+E(4,-2,4.4,3.4,c,' transform="rotate(25 4 -2)"')+E(-3,3,3,2.2,lt(c,.3))+E(3,3,3,2.2,lt(c,.3))+R(-.7,-4,1.4,8,'#5A4A6A',.7))}</g>`;
// 小動物路人（圓潤全身，很小，左右慢慢走、會眨眼）
const critter=(x,y,s,kind,c,o={})=>{if(window.MK5&&!window.C5off&&typeof window.__MK31==='function')try{const cs=['#7EC6F0','#FF9AB8','#FFD95A','#8AD6AC','#B8A4F4'],m=window.__MK31(kind==='bunny'||kind==='cat'?kind:'bear',{c,cl:o.bag||cs[Math.abs(Math.round(x*7+y))%5],headX:o.hat?`<path d="M36.6 27.4C38 18.6 43.4 14.6 50 14.6C56.6 14.6 62 18.6 63.4 27.4C56 24.4 44 24.4 36.6 27.4Z" fill="${o.hat}"/>`:''}),i=m.indexOf('>')+1,j=m.lastIndexOf('</svg>'),q=s*.8;const g=`<g transform="translate(${n(x)} ${n(y)}) scale(${q.toFixed(3)}) translate(-50 -95)">${m.slice(i,j)}</g>`;return o.walk===false?g:`<g${A('a31xwk',-(o.dl||0),o.du||18)}>${g}</g>`}catch(e){console.log('critter5',e)}s*=1.9;const ear=kind==='bunny'?E(-4,-30,2.6,7,c)+E(4,-30,2.6,7,c)+E(-4,-30,1.2,4.6,'#FFC8D4')+E(4,-30,1.2,4.6,'#FFC8D4'):kind==='cat'?P('M-9 -24 L-7 -32 L-2 -27Z M9 -24 L7 -32 L2 -27Z',c):C(-7,-26,3.4,c)+C(7,-26,3.4,c);
 const body=E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+E(0,-6,4.6,4.4,'#FFF6EA',' opacity=".8"')+(o.bag?R(5,-12,6,7,o.bag,2):'')+ear+C(0,-20,9,c)+hi(-3,-25,3,1.6,.4)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-20,1.3,'#2A1E36')+C(3.2,-20,1.3,'#2A1E36')}</g>`+cheek(-5.6,-17,1.6,.6)+cheek(5.6,-17,1.6,.6)+smile(0,-17,1.6,1.2,'#5A2A3A',.8)+(o.hat?P('M-8 -27 Q0 -34 8 -27Z',o.hat):'');
 const inner=T(x,y,s,shd(0,0,8,1.6)+body);return o.walk===false?inner:`<g${A('a31xwk',-(o.dl||0),o.du||18)}>${inner}</g>`};
const lantern=(x,y,s,c)=>(s*=1.5,0)||`<g${A('rd4sw',-(x%5),5)}>${T(x,y,s,SL('M0 -12 V0','#8A6A4A',1.2)+E(0,8,8,9,c)+E(0,8,8,9,'#FFFFFF',' opacity=".12"')+R(-4,-1,8,2.4,'#FFCB4D',1)+R(-4,15,8,2.4,'#FFCB4D',1)+SL('M0 17 V22','#FFCB4D',1.2)+hi(-3,5,2,3.4,.5))}</g>`;
const bunting=(x1,y1,x2,y2,sag,s,cols,flags)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#B8A8D8',1.4*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(26*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
  if(flags){const c=flags[i%flags.length];d+=`<g${A('a31xfl',-(i%4),3.4)}>${T(x-9*s,y,s*.15,flagIn(c))}</g>`}else d+=`<g${A('a31xfl',-(i%4),3.4)}>${P(`M${n(x-7*s)} ${n(y)} L${n(x+7*s)} ${n(y)} L${n(x)} ${n(y+14*s)}Z`,cols[i%cols.length])}</g>`}return d};
const stall=(x,y,s,c1,c2,goods)=>{s*=1.4;let d=R(-34,-48,4,48,'#A8743E')+R(30,-48,4,48,'#A8743E')+R(-38,-22,76,22,'#C8925A',3)+R(-38,-22,76,4,'#E0B07A',2);
 for(let i=0;i<6;i++)d+=P(`M${-40+i*13.4} -62 h13.4 v14 q-6.7 6 -13.4 0z`,i%2?c1:c2);d+=R(-40,-66,80,6,c1,3)+hi(-30,-62,6,1.4,.4);
 const gc=goods||['#FFB84A','#FF7A6A','#8ED27A'];for(let i=0;i<9;i++)d+=C(-28+(i%5)*13+(i>4?6:0),-26-(i>4?7:0),5.2,gc[i%gc.length])+hi(-30+(i%5)*13+(i>4?6:0),-28-(i>4?7:0),1.6,1,.5);
 return T(x,y,s,shd(0,2,42,4)+d)};
const house=(x,y,s,w,h,c,roof,win='#BFE6FA')=>{s*=1.3;let d=R(-w/2,-h,w,h,c,2)+P(`M${-w/2-4} ${-h} L0 ${-h-w*.42} L${w/2+4} ${-h}Z`,roof)+R(-6,-16,12,16,dk(c,.25),6);
 for(let r=0;r<Math.floor((h-20)/18);r++)for(let k=0;k<2;k++)d+=R(-w/2+6+k*(w-22),-h+8+r*18,10,11,win,2)+R(-w/2+5+k*(w-22),-h+18+r*18,12,2,'#FFFFFF',1);return T(x,y,s,d+hi(-w/2+5,-h+6,2,h*.3,.25))};
const railing=(W,y,s,c='#C8925A')=>{let d=R(-400,y,W+800,5*s,c,2*s)+R(-400,y+18*s,W+800,4*s,c,2*s);for(let x=-400;x<W+400;x+=34*s)d+=R(x,y,4*s,34*s,dk(c,.1),2*s);return d+R(-400,y,W+800,1.6*s,'#FFFFFF',0,' opacity=".35"')};
const water=(W,y0,y1,c1,c2,s,seed)=>{const g=uid('wa');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,y0,W+800,y1-y0,`url(#${g})`);
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=y0+10*s+r()*(y1-y0-14*s);d+=`<g${A('rd4tw',-r()*3,3+r()*2)}>${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-4*s)} ${n(16*s)} 0`,'#FFFFFF',1.8*s,' opacity=".6"')}</g>`}return d};
const fish=(x,y,s,c)=>`<g${A('a31xwk',-x%7,12)}>${T(x,y,s,E(0,0,7,4.4,c)+P('M6 0 l6 -4 v8z',c)+C(-3,-1,1.2,'#2A1E36'))}</g>`;
const ship=(x,y,s,o={})=>`<g${A('rd4bob',0,5)}>${T(x,y,s,(o.beam?P('M14 44 L-10 120 H74 L50 44Z','#FFF6C8',' opacity=".35"'):'')+shipIn())}</g>`;
const gearSh=(x,y,r,c,teeth,spin)=>{let t='';for(let i=0;i<teeth;i++)t+=R(-r*.14,-r-r*.18,r*.28,r*.36,c,r*.05,` transform="rotate(${n(i*360/teeth)})"`);
 const inner=t+C(0,0,r,c)+C(0,0,r*.7,dk(c,.08))+C(0,0,r*.22,lt(c,.4))+[0,60,120,180,240,300].map(a=>C(r*.45*Math.cos(a*D2R),r*.45*Math.sin(a*D2R),r*.1,lt(c,.25))).join('')+hi(-r*.4,-r*.45,r*.3,r*.12,.4,-30);
 return T(x,y,1,spin?`<g class="a31xspin" style="animation-duration:${Math.abs(spin)}s${spin<0?';animation-direction:reverse':''}">${inner}</g>`:inner)};
const acacia=(x,y,s)=>T(x,y,s,P('M-2 0 Q-2 -24 -10 -40 M2 0 Q2 -24 10 -40','none',' stroke="#8A5E3A" stroke-width="4" stroke-linecap="round"')+E(0,-44,40,8,'#6AA84E')+E(-12,-48,22,6,'#7CBC5A')+E(14,-47,18,5,'#7CBC5A')+hi(-14,-49,8,1.4,.3));
const dune=(W,gy,s,c,amp,seed)=>hills(W,gy,s,c,amp,seed);
const jeep=(x,y,s)=>T(x,y,s,shd(0,2,46,4)+R(-42,-30,84,24,'#E8B84A',8)+P('M-26 -30 L-18 -52 H22 L30 -30Z','#D8A83A')+R(-16,-48,15,15,'#E4F8FF',2)+R(2,-48,15,15,'#E4F8FF',2)+R(-44,-16,88,5,'#C8963A',2)+C(-24,-6,11,'#5A4A6A')+C(24,-6,11,'#5A4A6A')+C(-24,-6,4.4,'#C8C0D8')+C(24,-6,4.4,'#C8C0D8')+R(42,-28,8,12,'#5A4A6A',3)+hi(-32,-25,8,2,.5));
const zebra=(x,y,s)=>T(x,y,s,E(0,-14,12,8,'#FFFFFF')+SL('M-6 -21 v13 M-1 -22 v14 M4 -21 v13','#4A4050',2)+E(12,-22,4,6,'#FFFFFF',' transform="rotate(30 12 -22)"')+C(15,-27,4,'#FFFFFF')+C(16.4,-28,.9,'#2A1E36')+R(-9,-8,2.6,10,'#FFFFFF',1)+R(6,-8,2.6,10,'#FFFFFF',1)+R(-9,0,2.6,2,'#4A4050',1)+R(6,0,2.6,2,'#4A4050',1));
const giraffe=(x,y,s)=>T(x,y,s,E(0,-22,12,7,'#FFCB4D')+P('M6 -26 L12 -54 L17 -53 L12 -24Z','#FFCB4D')+E(16,-56,6,4,'#FFCB4D')+SL('M14 -60 v-4 M18 -60 v-4','#C8822A',1.4)+C(17,-56,.9,'#2A1E36')+[[-4,-22],[4,-24],[10,-40],[-8,-20],[13,-48]].map(([a,b])=>E(a,b,2.4,1.8,'#E8962A')).join('')+R(-9,-17,2.6,17,'#F2B840',1)+R(7,-17,2.6,17,'#F2B840',1));
const wildebeest=(x,y,s)=>T(x,y,s,E(0,-10,9,5.4,'#6A5A62')+E(9,-12,3.4,4,'#6A5A62')+R(-6,-6,1.8,7,'#6A5A62')+R(4,-6,1.8,7,'#6A5A62')+SL('M8 -16 l-2 -3 M11 -16 l2 -3','#6A5A62',1));
const umbrella=(x,y,s,c1,c2)=>T(x,y,s,R(-1.6,-60,3.2,60,'#E8E0EA')+P('M-36 -56 Q0 -84 36 -56Z',c1)+P('M-12 -56 Q-6 -78 0 -78 Q6 -78 12 -56Z',c2)+P('M-36 -56 Q-24 -62 -12 -56 Q0 -62 12 -56 Q24 -62 36 -56','none',` stroke="${dk(c1,.1)}" stroke-width="1"`));
const sandcastle=(x,y,s)=>T(x,y,s,R(-20,-18,40,18,'#F2D08A',2)+R(-24,-30,12,30,'#F2D08A',2)+R(12,-30,12,30,'#F2D08A',2)+R(-6,-36,12,18,'#F8DC9A',2)+SL('M0 -36 V-46','#C89A6A',1.2)+P('M0 -46 L8 -43 L0 -40Z','#FF8A9A')+R(-4,-10,8,10,'#D8B070',4));
const crab=(x,y,s)=>`<g${A('a31xwk',-2,9)}>${T(x,y,s,E(0,-5,8,5.4,'#FF7A6A')+C(-9,-9,3,'#FF7A6A')+C(9,-9,3,'#FF7A6A')+SL('M-5 -1 l-4 3 M5 -1 l4 3','#E8604E',1.4)+C(-3,-11,1.8,'#FFFFFF')+C(3,-11,1.8,'#FFFFFF')+C(-3,-11,.9,'#2A1E36')+C(3,-11,.9,'#2A1E36')+cheek(-5,-5,1.4,.7)+cheek(5,-5,1.4,.7))}</g>`;
const kiwiBird=(x,y,s)=>T(x,y,s,E(0,-10,10,9,'#A8865E')+SL('M8 -14 Q16 -10 20 -6','#E8C89A',1.6)+C(5,-14,1.2,'#2A1E36')+SL('M-3 -1 v4 M3 -1 v4','#E8A860',1.4));
const bush=(x,y,s,c)=>T(x,y,s,C(-14,-8,14,dk(c,.08))+C(10,-10,16,c)+C(-2,-18,14,lt(c,.12))+C(22,-4,10,dk(c,.12))+hi(-4,-24,5,2.4,.35)+[[-8,-14],[12,-18],[4,-6]].map(([a,b])=>C(a,b,2.2,'#FFFFFF',' opacity=".55"')).join(''));
const fgC=(W,H,s,c='#5DAA5A',fc=['#FF9AB8','#FFCB4D','#FFFFFF'])=>{let d='';const y=H+6*s;
 d+=bush(-40*s,y,s*2.6,c)+bush(W*.03,y+10*s,s*2,dk(c,.06))+bush(W+40*s,y,s*2.6,c)+bush(W*.97,y+12*s,s*2,dk(c,.06));
 [[.01,-50],[.07,-30],[.95,-48],[.9,-26]].forEach(([x,dy],i)=>d+=flower(W*x,y+dy*s,s*1.8,fc[i%fc.length]));return d};
// 大地圖般的格子路面
const cobble=(W,H,gy,s,c1,c2)=>{let d=groundB(W,H,gy,c1,c2);const r=rng(57);for(let i=0;i<60;i++){const x=-300+r()*(W+600),y=gy+8*s+r()*(H-gy);d+=E(x,y,7*s,3*s,'#FFFFFF',' opacity=".14"')}return d};
const starsTw=(W,H,s,seed,k,y1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*y1;d+=`<g${A('rd4tw',-r()*3,2.6+r()*2)}>${P(star5(x,y,(3+r()*4)*s),['#FFE08A','#FFFFFF','#FFB8D8','#B8E4FF'][i%4])}</g>`}return d};
// 五位筆友站成一排（場景用；部位會動）

// ---- 小幫手 ----
const seaTex=(W,y0,y1,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<22;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(y1-y0-10*s),w=(10+r()*26)*s;d+=SL(`M${n(x)} ${n(y)} h${n(w)}`,'#FFFFFF',1.4*s,` opacity="${(.25+r()*.3).toFixed(2)}"`)}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+r()*(y1-y0);d+=`<g${A('rd4tw',-r()*3,2+r()*2)}>${P(star5(x,y,2.6*s),'#FFFFFF',' opacity=".8"')}</g>`}return d};
const foam=(W,y,s,dl=0)=>{let p=`M-400 ${n(y)}`;for(let x=-400;x<W+400;x+=30*s)p+=` q${n(7.5*s)} ${n(-5*s)} ${n(15*s)} 0 q${n(7.5*s)} ${n(5*s)} ${n(15*s)} 0`;return `<g${A('a31xswim',dl,7)}>${SL(p,'#FFFFFF',3*s,' opacity=".85"')}</g>`};
const sandTex=(W,H,y0,s,seed)=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+6*s+r()*(H-y0);d+=C(x,y,(.8+r()*1.4)*s,i%3?'#D8B070':'#FFFFFF',' opacity=".45"')}
 for(let i=0;i<8;i++){const x=-300+r()*(W+600),y=y0+14*s+r()*(H-y0-20*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-3*s)} ${n(16*s)} 0`,'#D8B070',1.2*s,' opacity=".5"')}return d};
const grassTex=(W,H,y0,s,seed,c='#5DA855')=>{const r=rng(seed);let d='';for(let i=0;i<46;i++){const x=-380+r()*(W+760),y=y0+8*s+r()*(H-y0);d+=SL(`M${n(x)} ${n(y)} l${n(-2*s)} ${n(-5*s)} M${n(x)} ${n(y)} l${n(2*s)} ${n(-6*s)}`,c,1.2*s,' opacity=".45"')}return d};
const rowBoat=(x,y,s,o={})=>`<g${A('a31xswim',o.dl||0,o.du||9)}>${T(x,y,s,shd(0,6,26,3,.18)+P('M-24 0 H24 Q20 9 0 10 Q-20 9 -24 0Z',o.bc||'#C8834A')+R(-24,-2,48,3,lt(o.bc||'#C8834A',.2),1.4)+
 E(0,-8,7,7,o.c||'#C8A07A')+C(0,-17,6.4,o.c||'#C8A07A')+C(-4,-22,2.4,o.c||'#C8A07A')+C(4,-22,2.4,o.c||'#C8A07A')+C(-2,-17.6,.9,'#2A1E36')+C(2,-17.6,.9,'#2A1E36')+cheek(-3.6,-15,1.3,.6)+cheek(3.6,-15,1.3,.6)+(o.hat?P('M-7 -21 Q0 -28 7 -21Z',o.hat):'')+
 `<g class="a31xoar" style="transform-box:fill-box;transform-origin:50% 10%">${SL('M4 -10 L16 8','#9A6A3A',1.8)+E(17,9,2.4,4,'#9A6A3A',' transform="rotate(-30 17 9)"')}</g>`)}</g>`;
const gullFly=(x,y,s,dl=0)=>`<g${A('rd4dr',-dl,30+dl*2)}>${T(x,y,s,`<g class="a31xflap" style="transform-box:fill-box;transform-origin:100% 100%">${P('M0 0 Q-8 -8 -16 -4 Q-8 -3 0 2Z','#FFFFFF')}</g><g class="a31xflap" style="transform-box:fill-box;transform-origin:0% 100%;animation-direction:reverse">${P('M0 0 Q8 -8 16 -4 Q8 -3 0 2Z','#FFFFFF')}</g>`+E(0,1,4,2.4,'#FFFFFF')+P('M3 0 l3 .6 l-3 .8z','#FFB84A')+P('M-16 -4 l3 1 M16 -4 l-3 1','none',' stroke="#A8B4C8" stroke-width="1.4"'))}</g>`;
const gullStand=(x,y,s)=>T(x,y,s,shd(0,0,7,1.4)+SL('M-2 0 V-5 M2 0 V-5','#FFB84A',1.2)+E(0,-9,6,5,'#FFFFFF')+P('M-6 -10 Q-2 -6 4 -8 L2 -12Z','#A8B4C8')+C(4,-15,3.6,'#FFFFFF')+C(5,-15.6,.8,'#2A1E36')+P('M7 -15 l4 .8 l-4 .8z','#FFB84A'));
const monkeyHang=(x,y,s,c='#A8744E',dl=0)=>`<g class="a31xhang" style="transform-box:fill-box;transform-origin:50% 0%;animation-delay:-${dl}s">${T(x,y,s,SL('M0 -40 V-16','#4E9A50',2.4)+SL('M0 -16 L-2 -6',c,3)+C(-2,-5,2.4,c)+E(0,6,8,9,c)+E(0,8,4.6,5,'#F6D8B8')+SL('M6 10 Q16 14 12 22 Q8 26 12 28',c,2.2)+SL('M-5 12 l-4 6 M5 13 l3 6',c,3)+
 C(-8,-2,3,c)+C(8,-2,3,c)+C(-8,-2,1.6,'#F6D8B8')+C(8,-2,1.6,'#F6D8B8')+C(0,-3,7.6,c)+E(0,-2,5.4,4.6,'#F6D8B8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-2.4,-4,1.1,'#2A1E36')+C(2.4,-4,1.1,'#2A1E36')}</g>`+SL('M-1.6 0 Q0 1.4 1.6 0','#7A4E2E',.8))}</g>`;
const parrot=(x,y,s,c1='#E8503A',c2='#FFCB4D',c3='#4FA8E8')=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+P('M-2 -2 Q-6 10 -4 18 L0 10 L4 18 Q6 10 2 -2Z',c3)+E(0,-8,6,8,c1)+E(-2,-6,3,5,c2,' opacity=".9"')+C(1,-16,5,c1)+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(2.6,-17,1.4,'#FFFFFF')+C(2.8,-17,.8,'#2A1E36')}</g>`+P('M5 -16 Q10 -15 8 -11 Q6 -13 4 -13Z','#F2E2C8')+SL('M-2 2 v3 M2 2 v3','#5A4A4A',1));
const toucan=(x,y,s)=>T(x,y,s,SL('M-14 2 H14','#8A5E3A',3)+E(0,-6,6,9,'#2E2E3E')+E(1,-10,4,4,'#FFF6D8')+C(1,-15,5,'#2E2E3E')+C(2.6,-16,1.2,'#FFFFFF')+P('M5 -17 Q18 -17 18 -12 Q14 -10 5 -12Z','#FFA03A')+P('M5 -14 Q14 -12 18 -12 Q12 -10 5 -12Z','#FFD24A')+P('M-3 2 L-1 10 L1 2Z','#2E2E3E'));
const sheepG=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,26)}>${T(x,y,s,shd(0,4,10,2)+R(-6,0,2,5,'#5A4A5E',1)+R(4,0,2,5,'#5A4A5E',1)+E(0,-4,9,6.4,'#FFFFFF')+C(-5,-8,4,'#FFFFFF')+C(2,-9,4.4,'#FFFFFF')+C(6,-6,3.6,'#FFFFFF')+E(10,-2,3.4,2.8,'#5A4A5E')+C(11,-2.6,.6,'#FFFFFF'))}</g>`;
const cow=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,34)}>${T(x,y,s,shd(0,4,13,2)+[-8,-3,4,9].map(a=>R(a-1,-1,2.4,6,'#E8E0E8',1)).join('')+E(0,-6,13,7,'#FFFFFF')+E(-4,-8,4,3,'#5A4A5E')+E(5,-5,3,2.4,'#5A4A5E')+E(14,-9,5,4.4,'#FFFFFF')+E(17,-7,3,2.2,'#FFC8D4')+C(13,-11,.8,'#2A1E36')+P('M11 -13 l-2 -3 M15 -13 l1 -3','none',' stroke="#C8B8A8" stroke-width="1.2"'))}</g>`;
const swan=(x,y,s,dl=0)=>`<g${A('a31xswim',dl,10)}>${T(x,y,s,E(0,2,14,2,'#FFFFFF',' opacity=".4"')+P('M-12 0 Q-12 -8 0 -6 Q8 -6 10 -2 Q10 2 0 2 Q-10 2 -12 0Z','#FFFFFF')+SL('M6 -4 Q8 -14 4 -18','#FFFFFF',3)+C(4,-18,3,'#FFFFFF')+P('M6 -19 l4 1 l-4 1.4z','#FFA03A')+C(4.6,-19,.6,'#2A1E36'))}</g>`;
const smoke=(x,y,s)=>[0,1,2].map(i=>`<g${A('rd4up',-i*3,9)}>${C(x+i*3*s,y,(5+i*2)*s,'#FFFFFF',' opacity=".75"')}</g>`).join('');
const cabin=(x,y,s,c='#B57A48')=>T(x,y,s,shd(0,2,34,4)+R(-28,-30,56,30,c,2)+[0,1,2,3].map(i=>R(-28,-26+i*7,56,1.4,dk(c,.15))).join('')+P('M-34 -30 L0 -50 L34 -30Z','#C8504A')+R(14,-52,7,14,'#8A6A5A')+R(-20,-24,12,10,'#FFE8A0',1.6)+R(8,-24,12,10,'#FFE8A0',1.6)+R(-5,-16,10,16,dk(c,.25),3))+smoke(x+17*s,y-58*s,s);
const lily=(x,y,s,frog)=>T(x,y,s,E(0,0,10,3.4,'#5DAA5A')+P('M0 0 L10 -1 L9 2Z','#7FC8E8')+(frog?E(0,-3,4.4,3,'#7CCB6A')+C(-2,-6,1.8,'#7CCB6A')+C(2,-6,1.8,'#7CCB6A')+C(-2,-6,.8,'#2A1E36')+C(2,-6,.8,'#2A1E36')+cheek(-3,-3,1,.6)+cheek(3,-3,1,.6):C(3,-2,2.2,'#FF9AB8')));
const hippoHead=(x,y,s,dl=0)=>`<g${A('a31xswim',dl,12)}>${T(x,y,s,E(0,2,16,2.4,'#FFFFFF',' opacity=".35"')+E(0,0,12,5,'#9A8AA8')+C(-6,-4,2.6,'#9A8AA8')+C(6,-4,2.6,'#9A8AA8')+C(-6,-4,1.2,'#FFC8D4')+C(6,-4,1.2,'#FFC8D4')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3,-2,1.1,'#2A1E36')+C(3,-2,1.1,'#2A1E36')}</g>`+E(0,2,6,2,'#B8A8C8'))}</g>`;
const egret=(x,y,s)=>T(x,y,s,SL('M-1 0 V-9 M2 0 V-9','#E8B04A',1.2)+E(0,-13,5,4,'#FFFFFF')+SL('M3 -15 Q6 -22 3 -26','#FFFFFF',2)+C(3,-26,2.2,'#FFFFFF')+P('M5 -26 l5 1 l-5 1z','#FFB84A'));
const reeds=(x,y,s,c='#7CA84A')=>T(x,y,s,[[-6,-30],[-2,-38],[3,-34],[7,-26],[0,-24]].map(([a,b],i)=>SL(`M${a*.4} 0 Q${a} ${b/2} ${a*1.2} ${b}`,i%2?dk(c,.1):c,2)+E(a*1.2,b,2,4,'#C8A05A')).join(''));
const camelR=(x,y,s,o={})=>T(x,y,s,shd(0,2,12,2)+[-6,-2,4,8].map(a=>R(a-1,-6,2,8,'#B87A3E',1)).join('')+E(0,-9,10,5.4,'#D89A5A')+E(-3,-13,3.4,3,'#D89A5A')+E(3,-13,3.4,3,'#D89A5A')+SL('M9 -10 Q14 -18 16 -18','#D89A5A',3.4)+C(16,-18,2.4,'#D89A5A')+(o.rider?C(0,-20,4,o.rider)+P('M-4 -21 Q0 -28 4 -21Z',o.hat||'#4FC4AE')+R(-5,-17,10,4,o.cloth||'#FF8A80',2):'')+(o.bag?R(-8,-12,6,5,o.bag,1.4):''));
const mudHouse=(x,y,s,c='#E8C08A')=>T(x,y,s,shd(0,2,22,3)+R(-18,-22,36,22,c,2)+R(-18,-24,36,3,lt(c,.2),1)+R(-6,-14,8,14,dk(c,.3),4)+R(6,-18,6,6,dk(c,.25),1)+R(-14,-18,5,5,dk(c,.25),1));
const pine=(x,y,s,c='#3E8A6A')=>T(x,y,s,R(-1.4,-6,2.8,6,'#7A5A3A')+P('M0 -34 L10 -16 H5 L12 -6 H-12 L-5 -16 H-10Z',c)+P('M0 -34 L-10 -16 H-5 L-12 -6 H-4Z',dk(c,.08),' opacity=".6"'));
const sailFar=(x,y,s,c='#FFFFFF')=>`<g${A('a31xswim',-x%5,14)}>${T(x,y,s,P('M-8 0 H8 L6 3 H-6Z','#C8834A')+P('M0 0 V-12 L7 -1Z',c)+P('M-1 -10 L-6 -1 H-1Z',lt(c,.1)))}</g>`;
const islandFar=(x,y,s,lh)=>T(x,y,s,E(0,0,40,6,'#8ED27A',' opacity=".85"')+C(-10,-3,8,'#6CB860')+C(6,-4,10,'#5DAA5A')+(lh?R(22,-26,6,22,'#FFFFFF',1)+R(22,-20,6,4,'#E8503A')+R(22,-12,6,4,'#E8503A')+P('M21 -26 H29 L25 -31Z','#E8503A')+`<g${A('rd4tw',0,2)}>${C(25,-28,4,'#FFE08A',' opacity=".6"')}</g>`:''));
const dolphin=(x,y,s)=>`<g${A('rd4bob',-1,4)}>${T(x,y,s,P('M-14 4 Q-10 -12 6 -12 Q14 -12 16 -6 Q10 -8 6 -6 Q0 -2 -4 6Z','#7EA8D8')+P('M-2 -11 L2 -18 L5 -11Z','#6A98C8')+P('M-14 4 L-20 2 L-18 8Z','#6A98C8')+C(10,-9,.9,'#2A1E36')+P('M-6 -4 Q2 -6 8 -6 Q4 -2 -4 0Z','#E8F2FF',' opacity=".7"'))+[[-16,10],[-10,12],[-20,12]].map(([a,b])=>C(x+a*s,y+b*s,2*s,'#FFFFFF',' opacity=".8"')).join('')}</g>`;
const starfish=(x,y,s,c='#FF9A6A')=>T(x,y,s,P(starP(0,0,6,2.6,5),c)+C(0,0,1.2,'#FFFFFF',' opacity=".6"'));
const shell=(x,y,s,c='#FFD8C8')=>T(x,y,s,P('M-5 0 Q-6 -6 0 -7 Q6 -6 5 0Z',c)+SL('M0 -6 V0 M-3 -5 L-2 0 M3 -5 L2 0',dk(c,.15),.8));
const hedge=(x,y,s,c='#4E9A50')=>T(x,y,s,shd(0,1,9,1.6)+E(0,-6,8,7,c)+hi(-3,-9,2.4,1.4,.3));
const cypress=(x,y,s)=>T(x,y,s,shd(0,1,6,1.4)+P('M0 -36 Q8 -20 6 -4 Q0 0 -6 -4 Q-8 -20 0 -36Z','#3E8A50')+P('M0 -36 Q-4 -20 -2 -4 Q-6 -2 -6 -4 Q-8 -20 0 -36Z','#2E7A44',' opacity=".6"'));
const jet=(x,y,s)=>`<g${A('rd4tw',-x%3,1.6)}>${SL(`M${n(x)} ${n(y)} Q${n(x-4*s)} ${n(y-16*s)} ${n(x-8*s)} ${n(y-4*s)} M${n(x)} ${n(y)} Q${n(x+4*s)} ${n(y-16*s)} ${n(x+8*s)} ${n(y-4*s)}`,'#DFF6FF',2*s)}</g>`;
const peacockS=(x,y,s)=>T(x,y,s,P('M0 -6 Q-16 -26 -2 -30 Q0 -20 0 -6Z M0 -6 Q16 -26 2 -30 Q0 -20 0 -6Z','#4FC4AE',' opacity=".85"')+[[-8,-22],[0,-27],[8,-22],[-11,-14],[11,-14]].map(([a,b])=>C(a,b,1.8,'#2E6AB8')).join('')+E(0,-4,4,6,'#2E6AB8')+C(1,-11,2.6,'#2E6AB8')+SL('M-1 0 v3 M1 0 v3','#C8A060',1));
const smallEle=(x,y,s,dl=0)=>`<g${A('a31xwk',-dl,30)}>${T(x,y,s,shd(0,2,14,2)+[-8,-3,4,8].map(a=>R(a-1.6,-5,3.2,7,'#A8B0CE',1.4)).join('')+E(0,-9,12,8,'#B9C0DA')+C(12,-11,6,'#B9C0DA')+E(9,-12,3,4,'#F4C4D4')+SL('M17 -10 Q20 -4 18 0','#B9C0DA',2.6)+C(14,-12,.8,'#2A1E36')+R(-6,-17,12,4,'#FF9A6A',2))}</g>`;
const tentShadow=(x,y,s)=>E(x,y,46*s,6*s,'#7A5A3A',' opacity=".14"');
const rug=(x,y,s,c1,c2)=>`<g${A('a31xfl',-x%3,4)}>${T(x,y,s,R(-10,0,20,26,c1,1)+R(-8,3,16,20,'none',0,` stroke="${c2}" stroke-width="1.4"`)+P('M0 6 L5 13 L0 20 L-5 13Z',c2)+SL('M-9 26 v3 M-5 26 v3 M-1 26 v3 M3 26 v3 M7 26 v3',c2,1))}</g>`;
const pot=(x,y,s,c)=>T(x,y,s,shd(0,0,7,1.4)+P('M-6 0 Q-9 -6 -5 -11 H5 Q9 -6 6 0Z',c)+R(-4,-13,8,3,dk(c,.15),1)+SL('M-5 -6 H5','#FFFFFF',1,' opacity=".5"'));
const cloudsNear=(x,y,s)=>[[-60,10,.5],[50,16,.45],[-20,26,.6],[30,0,.35]].map(([a,b,k],i)=>`<g${A('rd4dr',-i*2,18)}>${cloud(x+a*s,y+b*s,s*k,'#FFFFFF',.92)}</g>`).join('');
const sparks=(x,y,s,k=6)=>`<g${A('rd4tw',0,2.4)}>${Array.from({length:k},(_,i)=>P(star5(x+Math.cos(i*1.3)*40*s,y+Math.sin(i*1.7)*26*s,(2+i%3)*s),'#FFF2A8')).join('')}</g>`;
const footprints=(x,y,s)=>T(x,y,s,[0,1,2,3,4].map(i=>E(i*14,(i%2)*6,3,2,'#D8B070',' opacity=".45"')).join(''));

// ---- 10 張場景重畫 ----
/* ---- c0_frhelp：圓潤全身角色小幫手（照 B30 e_friends，class 改 a31x） ---- */
// 手的位置：[左手, 右手]；肩膀 [38,60] [62,60]
const HANDS={stand:[[33,77],[67,77]],talk:[[33,77],[70,68]],happy:[[29,70],[71,70]],wave:[[33,77],[77,42]],namaste:[[48,63],[52,63]]};
const arm=(sx,sy,hx,hy,c,c2,w=7.6,cls='',org='')=>{const [g,dg]=shareId('am'+c+c2,'am');const inner=window.A5&&A5.on()?A5.k.arm(sx,sy,hx,hy,c,c2,w):(dg?`<defs>${lg(g,[[0,c],[1,c2]])}</defs>`:'')+SL(`M${n(sx)} ${n(sy)} Q${n((sx+hx)/2+(hx>50?3:-3))} ${n((sy+hy)/2+2)} ${n(hx)} ${n(hy)}`,`url(#${g})`,w)+C(hx,hy,w*.62,c)+hi(hx-1.2,hy-1.4,1.4,1,.45);
 return cls?`<g class="${cls}" style="transform-box:fill-box;transform-origin:${org}">${inner}</g>`:inner};
const arms=(pose,c,c2,o={})=>{const [L,Rr]=HANDS[pose]||HANDS.stand;const sl=o.sl||[38,60],sr=o.sr||[62,60];
 if(pose==='namaste')return arm(sl[0],sl[1],47.4,64,c,c2,o.w)+arm(sr[0],sr[1],52.6,64,c,c2,o.w)+P('M46 66 Q47 56 50 54 Q53 56 54 66 Q50 68 46 66Z',c)+SL('M50 55 V66',c2,.8,' opacity=".6"')+hi(48,58,1,3,.45);
 return arm(sl[0],sl[1],L[0],L[1],c,c2,o.w)+(pose==='wave'?arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w,'a31xarm a31xwv','0% 100%')+`<g opacity=".75">${SL(`M${Rr[0]+6} ${Rr[1]-7} q4 5 2 11 M${Rr[0]+10} ${Rr[1]-10} q5 7 2 15`,'#FFC24D',1.6)}</g>`:arm(sr[0],sr[1],Rr[0],Rr[1],c,c2,o.w))};
const face=(pose,x1,x2,y,r,my,o={})=>{let s='';
 if(pose==='happy')s+=happyEyes(x1,x2,y,r*1.05,o.ec||'#2A1E36');else s+=`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(x1,y,r,r*1.2,o.ec)}${eye(x2,y,r,r*1.2,o.ec)}</g>`;
 s+=cheek(x1-r*1.2,y+r*2.1,r*.95)+cheek(x2+r*1.2,y+r*2.1,r*.95);
 if(o.noMouth)return s;
 s+=pose==='talk'?openM((x1+x2)/2,my,3.2,3.4):(pose==='happy'||pose==='wave'?openM((x1+x2)/2,my,3,2.6):smile((x1+x2)/2,my,3.4,2.6));return s};
const body=(c,c2,belly,o={})=>{if(window.A5&&A5.on())return A5.k.body(c,c2,belly,o,'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z');const g=uid('bd');const bx=o.bx||0;return `<defs>${rg(g,[[0,lt(c,.3)],[.55,c],[1,c2]],.38,.3,.8)}</defs>`+
 P(o.d||'M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z',`url(#${g})`)+(belly?E(50+bx,73,o.bw||10.5,o.bh||11.5,belly)+hi(47+bx,68,3.6,4.4,.3):'')};
const feet=(c,o={})=>{const y=o.y||92;if(window.A5&&A5.on())return A5.k.foot(42,y,o.rx||6.6,o.ry||3.4,c)+A5.k.foot(58,y,o.rx||6.6,o.ry||3.4,c);return E(42,y,o.rx||6.6,o.ry||3.4,c)+E(58,y,o.rx||6.6,o.ry||3.4,c)+hi(40,y-1,2.2,.9,.35)+hi(56,y-1,2.2,.9,.35)};
const headG=(inner,o={})=>`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 92%">${inner}</g>`;
const headBall=(cx,cy,r,c,c2,o5)=>{if(window.A5&&A5.on())return A5.k.ball(cx,cy,r,c,c2,o5);const g=uid('hd');return `<defs>${rg(g,[[0,lt(c,.35)],[.6,c],[1,c2]],.38,.32,.78)}</defs>`+C(cx,cy,r,`url(#${g})`)};

/* ---- c_friends：第十一季五位角色（圓潤全身，不是 fullBody；部位分開會動）。100×100，腳底 y≈94、影子 y≈96 ---- */
const FR_NAME={owl_teacher:'貓頭鷹老師博博',alpaca61:'小羊駝姊姊蹦蹦',raccoon62:'小浣熊收收',zebra63:'小斑馬條條',fox64:'小狐狸毛毛'};
// 學校版（第 91～100 章用；3.1 不列出）：alpaca61_school 小黃旗書包、raccoon62_school 筆盒、zebra63_school 沙包、fox64_school 廚師帽口罩
const FR_ALIAS={owl65:'owl_teacher',bobo:'owl_teacher',owl61:'owl_teacher',deer61:'alpaca61',redpanda64:'fox64'};
const POSES=['stand','wave','happy','talk'];
// 小書（老師抱的；封面一顆星）
const bookS=(x,y,rot=0,c='#7EC6F0')=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${R(-11,-8,22,16,dk(c,.18),2.6)+R(-10,-9,21,15.4,c,2.4)+R(8.6,-8,2.6,14,'#FFFFFF',.8)+R(-10,-9,3,15.4,dk(c,.1),1.4)+P(star5(1.6,-1.6,4),'#FFE08A')+hi(-4,-6,3,1,.5)}</g>`;
// 空白圖卡（phonics 用；A31 可以在上面再疊字或圖）
const cardS=(x,y)=>`<g transform="translate(${n(x)} ${n(y)})">${R(-12,-15,24,30,'#E8DCC8',3.4)+R(-11,-16,22,30,'#FFFFFF',3)+R(-8,-12,16,14,'#EAF6FF',2)+P(star5(0,-5,4.4),'#FFD24D')+R(-7,6,14,2.4,'#D8D0E8',1.2)+R(-5,10,10,2,'#E8E0F2',1)}</g>`;
// 鉛筆盒（收收抱的）
const pcase=(x,y,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${R(-6,-13,3,9,'#FFCB4D',1)+P('M-6 -13 L-4.5 -17 L-3 -13Z','#F2D8B0')+R(-1,-15,3,10,'#FF8FB8',1)+P('M-1 -15 L.5 -19 L2 -15Z','#F2D8B0')+R(4,-12,3,8,'#8ED27A',1)+P('M4 -12 L5.5 -15.6 L7 -12Z','#F2D8B0')+
 R(-13,-6,26,12,'#7EC6F0',4)+R(-13,-6,26,4,'#A8DCF8',3)+SL('M-11 -2 H11','#5AAEE0',1)+C(9,-2,1.4,'#FFE08A')+P(star5(-6,2,2.4),'#FFFFFF')+hi(-8,-4,3,1,.5)}</g>`;
// 沙包（條條拿的：兩色布拼起來、十字縫線）
const beanbag=(x,y,rot=0,c1='#FF8FB8',c2='#FFCB4D')=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot})">${P('M-6 -5 Q0 -7 6 -5 Q7 0 6 5 Q0 7 -6 5 Q-7 0 -6 -5Z',c1)+P('M0 -6.4 Q6 -5.6 6 -5 Q7 0 6 5 Q3 6.2 0 6.4Z',c2)+SL('M0 -5 V5 M-5 0 H5','#FFFFFF',.8,' stroke-dasharray="1.4 1.2" opacity=".85"')+hi(-3,-3,1.6,.9,.5)}</g>`;
// 路隊小黃旗（掛在脖子上）
const flagNeck=(x,y)=>SL(`M${n(x-8)} ${n(y-8)} Q${n(x-4)} ${n(y)} ${n(x)} ${n(y+2)} Q${n(x+4)} ${n(y)} ${n(x+8)} ${n(y-8)}`,'#5AAEE0',1.2)+
 `<g class="a31xfl" style="animation-duration:2.6s">${SL(`M${n(x)} ${n(y+1)} V${n(y+12)}`,'#B8885A',1.2)+P(`M${n(x+.6)} ${n(y+2)} L${n(x+11)} ${n(y+5.4)} L${n(x+.6)} ${n(y+9)}Z`,'#FFD84A')+P(star5(x+4.4,y+5.4,1.8),'#FFFFFF')}</g>`;
const FR={
 // 貓頭鷹老師博博：灰棕色圓胖、小領結、抱一本書，眼睛圓圓溫柔（沒有眼鏡）
 owl_teacher:(pose='stand')=>{const c='#A3958A',c2='#7A6C62',fd='#F2E8DA';let s=shd(50,96,23,3.4);
  s+=E(41,93,6,2.8,'#F2B24A')+E(59,93,6,2.8,'#F2B24A')+SL('M37 93.6 l-1.6 1.8 M41 94.4 v1.8 M45 93.6 l1.6 1.8 M55 93.6 l-1.6 1.8 M59 94.4 v1.8 M63 93.6 l1.6 1.8','#E0962E',1.3);
  s+=body(c,c2,'#EDE2D2',{d:'M33 54 Q25 72 31 86 Q50 97 69 86 Q75 72 67 54 Q50 47 33 54Z',bw:13.5,bh:14.5});
  for(let i=0;i<3;i++)for(let j=0;j<3-(i%2);j++)s+=SL(`M${43+j*7+(i%2)*3.5-3} ${68+i*5} q3 3 6 0`,'#CBB9A4',1.1);
  // 小領結
  s+=P('M50 56 L42 52 Q40 56 42 60Z','#E85A7A')+P('M50 56 L58 52 Q60 56 58 60Z','#E85A7A')+C(50,56,2.4,'#FF8AA4')+hi(43.6,54.4,1.4,.8,.5);
  const wingD=(side,k)=>{const sx=side<0?33:67;
   if(k==='hold')return P(`M${sx} 57 Q${sx+side*9} 66 ${sx-side*4} 78 Q${50-side*1} 78 ${50+side*3} 74 Q${sx-side*8} 70 ${sx-side*2} 60Z`,c2);
   if(k==='up')return P(`M${sx} 60 Q${sx+14} 46 ${sx+10} 33 Q${sx+4} 44 ${sx-4} 62Z`,c2);
   if(k==='out')return P(`M${sx} 57 Q${sx+side*14} 62 ${sx+side*12} 74 Q${sx+side*4} 72 ${sx-side*2} 64Z`,c2);
   return P(`M${sx} 56 Q${sx+side*10} 66 ${sx+side*4} 80 Q${sx-side*2} 74 ${sx-side*3} 62Z`,c2)};
  const fe=(side)=>SL(`M${side<0?36:64} 64 q${side*3} 4 ${side*2} 8 M${side<0?37:63} 69 q${side*3} 3 ${side*1.4} 7`,'#8E8076',1,' opacity=".6"');
  if(pose==='wave'){s+=bookS(38,74,-12)+wingD(-1,'hold')+fe(-1)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${wingD(1,'up')}</g>`+`<g opacity=".75">${SL('M82 38 q4 5 2 11 M86 35 q5 7 2 15','#FFC24D',1.6)}</g>`}
  else if(pose==='happy'){s+=bookS(36,78,-24)+wingD(-1,'hold')+wingD(1,'out')+fe(-1)+fe(1)}
  else if(pose==='card'){s+=wingD(-1,'norm')+fe(-1)+cardS(78,46)+P('M67 58 Q76 56 78 52 Q80 58 72 64Z',c2)}
  else if(pose==='conduct'){s+=bookS(36,80,-30,'#B8A4F4')+wingD(-1,'out')+fe(-1)+`<g class="a31xcond" style="transform-box:view-box;transform-origin:66px 60px">${wingD(1,'up')+SL('M78 36 L94 18','#FFFFFF',1.8)+SL('M78 36 L81.6 32','#C8925A',3)+C(94.4,17.6,1,'#FFE08A')}</g>`+`<g class="a31xst">${P('M88 44 v-7 l5 -1.6 v6','none',' stroke="#B8A4F4" stroke-width="1.4"')+C(87,44,1.6,'#B8A4F4')+C(92,42.4,1.6,'#B8A4F4')}</g>`}
  else{s+=bookS(50,73,0)+wingD(-1,'hold')+wingD(1,'hold')+fe(-1)+fe(1)}
  let h=E(33,20,6,3,c2,' transform="rotate(-35 33 20)"')+E(67,20,6,3,c2,' transform="rotate(35 67 20)"')+E(33.6,19.6,3.4,1.4,'#C8BAAE',' transform="rotate(-35 33.6 19.6)"')+E(66.4,19.6,3.4,1.4,'#C8BAAE',' transform="rotate(35 66.4 19.6)"');
  h+=headBall(50,35,21,c,c2)+P('M32 36 Q32 22 50 24 Q68 22 68 36 Q67 48 50 50 Q33 48 32 36Z',fd)+P('M50 24 Q47 30 50 34 Q53 30 50 24Z',c,' opacity=".55"')+hi(40,20,6,2.4,.4,-15);
  h+=SL('M47 15 Q50 11 53 15','#8E8076',1.4)+SL('M50 14 V10','#8E8076',1.4);
  h+=pose==='happy'?happyEyes(42,58,35,3.2,'#3A2A2A'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,35,3.6,4.2,'#3A2A2A')}${eye(58,35,3.6,4.2,'#3A2A2A')}</g>`;
  h+=SL('M37.6 29.6 Q42 27.4 46 29.4 M54 29.4 Q58 27.4 62.4 29.6','#B8A898',1.2,' opacity=".8"');
  h+=cheek(37,42,3.2,.6)+cheek(63,42,3.2,.6);
  h+=pose==='talk'||pose==='card'||pose==='conduct'?P('M46.6 41 L50 48 L53.4 41Z','#FFA03A')+E(50,44,1.4,1.4,'#B8502E'):P('M46.6 41 Q50 47 53.4 41Z','#FFA03A')+hi(48.6,42,1,.6,.6);
  return s+headG(h)},
 // 小羊駝姊姊蹦蹦：奶油色捲捲毛、長脖子、二年級學姊，背小書包，脖子掛路隊的小黃旗
 alpaca61_school:(pose='stand')=>{const c='#FFE8CC',c2='#DDBA8E',fc='#F4DCBE';let s=shd(50,96,20,3.2);
  s+=R(32,56,36,26,'#FF8FB8',10)+R(34,56,32,7,'#FFB4CC',6)+hi(36,60,3,1.6,.4);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 50%">${C(68,80,3.6,c)+C(70,77,2.6,c)}</g>`;
  s+=R(39.5,80,8,12,c2,4)+R(52.5,80,8,12,c2,4)+E(43.4,92.4,5,2.6,'#8A6A5A')+E(56.6,92.4,5,2.6,'#8A6A5A')+hi(41.6,91.6,1.6,.7,.35)+hi(54.8,91.6,1.6,.7,.35);
  s+=body(c,c2,'',{d:'M37 60 Q29 73 34 85 Q50 92 66 85 Q71 73 63 60 Q50 55 37 60Z'});
  // 捲捲毛（身體邊緣一圈小圓）
  s+=[[35,64],[32,71],[33,78],[37,84],[65,64],[68,71],[67,78],[63,84],[44,60],[56,60]].map(([x,y],i)=>C(x,y,3.4,i%2?c:'#FFF8EC')).join('')+[[44,70],[52,74],[47,80],[56,68]].map(([x,y])=>SL(`M${x-2} ${y} q2 -2.4 4 0`,c2,1,' opacity=".7"')).join('');
  s+=SL('M38.6 61 Q40 68 38 77 M61.4 61 Q60 68 62 77','#E2607A',2.6);
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7,sl:[39,62],sr:[61,62]});
  // 長脖子（毛茸茸）＋路隊小黃旗
  let h=R(43.4,30,13.2,30,`url(#${(()=>{const g=uid('nk');s+=`<defs>${lg(g,[[0,c],[1,c2]],1,0)}</defs>`;return g})()})`,6.6)+[34,40,46,52].map((y,i)=>C(i%2?44:56,y,2.4,'#FFF8EC')).join('');
  h+=flagNeck(50,52);
  // 頭：香蕉形長耳朵、頭頂一撮捲毛
  h+=E(37,12,3.6,8,c2,' transform="rotate(-16 37 12)"')+E(37.4,12.6,1.8,5.4,'#FFC8D4',' transform="rotate(-16 37.4 12.6)"')+E(63,12,3.6,8,c2,' transform="rotate(16 63 12)"')+E(62.6,12.6,1.8,5.4,'#FFC8D4',' transform="rotate(16 62.6 12.6)"');
  h+=headBall(50,26,15.6,c,c2)+E(50,32.6,9.6,6.6,fc)+hi(43,18,4.4,2,.5,-20);
  h+=[[40,14],[45,11],[50,10],[55,11],[60,14],[43,16.6],[50,15],[57,16.6]].map(([x,y],i)=>C(x,y,3.4,i%2?'#FFF8EC':c)).join('');
  h+=pose==='happy'?happyEyes(44,56,25,2.5):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,25,2.6,3.2)}${eye(56,25,2.6,3.2)}</g>`;
  h+=SL('M40.6 22 l-2 -1.4 M41.4 21 l-1 -2 M59.4 22 l2 -1.4 M58.6 21 l1 -2','#3A2A36',1);
  h+=cheek(40,30,2.6,.6)+cheek(60,30,2.6,.6)+P('M48 30.6 Q50 29.6 52 30.6 Q51 32.4 50 32.4 Q49 32.4 48 30.6Z','#8A5A4A')+SL('M50 32.4 V33.6','#8A5A4A',.9);
  h+=pose==='talk'?openM(50,35,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,34.8,2.2,2):SL('M47.6 34.4 Q48.8 35.8 50 34.4 Q51.2 35.8 52.4 34.4','#8A5A4A',1.1);
  h+=P('M57 11 l3 -2 l1.4 3.4z','#FF8FB8')+C(58.6,11.4,1.2,'#FFE08A');
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 // 小浣熊收收：黑眼罩花紋、抱著筆盒、很愛整齊
 raccoon62_school:(pose='stand')=>{const c='#A4A8B6',c2='#7C8092',mk='#5A5468';let s=shd(50,96,23,3.4);
  let tl=P('M60 84 Q78 86 84 74 Q88 64 82 58 Q76 60 76 68 Q74 78 60 80Z',c);[[83,62],[81,69],[77,76]].forEach(([a,b],i)=>tl+=E(a,b,4.6,2.2,mk,` transform="rotate(${30+i*22} ${a} ${b})"`));
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl+P('M82 58 Q85 57 86 60 Q84 59 82 58Z','#EEF0F4')}</g>`;
  s+=R(38,79,10,13,c2,4.6)+R(52,79,10,13,c2,4.6)+E(43,92.6,6,3,mk)+E(57,92.6,6,3,mk)+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,'#EEF0F4');
  if(pose==='wave')s+=arm(38,60,34,76,c,c2,7.2)+pcase(33,82,-16)+C(34,77,4.4,c2);
  const hA=(a,b)=>C(a,b,4.4,c2);
  if(pose==='stand'||pose==='talk'||pose==='happy'){s+=pcase(50,72,0)+arm(38,60,40,71,c,c2,7.2)+arm(62,60,60,71,c,c2,7.2)+hA(40,72)+hA(60,72)}
    else if(pose==='wave'){s+=`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.2)}</g>`}
  let h=C(33,21,6,c)+C(33,21,3.4,mk)+C(67,21,6,c)+C(67,21,3.4,mk)+C(32,19.6,1.4,'#FFFFFF',' opacity=".5"');
  h+=headBall(50,36,19,c,c2)+hi(42,24,5,2.4,.45,-20);
  h+=P('M33 36 Q34 28 42 29 Q47 30 50 34 Q53 30 58 29 Q66 28 67 36 Q66 42 58 41 Q53 40 50 38 Q47 40 42 41 Q34 42 33 36Z',mk);
  h+=E(41,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(-8 41 27.4)"')+E(59,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(8 59 27.4)"');
  h+=E(50,46,8.6,6.4,'#EEF0F4')+P('M50 30 Q48 34 50 38 Q52 34 50 30Z','#EEF0F4',' opacity=".7"');
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.8,'#FFFFFF'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.8,3.3,'#1E1826')}${eye(57.6,35,2.8,3.3,'#1E1826')}</g>`;
  h+=cheek(37,44,2.8,.6)+cheek(63,44,2.8,.6)+E(50,42.6,2.8,2,'#3A3040')+hi(49.2,42,1,.5,.6);
  h+=pose==='talk'?openM(50,47.6,2.6,2.6):pose==='happy'||pose==='wave'?openM(50,47.4,2.4,2.2):smile(50,47.6,2.6,2,'#3A3040');
  return s+headG(h)},
 // 小斑馬條條：短鬃毛翹翹的，手上拿一個小沙包
 zebra63_school:(pose='stand')=>{const c='#FFFFFF',c2='#DCD8E4',st='#4A4050';let s=shd(50,96,20,3.2);const cb=uid('zb'),ch=uid('zh');
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q8 3 9 10','#FFFFFF',2.2)+P('M71 88 q4 1 3 6 q-4 -1 -5 -4z',st)}</g>`;
  const leg=(x)=>R(x,79,9,13,c,4.2)+SL(`M${x+1} 83 h7 M${x+1} 87 h7`,st,1.6)+E(x+4.5,92.6,5,2.6,st);
  s+=leg(39)+leg(52.5);
  const bd='M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z';
  s+=`<defs><clipPath id="${cb}"><path d="${bd}"/></clipPath></defs>`+body(c,c2,'',{d:bd});
  s+=`<g clip-path="url(#${cb})">${[0,1,2,3].map(i=>SL(`M${28+i*0} ${60+i*7} Q38 ${62+i*7} 42 ${58+i*7}`,st,2.4)+SL(`M72 ${60+i*7} Q62 ${62+i*7} 58 ${58+i*7}`,st,2.4)).join('')}</g>`+E(50,74,9,10,'#F6F4FA');
  const bagHand=(x,y,r)=>beanbag(x,y,r);
  if(pose==='stand'||pose==='talk'){s+=arms('stand',c,c2,{w:7.4})+bagHand(68,77,-12)}
  else if(pose==='wave'){s+=arms('wave',c,c2,{w:7.4})+bagHand(33,79,10)}
  else{s+=arms('happy',c,c2,{w:7.4})+`<g class="rd4bob">${bagHand(72,58,18)}</g>`}
  s+=SL('M36.6 76 h4 M59.4 76 h4','#4A4050',1.4,' opacity=".5"');
  let h=P('M32 28 L28 12 Q34 14 40 22Z',c)+P('M33 25 L30.6 15 Q34 17 37.6 22Z','#FFC8D4')+P('M68 28 L72 12 Q66 14 60 22Z',c)+P('M67 25 L69.4 15 Q66 17 62.4 22Z','#FFC8D4')+P('M28 12 l3 1.6 l-1.6 2.6z M72 12 l-3 1.6 l1.6 2.6z',st);
  // 鬃毛（翹翹的，深淺相間）
  const mane=[[42,18,-18],[46,15.4,-8],[50,14.6,0],[54,15.4,8],[58,18,18]].map(([x,y,r],i)=>`<path d="M${x-3} ${y+4} Q${x-1} ${y-6} ${x+2} ${y-7} Q${x+1} ${y-2} ${x+3} ${y+4}Z" fill="${i%2?st:'#6A6070'}" transform="rotate(${r} ${x} ${y})"/>`).join('');
  h+=`<g class="a31xtk" style="transform-box:fill-box;transform-origin:50% 100%">${mane}</g>`;
  h+=`<defs><clipPath id="${ch}"><circle cx="50" cy="36" r="17.4"/></clipPath></defs>`+headBall(50,36,17.6,c,c2);
  h+=`<g clip-path="url(#${ch})">${SL('M38 22 Q44 26 46 22 M54 22 Q56 26 62 22 M34 28 Q40 30 42 27 M58 27 Q60 30 66 28 M33 36 Q36 36 37 33 M63 33 Q64 36 67 36',st,1.8)}</g>`;
  h+=hi(43,27,4.6,2,.4,-20)+E(50,45.4,10.4,7.4,'#C8C0D0')+E(50,43.4,8,3.4,'#D8D2DE',' opacity=".7"')+E(46.4,46.6,1.3,1,'#6A6070')+E(53.6,46.6,1.3,1,'#6A6070');
  h+=pose==='happy'?happyEyes(42.6,57.4,35,2.7):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,35,2.6,3.2)}${eye(57.4,35,2.6,3.2)}</g>`;
  h+=cheek(37.6,40.4,2.6,.6)+cheek(62.4,40.4,2.6,.6);
  h+=pose==='talk'?openM(50,50,2.6,2.4):pose==='happy'||pose==='wave'?openM(50,49.8,2.4,2):smile(50,50,2.6,1.8,'#5A4A5A');
  return s+headG(h)},
 // 小狐狸毛毛：橘色小狐狸、白肚子，戴白色廚師小帽、口罩掛在下巴，蓬蓬大尾巴
 fox64_school:(pose='stand')=>{const c='#F49A50',c2='#D8722E',wt='#FFF8F0',sk='#6A4A3A';let s=shd(50,96,24,3.4);
  let tl=P('M60 84 Q78 92 88 78 Q96 64 88 52 Q82 46 76 52 Q82 60 79 70 Q74 80 60 79Z',c)+P('M84 50 Q90 50 92 58 Q88 56 84 58 Q80 54 84 50Z',wt)+P('M76 52 Q82 47 88 52 Q90 56 92 58 Q86 54 80 57Z',wt)+SL('M80 62 Q84 70 78 78','#FFB878',1.6,' opacity=".7"')+hi(82,64,1.6,4,.3);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl}</g>`;
  s+=R(38,79,10,13,sk,4.6)+R(52,79,10,13,sk,4.6)+E(43,92.6,6,3,'#4A3028')+E(57,92.6,6,3,'#4A3028')+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,wt,{bw:10,bh:11});
  // 小圍裙（白色，抬餐小幫手）
  s+=P('M42 64 H58 Q60 76 56 84 H44 Q40 76 42 64Z','#FFFFFF',' opacity=".95"')+SL('M42 64 Q50 60 58 64','#E8E0EA',1)+R(46,72,8,5,'#F2EEF6',1.6)+SL('M38 60 L42 64 M62 60 L58 64','#FFFFFF',1.2);
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7});
  if(pose!=='wave')s+=C(HANDS[pose==='talk'?'talk':pose][0][0],HANDS[pose==='talk'?'talk':pose][0][1],3.4,sk)+C(HANDS[pose==='talk'?'talk':pose][1][0],HANDS[pose==='talk'?'talk':pose][1][1],3.4,sk);
  let h=P('M31 32 L28 10 L44 22Z',c)+P('M32.6 28 L31 14 L41 22Z',wt)+P('M28 10 L31.6 13 L29.4 16Z',sk)+P('M69 32 L72 10 L56 22Z',c)+P('M67.4 28 L69 14 L59 22Z',wt)+P('M72 10 L68.4 13 L70.6 16Z',sk);
  h+=headBall(50,37,19,c,c2)+P('M31 40 Q36 50 46 50 Q48 49 50 46 Q52 49 54 50 Q64 50 69 40 Q66 54 54 56 Q50 56.4 46 56 Q34 54 31 40Z',wt)+hi(42,26,5,2.4,.45,-20);
  h+=pose==='happy'?happyEyes(42,58,37,2.8):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,37,2.8,3.3)}${eye(58,37,2.8,3.3)}</g>`;
  h+=cheek(36.6,44.6,2.6,.55)+cheek(63.4,44.6,2.6,.55)+E(50,45.4,2.8,2,'#3A2A2A')+hi(49.2,44.8,1,.5,.6);
  h+=pose==='talk'?openM(50,49.4,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,49.2,2.2,2):smile(50,49.4,2.4,1.8,'#5A2A2A');
  // 口罩掛在下巴（白色、有摺線、耳朵的繩子）
  h+=SL('M40.6 53.6 Q34 46 33.6 36 M59.4 53.6 Q66 46 66.4 36','#E4E8F0',.9);
  h+=P('M40.6 52 Q50 54 59.4 52 L58.6 58.4 Q50 60.6 41.4 58.4Z','#FFFFFF')+SL('M41.4 54.4 Q50 56.4 58.6 54.4 M41.6 56.6 Q50 58.6 58.4 56.6','#DCE4F0',.8);
  // 白色廚師小帽
  const gh=uid('ch');h+=`<defs>${lg(gh,[[0,'#FFFFFF'],[1,'#E8E6F2']])}</defs>`+C(42,15,6.4,`url(#${gh})`)+C(50,12,7.4,`url(#${gh})`)+C(58,15,6.4,`url(#${gh})`)+R(40,16,20,7.6,'#FFFFFF',2)+SL('M40 21.4 H60','#E8E6F2',1.2)+hi(46,10,2.4,1.2,.7);
  return s+headG(h)}
};

/* ---- c2_fest：藝術節版的四位（換道具；學校版留在 *_school） ---- */
// 小鼓（側掛）、鼓棒
const drumSide=(x,y,s=1,c='#E8504A')=>T(x,y,s,R(-9,-1,18,12,c,1.6)+R(-9,-1,18,3,lt(c,.25),1)+E(0,11,9,2.6,dk(c,.15))+E(0,-1,9,3,'#FFF8EC')+E(0,-1,7,2,'#F2E6D2')+
 [-6,-2,2,6].map((a,i)=>SL(`M${a} 1 L${a+2} 9`,'#FFE08A',1)).join('')+C(-7,5,.9,'#FFE08A')+C(7,5,.9,'#FFE08A')+hi(-6,3,1.2,3,.4));
const stick=(x1,y1,x2,y2)=>SL(`M${x1} ${y1} L${x2} ${y2}`,'#E8C090',1.6)+C(x2,y2,1.6,'#FFF2DE');
// 沙鈴（手柄＋圓球，球上有鋸齒花紋）
const maraca=(hx,hy,bx,by,c)=>SL(`M${hx} ${hy} L${bx} ${by}`,'#C8925A',2.2)+C(bx,by,5.4,c)+SL(`M${bx-5} ${by} l2 -2 l2 2 l2 -2 l2 2 l2 -2`,'#FFFFFF',1)+hi(bx-2,by-2.4,1.6,1,.6)+C(bx,by+5.6,1.4,dk(c,.2));
// 調色盤、畫筆
const palette=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M-11 -2 Q-12 -9 -3 -10 Q8 -11 11 -4 Q13 3 6 6 Q2 7 2 3 Q1 0 -3 2 Q-11 6 -11 -2Z','#E8C090')+C(-1,2.4,1.8,'#C8985A')+
 [[-7,-4,'#FF6A5A'],[-2,-7,'#FFCB4D'],[4,-7,'#5AB4F0'],[8,-2,'#6CC46A'],[-7,1,'#FFFFFF']].map(([a,b,c])=>C(a,b,2,c)).join('')+hi(-6,-7,2,.8,.4)}</g>`;
const brushB=(x1,y1,x2,y2,c='#5AB4F0')=>SL(`M${x1} ${y1} L${x2} ${y2}`,'#E85A7A',2)+SL(`M${x2} ${y2} l${(x2-x1)*.12} ${(y2-y1)*.12}`,'#D8D0E0',2.2)+C(x2+(x2-x1)*.2,y2+(y2-y1)*.2,1.8,c);
Object.assign(FR,{
 // 小羊駝姊姊蹦蹦（藝術節）：顏色深一點、側揹小鼓（鼓帶斜過胸前），手上拿鼓棒
 alpaca61:(pose='stand')=>{const c='#F2D0A4',c2='#C89A64',fc='#EBC89C';let s=shd(50,96,21,3.2);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 50%">${C(68,80,3.6,c)+C(70,77,2.6,c)}</g>`;
  s+=R(39.5,80,8,12,c2,4)+R(52.5,80,8,12,c2,4)+E(43.4,92.4,5,2.6,'#7A5A4A')+E(56.6,92.4,5,2.6,'#7A5A4A')+hi(41.6,91.6,1.6,.7,.35)+hi(54.8,91.6,1.6,.7,.35);
  s+=body(c,c2,'',{d:'M37 60 Q29 73 34 85 Q50 92 66 85 Q71 73 63 60 Q50 55 37 60Z'});
  s+=[[35,64],[32,71],[33,78],[37,84],[65,64],[68,71],[67,78],[63,84],[44,60],[56,60]].map(([x,y],i)=>C(x,y,3.4,i%2?c:lt(c,.35))).join('')+[[44,70],[52,74],[47,80],[56,68]].map(([x,y])=>SL(`M${x-2} ${y} q2 -2.4 4 0`,c2,1.1,' opacity=".8"')).join('');
  s+=SL('M62 61 Q52 70 34 80','#5AAEE0',2.6)+drumSide(30,80,1.15);
  const [L,Rr]=HANDS[pose==='talk'?'talk':pose]||HANDS.stand;
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7,sl:[39,62],sr:[61,62]});
  if(pose==='wave')s+=stick(L[0],L[1],L[0]+8,L[1]-10);
  else if(pose==='happy')s+=`<g class="a31xwv" style="transform-box:view-box;transform-origin:${Rr[0]}px ${Rr[1]}px;animation-duration:.7s">${stick(Rr[0],Rr[1],Rr[0]-4,Rr[1]-14)}</g>`+stick(L[0],L[1],L[0]+4,L[1]-14);
  else s+=stick(Rr[0],Rr[1],Rr[0]+6,Rr[1]-12);
  let h=R(43.4,30,13.2,30,`url(#${(()=>{const g=uid('nk');s+=`<defs>${lg(g,[[0,c],[1,c2]],1,0)}</defs>`;return g})()})`,6.6)+[34,40,46,52].map((y,i)=>C(i%2?44:56,y,2.4,lt(c,.35))).join('');
  h+=E(37,12,3.6,8,c2,' transform="rotate(-16 37 12)"')+E(37.4,12.6,1.8,5.4,'#FFC0CC',' transform="rotate(-16 37.4 12.6)"')+E(63,12,3.6,8,c2,' transform="rotate(16 63 12)"')+E(62.6,12.6,1.8,5.4,'#FFC0CC',' transform="rotate(16 62.6 12.6)"');
  h+=headBall(50,26,15.6,c,c2)+E(50,32.6,9.6,6.6,fc)+hi(43,18,4.4,2,.5,-20);
  h+=[[40,14],[45,11],[50,10],[55,11],[60,14],[43,16.6],[50,15],[57,16.6]].map(([x,y],i)=>C(x,y,3.4,i%2?lt(c,.35):c)).join('');
  h+=pose==='happy'?happyEyes(44,56,25,2.5):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,25,2.6,3.2)}${eye(56,25,2.6,3.2)}</g>`;
  h+=SL('M40.6 22 l-2 -1.4 M41.4 21 l-1 -2 M59.4 22 l2 -1.4 M58.6 21 l1 -2','#3A2A36',1);
  h+=cheek(40,30,2.6,.65)+cheek(60,30,2.6,.65)+P('M48 30.6 Q50 29.6 52 30.6 Q51 32.4 50 32.4 Q49 32.4 48 30.6Z','#7A4A3A')+SL('M50 32.4 V33.6','#7A4A3A',.9);
  h+=pose==='talk'?openM(50,35,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,34.8,2.2,2):SL('M47.6 34.4 Q48.8 35.8 50 34.4 Q51.2 35.8 52.4 34.4','#7A4A3A',1.1);
  h+=P('M57 11 l3 -2 l1.4 3.4z','#FF8FB8')+C(58.6,11.4,1.2,'#FFE08A');
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 // 小浣熊收收（藝術節）：兩手各拿一個沙鈴（會搖）
 raccoon62:(pose='stand')=>{const c='#A4A8B6',c2='#7C8092',mk='#5A5468';let s=shd(50,96,23,3.4);
  let tl=P('M60 84 Q78 86 84 74 Q88 64 82 58 Q76 60 76 68 Q74 78 60 80Z',c);[[83,62],[81,69],[77,76]].forEach(([a,b],i)=>tl+=E(a,b,4.6,2.2,mk,` transform="rotate(${30+i*22} ${a} ${b})"`));
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl+P('M82 58 Q85 57 86 60 Q84 59 82 58Z','#EEF0F4')}</g>`;
  s+=R(38,79,10,13,c2,4.6)+R(52,79,10,13,c2,4.6)+E(43,92.6,6,3,mk)+E(57,92.6,6,3,mk)+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,'#EEF0F4');
  const mc=['#FF8A80','#FFCB4D'];const sh=(x,y,inner)=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:${x}px ${y}px">${inner}</g>`;
  if(pose==='happy'){s+=arm(38,60,30,68,c,c2,7.2)+arm(62,60,70,68,c,c2,7.2)+sh(30,68,maraca(30,68,25,56,mc[0]))+sh(70,68,maraca(70,68,75,56,mc[1]))+C(30,68,4.4,c2)+C(70,68,4.4,c2)+`<g class="a31xst">${SL('M18 52 q-3 3 0 6 M82 52 q3 3 0 6','#FFCB4D',1.4)}</g>`}
  else if(pose==='wave'){s+=arm(38,60,33,77,c,c2,7.2)+sh(33,77,maraca(33,77,28,66,mc[0]))+C(33,77,4.4,c2)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.2)+maraca(77,42,82,31,mc[1])+C(77,42,4.4,c2)}</g>`}
  else{s+=arm(38,60,34,74,c,c2,7.2)+arm(62,60,66,74,c,c2,7.2)+sh(34,74,maraca(34,74,29,62,mc[0]))+sh(66,74,maraca(66,74,71,62,mc[1]))+C(34,74,4.4,c2)+C(66,74,4.4,c2)}
  let h=C(33,21,6,c)+C(33,21,3.4,mk)+C(67,21,6,c)+C(67,21,3.4,mk)+C(32,19.6,1.4,'#FFFFFF',' opacity=".5"');
  h+=headBall(50,36,19,c,c2)+hi(42,24,5,2.4,.45,-20);
  h+=P('M33 36 Q34 28 42 29 Q47 30 50 34 Q53 30 58 29 Q66 28 67 36 Q66 42 58 41 Q53 40 50 38 Q47 40 42 41 Q34 42 33 36Z',mk);
  h+=E(41,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(-8 41 27.4)"')+E(59,27.4,4.6,1.8,'#EEF0F4',' transform="rotate(8 59 27.4)"');
  h+=E(50,46,8.6,6.4,'#EEF0F4')+P('M50 30 Q48 34 50 38 Q52 34 50 30Z','#EEF0F4',' opacity=".7"');
  h+=pose==='happy'?happyEyes(42.4,57.6,35,2.8,'#FFFFFF'):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.4,35,2.8,3.3,'#1E1826')}${eye(57.6,35,2.8,3.3,'#1E1826')}</g>`;
  h+=cheek(37,44,2.8,.6)+cheek(63,44,2.8,.6)+E(50,42.6,2.8,2,'#3A3040')+hi(49.2,42,1,.5,.6);
  h+=pose==='talk'?openM(50,47.6,2.6,2.6):pose==='happy'||pose==='wave'?openM(50,47.4,2.4,2.2):smile(50,47.6,2.6,2,'#3A3040');
  return s+headG(h)},
 // 小斑馬條條（藝術節）：拿畫筆和調色盤
 zebra63:(pose='stand')=>{const c='#FFFFFF',c2='#DCD8E4',st='#4A4050';let s=shd(50,96,20,3.2);const cb=uid('zb'),ch=uid('zh');
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 0%">${SL('M64 80 q8 3 9 10','#FFFFFF',2.2)+P('M71 88 q4 1 3 6 q-4 -1 -5 -4z',st)}</g>`;
  const leg=(x)=>R(x,79,9,13,c,4.2)+SL(`M${x+1} 83 h7 M${x+1} 87 h7`,st,1.6)+E(x+4.5,92.6,5,2.6,st);
  s+=leg(39)+leg(52.5);
  const bd='M36 58 Q28 72 33 84 Q50 92 67 84 Q72 72 64 58 Q50 52 36 58Z';
  s+=`<defs><clipPath id="${cb}"><path d="${bd}"/></clipPath></defs>`+body(c,c2,'',{d:bd});
  s+=`<g clip-path="url(#${cb})">${[0,1,2,3].map(i=>SL(`M${28+i*0} ${60+i*7} Q38 ${62+i*7} 42 ${58+i*7}`,st,2.4)+SL(`M72 ${60+i*7} Q62 ${62+i*7} 58 ${58+i*7}`,st,2.4)).join('')}</g>`+E(50,74,9,10,'#F6F4FA');
  if(pose==='stand'||pose==='talk'){s+=arms('stand',c,c2,{w:7.4})+palette(30,79,-10)+brushB(67,79,74,62)}
  else if(pose==='wave'){s+=arms('stand',c,c2,{w:7.4}).slice(0,0)+arm(38,60,33,77,c,c2,7.4)+C(33,77,4.6,c)+palette(30,79,-10)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(62,60,77,42,c,c2,7.4)+C(77,42,4.6,c)+brushB(77,44,84,28,'#FF6A5A')}</g>`}
  else{s+=arms('happy',c,c2,{w:7.4})+palette(27,70,-24)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:71px 70px;animation-duration:1.8s">${brushB(71,72,80,56,'#FFCB4D')}</g>`}
  s+=SL('M36.6 76 h4 M59.4 76 h4','#4A4050',1.4,' opacity=".5"');
  let h=P('M32 28 L28 12 Q34 14 40 22Z',c)+P('M33 25 L30.6 15 Q34 17 37.6 22Z','#FFC8D4')+P('M68 28 L72 12 Q66 14 60 22Z',c)+P('M67 25 L69.4 15 Q66 17 62.4 22Z','#FFC8D4')+P('M28 12 l3 1.6 l-1.6 2.6z M72 12 l-3 1.6 l1.6 2.6z',st);
  // 鬃毛（翹翹的，深淺相間）
  const mane=[[42,18,-18],[46,15.4,-8],[50,14.6,0],[54,15.4,8],[58,18,18]].map(([x,y,r],i)=>`<path d="M${x-3} ${y+4} Q${x-1} ${y-6} ${x+2} ${y-7} Q${x+1} ${y-2} ${x+3} ${y+4}Z" fill="${i%2?st:'#6A6070'}" transform="rotate(${r} ${x} ${y})"/>`).join('');
  h+=`<g class="a31xtk" style="transform-box:fill-box;transform-origin:50% 100%">${mane}</g>`;
  h+=`<defs><clipPath id="${ch}"><circle cx="50" cy="36" r="17.4"/></clipPath></defs>`+headBall(50,36,17.6,c,c2);
  h+=`<g clip-path="url(#${ch})">${SL('M38 22 Q44 26 46 22 M54 22 Q56 26 62 22 M34 28 Q40 30 42 27 M58 27 Q60 30 66 28 M33 36 Q36 36 37 33 M63 33 Q64 36 67 36',st,1.8)}</g>`;
  h+=hi(43,27,4.6,2,.4,-20)+E(50,45.4,10.4,7.4,'#C8C0D0')+E(50,43.4,8,3.4,'#D8D2DE',' opacity=".7"')+E(46.4,46.6,1.3,1,'#6A6070')+E(53.6,46.6,1.3,1,'#6A6070');
  h+=pose==='happy'?happyEyes(42.6,57.4,35,2.7):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42.6,35,2.6,3.2)}${eye(57.4,35,2.6,3.2)}</g>`;
  h+=cheek(37.6,40.4,2.6,.6)+cheek(62.4,40.4,2.6,.6);
  h+=pose==='talk'?openM(50,50,2.6,2.4):pose==='happy'||pose==='wave'?openM(50,49.8,2.4,2):smile(50,50,2.6,1.8,'#5A4A5A');
  return s+headG(h)},
 // 小狐狸毛毛（藝術節）：戴小獅子鬃毛頭套演戲
 fox64:(pose='stand')=>{const c='#F49A50',c2='#D8722E',wt='#FFF8F0',sk='#6A4A3A';let s=shd(50,96,24,3.4);
  let tl=P('M60 84 Q78 92 88 78 Q96 64 88 52 Q82 46 76 52 Q82 60 79 70 Q74 80 60 79Z',c)+P('M84 50 Q90 50 92 58 Q88 56 84 58 Q80 54 84 50Z',wt)+P('M76 52 Q82 47 88 52 Q90 56 92 58 Q86 54 80 57Z',wt)+SL('M80 62 Q84 70 78 78','#FFB878',1.6,' opacity=".7"')+hi(82,64,1.6,4,.3);
  s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 90%">${tl}</g>`;
  s+=R(38,79,10,13,sk,4.6)+R(52,79,10,13,sk,4.6)+E(43,92.6,6,3,'#4A3028')+E(57,92.6,6,3,'#4A3028')+hi(41,91.6,2,.8,.3)+hi(55,91.6,2,.8,.3);
  s+=body(c,c2,wt,{bw:10,bh:11});
  s+=arms(pose==='talk'?'talk':pose,c,c2,{w:7});
  if(pose!=='wave')s+=C(HANDS[pose==='talk'?'talk':pose][0][0],HANDS[pose==='talk'?'talk':pose][0][1],3.4,sk)+C(HANDS[pose==='talk'?'talk':pose][1][0],HANDS[pose==='talk'?'talk':pose][1][1],3.4,sk);
  let h='';{let mn='';for(let i=0;i<18;i++){const ang=i*20*D2R,r=i%2?23:24.6;mn+=C(50+r*Math.cos(ang),38+r*.92*Math.sin(ang),i%2?6.4:7.2,i%2?'#E8902A':'#F2B23A')}h+=`<g class="a31xtk" style="transform-box:fill-box;transform-origin:50% 50%;animation-duration:4.6s">${mn}</g>`}
  h+=headBall(50,37,19,c,c2)+P('M31 40 Q36 50 46 50 Q48 49 50 46 Q52 49 54 50 Q64 50 69 40 Q66 54 54 56 Q50 56.4 46 56 Q34 54 31 40Z',wt)+hi(42,26,5,2.4,.45,-20);
  h+=pose==='happy'?happyEyes(42,58,37,2.8):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(42,37,2.8,3.3)}${eye(58,37,2.8,3.3)}</g>`;
  h+=cheek(36.6,44.6,2.6,.55)+cheek(63.4,44.6,2.6,.55)+E(50,45.4,2.8,2,'#3A2A2A')+hi(49.2,44.8,1,.5,.6);
  h+=pose==='talk'?openM(50,49.4,2.4,2.4):pose==='happy'||pose==='wave'?openM(50,49.2,2.2,2):smile(50,49.4,2.4,1.8,'#5A2A2A');
  // 小獅子頭套（金黃色的帽子邊、圓耳朵）
  h+=C(35,19,6,'#F2B23A')+C(35,19,3.2,'#FFD8A0')+C(65,19,6,'#F2B23A')+C(65,19,3.2,'#FFD8A0');
  h+=P('M31 34 Q31 16 50 16 Q69 16 69 34 Q60 27 50 27 Q40 27 31 34Z','#F2B23A')+[[33,31],[38,28],[44,26.6],[50,26.2],[56,26.6],[62,28],[67,31]].map(([x,y],i)=>C(x,y,3.2,i%2?'#E8902A':'#F2B23A')).join('')+hi(42,20,5,1.8,.45,-10);
  return s+headG(h)}
});

/* ---- c_mom：第 33 章故事小段的媽媽（大人比例、低馬尾、圍裙，圓潤全身，100×100；比主角高約 1.3 倍由故事畫面決定）、
        第 44 章保育員阿森的帽子（W29 的帽子太小、耳朵從帽沿兩邊冒出來 → 換成大一點的圓邊探險帽，帽沿蓋住耳朵）—— 2026-12-15 星光工作室 Starlight Studio ---- */
const MOMC={skin:['#FFEDE2','#FFE4D4','#F2C4AE'],hair:['#9A6A4A','#6E4A34'],top:['#FFF1B8','#FFDE84'],skirt:['#FFB0C6','#EE85A6'],apron:'#F6FFF9',shoe:'#E46E8E'};
function momArm(x1,y1,x2,y2,x3,y3,sk){const d=x3==null?`M${x1} ${y1} L${x2} ${y2}`:`M${x1} ${y1} Q${x2} ${y2} ${x3} ${y3}`;const hx=x3==null?x2:x3,hy=x3==null?y2:y3;
 return SL(d,MOMC.skin[2],5.6)+SL(d,MOMC.skin[1],4.4)+C(hx,hy,3.1,MOMC.skin[1])+C(hx-.8,hy-.9,1,'#FFFFFF',' opacity=".6"')}
function momBody(pose='stand'){const u=uid('mom');const sk=`${u}s`,hr=`${u}h`,tp=`${u}t`,sr=`${u}k`;
 let d=`<defs>${rg(sk,[[0,MOMC.skin[0]],[.7,MOMC.skin[1]],[1,MOMC.skin[2]]],.42,.38,.7)}${lg(hr,[[0,MOMC.hair[0]],[1,MOMC.hair[1]]])}${lg(tp,[[0,MOMC.top[0]],[1,MOMC.top[1]]])}${lg(sr,[[0,MOMC.skirt[0]],[1,MOMC.skirt[1]]])}</defs>`;
 d+=shd(50,96,18,2.8);
 // 低馬尾（在頭和身體後面，垂到右肩後）
 d+=P('M57 24 Q69 28 68 42 Q67 51 60 54 Q64 44 61 36 Q59 30 55 28Z',`url(#${hr})`)+SL('M62 32 Q65 40 63 48','#B88A66',1.2,' opacity=".6"');
 // 腿、鞋
 d+=R(44.2,78,4.8,14,MOMC.skin[1],2.4)+R(51,78,4.8,14,MOMC.skin[1],2.4)+E(46,93.2,5.6,3.2,MOMC.shoe)+E(54.6,93.2,5.6,3.2,MOMC.shoe)+E(44.6,92.2,2,1,'#FFFFFF',' opacity=".55"')+E(53.2,92.2,2,1,'#FFFFFF',' opacity=".55"');
 // 長裙
 d+=P('M38.6 50 Q34.4 66 30.6 82 Q50 88.6 69.4 82 Q65.6 66 61.4 50Z',`url(#${sr})`)+SL('M36.6 64 Q35 72 34 79','#FFFFFF',1.6,' opacity=".35"')+SL('M31.4 81.4 Q50 87 68.6 81.4','#D86A90',1.4,' opacity=".6"');
 // 上衣
 d+=P('M40.4 31.4 Q50 28.6 59.6 31.4 Q63.4 33.6 63 41 L62 52 H38 L37 41 Q36.6 33.6 40.4 31.4Z',`url(#${tp})`);
 // 圍裙（胸前＋下襬、肩帶、腰帶、口袋愛心）
 d+=R(43.6,35,12.8,15,MOMC.apron,4)+P('M39.6 51 H60.4 Q61.6 64 63 76 Q50 80 37 76 Q38.4 64 39.6 51Z',MOMC.apron)+SL('M44.6 35.4 L41.6 31.6 M55.4 35.4 L58.4 31.6','#BFE8D0',1.8)+
  R(37.8,49.4,24.4,3.6,'#8ED2AE',1.8)+R(45.6,59,8.8,7.6,'#E2F6EA',2.4)+P('M50 64.6 Q47.4 62.6 47.6 61 Q48 59.6 50 60.8 Q52 59.6 52.4 61 Q52.6 62.6 50 64.6Z','#FF8FB0')+hi(41.6,58,1.4,6,.5)+SL('M37.4 75.4 Q50 79 62.6 75.4','#BFE8D0',1.4);
 // 泡泡袖
 d+=C(38.8,35,5.2,`url(#${tp})`)+C(61.2,35,5.2,`url(#${tp})`)+hi(37.6,33.2,1.8,1.1,.7)+hi(60,33.2,1.8,1.1,.7);
 // 手（動作）
 let item='';
 if(pose==='wave')d+=momArm(37,38,34.6,56)+momArm(63,37,71,32,72.6,22.6);
 else if(pose==='talk')d+=momArm(37,38,34.6,56)+momArm(63,37,70,44,70.6,36);
 else if(pose==='hold'){d+=momArm(37.4,38,39,52,45.4,55.4)+momArm(62.6,38,61,52,54.6,55.4);item=E(50,56.6,9.6,2.6,'#FFFFFF')+P('M40.4 56.4 Q41.6 64.6 50 65 Q58.4 64.6 59.6 56.4Z','#FFB0C6')+E(50,56.6,8.4,1.9,'#FFE6A8')+hi(44,59,1.6,1,.7)}
 else d+=momArm(37,38,34.4,56)+momArm(63,38,65.6,56);
 d+=item;
 // 脖子、頭
 d+=R(47.4,27,5.2,6,MOMC.skin[2],2.4)+C(37.6,20.4,2.6,MOMC.skin[1])+C(62.4,20.4,2.6,MOMC.skin[1])+C(50,19,12.6,`url(#${sk})`);
 // 頭髮（旁分瀏海＋頭頂），髮圈
 d+=P('M37.2 21 Q35.6 6.4 50 5.8 Q64.4 6.4 62.8 21 Q61.4 13.6 55 12.4 Q50.4 16.4 41 17.4 Q38.6 18.4 37.2 21Z',`url(#${hr})`)+SL('M43 9.4 Q48 7.6 53.6 8.4','#C8987A',1.6,' opacity=".7"')+
  C(59.6,27.2,2.4,'#FF8FB0')+C(59,26.6,.8,'#FFFFFF',' opacity=".7"');
 // 臉
 d+=(pose==='happy'?SL('M43.4 20.6 Q45.4 18.6 47.4 20.6 M52.6 20.6 Q54.6 18.6 56.6 20.6','#3A2A4A',1.3):eye(45.4,20.4,1.75,2.1)+eye(54.6,20.4,1.75,2.1))+
  SL('M43 16 Q45.2 15.2 47.2 15.8 M52.8 15.8 Q54.8 15.2 57 16','#B08060',.8)+
  E(42.4,24,2.4,1.5,'#FF9AB0',' opacity=".55"')+E(57.6,24,2.4,1.5,'#FF9AB0',' opacity=".55"')+
  (pose==='talk'?P('M47.6 25 Q50 28.6 52.4 25 Q50 25.8 47.6 25Z','#C85A74'):SL('M47.4 25 Q50 27.4 52.6 25','#C85A74',1.1))+SL('M41.4 12.4 Q44 9.8 47.6 9.4','#FFFFFF',1.4,' opacity=".35"');
 return d}
const momSVG31=(pose)=>svgW('0 0 100 100',momBody(pose),'b31mom');
const momHead31=()=>svgW('35 4 30 30',momBody('stand'),'b31mom');
// 保育員的帽子：大一點的卡其色圓邊探險帽（帽頂、深色帽帶、綠葉徽章、白色亮面），帽沿蓋住耳朵
const KHAT31=()=>{const u=uid('kh');return `<defs>${lg(u,[[0,'#E8D29C'],[1,'#C8A868']])}</defs>`+
 P('M22.6 18.4 Q50 9.6 77.4 18.4 Q80 24.4 50 24.2 Q20 24.4 22.6 18.4Z','#B89A5E')+P('M25 18.6 Q50 11.6 75 18.6','none',' stroke="#D8BE84" stroke-width="1.4" opacity=".8"')+
 P('M34.4 18.6 Q33.6 2.6 50 1.8 Q66.4 2.6 65.6 18.6 Q50 15.8 34.4 18.6Z',`url(#${u})`)+P('M34.6 13.8 Q50 11 65.4 13.8 L65.6 18.4 Q50 15.6 34.4 18.4Z','#8A6A3A')+
 hi(43,6.4,4.4,1.8,.55,-12)+P('M58.8 11.6 Q62.4 7.4 66 10 Q64 13.6 58.8 11.6Z','#5AB86A')+SL('M59.6 11.4 L64.4 9.8','#3E9A50',.7)+E(50,23,20,1.2,'#3A2A4A',' opacity=".12"')};
const KHATRE=/<path d="M36\.6 15\.4 Q37 4\.6 50 4[\s\S]*?<path d="M59 10\.4 Q62 7 64\.6 9\.4 Q63 12 59 10\.4Z" fill="#5AB86A"\/>/;
const kfix31=s=>{s=String(s||'');return KHATRE.test(s)?s.replace(KHATRE,KHAT31()):s};
G.B31MK={mom:momSVG31,momHead:momHead31,kfix:kfix31,hat:KHAT31,
 keeper:p=>{try{const W=G.W29ART;return kfix31((W.keeperSVG0||W.keeperSVG)(p||'stand'))}catch(e){return ''}},
 keeperHead:()=>{try{const s=G.B31MK.keeper('stand');return s.replace(/viewBox="[^"]*"/,'viewBox="22 0 56 56"')}catch(e){return ''}}};

/* ---- d_pets：寵物 蜜蜂嗡嗡 bee31（120×120，朝右、會飛）、小倉鼠豆豆 hamster31（100×100，正面坐著、會站起來走） ---- */
/* 蜜蜂：部位 class
 *   .b31sh 地上的影子（不跟著飄）　.b31fly 身體整組（飄、轉彎傾斜）　.b31wgL 遠側翅膀　.b31wgR 近側翅膀　.b31hd 頭　.b31an 觸角　.blink 眼睛　.b31lg 小腳
 * 倉鼠：.pbbody 坐著的身體（走路時藏起來，換 PET28.quad 站起來的身體）　.h31hd 頭　.h31wh 鬍鬚　.h31ns 鼻子　.h31nib 捧種子的小手　.blink 眼睛 */
const BEE={y:'#FFD54A',y1:'#FFE88A',y2:'#F2A42A',st:'#6A4A3A',wg:'#EAF7FF'};
const beeDefs=g=>`<defs>${rg(g+'b',[[0,BEE.y1],[.55,BEE.y],[1,BEE.y2]],.4,.3,.75)}${rg(g+'h',[[0,'#FFF0A8'],[.6,'#FFDA5A'],[1,'#F2B03A']],.38,.3,.8)}${lg(g+'w',[[0,'#FFFFFF',.95],[1,'#BFE6FF',.55]],1,1)}<clipPath id="${g}c"><ellipse cx="52" cy="66" rx="31" ry="26"/></clipPath></defs>`;
const beeWing=(g,x,y,rx,ry,rot,op=1)=>E(x,y,rx,ry,`url(#${g}w)`,` transform="rotate(${rot} ${x} ${y})" opacity="${op}"`)+SL(`M${n(x-rx*.6)} ${n(y+ry*.2)} Q${n(x)} ${n(y-ry*.3)} ${n(x+rx*.6)} ${n(y-ry*.1)}`,'#FFFFFF',1.1,` transform="rotate(${rot} ${x} ${y})" opacity=".8"`)+E(x-rx*.25,y-ry*.35,rx*.35,ry*.18,'#FFFFFF',` transform="rotate(${rot} ${x} ${y})" opacity=".7"`)+(window.P9&&P9.ON()?P9.beeVein(x,y,rx,ry,rot):'');
function beeBody(g,mood,o={}){let s='';
 // 遠側翅膀（身體後面）
 s+=`<g class="b31wgL" style="transform-box:view-box;transform-origin:58px 46px">${beeWing(g,44,30,17,10,-30,.75)+beeWing(g,36,42,10,6,-12,.6)}</g>`;
 // 小腳（收在肚子下）
 s+=`<g class="b31lg">${[[44,88,-14],[54,91,-4],[64,89,8]].map(([x,y,r])=>`<path d="M${x} ${y-4} q-1 4 1 7" stroke="${BEE.st}" stroke-width="3" fill="none" stroke-linecap="round" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`;
 // 身體：圓滾滾、黃色＋深咖啡條紋（柔和），尾巴圓圓的（不畫刺）
 s+=E(52,66,31,26,`url(#${g}b)`);
 s+=`<g clip-path="url(#${g}c)">${P('M30 40 Q22 66 30 92 L40 92 Q32 66 40 40Z',BEE.st,' opacity=".88"')+P('M50 38 Q42 66 50 94 L60 94 Q52 66 60 38Z',BEE.st,' opacity=".88"')+E(26,66,6,20,BEE.st,' opacity=".5"')}</g>`;
 const P9N=window.P9&&P9.ON();s+=(P9N?P9.beeBody():E(52,80,20,7,'#FFFFFF',' opacity=".14"'))+hi(44,50,10,4,.5,-18)+hi(58,47,3,1.6,.6);
 // 脖子毛毛
 s+=P9N?P9.beeCollar():[[70,50],[72,58],[71,66],[69,73]].map(([x,y])=>C(x,y,4.6,'#FFF0B8')).join('');
 // 頭
 let h=`<g class="b31an" style="transform-box:view-box;transform-origin:84px 34px">${SL('M80 34 Q74 22 70 16','#6A4A3A',2.6)+C(70,15,4,'#6A4A3A')+C(68.8,13.8,1.4,'#FFFFFF',' opacity=".6"')}</g>`;
 h+=`<g class="b31an b31an2" style="transform-box:view-box;transform-origin:90px 34px">${SL('M89 33 Q92 20 98 14','#6A4A3A',2.6)+C(98.6,13.4,4,'#6A4A3A')+C(97.4,12.2,1.4,'#FFFFFF',' opacity=".6"')}</g>`;
 h+=C(86,52,21,`url(#${g}h)`)+(P9N?P9.beeHead():hi(78,40,6,3,.55,-25));
 if(mood==='sleep')h+=SL('M78 52 q3.4 2.6 6.8 0 M90 51 q3 2.4 6 0','#3A2A2A',1.8);
 else if(mood==='happy')h+=happyEyes(81.6,93.4,51,3,'#2A1E36');
 else h+=P9N?P9.eyes([[80.8,50.4,5.5,6.7],[95,49.8,4.8,6.1]]):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(81.2,50.4,4.4,5.4)}${eye(94.4,49.8,3.8,4.8)}</g>`;
 h+=P9N?P9.bl(74.4,60.8,5.2,3.5)+P9.bl(101,59.4,4.2,3):cheek(75,60,3.6,.7)+cheek(100,58.6,3,.7);
 h+=mood==='sleep'?SL('M86 62 q2.4 1.4 4.6 0','#7A3A3A',1.4):mood==='happy'?openM(88,61.4,3,2.6):smile(88,61.6,3,2.4,'#7A3A3A',1.6);
 s+=`<g class="b31hd" style="transform-box:view-box;transform-origin:76px 64px">${h}</g>`;
 if(o.pot)s+=o.pot;
 // 近側翅膀（身體前面，大片透明）
 s+=`<g class="b31wgR" style="transform-box:view-box;transform-origin:60px 44px">${beeWing(g,52,24,20,11.6,-38)+beeWing(g,42,36,12,7,-16,.85)}</g>`;
 return s}
const honeyPot=(x,y,s=1)=>T(x,y,s,P('M-9 -4 Q-11 8 -6 12 H6 Q11 8 9 -4Z','#F2B84A')+R(-10,-8,20,5,'#E89A3A',2.4)+P('M-9 -6 Q-4 -2 -2 2 Q0 -2 2 -6Z','#FFD24D')+E(-3,4,2.4,3.4,'#FFFFFF',' opacity=".35"')+C(-2,3,1.4,'#FFE9A0'));
const flowerPerch=(x,y,s=1)=>T(x,y,s,SL('M0 0 Q-3 14 2 30','#5DAA5A',3.4)+E(-8,18,8,3.6,'#7CC46A',' transform="rotate(-30 -8 18)"')+E(8,24,7,3,'#7CC46A',' transform="rotate(24 8 24)"')+
 [0,60,120,180,240,300].map(a=>E(Math.cos(a*D2R)*10,Math.sin(a*D2R)*4.4-2,7,4.4,a%120?'#FF9AB8':'#FFB8CC',` transform="rotate(${a/6} ${n(Math.cos(a*D2R)*10)} ${n(Math.sin(a*D2R)*4.4-2)})"`)).join('')+E(0,-3,7,3.6,'#FFCB4D')+E(-1,-4,3,1.4,'#FFF2A8'));
const PSV61=(k,c,a='',vb)=>`<svg viewBox="${vb||(k==='bee31'?'0 0 120 120':'0 0 100 100')}" ${a||''} aria-hidden="true" data-pk="${k}">${c}</svg>`;
function beeSVG(mood='normal',o={}){const g=uid('be');let s=beeDefs(g);
 s+=`<g class="b31sh">${E(56,112,26,3.6,'#3A2A5A',' opacity=".12"')}</g>`;
 s+=`<g class="b31fly" style="transform-box:view-box;transform-origin:56px 66px">${beeBody(g,mood,o)}</g>`;
 if(o.extra)s+=o.extra;return s}
// 停在花上（樣張和寵物小屋「停下來」那一格；花在身體底下，翅膀收起來）
const petalsFront=(x,y,k)=>T(x,y,k,[[-12,1,-14],[12,1,14],[0,3,0]].map(([a,b,r],i)=>E(a,b,8,4.6,i===2?'#FFB8CC':'#FF9AB8',` transform="rotate(${r} ${a} ${b})"`)).join('')+E(0,0,6,2,'#FFCB4D',' opacity=".8"'));
function beeLand(a=''){const g=uid('bl');let s=beeDefs(g)+E(60,146,46,4,'#3A2A5A',' opacity=".1"')+flowerPerch(58,104,3)+`<g class="b31fly b31landed" style="transform-box:view-box;transform-origin:56px 66px"><g transform="translate(2 2)">${beeBody(g,'happy')}</g></g>`+petalsFront(58,104,3);return PSV61('bee31',s,a,'-18 -6 152 156')}
/* 倉鼠豆豆 */
const HM={c:'#F2B872',c1:'#FFD9A8',c2:'#D8965A',bl:'#FFF4E2',pk:'#FFB0C0'};
function hamSit(mood='normal',o={}){const g=uid('hm');let s=`<defs>${rg(g+'b',[[0,HM.c1],[.6,HM.c],[1,HM.c2]],.4,.3,.8)}${rg(g+'h',[[0,'#FFE4BC'],[.6,HM.c],[1,HM.c2]],.38,.3,.8)}</defs>`+shd(50,96,26,3.4,.15);
 s+=`<g class="pbbody">`+E(40,92.6,6,3.2,HM.pk)+E(60,92.6,6,3.2,HM.pk)+SL('M37.6 93.6 v-1.6 M40 94 v-1.6 M42.4 93.6 v-1.6 M57.6 93.6 v-1.6 M60 94 v-1.6 M62.4 93.6 v-1.6','#E88AA0',.8)+
  E(50,72,28,22,`url(#${g}b)`)+(window.P9&&P9.ON()?P9.hmBody():E(50,77,18,15,HM.bl)+hi(36,62,6,3,.35,-30)+E(26,78,3,4,HM.c2,' opacity=".5"'))+'</g>';
 // 頭（頰囊鼓鼓、小粉紅耳朵）
 const P9N=window.P9&&P9.ON();let h=P9N?P9.hmEar(31)+P9.hmEar(69):C(31,27,7.4,HM.c2)+C(31,27,4.6,HM.pk)+C(69,27,7.4,HM.c2)+C(69,27,4.6,HM.pk)+C(29.6,25.6,1.6,'#FFFFFF',' opacity=".5"');
 h+=P9N?E(50,44,23,19.6,`url(#${g}h)`)+P9.hmHead():E(50,44,23,19.6,`url(#${g}h)`)+E(30.6,52,9.4,8.6,HM.c1)+E(69.4,52,9.4,8.6,HM.c1)+E(50,53,14,9,HM.bl)+E(50,30,4,7,HM.c2,' opacity=".45"')+hi(40,32,6,2.6,.5,-20);
 h+=P9N?P9.bl(29.4,54,5.6,3.7)+P9.bl(70.6,54,5.6,3.7):cheek(30,53,4.4,.55)+cheek(70,53,4.4,.55);
 if(mood==='sleep')h+=SL('M38 44 q3.4 2.6 6.8 0 M55.2 44 q3.4 2.6 6.8 0','#3A2A2A',1.6);
 else if(mood==='happy')h+=happyEyes(41.4,58.6,43,2.8);
 else h+=P9N?P9.eyes([[40.8,43,4.7,5.6],[59.2,43,4.7,5.6]]):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(41.4,43,3.4,4)}${eye(58.6,43,3.4,4)}</g>`;
 h+=`<g class="h31ns" style="transform-box:fill-box;transform-origin:50% 50%">${P('M47.6 48.4 Q50 47 52.4 48.4 Q51.6 51 50 51.4 Q48.4 51 47.6 48.4Z','#FF8FA8')+hi(49.4,48.6,.9,.5,.7)}</g>`;
 h+=SL('M50 51.4 V53 M47.4 54 Q48.8 55.6 50 53.6 Q51.2 55.6 52.6 54','#8A4A3A',1)+R(48.7,54,1.3,2,'#FFFFFF',.4)+R(50.1,54,1.3,2,'#FFFFFF',.4);
 h+=`<g class="h31wh" style="transform-box:fill-box;transform-origin:100% 50%">${SL('M40 50 L27 47 M40 52.4 L26.6 53 M40.4 54.4 L28.6 58','#C89070',.8,' opacity=".85"')}</g>`;
 h+=`<g class="h31wh h31wh2" style="transform-box:fill-box;transform-origin:0% 50%">${SL('M60 50 L73 47 M60 52.4 L73.4 53 M59.6 54.4 L71.4 58','#C89070',.8,' opacity=".85"')}</g>`;
 s+=`<g class="h31hd pbhead" style="transform-box:view-box;transform-origin:50px 62px">${h}</g>`;
 // 捧著小種子（葵花子）啃
 if(mood!=='sleep'&&!o.noSeed)s+=`<g class="pbbody h31nibw"><g class="h31nib" style="transform-box:view-box;transform-origin:50px 64px">${P('M50 54.6 Q53.6 58 52.6 64 Q50 66.6 47.4 64 Q46.4 58 50 54.6Z','#5A5060')+SL('M50 56.4 V64','#F4F0E8',1.2)+SL('M48.4 59 V63.4 M51.6 59 V63.4','#F4F0E8',.7,' opacity=".7"')+
  E(44.6,62.6,4,3.4,HM.c1)+E(55.4,62.6,4,3.4,HM.c1)+SL('M42.6 61.4 l1.2 1 M44.4 60.6 l.8 1.2 M57.4 61.4 l-1.2 1 M55.6 60.6 l-.8 1.2',HM.c2,.7)}</g></g>`;
 if(o.extra)s+=o.extra;return s}
function hamCurl(){const g=uid('hc');return `<defs>${rg(g,[[0,HM.c1],[.6,HM.c],[1,HM.c2]],.4,.3,.8)}</defs>`+shd(50,96,30,3.4,.15)+E(50,80,30,17,`url(#${g})`)+(window.P9&&P9.ON()?P9.hmNap()+`<g transform="translate(39 43)">${P9.hmEar(31)}</g>`:C(70,70,6,HM.c2)+C(70,70,3.6,HM.pk))+E(60,82,12,9,HM.c1)+SL('M56 80 q3 2.4 6 0','#3A2A2A',1.4)+cheek(64,85,3,.5)+E(52,82,2,1.4,'#FF8FA8')+hi(38,70,8,3,.35,-15)+`<g class="rd4tw">${P(star5(84,56,4),'#FFF2A8')}</g>`+``+SL('M80 38 h6 l-6 7 h6','#8A7AD8',1.8)+``}
// 姿勢（寵物小屋：睡覺、吃、玩、洗澡、刷牙）
const SPK61=(x,y,r)=>P(star5(x,y,r),'#FFF2A8');
const bubbles=pts=>pts.map(([x,y,r],k)=>`<g class="rd4bob" style="animation-delay:${k*.3}s">${C(x,y,r,'#E8F8FF',' opacity=".85" stroke="#9AD8F2" stroke-width="1"')}${C(x-r*.35,y-r*.35,r*.3,'#FFFFFF')}</g>`).join('');
function petPose(kind,act,a=''){
 if(kind==='bee31'){
  if(act==='sleep')return PSV61('bee31',(()=>{const g=uid('bs');return beeDefs(g)+flowerPerch(58,104,3)+`<g transform="translate(2 2)">${beeBody(g,'sleep')}</g>`+petalsFront(58,104,3)+`<g class="rd4tw">${SPK61(104,26,4)}</g>`+SL('M98 8 h7 l-7 8 h7','#8A7AD8',2)+``})(),a,'-18 -6 152 156');
  if(act==='eat')return PSV61('bee31',beeSVG('happy',{pot:honeyPot(70,84,1.1)}),a);
  if(act==='play')return PSV61('bee31',beeSVG('happy',{extra:`<g transform="translate(16 92)">${C(0,0,8,'#FF8FB8')}${SL('M-8 0 Q0 4 8 0','#FFFFFF',1.6)}</g><g class="rd4tw">${SPK61(16,70,4)+SPK61(104,24,3)}</g>`}),a);
  if(act==='bath')return PSV61('bee31',beeSVG('happy',{extra:bubbles([[26,30,6],[104,30,7],[18,76,5],[104,84,6]])}),a);
  if(act==='brush')return PSV61('bee31',beeSVG('happy',{extra:`<g class="rd4tw">${[[30,24,5],[108,40,4],[18,80,4]].map(([x,y,r])=>SPK61(x,y,r)).join('')}</g>`}),a);
  if(act==='land')return beeLand(a);
  return PSV61('bee31',beeSVG(),a)}
 if(act==='sleep')return PSV61('hamster31',hamCurl(),a);
 if(act==='eat')return PSV61('hamster31',hamSit('happy',{extra:`<g transform="translate(80 88)">${E(0,4,12,4,'#C8CCD8')+P('M-10 0 Q0 8 10 0 L8 -3 H-8Z','#7EC6F0')+[-5,0,5].map(x=>C(x,-4,2.4,'#FFE08A')).join('')}</g>`}),a);
 if(act==='play')return PSV61('hamster31',hamSit('happy',{noSeed:1,extra:`<g transform="translate(16 80)">${C(0,0,9,'none',' stroke="#B8A4F4" stroke-width="3"')+SL('M-9 0 H9 M0 -9 V9','#D8CCFA',1.4)}</g><g class="rd4tw">${SPK61(84,30,4)}</g>`}),a);
 if(act==='bath')return PSV61('hamster31',hamSit('happy',{noSeed:1,extra:bubbles([[20,30,6],[82,24,7],[14,70,5],[88,66,5]])}),a);
 if(act==='brush')return PSV61('hamster31',hamSit('happy',{extra:`<g class="rd4tw">${[[18,26,5],[84,30,4],[14,72,4]].map(([x,y,r])=>SPK61(x,y,r)).join('')}</g>`}),a);
 return PSV61('hamster31',hamSit(),a)}
const PET61={
 bee31:(a='',acc,st)=>PSV61('bee31',beeSVG(),a),
 hamster31:(a='',acc,st)=>PSV61('hamster31',hamSit(),a),
 pose:(kind,act,a)=>petPose(kind,act,a),
 land:a=>beeLand(a),
 preview:(kind,a)=>kind==='bee31'?PSV61('bee31',beeSVG(),a):PSV61('hamster31',hamSit(),a),
 // 剪影（寵物小屋還沒換到時用；沒有五官，紫色）
 sil:(kind,a='',c='#8C7CE6')=>{let s=(kind==='bee31'?PET61.bee31():PET61.hamster31()).replace(/<g class="b31sh">[\s\S]*?<\/g>/,'').replace(/<ellipse cx="50" cy="96"[^>]*\/>/,'');
  s=s.replace(/fill="(?!none)[^"]*"/g,`fill="${c}"`).replace(/stroke="(?!none)[^"]*"/g,`stroke="${c}"`).replace(/\s(?:stop-|fill-)?opacity="[^"]*"/g,'').replace(/<g class="blink"[\s\S]*?<\/g>/,'');return a?s.replace('<svg ',`<svg ${a} `):s},
 anchor:{bee31:{h:[86,32],n:[72,66],s:.7},hamster31:{h:[50,25],n:[50,62],s:.72}},
 p19:{bee31:{hd:'pb',pv:[78,62]},hamster31:{hd:'pb',pv:[50,60]}},
 NAME:{bee31:'小蜜蜂嗡嗡',hamster31:'小倉鼠豆豆'},
 // 2.8 走路系統定義（n31g 會 PET28.def）；bee31 的步態 buzz 是 n31g 新加的「飛」
 rig:{
  bee31:{view:'side',face:'R',gait:'buzz',cx:56,ground:110,lift:0,bob:0,wrap:[['wingL','.b31wgL'],['wingR','.b31wgR'],['head','.b31hd']]},
  hamster31:{view:'front',face:'R',gait:'step',cx:50,ground:96,look:4,walkHx:9,walkHy:8,wrap:[['sit','.pbbody'],['sit','.h31nibw'],['head','.h31hd'],['face','.blink'],['face','.h31ns']]}}
};

/* ---- e_mini：場景裡的小朋友（動物）——圓潤全身、穿衣服、會眨眼、頭會晃；姿勢 stand／wave／clap／play／paint／sit／back ---- */
const MKC={human:['#FFE4D4','#F2C4AE'],bunny:['#FFFFFF','#E2DCEC'],cat:['#FFC98A','#E8A060'],bear:['#C8946A','#A07048'],puppy:['#F2DCC0','#D8B890'],piglet:['#FFC8D4','#EFA2B6'],mouse:['#CBCBDB','#A8A8BE'],chick:['#FFE27A','#F2C040'],lamb:['#FFF6E8','#E8D8C0']};
// 手上的道具（hx,hy＝右手；lx,ly＝左手）
const MPROP={
 drum:()=>T(50,76,1,R(-11,-5,22,12,'#E8504A',2)+E(0,-5,11,3.4,'#FFF8EC')+E(0,7,11,3,'#C8403A')+[-7,-2,3,8].map(a=>SL(`M${a} -3 L${a+2} 6`,'#FFE08A',1)).join(''))+`<g class="a31xwv" style="transform-box:view-box;transform-origin:36px 68px;animation-duration:.5s">${SL('M36 68 L46 64','#E8C090',1.8)+C(46,64,1.6,'#FFF2DE')}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:64px 68px;animation-duration:.5s;animation-delay:-.25s">${SL('M64 68 L54 64','#E8C090',1.8)+C(54,64,1.6,'#FFF2DE')}</g>`,
 flute:()=>R(30,47,40,3.4,'#D8B070',1.6)+[38,43,48,53,58].map(x=>C(x,48.7,.8,'#8A6A3A')).join('')+R(30,47,3,3.4,'#B8884A',1),
 violin:()=>`<g transform="rotate(-28 40 58)">${E(40,62,7,9,'#C8702E')+E(40,55,5.4,6,'#C8702E')+R(39,36,2.4,16,'#6A3A2A',1)+SL('M38 52 V68 M41.6 52 V68','#FFE8C8',.5)+E(40,60,2,1,'#6A3A2A')}</g>`+`<g class="a31xwv" style="transform-box:view-box;transform-origin:66px 66px;animation-duration:1.2s">${SL('M66 66 L40 50','#E8D8C0',1.4)}</g>`,
 guitar:()=>`<g transform="rotate(32 50 68)">${E(50,72,10,8,'#E8A050')+E(50,64,7.6,6,'#E8A050')+C(50,69,2.6,'#8A5A3A')+R(48.6,40,2.8,24,'#9A6A42',1)+R(47.6,37,4.8,5,'#7A4A2A',1)+SL('M49.4 44 V76 M50.6 44 V76','#FFF2DE',.4)}</g>`,
 tri:()=>SL('M64 70 L60 54','#B8B0C8',1)+P('M54 58 L66 58 L60 47Z','none',' stroke="#C8C8D8" stroke-width="1.8"')+`<g class="a31xwv" style="transform-box:view-box;transform-origin:34px 68px;animation-duration:.6s">${SL('M34 68 L54 54','#C8C8D8',1.4)}</g>`,
 maracas:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:32px 70px">${maraca(32,70,28,58,'#FF8A80')}</g><g class="a31xmar" style="transform-box:view-box;transform-origin:68px 70px;animation-delay:-.2s">${maraca(68,70,72,58,'#FFCB4D')}</g>`,
 tamb:()=>`<g class="a31xmar" style="transform-box:view-box;transform-origin:68px 66px">${C(70,56,8,'none',' stroke="#E8B060" stroke-width="3"')+C(70,56,6.4,'#FFF6E0',' opacity=".9"')+[0,90,180,270].map(a=>C(70+8*Math.cos(a*D2R),56+8*Math.sin(a*D2R),1.6,'#FFD24D')).join('')}</g>`,
 brush:()=>palette(31,77,-10)+`<g class="a31xwv" style="transform-box:view-box;transform-origin:68px 62px;animation-duration:2s">${brushB(68,62,76,46,'#FF6A5A')}</g>`,
 script:()=>`<g transform="rotate(-8 50 70)">${R(40,62,20,14,'#FFFFFF',1.4)+SL('M43 66 h14 M43 69 h11 M43 72 h13','#C8C0D8',1)}</g>`,
 ribbon:()=>SL('M68 72 L74 50','#C8925A',1.6)+`<g class="a31xfl" style="animation-duration:1.8s">${SL('M74 50 Q86 40 80 30 Q72 20 86 12','#FF7A9A',2.4)}</g>`,
 flower:()=>SL('M66 74 L70 58','#5DAA5A',1.4)+[0,72,144,216,288].map(a=>C(70+3*Math.cos(a*D2R),56+3*Math.sin(a*D2R),2.4,'#FF9AB8')).join('')+C(70,56,1.8,'#FFE08A'),
 star:()=>SL('M68 72 L72 52','#C8925A',1.6)+P(star5(72,50,5),'#FFCB4D'),
 card:()=>R(54,58,16,12,'#FFF6E0',1.4)+P(star5(62,64,3),'#FF9AB8')
};
// 人物頭髮（2.2 人物圖示／公主王子那套：短髮、馬尾、雙辮、妹妹頭、捲短髮，輪流）
const HAIRC31=['#6A4A3A','#4A3A42','#8A5A3A','#5A3A2A'],HAIRS31=['boy','pony','twin','bob','boy2'];
const hsum31=s=>{let t=0;for(const ch of String(s))t+=ch.charCodeAt(0);return t};
function hairMK(st,hc,hy){const cap=`M34 ${hy-1} Q32.6 ${hy-20} 50 ${hy-19.6} Q67.4 ${hy-20} 66 ${hy-1} Q63.6 ${hy-11} 56 ${hy-12} Q51 ${hy-8.6} 45 ${hy-12.6} Q39 ${hy-10} 34 ${hy-1}Z`;
 let b='',f=P(cap,hc)+hi(42,hy-15.6,5,1.6,.35,-10);
 if(st==='boy')f+=P(`M48 ${hy-19} q4 -5 8 -2 q-4 0 -5 3z`,hc);
 else if(st==='boy2')f=P(`M33.6 ${hy} Q31 ${hy-21} 50 ${hy-20.6} Q69 ${hy-21} 66.4 ${hy} Q64 ${hy-9} 58 ${hy-10.6} Q54 ${hy-7.6} 50 ${hy-11} Q46 ${hy-7.6} 42 ${hy-10.6} Q36 ${hy-9} 33.6 ${hy}Z`,hc)+[38,44,50,56,62].map((x,i)=>C(x,hy-17+(i%2)*1.4,4.2,hc)).join('')+hi(42,hy-17,4,1.4,.3,-10);
 else if(st==='pony'){b=P(`M61 ${hy-13} Q77 ${hy-11} 73 ${hy+8} Q71 ${hy+17} 64 ${hy+19} Q68 ${hy+6} 61 ${hy-2}Z`,hc);f+=C(64.4,hy-11.4,2.6,'#FF8FB8')+C(63.8,hy-12,.9,'#FFFFFF',' opacity=".7"')}
 else if(st==='twin'){b=E(30.6,hy+6,5.4,9.4,hc,` transform="rotate(12 30.6 ${hy+6})"`)+E(69.4,hy+6,5.4,9.4,hc,` transform="rotate(-12 69.4 ${hy+6})"`);f+=C(34.6,hy-3,2.6,'#FF8FB8')+C(65.4,hy-3,2.6,'#FF8FB8')}
 else if(st==='bob'){b=P(`M32.6 ${hy+9} Q29.6 ${hy-4} 34 ${hy-8} L66 ${hy-8} Q70.4 ${hy-4} 67.4 ${hy+9} Q62 ${hy+11} 60 ${hy+4} L40 ${hy+4} Q38 ${hy+11} 32.6 ${hy+9}Z`,hc);f+=P(`M54 ${hy-17} q6 -2.6 8.4 1.6 q-5 1.4 -8.4 -1.6z`,'#FFCB4D')}
 return [b,f]}
// 圓潤全身小人物：頭和身體是同一隻（同一個漸層，脖子、肩膀、手臂上段是毛色／膚色），衣服從胸口開始；
// 'back' 不再畫純背面，改成斜側面（看得到眼睛和臉）；o.adult 大人比例（頭小一點、身體和腿長一點）；o.faceX 畫在臉的底色（眼睛下面）；o.noEyes 自己畫眼睛；o.backX 畫在最後面（變色龍的背鰭）
function MK(kind,o={}){let pose=o.pose||'stand';
 if(pose==='back'){pose=o.sitb?'sit':(o.cheer?'wave':'stand');o=Object.assign({},o,{look:(o.look||1)*1.5,arms:o.cheer&&o.sitb?'wave':o.arms})}
 const M5=window.MK5&&!window.C5off?window.MK5:null,[c,c2]=o.c?[o.c,dk(o.c,.15)]:(MKC[kind]||MKC.bear);const cl=o.cl||'#7EC6F0',cl2=dk(cl,.16);
 const sit=pose==='sit',ad=!!o.adult&&!sit,K=.86;const by=sit?6:0,bA=ad?-10:0,b2=by+bA;
 const [gF,dF]=shareId('mf'+c+c2+b2,'mf'),[gH,dH]=shareId('mh'+c+c2+b2+(ad?1:0),'mh'),[gC,dC]=shareId('mc'+cl,'mc'),[cp,dP]=shareId('mk'+b2,'mk');
 const hc0=[44,26+b2,64],hcH=ad?[50+(44-50)/K,(52+by)+((26+b2)-(52+by)-bA)/K,64/K]:hc0;
 const FS=stops([[0,lt(c,.34)],[.34,c],[1,c2]]);
 const df=(dF?`<radialGradient id="${gF}" gradientUnits="userSpaceOnUse" cx="${n(hc0[0])}" cy="${n(hc0[1])}" r="${n(hc0[2])}">${FS}</radialGradient>`:'')+(dH?`<radialGradient id="${gH}" gradientUnits="userSpaceOnUse" cx="${n(hcH[0])}" cy="${n(hcH[1])}" r="${n(hcH[2])}">${FS}</radialGradient>`:'')+(dC?lg(gC,[[0,lt(cl,.12)],[1,cl2]]):'');
 let s=(df?`<defs>${df}</defs>`:'')+shd(50,96,sit?24:20,3.2);
 if(o.backX)s+=o.backX;
 const tail=M5?M5.tail(kind,c,c2):{cat:SL('M62 84 Q78 84 75 68',c,3.8),bunny:C(68,84,5,'#FFFFFF'),piglet:SL('M66 82 q7 -2 5 -7 q-4 -2 -2 3',c2,2),mouse:SL('M62 86 Q80 92 78 74 Q77 68 73 70',c2,2.4),puppy:SL('M64 82 Q74 78 72 68',c,3.8),bear:C(66,84,4,c2),chick:'',lamb:C(66,82,4.6,c)}[kind]||'';
 const tail2=o.tailX!=null?o.tailX:tail;
 if(tail2)s+=`<g class="a31xtl" style="transform-box:fill-box;transform-origin:0% 100%">${tail2}</g>`;
 // 腳（大人穿長褲）
 if(M5&&sit);else if(sit)s+=E(41,90,7,4.6,c2)+E(59,90,7,4.6,c2)+E(36,91,3.4,3.4,dk(c2,.08))+E(64,91,3.4,3.4,dk(c2,.08));
 else if(M5)s+=o.noleg?'':M5.legs(c2,ad?(o.pants||'#6A78A8'):c2,ad?72:80,o.shoe||(ad?'#5A4A5A':''));
 else{const ly=ad?72:80,lc=ad?(o.pants||'#6A78A8'):c2;s+=R(40,ly,8.4,92-ly,lc,4.2)+R(51.6,ly,8.4,92-ly,lc,4.2)+E(44,92.6,5.6,2.8,o.shoe||dk(c2,.12))+E(56,92.6,5.6,2.8,o.shoe||dk(c2,.12))+hi(42,91.8,1.8,.7,.35)+hi(54,91.8,1.8,.7,.35)}
 // 身體：毛色／膚色和頭同一個漸層；肩膀一路接到頭下面
 const bd=`M37 ${53+b2} Q40 ${45+b2} 50 ${45+b2} Q60 ${45+b2} 63 ${53+b2} Q71 ${58+b2} 70.6 ${71+b2} Q70.4 ${88.4+b2} 50 ${88.8+b2} Q29.6 ${88.4+b2} 29.4 ${71+b2} Q29 ${58+b2} 37 ${53+b2}Z`;
 s+=(dP?`<clipPath id="${cp}"><path d="${bd}"/></clipPath>`:'')+P(bd,`url(#${gF})`);
 // 衣服從胸口開始（領口 y≈64）
 const ny=64+b2;
 const sw=ad?[29.6,44.4,55.6,70.4]:[38.2,43.8,56.2,61.8];   // 背心（小朋友、動物）／短袖（大人）：肩帶蓋過肩膀，領口在胸口
 s+=`<g clip-path="url(#${cp})">`+P(`M20 ${ny+3} H${sw[0]} V${40+b2} H${sw[1]} V${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6} V${40+b2} H${sw[3]} V${ny+3} H80 V100 H20Z`,`url(#${gC})`)+
  SL(`M${sw[1]} ${ny-1.6} Q50 ${ny+4.4} ${sw[2]} ${ny-1.6}`,lt(cl,.45),1.6)+(M5?M5.cloth(cl,ny,b2,sw,o.pat||o.item||o.hold||o.prop||o.skirt||ad):'')+hi(35,ny+9,1.8,6,.3)+hi((sw[0]+sw[1])/2-1,50+b2,1,4,.35,0)+'</g>'+(M5?M5.neck(c2,(ad?42:51)+b2,M5.lum(c))+(sit?M5.sit(c,c2):''):'');
 if(o.skirt)s+=P(`M33 ${77+b2} Q50 ${75+b2} 67 ${77+b2} L71 ${89+b2} Q50 ${94+b2} 29 ${89+b2}Z`,o.skirt)+SL(`M30.6 ${88+b2} Q50 ${93+b2} 69.4 ${88+b2}`,'#FFFFFF',1.2,' opacity=".6"');
 s+=o.pat==='star'?P(star5(56,74+b2,2.6),'#FFFFFF',' opacity=".9"'):o.pat==='dot'?[[44,72],[55,76],[48,82]].map(([a,b])=>C(a,b+b2,1.6,'#FFFFFF',' opacity=".8"')).join(''):'';
 // 手（上段是毛色／膚色，從肩膀出來）
 const W=6.4,ac=c,ac2=c2,L=34.6,Rr=65.4,y0=60+b2,hd=ad?6:0;let ar='';
 if(pose==='wave')ar=arm(L,y0,33,76+b2+hd,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,44+b2,ac,ac2,W)}</g>`;
 else if(pose==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,66+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,66+b2,ac,ac2,W)}</g>`;
 else if(pose==='play'||pose==='paint'){const pr=o.prop||'drum';const hp={drum:[[36,68],[64,68]],flute:[[34,50],[60,49]],violin:[[38,58],[66,66]],guitar:[[42,72],[58,62]],tri:[[34,68],[64,70]],maracas:[[32,70],[68,70]],tamb:[[34,74],[68,66]],brush:[[33,77],[68,62]],script:[[42,70],[58,70]],ribbon:[[33,77],[68,72]],flower:[[33,77],[66,74]],star:[[33,77],[68,72]],card:[[52,66],[66,66]]}[pr]||[[33,77],[67,77]];
  ar=arm(L,y0,hp[0][0],hp[0][1]+b2,ac,ac2,W)+arm(Rr,y0,hp[1][0],hp[1][1]+b2,ac,ac2,W)+(MPROP[pr]?`<g transform="translate(0 ${b2})">${MPROP[pr]()}</g>`:'')}
 else if(pose==='stretch')ar=`<g class="a31xwv" style="transform-box:view-box;transform-origin:${L}px ${y0}px;animation-duration:2.4s">${arm(L,y0,30,40+b2,ac,ac2,W)}</g><g class="a31xwv" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px;animation-duration:2.4s;animation-delay:-1.2s">${arm(Rr,y0,70,40+b2,ac,ac2,W)}</g>`;
 else if(pose==='chalk')ar=arm(L,y0,33,77+b2,ac,ac2,W)+arm(Rr,y0,62,84+b2,ac,ac2,W)+R(60,84+b2,4,8,o.chalk||'#FF9AB8',1.4);
 else if(pose==='push')ar=arm(L,y0,40,72+b2,ac,ac2,W)+arm(Rr,y0,60,72+b2,ac,ac2,W);
 else if(pose==='pat'){const pt=o.patTo||[84,70];ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+`<g class="a31xpat" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,pt[0],pt[1]+b2,ac,ac2,W)}</g>`}   // 輕輕拍：右手伸出去（o.patTo＝手的位置）
 else if(pose==='hold')ar=arm(L,y0,42,70+b2,ac,ac2,W)+arm(Rr,y0,58,70+b2,ac,ac2,W)+(o.item?T(50,70+b2,1,o.item):'')+C(42,70+b2,3.4,ac)+C(58,70+b2,3.4,ac);
 else if(sit&&o.arms==='clap')ar=`<g class="a31xclap" style="transform-box:view-box;transform-origin:${L}px ${y0}px">${arm(L,y0,47,68+b2,ac,ac2,W)}</g><g class="a31xclap a31xclap2" style="transform-box:view-box;transform-origin:${Rr}px ${y0}px">${arm(Rr,y0,53,68+b2,ac,ac2,W)}</g>`;
 else if(sit&&o.arms==='wave')ar=arm(L,y0,34,78+b2,ac,ac2,W)+`<g class="a31xarm a31xwv" style="transform-box:fill-box;transform-origin:0% 100%">${arm(Rr,y0,76,46+b2,ac,ac2,W)}</g>`;
 else ar=arm(L,y0,33,77+b2+hd,ac,ac2,W)+arm(Rr,y0,67,77+b2+hd,ac,ac2,W);
 if(o.hold)ar+=`<g transform="translate(0 ${b2})">${MPROP[o.hold]?MPROP[o.hold]():''}</g>`;
 // 頭（和身體同一個漸層，底下沒有一圈邊）
 const hy=36+by;let h='';
 const ears={bunny:()=>E(42,hy-20,4.4,12,c,' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,4.4,12,c,' transform="rotate(8 58 '+(hy-20)+')"')+E(42,hy-20,2,8,'#FFC8D4',' transform="rotate(-8 42 '+(hy-20)+')"')+E(58,hy-20,2,8,'#FFC8D4',' transform="rotate(8 58 '+(hy-20)+')"'),
  cat:()=>P(`M33 ${hy-6} L34 ${hy-22} L45 ${hy-14}Z M67 ${hy-6} L66 ${hy-22} L55 ${hy-14}Z`,c)+P(`M35.6 ${hy-9} L36 ${hy-18} L42 ${hy-13}Z M64.4 ${hy-9} L64 ${hy-18} L58 ${hy-13}Z`,'#FFC0CC'),
  human:()=>'',
  bear:()=>C(35,hy-12,6,c)+C(65,hy-12,6,c)+C(35,hy-12,3,c2)+C(65,hy-12,3,c2),
  puppy:()=>'',piglet:()=>P(`M36 ${hy-9} L37 ${hy-19} L45 ${hy-13}Z M64 ${hy-9} L63 ${hy-19} L55 ${hy-13}Z`,c2),
  mouse:()=>C(33,hy-12,8,c)+C(67,hy-12,8,c)+C(33,hy-12,5,'#FFC8D4')+C(67,hy-12,5,'#FFC8D4'),chick:()=>SL(`M50 ${hy-16} q-2 -6 2 -8 M50 ${hy-16} q3 -5 6 -4`,c2,1.6),
  lamb:()=>E(32,hy-2,6,3,c2,' transform="rotate(20 32 '+(hy-2)+')"')+E(68,hy-2,6,3,c2,' transform="rotate(-20 68 '+(hy-2)+')"')};
 const [hb,hf]=kind==='human'?hairMK(o.hairS||HAIRS31[hsum31(cl+kind)%5],o.hc||HAIRC31[hsum31(cl)%4],hy):['',''];
 h+=hb+(o.ear!=null?o.ear:M5?M5.ear(kind,hy,gH,c,c2):(ears[kind]||ears.bear)());
 if(o.under)h=o.under+h;
 if(M5)h+=M5.head(kind,hy,gH,c,c2)+(o.ear==null||kind==='lamb'?M5.over(kind,hy,gH,c,c2):'');
 else{h+=C(50,hy,16,`url(#${gH})`)+hi(44,hy-9,4.4,2,.45,-20);
 if(kind==='lamb')h+=[[38,hy-12],[44,hy-15],[50,hy-16],[56,hy-15],[62,hy-12]].map(([x,y])=>C(x,y,4,'#FFFFFF')).join('');
 if(kind==='puppy'&&o.ear==null)h+=E(34,hy-2,5,9,'#B8885A',' transform="rotate(18 34 '+hy+')"')+E(66,hy-2,5,9,'#B8885A',' transform="rotate(-18 66 '+hy+')"')}
 if(o.faceX)h+=o.faceX;
 {const h0=h.length;
  if(M5)h+=M5.stripe(kind,hy,c2)+(o.faceX?'':M5.muz(kind,hy,c));else{if(kind==='cat')h+=SL(`M46 ${hy-14} v4 M50 ${hy-15} v5 M54 ${hy-14} v4`,c2,1.6);
  if(kind==='bear'||kind==='puppy')h+=E(50,hy+6,7,5,lt(c,.4))}
  // 眼睛一定看得到（開心也是睜眼）
  if(!o.noEyes)h+=o.happy?eye(44,hy-.4,2.6,3.1)+eye(56,hy-.4,2.6,3.1):`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,hy,2.4,2.9)}${eye(56,hy,2.4,2.9)}</g>`;
  h+=cheek(39.6,hy+5,2.4,.6)+cheek(60.4,hy+5,2.4,.6);
  if(M5)h+=M5.nose(kind,hy,c,c2)+(o.mouth==='sad'&&o.tear?P(`M${57} ${hy+3} q2.4 4.6 0 7 q-2.4 -2.4 0 -7z`,'#7EC6F0'):'')+M5.mouth(kind,hy,o.mouth==='sad'?'sad':o.mouth==='o'?'o':pose==='clap'||o.happy||pose==='play'&&o.prop!=='flute'?'open':'',pose==='play'&&o.prop==='flute')+M5.whisk(kind,hy);
  else{if(kind==='piglet')h+=E(50,hy+5,4.4,3,c2)+C(48.6,hy+5,.9,'#C86A84')+C(51.4,hy+5,.9,'#C86A84');
  else if(kind==='chick')h+=P(`M47 ${hy+4} L53 ${hy+4} L50 ${hy+8}Z`,'#FF9A3A');
  else if(kind==='human')h+=E(50,hy+4,1.2,.9,'#E8A898');
  else h+=E(50,hy+4,1.8,1.3,kind==='bunny'||kind==='mouse'?'#FF8FA8':'#5A3A3A');
  if(o.mouth==='sad')h+=SL(`M47 ${hy+9} Q50 ${hy+6.6} 53 ${hy+9}`,'#5A3A3A',1.2)+(o.tear?P(`M${57} ${hy+2} q2 4 0 6 q-2 -2 0 -6z`,'#7EC6F0'):'');
  else if(o.mouth==='o')h+=E(50,hy+8,1.8,2,'#6A2A3A');
  else if(kind!=='chick')h+=(pose==='clap'||o.happy||pose==='play'&&o.prop!=='flute')?openM(50,hy+8,2,1.8):pose==='play'&&o.prop==='flute'?'':smile(50,hy+8,2,1.4,'#5A3A3A',1.1);
  if(kind==='cat'||kind==='mouse')h+=SL(`M40 ${hy+5} l-6 -1 M40 ${hy+7} l-6 1 M60 ${hy+5} l6 -1 M60 ${hy+7} l6 1`,'#FFFFFF',.7,' opacity=".9"')}
  if(o.look){h=h.slice(0,h0)+`<g transform="translate(${n(o.look*3.6)} 0)">${h.slice(h0)}</g>`}}
 h+=hf;
 if(o.hat)h+=o.hat==='crown'?P(`M40 ${hy-12} L42 ${hy-20} L46 ${hy-15} L50 ${hy-22} L54 ${hy-15} L58 ${hy-20} L60 ${hy-12}Z`,'#FFCB4D'):o.hat==='bow'?P(`M56 ${hy-14} q6 -6 10 -1 q-4 4 -10 1z M56 ${hy-14} q6 6 10 1 q-4 -4 -10 -1z`,'#FF8FB8')+C(57,hy-14,1.8,'#FF6FA0'):
  o.hat==='beret'?E(50,hy-14,13,4.4,'#E85A7A')+C(50,hy-19,2,'#E85A7A'):o.hat==='ears'?P(`M38 ${hy-10} L40 ${hy-22} L47 ${hy-14}Z M62 ${hy-10} L60 ${hy-22} L53 ${hy-14}Z`,'#3A3A4A')+R(36,hy-13,28,3,'#3A3A4A',1.5):'';
 if(o.headX)h+=o.headX;
 if(o.bow)h=`<g transform="translate(0 7) rotate(${o.look?o.look*4:0} 50 ${hy+16})">${h}</g>`;
 if(ad)h=`<g transform="translate(0 ${bA}) translate(50 ${52+by}) scale(${K}) translate(-50 ${-(52+by)})">${h}</g>`;
 return s+ar+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%;animation-duration:${(3.6+(kind.length%4)*.5).toFixed(1)}s">${h}</g>`}
// 放到場景：腳底在 (x,y)，k＝大小（1＝高 94）
const benchSeat=(x,y,w,s,c='#E8B87A')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-12,w,10,c,4)+R(-w/2,-12,w,3,lt(c,.3),2)+R(-w/2+6,-2,5,8,dk(c,.2),1)+R(w/2-11,-2,5,8,dk(c,.2),1));
// 觀眾（坐著、斜側面看舞台；有的轉頭看鏡頭笑、揮手、拍手）：side＝1 看右邊、-1 看左邊
const audM=(x,y,k,kind,cl,side,v=0)=>kidM(x,y,k,kind,{pose:'sit',cl,look:v===2?0:side,happy:v===2||v===3,arms:v===1?'clap':v===3?'wave':''});
const kidM=(x,y,k,kind,o={})=>{const inner=T(x-50*k,y-94*k,k,MK(kind,o));return o.walk?`<g class="a31xwk" style="animation-duration:${o.du||20}s;animation-delay:-${o.dl||0}s">${inner}</g>`:inner};

/* ---- e_props：第十一季場景用的小物件（學校、教室、操場、禮堂、書桌） ---- */
// 小朋友（動物）全身：圓潤小身體＋書包＋黃色通學帽（場景路人用；很小、左右走、會眨眼）
const kid=(x,y,s,kind,c,o={})=>critter(x,y,s,kind,c,Object.assign({bag:'#FF8FB8',hat:'#FFD84A'},o));
// 麻雀（跳跳）
const sparrow=(x,y,s,dl=0)=>`<g class="rd4bob" style="animation-duration:${(2.4+dl%1.4).toFixed(1)}s;animation-delay:-${dl}s">${T(x,y,s,shd(0,0,6,1.2)+SL('M-1 -1 v-3 M2 -1 v-3','#C8884A',1)+E(0,-7,6,4.4,'#B8865A')+E(1,-6,3.6,2.6,'#F4E4CC')+C(5,-10,3.4,'#9A6A42')+C(6.2,-10.6,.8,'#2A1E36')+P('M8.4 -10 l3 .8 l-3 .8z','#5A4A3A')+P('M-6 -8 l-5 -2 l2 4z','#8A5E3A')+E(-1,-8,3.4,2,'#8A5E3A',' transform="rotate(-20 -1 -8)"'))}</g>`;
// 飄落的葉子
const leaves=(x,y,s,k,seed,cols=['#8ED27A','#FFCB4D','#6CC46A'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const lx=x+(r()-.5)*120*s,ly=y+r()*40*s;
 d+=`<g class="a31xleaf" style="animation-delay:-${(r()*9).toFixed(1)}s;animation-duration:${(8+r()*5).toFixed(1)}s">${E(lx,ly,4*s,2*s,cols[i%cols.length],` transform="rotate(${Math.round(r()*180)} ${n(lx)} ${n(ly)})"`)}</g>`}return d};
// 大樹（圓圓的樹冠，部分會輕晃）
const bigTree=(x,y,s,c='#5DB866',o={})=>{let d=shd(0,2,54,6)+P('M-9 0 Q-6 -40 -12 -64 M9 0 Q6 -40 12 -64','none',' stroke="#9A6A42" stroke-width="7" stroke-linecap="round"')+R(-9,-60,18,60,'#A8744A',6)+SL('M-3 -10 V-50','#C8925A',2,' opacity=".6"');
 d+=`<g class="rd4sw" style="animation-duration:7s">`+C(-40,-80,32,dk(c,.12))+C(36,-82,34,dk(c,.1))+C(0,-104,42,c)+C(-26,-118,28,lt(c,.08))+C(28,-120,26,lt(c,.12))+C(0,-70,30,c)+hi(-14,-128,12,5,.35,-20)+
  [[-30,-96],[20,-110],[36,-86],[-8,-84],[-40,-70]].map(([a,b],i)=>C(a,b,3.4,i%2?'#FFFFFF':'#FFB8CC',' opacity=".75"')).join('')+(o.nest?E(30,-96,9,4,'#9A6A42')+C(26,-100,3.4,'#8ECAF0')+C(33,-101,3.4,'#8ECAF0'):'')+'</g>';
 return T(x,y,s,d)};
// 長椅
const bench=(x,y,s,c='#C8925A')=>T(x,y,s,shd(0,2,32,3)+R(-30,-22,60,5,c,2)+R(-30,-14,60,5,dk(c,.08),2)+R(-28,-30,56,5,lt(c,.1),2)+R(-26,-12,4,12,'#7A6A8A',1)+R(22,-12,4,12,'#7A6A8A',1)+hi(-20,-29,8,1,.4));
// 國旗旗桿（臺灣國旗：紅底、藍色左上角、白色太陽 12 道光芒）
const flagTW=(w)=>{const h=w*2/3;let d=R(0,0,w,h,'#E8303A')+R(0,0,w/2,h/2,'#1E3A9A');const cx=w/4,cy=h/4,r1=h*.15,r2=h*.2;
 for(let i=0;i<12;i++){const a=i*30*D2R,b=(i*30+15)*D2R,c2=(i*30-15)*D2R;d+=P(`M${n(cx+r2*1.5*Math.cos(a))} ${n(cy+r2*1.5*Math.sin(a))} L${n(cx+r1*Math.cos(b))} ${n(cy+r1*Math.sin(b))} L${n(cx+r1*Math.cos(c2))} ${n(cy+r1*Math.sin(c2))}Z`,'#FFFFFF')}
 return d+C(cx,cy,r1*.95,'#1E3A9A')+C(cx,cy,r1*.8,'#FFFFFF')};
const flagpole=(x,y,s)=>T(x,y,s,shd(0,2,14,2.4)+R(-10,-6,20,6,'#C8C0D8',2)+R(-2,-150,4,146,'#E4E0EC',2)+C(0,-152,4,'#FFCB4D')+`<g class="a31xfl" style="animation-duration:2.8s">${T(2,-146,1,flagTW(42))}</g>`);
// 學校大樓（奶油色牆、磚紅色走廊、一排排窗戶、中間鐘塔；沒有校名、校徽、文字）
const school=(x,y,s,o={})=>{const fl=o.fl||3,w=o.w||340,fh=44,h=fl*fh+16;let d=shd(0,3,w/2+14,6);
 d+=R(-w/2,-h,w,h,'#FFF2DE',3)+R(-w/2,-h,w,5,'#F6DCC0',2);
 for(let f=0;f<fl;f++){const fy=-h+14+f*fh;
  for(let wx=-w/2+10;wx<w/2-30;wx+=33){if(Math.abs(wx+12)<30&&f===fl-1)continue;d+=R(wx,fy+4,24,24,'#BFE6FA',3)+R(wx+2,fy+6,7,20,'#FFFFFF',1.6,' opacity=".5"')+R(wx,fy+16,24,2,'#FFFFFF',0,' opacity=".6"');
   if((wx*7+f*13)%5===0)d+=P(`M${wx+2} ${fy+6} Q${wx+8} ${fy+16} ${wx+4} ${fy+26} H${wx+2}Z`,'#FFB8CC',' opacity=".8"');
   if((wx*3+f*11)%7===0)d+=C(wx+18,fy+24,3,'#6CC46A')+R(wx+15,fy+25,6,3,'#E8896A',1)}
  d+=R(-w/2,fy+fh-10,w,5,'#E8896A',1)+R(-w/2,fy+fh-5,w,3,'#F2A88A',0)}
 for(let px=-w/2+4;px<w/2;px+=66)d+=R(px,-h+8,4,h-8,'#F6DCC0',1);
 d+=P(`M${-w/2-12} ${-h+2} L${-w/2+14} ${-h-20} H${w/2-14} L${w/2+12} ${-h+2}Z`,'#E07A5A')+R(-w/2-12,-h,w+24,5,'#C8604A',2)+hi(-w/4,-h-12,w/6,2,.35);
 // 入口（中間一樓，玻璃門）
 d+=R(-30,-40,60,40,'#E8896A',4)+R(-24,-34,48,34,'#CDEBFA',3)+SL('M0 -34 V0','#FFFFFF',1.6)+R(-34,-46,68,8,'#C8604A',3);
 // 鐘塔（時間 7:50 左右，早上）
 const tw=-h-62;d+=R(-28,tw,56,64,'#FFE8CC',3)+R(-28,tw,56,5,'#F6DCC0',2)+P(`M-36 ${tw} L0 ${tw-34} L36 ${tw}Z`,'#E07A5A')+C(0,tw+28,17,'#FFFFFF')+C(0,tw+28,17,'none',' stroke="#E8896A" stroke-width="2.6"')+
  [0,90,180,270].map(a=>C(13*Math.cos(a*D2R),tw+28+13*Math.sin(a*D2R),1.4,'#C8A8D8')).join('')+SL(`M0 ${tw+28} L-2 ${tw+17} M0 ${tw+28} L9 ${tw+31}`,'#5A4A6A',2.2)+C(0,tw+28,2,'#5A4A6A')+
  P(`M-6 ${tw-34} h12 v-4 h-12z`,'#FFCB4D')+T(0,tw-44,1,`<g class="rd4sw">${C(0,0,6,'#FFCB4D')+P('M-6 0 Q0 9 6 0Z','#F2B020')+hi(-2,-2,1.6,1,.6)}</g>`);
 return T(x,y,s,d)};
// 簡單的遠景樹（一排圓圓的）
const treeRow=(W,y,s,seed,c='#7CC872')=>{const r=rng(seed);let d='';for(let x=-380;x<W+380;x+=46*s+r()*30*s){const k=(.8+r()*.5)*s;d+=T(x,y,k,R(-3,-14,6,14,'#A8744A',2)+C(0,-26,18,r()<.5?c:dk(c,.08))+C(-10,-20,11,lt(c,.08))+hi(-6,-34,5,2,.3))}return d};
// 溜滑梯（平台＋屋頂＋梯子＋滑道）
const slide=(x,y,s)=>T(x,y,s,shd(10,2,80,6)+R(-40,-86,6,86,'#7EC6F0',2)+R(-2,-86,6,86,'#7EC6F0',2)+[0,1,2,3,4,5].map(i=>R(-38,-14-i*13,36,4,'#FFCB4D',2)).join('')+
 R(-44,-92,52,8,'#FF8A80',3)+P('M-48 -92 L-18 -122 L12 -92Z','#B8A4F4')+P('M-18 -122 L-6 -110 L-30 -110Z','#D0C2FA')+R(-46,-94,56,3,'#FFFFFF',1,' opacity=".4"')+
 P('M8 -90 Q30 -88 52 -40 Q62 -16 86 -10 L88 0 Q56 2 44 -30 Q30 -70 8 -78Z','#FFB84A')+P('M10 -86 Q30 -84 48 -42 Q58 -20 84 -12','none',' stroke="#FFE08A" stroke-width="3" stroke-linecap="round"')+R(80,-10,10,10,'#E89A3A',2));
// 盪鞦韆（架子＋兩個鞦韆，一個有小朋友在盪）
const swingSet=(x,y,s,kc='#F4E0C8')=>{const sw=(cx,who,dl)=>`<g class="a31xhang" style="transform-box:view-box;transform-origin:${cx}px -96px;animation-duration:2.6s;animation-delay:-${dl}s">${SL(`M${cx-10} -96 V-30 M${cx+10} -96 V-30`,'#B8AEDC',1.6)+R(cx-13,-32,26,5,'#FF8A80',2)+(who?T(cx,-30,1.6,E(0,-6,6,6,kc)+C(-4,-17,2.6,kc)+C(4,-17,2.6,kc)+C(0,-14,7,kc)+C(-2.4,-14.4,.9,'#2A1E36')+C(2.4,-14.4,.9,'#2A1E36')+cheek(-4,-12,1.2,.7)+cheek(4,-12,1.2,.7)+P('M-7 -19 Q0 -25 7 -19Z','#FFD84A')+SL('M-3 0 l-3 5 M3 0 l3 5',kc,2.4)):'')}</g>`;
 return T(x,y,s,shd(0,2,60,4)+SL('M-54 0 L-44 -98 L-34 0 M34 0 L44 -98 L54 0','#7A8AD8',4)+R(-46,-100,92,6,'#7A8AD8',3)+sw(-18,true,0)+sw(18,false,1.3))};
// 跳格子（粉筆畫的格子：單格雙格，格子裡是小圓點，不寫字）
const hopGrid=(x,y,s,c='#FFFFFF')=>{const cell=(cx,cy)=>R(cx-11,cy-8,22,16,'none',1,` stroke="${c}" stroke-width="1.8" opacity=".9"`);let d='';
 const L=[[0,0],[0,-16],[-11,-32],[11,-32],[0,-48],[-11,-64],[11,-64],[0,-80]];L.forEach(([a,b],i)=>{d+=cell(a,b);d+=Array.from({length:Math.min(i+1,5)},(_,k)=>C(a-6+k*3,b,1,c,' opacity=".9"')).join('')});
 d+=P('M0 -96 Q-12 -96 -11 -88 H11 Q12 -96 0 -96Z','none',` stroke="${c}" stroke-width="1.8" opacity=".9"`)+P(star5(18,-4,4),'#FFCB4D',' opacity=".8"')+C(-20,-30,4,'none',' stroke="#FF9AB8" stroke-width="1.6"');
 return T(x,y,s,`<g transform="skewX(-14) scale(1 .62)">${d}</g>`+beanbag(16,-46,20))};
// 飲水機（不鏽鋼，水龍頭；旁邊小水滴）
const fountain=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+R(-12,-34,24,34,'#D8DEEA',3)+R(-12,-34,24,6,'#EEF2F8',2)+R(-8,-26,16,10,'#BFC8D8',2)+R(-2,-40,4,7,'#A8B4C8',1)+`<g class="rd4tw">${P('M4 -38 q2 3 0 5 q-2 -2 0 -5z','#7EC6F0')}</g>`+hi(-8,-30,2,6,.4));
// 黑板（綠色，上面是粉筆畫：太陽、花、星星、ㄅ形狀的小圖，不寫字）
const chalkboard=(x,y,s,w=180,h=96)=>T(x,y,s,R(-w/2-6,-h-6,w+12,h+12,'#C8925A',4)+R(-w/2,-h,w,h,'#3E7A5E',2)+R(-w/2,-h,w,h*.3,'#4A8A6A',2,' opacity=".5"')+
 C(-w/2+28,-h+26,12,'none',' stroke="#FFF2A8" stroke-width="2"')+[0,45,90,135,180,225,270,315].map(a=>SL(`M${n(-w/2+28+16*Math.cos(a*D2R))} ${n(-h+26+16*Math.sin(a*D2R))} l${n(5*Math.cos(a*D2R))} ${n(5*Math.sin(a*D2R))}`,'#FFF2A8',1.6)).join('')+
 [[0,-h+40],[26,-h+52],[-22,-h+60]].map(([a,b],i)=>P(star5(a,b,6),['#FFFFFF','#FFB8CC','#B8E4FF'][i],' opacity=".85"')).join('')+
 SL(`M${w/2-50} ${-28} q6 -14 12 0 q6 -14 12 0 q6 -14 12 0`,'#FFFFFF',1.8,' opacity=".8"')+C(w/2-24,-h+30,9,'none',' stroke="#FFB8CC" stroke-width="1.8"')+SL(`M${w/2-24} ${-h+39} V${-h+60} M${w/2-30} ${-h+48} q6 4 12 0`,'#8ED27A',1.6)+
 R(-w/2-6,-4,w+12,7,'#B07A4A',2)+R(-w/2+20,-6,10,3,'#FFFFFF',1)+R(-w/2+36,-6,8,3,'#FFB8CC',1)+R(w/2-40,-7,14,4,'#E8D8C8',1));
// 課表（圖示，不是字）：5 天 × 4 節
const ICO=[(x,y)=>R(x-5,y-4,10,8,'#7EC6F0',1.4)+SL(`M${x} ${y-4} V${y+4}`,'#FFFFFF',1),            // 書
 (x,y)=>SL(`M${x-2} ${y+3} V${y-5} L${x+4} ${y-6} V${y+2}`,'#B48CF0',1.6)+C(x-3,y+3,2.2,'#B48CF0')+C(x+3,y+2,2.2,'#B48CF0'), // 音樂
 (x,y)=>C(x,y,4.6,'#FF8A80')+SL(`M${x-4.6} ${y} Q${x} ${y+3} ${x+4.6} ${y}`,'#FFFFFF',1),                                     // 球
 (x,y)=>SL(`M${x-4} ${y+4} L${x+3} ${y-3}`,'#C8925A',2)+C(x+4,y-4,2.4,'#FF9AB8'),                                              // 畫筆
 (x,y)=>C(x,y+1,4,'#FF6A5A')+SL(`M${x} ${y-3} q1 -2 3 -3`,'#5DAA5A',1.2),                                                    // 蘋果（午餐）
 (x,y)=>P(star5(x,y,4.6),'#FFCB4D')];                                                                                          // 星星
const timetable=(x,y,s,seed=62)=>{const r=rng(seed);let d=R(-44,-38,88,76,'#FFFFFF',4)+R(-44,-38,88,12,'#FFD8E4',4)+R(-44,-30,88,4,'#FFD8E4');
 ['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'].forEach((c,i)=>d+=C(-32+i*16,-32,3.4,c));
 for(let rr=0;rr<4;rr++)for(let cc=0;cc<5;cc++){const cx=-32+cc*16,cy=-16+rr*14;d+=R(cx-7,cy-6,14,12,rr%2?'#F6F2FC':'#FFFFFF',1.6);d+=ICO[Math.floor(r()*ICO.length)](cx,cy)}
 return T(x,y,s,shd(0,40,40,2,.1)+d+C(0,-42,2.6,'#FF8A80')+hi(-36,-34,8,1.4,.4))};
// 書包（打開的，裡面有書）
const schoolBag=(x,y,s,c='#FF8FB8',open=true)=>T(x,y,s,shd(0,1,22,3)+(open?R(-12,-42,6,20,'#7EC6F0',1)+R(-4,-46,6,24,'#FFCB4D',1)+R(4,-40,6,18,'#8ED27A',1):'')+R(-20,-30,40,30,c,7)+P('M-20 -24 Q0 -40 20 -24 V-16 H-20Z',dk(c,.12))+R(-6,-14,12,8,lt(c,.3),2)+C(0,-10,1.6,'#FFE08A')+
 SL('M-14 -30 Q-18 -44 -6 -44 M14 -30 Q18 -44 6 -44','#E2607A',2.4)+hi(-14,-24,3,2,.4)+R(-17,-6,10,5,'#FFFFFF',1.4)+P(star5(-12,-3.6,1.6),'#FFCB4D'));
// 名字貼紙（一張貼紙：皇冠、星星小牌子，不寫字）
const stickerSheet=(x,y,s,rot=-8)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-18,-13,36,26,'#FFFFFF',2)+R(-18,-13,36,26,'none',2,' stroke="#E8E0F2" stroke-width="1"')+[[-9,-5],[9,-5],[-9,6],[9,6]].map(([a,b],i)=>R(a-7,b-4,14,8,['#FFE08A','#FFD8E4','#D8ECFF','#E0F4D8'][i],3)+P(star5(a-3.6,b,2),'#FF9AB8')+R(a-.4,b-1,5,2,'#C8B8E0',1)).join('')}</g>`);
// 鬧鐘
const alarm=(x,y,s,c='#FF8A80')=>T(x,y,s,shd(0,1,12,2)+C(-7,-24,4,dk(c,.1))+C(7,-24,4,dk(c,.1))+C(0,-14,12,c)+C(0,-14,9,'#FFFFFF')+SL('M0 -14 L0 -21 M0 -14 L5 -12','#5A4A6A',1.6)+R(-9,-3,4,4,'#B8AEDC',1)+R(5,-3,4,4,'#B8AEDC',1)+hi(-5,-20,2,1,.6));
// 檯燈（暖光）
const lamp=(x,y,s)=>T(x,y,s,`<g class="rd4tw" style="animation-duration:5s">${P('M-6 -62 L-46 8 H40 Z','#FFF2B8',' opacity=".35"')}</g>`+shd(0,1,16,2.4)+R(-14,-5,28,5,'#B8A4F4',2)+SL('M0 -5 L-8 -40 L2 -62','#9A88E0',3.4)+P('M-14 -70 Q2 -84 16 -66 L8 -58 Q0 -66 -8 -60Z','#B8A4F4')+E(2,-61,6,2.4,'#FFF6C8'));
// 小盆栽
const plantPot=(x,y,s,c='#E8896A')=>T(x,y,s,shd(0,0,10,1.6)+P('M-8 0 Q-10 -8 -9 -12 H9 Q10 -8 8 0Z',c)+R(-10,-14,20,4,dk(c,.1),2)+`<g class="rd4sw">${E(-4,-22,4,9,'#6CC46A',' transform="rotate(-20 -4 -22)"')+E(4,-24,4,10,'#5DAA5A',' transform="rotate(18 4 -24)"')+E(0,-28,3.4,8,'#7CD27A')}</g>`);
// 金魚缸
const fishBowl=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+C(0,-16,16,'#DFF4FF',' opacity=".9"')+P('M-15 -12 Q0 -6 15 -12 Q14 0 0 1 Q-14 0 -15 -12Z','#9AD8F6',' opacity=".8"')+R(-10,-32,20,4,'#C8E8F8',2)+
 `<g class="a31xswim" style="animation-duration:5s">${E(-2,-12,4.4,3,'#FF9A4A')+P('M2 -12 l4 -3 v6z','#FF9A4A')+C(-4,-13,.8,'#2A1E36')}</g>`+`<g class="rd4up" style="animation-duration:4s">${C(4,-18,1.2,'#FFFFFF')}</g>`+hi(-8,-24,3,5,.55,-20));
// 睡覺的小貓（尾巴會搖、身體輕輕起伏）
const sleepCat=(x,y,s,c='#F4C890')=>T(x,y,s,E(0,2,30,6,'#B8A4F4')+E(0,0,28,5,'#D8CCFA')+`<g class="a31xtl" style="transform-box:fill-box;transform-origin:100% 50%">${SL('M-14 -4 Q-30 -6 -26 -16',c,4)}</g>`+
 `<g class="rd4bob" style="animation-duration:3.6s">${E(0,-8,16,9,c)+C(12,-12,8,c)+P('M7 -18 L9 -24 L13 -19Z M14 -19 L18 -24 L19 -17Z',c)+SL('M9 -12 q1.6 1.4 3.2 0 M14 -12 q1.6 1.4 3.2 0','#5A3A3A',1)+cheek(10,-9,1.4,.6)+cheek(17,-9,1.4,.6)+SL('M-6 -14 q3 -2 6 0 M-2 -6 q3 -2 6 0','#E8A860',1.4,' opacity=".6"')}</g>`+
 `<g class="a31xst" style="animation-duration:3.6s">${SL('M24 -24 h4 l-4 5 h4','#8A7AD8',1.2)}</g>`);
// 窗戶（白天或晚上）
const windowV=(x,y,s,night,w=120,h=100)=>{const g=uid('wn');let d=`<defs>${lg(g,night?[[0,'#4A5ABE'],[1,'#8A86DE']]:[[0,'#9ED8F8'],[1,'#E0F4FF']])}</defs>`+R(-w/2-6,-h-6,w+12,h+12,'#FFFFFF',4)+R(-w/2,-h,w,h,`url(#${g})`,2);
 if(night){d+=P(`M${w/4} ${-h*.72} a12 12 0 1 0 8 18 a9 9 0 1 1 -8 -18z`,'#FFF2B8')+[[-.3,-.8],[-.1,-.55],[.1,-.85],[-.38,-.4],[.36,-.3]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.7}s">${P(star5(a*w,b*h,2.6+i%2),'#FFFFFF')}</g>`).join('')+
  E(0,-8,w/2,12,'#5A7AC8',' opacity=".6"')+[[-.3,-.24],[.15,-.18],[.32,-.36]].map(([a,b],i)=>`<g class="rd4fl" style="animation-delay:-${i*2}s">${C(a*w,b*h,1.8,'#FFF29A')+C(a*w,b*h,4,'#FFF29A',' opacity=".3"')}</g>`).join('')}
 else d+=C(w*.28,-h*.72,10,'#FFF2B8')+`<g class="rd4dr" style="animation-duration:30s">${cloud(-w*.18,-h*.6,.32)}</g>`+
  // 場景升級（n31d4 開著、不是 lite）：窗外遠遠的山和房子（越遠越淡）
  ((()=>{try{return typeof G.__b31up==='function'&&G.__b31up()}catch(e){return false}})()?P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.5} ${-w*.08} ${-h*.36} Q${w*.12} ${-h*.56} ${w*.32} ${-h*.38} L${w/2} ${-h*.42} V0 H${-w/2}Z`,'#C4D4EE',' opacity=".7"')+
   [[-.46,.22,.16],[-.28,.3,.12],[-.14,.18,.14],[.04,.26,.12],[.2,.2,.16],[.36,.3,.12]].map(([a,b,c])=>R(a*w,-h*b,c*w,h*b,'#D4DEF0',1,' opacity=".85"')+R(a*w+c*w*.25,-h*b+h*.05,c*w*.2,h*.04,'#FFFFFF',.5,' opacity=".7"')).join(''):'')+C(-w*.3,-12,22,'#8ED27A')+C(-w*.1,-6,18,'#7CC46A')+C(w*.3,-8,20,'#8ED27A');
 d+=SL(`M0 ${-h} V0 M${-w/2} ${-h/2} H${w/2}`,'#FFFFFF',4);
 return T(x,y,s,d)};
const curtains=(x,y,s,w,h,c='#FFB8CC')=>T(x,y,s,`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6s">${P(`M${-w/2-14} ${-h-10} Q${-w/2+16} ${-h/2} ${-w/2-4} 0 H${-w/2-22} V${-h-10}Z`,c)+SL(`M${-w/2-16} ${-h} V-6`,lt(c,.3),1.4,' opacity=".6"')}</g>`+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:6.6s">${P(`M${w/2+14} ${-h-10} Q${w/2-16} ${-h/2} ${w/2+4} 0 H${w/2+22} V${-h-10}Z`,c)}</g>`+R(-w/2-26,-h-14,w+52,6,'#C8925A',3));
// 氣球（一串，會上下飄）
const balloons=(x,y,s,cols,dl=0)=>`<g class="rd4bob" style="animation-duration:4.6s;animation-delay:-${dl}s">${T(x,y,s,cols.map((c,i)=>{const bx=(i-(cols.length-1)/2)*14,by=-60-(i%2)*14;return SL(`M0 0 Q${bx*.4} ${by/2} ${bx} ${by+12}`,'#C8C0D8',.9)+E(bx,by,9,11,c)+P(`M${bx-2} ${by+11} h4 l-2 3z`,dk(c,.1))+hi(bx-3,by-4,2.4,3.4,.55,-20)}).join(''))}</g>`;
// 彩色紙花（往下飄）
const confetti=(W,H,s,k,seed)=>{const r=rng(seed);let d='';const cs=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'];for(let i=0;i<k;i++){const x=-200+r()*(W+400),y=r()*H*.5;
 d+=`<g class="a31xconf" style="animation-delay:-${(r()*8).toFixed(1)}s;animation-duration:${(7+r()*5).toFixed(1)}s">${i%3?R(x,y,5*s,3*s,cs[i%6],1,` transform="rotate(${Math.round(r()*90)} ${n(x)} ${n(y)})"`):C(x,y,2.4*s,cs[i%6])}</g>`}return d};
// 掛布條（沒有字：星星、愛心、大星星）
const banner=(x,y,s,w=300)=>T(x,y,s,SL(`M${-w/2-20} -10 Q0 6 ${w/2+20} -10`,'#C8B8E0',1.6)+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-8} 30 Q0 44 ${-w/2+8} 30Z`,'#FFF6E0')+P(`M${-w/2} -8 Q0 6 ${w/2} -8 L${w/2-2} 4 Q0 18 ${-w/2+2} 4Z`,'#FF9AB8')+
 P(star5(0,18,13),'#FFCB4D')+P(star5(0,18,6),'#FFFFFF',' opacity=".7"')+[-1,1].map(k=>[60,110].map((dx,i)=>i?P(star5(k*dx,20,6),'#7EC6F0'):P(heartP(k*dx,18,6),'#FF8A80')).join('')).join('')+
 P(`M${-w/2+8} 30 l-6 14 l12 -6z M${w/2-8} 30 l6 14 l-12 -6z`,'#FF9AB8'));
const heartP=(x,y,r)=>`M${n(x)} ${n(y+r*.9)} C${n(x-r*1.4)} ${n(y-r*.1)} ${n(x-r*.9)} ${n(y-r*1.2)} ${n(x)} ${n(y-r*.45)} C${n(x+r*.9)} ${n(y-r*1.2)} ${n(x+r*1.4)} ${n(y-r*.1)} ${n(x)} ${n(y+r*.9)}Z`;
// 椅子（禮堂、教室；背面）
const chairB=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,1,12,2)+R(-10,-34,20,18,c,4)+R(-10,-34,20,5,lt(c,.25),3)+R(-11,-18,22,5,dk(c,.12),2)+R(-9,-14,3,14,'#9A88C8',1)+R(6,-14,3,14,'#9A88C8',1));
// 課桌（側面看，桌上有餐盤）
const desk=(x,y,s,o={})=>T(x,y,s,shd(0,1,34,3)+R(-32,-38,64,7,'#E8C090',2)+R(-32,-31,64,4,'#C8985A',1)+R(-28,-27,4,27,'#A8B4C8',1)+R(24,-27,4,27,'#A8B4C8',1)+R(-22,-27,44,10,'#F2D8B0',1)+
 (o.tray?R(-18,-44,26,6,'#E4E8F0',2)+C(-12,-46,4,'#FFFFFF')+C(-12,-47,3,'#FFF2C8')+C(-2,-46,3.4,'#8ED27A')+C(4,-46,3,'#FF9A6A')+R(12,-50,7,12,'#7EC6F0',2):'')+(o.cup?R(14,-48,6,10,'#FF9AB8',2):''));
// 打菜的小幫手（全身：白帽、口罩、圍裙，拿湯勺）
const helperKid=(x,y,s,c,kind='bear',ladle=true)=>{const ear=kind==='bunny'?E(-4,-31,2.4,6,c)+E(4,-31,2.4,6,c):C(-7,-27,3.4,c)+C(7,-27,3.4,c);
 return T(x,y,s*1.9,shd(0,0,8,1.6)+E(-3,-1,3,1.6,dk(c,.15))+E(3,-1,3,1.6,dk(c,.15))+E(0,-8,8,8,c)+P('M-6 -13 H6 Q7 -6 5 0 H-5 Q-7 -6 -6 -13Z','#FFFFFF')+ear+C(0,-20,9,c)+
  `<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(-3.2,-21,1.3,'#2A1E36')+C(3.2,-21,1.3,'#2A1E36')}</g>`+cheek(-6,-18,1.4,.6)+cheek(6,-18,1.4,.6)+R(-5,-19,10,5,'#FFFFFF',2)+SL('M-5 -18 l-3 -2 M5 -18 l3 -2','#E4E8F0',.6)+
  C(-4,-29,3.6,'#FFFFFF')+C(0,-31,4.2,'#FFFFFF')+C(4,-29,3.6,'#FFFFFF')+R(-6,-29,12,4,'#FFFFFF',1)+
  (ladle?`<g class="rd4sw" style="animation-duration:2.4s">${SL('M7 -10 L12 -22','#A8B4C8',1.4)+E(12.6,-23,3,1.8,'#C8D0DC')}</g>`:''))};
// 湯桶、飯桶（不鏽鋼，熱氣往上飄）
const steam=(x,y,s,k=3)=>Array.from({length:k},(_,i)=>`<g class="rd4up" style="animation-duration:${(3.6+i*.6).toFixed(1)}s;animation-delay:-${(i*1.2).toFixed(1)}s">${SL(`M${n(x+(i-1)*8*s)} ${n(y)} q${n(-4*s)} ${n(-6*s)} 0 ${n(-12*s)} q${n(4*s)} ${n(-6*s)} 0 ${n(-12*s)}`,'#FFFFFF',2.4*s,' opacity=".75"')}</g>`).join('');
const souppot=(x,y,s,fill='#FFD27A')=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#C8D0DC',5)+R(-20,-30,40,7,'#E4E8F0',3)+E(0,-30,19,4,fill)+R(-26,-24,6,4,'#A8B4C8',2)+R(20,-24,6,4,'#A8B4C8',2)+hi(-12,-20,3,6,.4))+steam(x,y-36*s,s);
const tray=(x,y,s,items)=>T(x,y,s,R(-24,-8,48,8,'#D8DEEA',2)+R(-22,-12,44,6,'#EEF2F8',2)+items);
// 倉鼠籠（教室角落的豆豆；滾輪會轉）
const hamCage=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-8,68,8,'#7EC6F0',3)+R(-34,-56,68,48,'#FFFFFF',4,' opacity=".25"')+Array.from({length:9},(_,i)=>SL(`M${-30+i*7.5} -56 V-8`,'#C8D0DC',1)).join('')+P('M-34 -56 Q0 -76 34 -56Z','none',' stroke="#C8D0DC" stroke-width="1.6"')+
 E(0,-10,30,3,'#FFE8B0')+`<g class="a31xspin" style="animation-duration:5s">${C(-16,-30,14,'none',' stroke="#FFB84A" stroke-width="2.4"')+SL('M-30 -30 H-2 M-16 -44 V-16','#FFB84A',1.2)}</g>`+
 T(14,-12,.28,`<g>${E(50,72,28,22,'#F2B872')+E(50,77,18,15,'#FFF4E2')+C(31,27,7.4,'#D8965A')+C(69,27,7.4,'#D8965A')+E(50,44,23,19.6,'#F2B872')+E(30.6,52,9.4,8.6,'#FFD9A8')+E(69.4,52,9.4,8.6,'#FFD9A8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${C(41.4,43,3.6,'#2A1E36')+C(58.6,43,3.6,'#2A1E36')}</g>`+E(50,49,2.4,1.6,'#FF8FA8')}</g>`)+R(-6,-18,10,6,'#8ECAF0',2));
// 布告欄（小朋友的畫）
const board=(x,y,s,w=110,h=64)=>T(x,y,s,R(-w/2-4,-h-4,w+8,h+8,'#C8925A',3)+R(-w/2,-h,w,h,'#F2D8B0',2)+[[-36,-40,'#FFE8F0'],[-6,-44,'#E8F4FF'],[26,-38,'#F0FFE8'],[-24,-14,'#FFF6D8'],[12,-16,'#F4ECFF']].map(([a,b,c],i)=>`<g transform="rotate(${(i%2?4:-5)} ${a} ${b})">${R(a-13,b-11,26,22,c,1.4)+C(a,b-12,1.8,'#FF8A80')+
 [()=>C(a,b,5,'#FFCB4D'),()=>P(heartP(a,b,5),'#FF8FB8'),()=>P('M'+(a-8)+' '+(b+6)+' L'+a+' '+(b-6)+' L'+(a+8)+' '+(b+6)+'Z','#8ED27A'),()=>P(star5(a,b,6),'#7EC6F0'),()=>E(a,b,7,4,'#B8A4F4')][i]()}</g>`).join(''));
// 櫃子（後面放書包的小格子）
const cubbies=(x,y,s,cols=5,seed=4)=>{const r=rng(seed);const bc=['#FF8FB8','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9A6A'];let d=R(-cols*14-4,-62,cols*28+8,62,'#E8C090',3);
 for(let rr=0;rr<2;rr++)for(let c=0;c<cols;c++){const cx=-cols*14+c*28+14,cy=-44+rr*28;d+=R(cx-12,cy-14,24,24,'#FFF2DE',2);if(r()<.8)d+=R(cx-8,cy-8,16,16,bc[(c+rr*2)%6],4)+R(cx-4,cy-2,8,4,'#FFFFFF',1,' opacity=".5"')}return T(x,y,s,shd(0,1,cols*14+6,3)+d)};
// 牆上的時鐘
const wallClock=(x,y,s,hh=12,mm=0)=>{const a1=(hh%12+mm/60)*30*D2R,a2=mm*6*D2R;return T(x,y,s,C(0,0,16,'#FFFFFF')+C(0,0,16,'none',' stroke="#B8A4F4" stroke-width="3"')+[0,90,180,270].map(a=>C(12*Math.cos(a*D2R),12*Math.sin(a*D2R),1.3,'#C8B8E0')).join('')+SL(`M0 0 L${n(7*Math.sin(a1))} ${n(-7*Math.cos(a1))} M0 0 L${n(11*Math.sin(a2))} ${n(-11*Math.cos(a2))}`,'#5A4A6A',2)+C(0,0,1.8,'#5A4A6A'))};
// 舞台布幕
const stageCurtain=(W,H,s,y0,h,c='#B86AD8')=>{const g=uid('cu');let d=`<defs>${lg(g,[[0,lt(c,.2)],[.5,c],[1,dk(c,.12)]],1,0)}</defs>`;
 const side=(x0,dir)=>`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M${n(x0)} ${n(y0)} H${n(x0+dir*110*s)} Q${n(x0+dir*70*s)} ${n(y0+h*.5)} ${n(x0+dir*96*s)} ${n(y0+h)} H${n(x0)}Z`,`url(#${g})`)+[30,60,86].map(k=>SL(`M${n(x0+dir*k*s)} ${n(y0+8*s)} Q${n(x0+dir*(k-14)*s)} ${n(y0+h*.5)} ${n(x0+dir*(k-4)*s)} ${n(y0+h)}`,dk(c,.2),2*s,' opacity=".5"')).join('')+C(x0+dir*92*s,y0+h*.56,6*s,'#FFCB4D')}</g>`;
 d+=side(W*.08-30*s,1)+side(W*.92+30*s,-1);
 let v=`M${W*.02} ${y0}`;for(let x=W*.02;x<W*.98;x+=40*s)v+=` q${n(20*s)} ${n(22*s)} ${n(40*s)} 0`;d+=R(W*.02,y0-30*s,W*.96,30*s,dk(c,.08))+P(v+` V${n(y0-30*s)} H${W*.02}Z`,c)+R(W*.02,y0-32*s,W*.96,5*s,'#FFCB4D');
 return d};
const spotlight=(x,y,s,c='#FFF6C8',rot=0)=>`<g class="rd4tw" style="animation-duration:4s">${T(x,y,s,`<g transform="rotate(${rot})">${P('M-8 0 L-70 260 H70 L8 0Z',c,' opacity=".28"')}</g>`)}</g>`;
const podium=(x,y,s)=>T(x,y,s,shd(0,1,26,3)+P('M-20 0 L-16 -40 H16 L20 0Z','#C8925A')+R(-24,-48,48,9,'#E8C090',3)+P(star5(0,-22,7),'#FFCB4D')+hi(-12,-30,2,8,.3)+
 `<g class="rd4sw">${[-12,-4,6,14].map((a,i)=>SL(`M${a*.4} -48 Q${a*.7} -58 ${a} -64`,'#5DAA5A',1.2)+C(a,-66,4,['#FF8FB8','#FFCB4D','#FF8A80','#B8A4F4'][i])).join('')}</g>`);
// 吊扇（教室天花板，會轉）
const ceilingFan=(x,y,s)=>T(x,y,s,R(-1.6,0,3.2,16,'#C8C0D8')+`<g class="a31xspin" style="animation-duration:2.2s">${[0,120,240].map(a=>`<g transform="rotate(${a})">${E(22,0,22,4.4,'#E4E0EC')+E(22,-1,18,2,'#FFFFFF',' opacity=".5"')}</g>`).join('')}</g>`.replace('<g class="a31xspin"','<g transform="translate(0 18)"><g class="a31xspin"')+'</g>'+C(0,18,6,'#B8B0CC')+C(0,18,2.4,'#E8E4F0'));
// 日光燈
const tubeLight=(x,y,s,w=90)=>T(x,y,s,R(-w/2,0,w,7,'#E8E4F0',3)+R(-w/2+4,6,w-8,4,'#FFFDF0',2)+`<g class="rd4tw" style="animation-duration:6s">${R(-w/2,9,w,3,'#FFF8D0',1.5,' opacity=".6"')}</g>`);
// 高書櫃（書、玩偶兔子全身坐著、小球）
const bookcase=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-150,68,150,'#C8925A',4)+R(-30,-146,60,142,'#F2D8B0',2)+[-102,-56].map(y=>R(-30,y,60,5,'#C8925A')).join('')+
 [0,1,2,3,4,5].map(i=>R(-28+i*8,-144+(i%3)*4,7,40-(i%3)*4,['#FF8A80','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AB8'][i],1.4)).join('')+
 T(-10,-60,1,E(0,-8,8,8,'#FFFFFF')+E(-4,-24,2.4,7,'#FFFFFF')+E(4,-24,2.4,7,'#FFFFFF')+C(0,-16,7,'#FFFFFF')+C(-2.4,-16,1,'#2A1E36')+C(2.4,-16,1,'#2A1E36')+cheek(-4,-13,1.4,.7)+cheek(4,-13,1.4,.7)+E(-4,0,3,2,'#F4E8F4')+E(4,0,3,2,'#F4E8F4'))+
 C(16,-66,8,'#FF8FB8')+SL('M8 -66 Q16 -62 24 -66','#FFFFFF',1.4)+R(-26,-38,24,32,'#B8E4FF',2)+R(2,-30,24,24,'#FFE08A',3)+P(star5(14,-18,5),'#FFFFFF'));
// 書桌椅（背面）
const deskChair=(x,y,s,c='#7EC6F0')=>T(x,y,s,shd(0,1,26,3)+R(-22,-60,44,30,c,8)+R(-18,-56,36,6,lt(c,.3),3)+R(-24,-30,48,8,dk(c,.12),3)+R(-20,-22,4,22,'#9AA4C0',2)+R(16,-22,4,22,'#9AA4C0',2));
// 相框（小朋友畫的家）
const frameArt=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#FFFFFF',1)+P('M-8 6 V-2 L0 -8 L8 -2 V6Z','#FF9AB8')+R(-2,0,4,6,'#B8A4F4')+C(9,-7,3,'#FFCB4D')+SL('M-14 8 H14','#8ED27A',2)}</g>`);
// 小水壺（貼著名字貼紙）
const bottle=(x,y,s,c='#8ED27A')=>T(x,y,s,R(-5,-24,10,24,c,4)+R(-4,-28,8,5,dk(c,.15),2)+R(-4,-14,8,5,'#FFFFFF',1.4)+P(star5(-1.6,-11.6,1.4),'#FF9AB8')+hi(-2.4,-20,1,4,.5));
// 舞台背板（彩虹拱門、星星）
const stageBack=(x,y,s)=>T(x,y,s,[['#FF9AB8',120],['#FFCB4D',108],['#8ED27A',96],['#7EC6F0',84],['#B8A4F4',72]].map(([c,r])=>P(`M${-r} 0 A${r} ${r*.78} 0 0 1 ${r} 0 H${r-12} A${r-12} ${(r-12)*.78} 0 0 0 ${-r+12} 0Z`,c,' opacity=".9"')).join('')+
 cloud(-104,4,.5)+cloud(104,4,.5)+[[-60,-70],[0,-90],[60,-70],[-30,-40],[30,-40]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.6}s">${P(star5(a,b,7),'#FFFFFF')}</g>`).join(''));
// 鋼琴（小小的直立琴）
const pianoS=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-28,-46,56,46,'#8A6AD8',4)+R(-28,-46,56,8,'#A88AE8',3)+R(-24,-24,48,8,'#FFFFFF',1)+[0,1,2,3,4,5,6].map(i=>i%3!==2?R(-20+i*6.6,-24,3.4,5,'#3A2A5A',.6):'').join('')+R(-26,-16,4,16,'#6A4AB8')+R(22,-16,4,16,'#6A4AB8')+
 `<g class="a31xst">${SL('M14 -60 v-10 l6 -2 v9','#FF9AB8',1.6)+C(13,-60,2,'#FF9AB8')}</g>`+P('M-16 -46 L-6 -58 L-2 -46Z','#FFFFFF',' opacity=".9"'));
// 舞台前一排盆花
const flowerRowS=(x1,x2,y,s)=>{let d='';const k=Math.max(3,Math.round((x2-x1)/(34*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=T(x,y,s,P('M-9 0 Q-10 -9 -8 -12 H8 Q10 -9 9 0Z','#E8896A')+R(-10,-14,20,4,'#C8604A',2)+C(-5,-18,5,['#FF9AB8','#FFCB4D','#FF8A80','#B8A4F4'][i%4])+C(4,-19,5,['#FFCB4D','#FF8A80','#B8A4F4','#FF9AB8'][i%4])+C(0,-24,5,'#FFFFFF')+C(0,-20,2,'#FFE08A'))}return d};
// 沙坑（小水桶、鏟子）
const sandbox=(x,y,s)=>T(x,y,s,E(0,0,50,12,'#C8925A')+E(0,-2,45,10,'#F6DC9A')+[[-20,-4],[12,-1],[26,-5]].map(([a,b])=>E(a,b,8,2.4,'#E8C878')).join('')+R(-6,-16,12,12,'#FF8A80',2)+R(-8,-18,16,3,'#E8604E',1)+SL('M14 -14 L22 -4','#7EC6F0',2)+E(23,-3,3,2,'#7EC6F0'));

/* ---- e_props2：藝術節場景小物件（樂器、譜架、畫架、佈景、後台、戶外舞台、光線、地板） ---- */
// 光束（窗光、舞台燈），慢慢亮暗
const beam=(pts,op=.22,c='#FFFFFF',du=7)=>`<g class="rd4tw" style="animation-duration:${du}s">${P('M'+pts.map(p=>p.map(n).join(' ')).join(' L')+'Z',c,` opacity="${op}"`)}</g>`;
const dustSpk=(x,y,w,h,s,seed,k=8)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++)d+=`<g class="rd4tw" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.4+r()*2).toFixed(1)}s">${C(x+r()*w,y+r()*h,(1+r()*1.4)*s,'#FFFFFF',' opacity=".8"')}</g>`;return d};
// 透視木地板（一條條木板、接縫錯開、亮面）
const planks=(W,H,fy,s,c1='#F2D2A0',c2='#DDB07A',seed=7)=>{const g=uid('pk');const r=rng(seed);let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);
 const vx=W/2,vy=fy-H*.9;const n0=26;for(let i=0;i<=n0;i++){const xb=-400+(W+800)*i/n0;const xt=vx+(xb-vx)*((fy-vy)/(H+10-vy));d+=SL(`M${n(xt)} ${n(fy)} L${n(xb)} ${n(H+10)}`,dk(c2,.1),1.1*s,' opacity=".45"')}
 for(let k=0;k<7;k++){const t=(k+1)/8,y=fy+(H-fy)*t*t*1.05;for(let i=0;i<n0;i++){if((i+k)%3)continue;const xa=-400+(W+800)*i/n0,xa2=-400+(W+800)*(i+1)/n0;const tt=(y-vy)/(H+10-vy);const x1=vx+(xa-vx)*tt,x2=vx+(xa2-vx)*tt;d+=SL(`M${n(x1)} ${n(y)} L${n(x2)} ${n(y)}`,dk(c2,.12),1*s,' opacity=".4"')}}
 for(let i=0;i<14;i++){const x=-300+r()*(W+600),y=fy+8*s+r()*(H-fy-10*s);d+=SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(-1*s)} ${n(16*s)} 0`,lt(c1,.3),1.2*s,' opacity=".5"')}
 return d+R(-400,fy,W+800,3*s,'#FFFFFF',0,' opacity=".4"')};
// 牆（漸層＋小花紋）、護牆板、踢腳板
const roomWall=(W,H,fy,s,c1,c2,wc,seed)=>{let d=wallBG(W,H,c1,c2)+wallDots(W,0,fy-70*s,s,seed,lt(wc,.2));d+=R(-400,fy-62*s,W+800,62*s,wc)+R(-400,fy-64*s,W+800,5*s,lt(wc,.35))+R(-400,fy-8*s,W+800,8*s,dk(wc,.12));
 for(let x=-380;x<W+380;x+=74*s)d+=R(x,fy-52*s,64*s,38*s,'none',3*s,` stroke="${lt(wc,.3)}" stroke-width="${n(1.6*s)}"`);return d};
// 音符飄
const notesUp=(x,y,s,k,seed,cols=['#B8A4F4','#FF9AB8','#7EC6F0','#FFCB4D'])=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const nx=x+(r()-.5)*80*s,ny=y+r()*30*s;
 d+=`<g class="rd4up" style="animation-duration:${(6+r()*4).toFixed(1)}s;animation-delay:-${(r()*8).toFixed(1)}s">${T(nx,ny,s*(1+r()*.5),i%2?SL('M0 0 v-9 l6 -2 v8',cols[i%4],1.6)+C(-1.6,0,2.2,cols[i%4])+C(4.4,-2,2.2,cols[i%4]):SL('M0 0 v-10 q4 2 5 6',cols[i%4],1.6)+C(-1.8,0,2.4,cols[i%4]))}</g>`}return d};
// 臺灣傳統大鼓（紅色鼓身、金色鼓釘、木架）
const bigDrum=(x,y,s)=>T(x,y,s,shd(0,2,42,5)+SL('M-30 0 L-22 -40 M30 0 L22 -40 M-26 -14 H26','#8A5A3A',4)+E(0,-40,34,10,'#C8403A')+R(-34,-62,68,22,'#D84A40')+E(0,-40,34,10,'#B8362F',' opacity=".6"')+
 [-28,-14,0,14,28].map(a=>C(a,-60,1.6,'#FFCB4D')+C(a,-42,1.6,'#FFCB4D')).join('')+E(0,-62,34,10,'#F6E6C8')+E(0,-62,26,7,'#EED8B0')+hi(-22,-54,3,6,.35)+
 SL('M20 -66 L40 -84','#C8925A',2.6)+C(40,-84,3,'#E8504A')+SL('M-20 -66 L-36 -86','#C8925A',2.6)+C(-36,-86,3,'#E8504A'));
// 鑼（木架上掛著，會輕輕晃）
const gong=(x,y,s)=>T(x,y,s,shd(0,2,30,4)+R(-30,-96,6,96,'#9A6A42',2)+R(24,-96,6,96,'#9A6A42',2)+R(-34,-100,68,8,'#B8844E',3)+
 `<g class="rd4sw" style="transform-box:view-box;transform-origin:0px -92px;animation-duration:4s">${SL('M-8 -92 L-6 -78 M8 -92 L6 -78','#5A4A3A',1.2)+C(0,-56,22,'#E8B040')+C(0,-56,17,'#F2C860')+C(0,-56,6,'#E0A030')+hi(-8,-66,5,3,.5,-30)}</g>`+
 SL('M26 -20 L40 -44','#C8925A',2.2)+E(41,-46,4,5,'#E8504A'));
// 木琴（彩虹色琴鍵）
const xylo=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+SL('M-34 0 L-30 -26 M34 0 L30 -26','#9A6A42',3)+R(-40,-34,80,8,'#C8925A',3)+['#FF6A5A','#FF9A4A','#FFCB4D','#8ED27A','#5AB4F0','#7A8AE8','#B48CF0'].map((c,i)=>R(-36+i*10.4,-42+i*1.2,9,14-i*1.2,c,2)+C(-31.5+i*10.4,-37,1,'#FFFFFF',' opacity=".8"')).join('')+
 SL('M20 -48 L34 -60','#C8925A',1.6)+C(34,-60,2.4,'#FF9AB8')+SL('M24 -46 L40 -54','#C8925A',1.6)+C(40,-54,2.4,'#FF9AB8'));
// 大提琴（立著）
const cello=(x,y,s)=>T(x,y,s,shd(0,1,14,2.4)+SL('M0 0 V-8','#5A4A4A',1.4)+E(0,-26,16,20,'#C86A2E')+E(0,-50,12,14,'#C86A2E')+R(-2,-112,4,56,'#5A3A2A',1.4)+E(0,-114,4,5,'#5A3A2A')+SL('M-1.4 -100 V-14 M1.4 -100 V-14','#FFE8C8',.5)+
 R(-6,-36,12,2.4,'#3A2A2A',1)+P('M-6 -40 q-2 4 0 8 M6 -40 q2 4 0 8','none',' stroke="#5A2A1A" stroke-width="1.4"')+hi(-8,-40,3,10,.25));
const violinWall=(x,y,s,rot=-20)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,8,9,11,'#C8702E')+E(0,-6,7,8,'#C8702E')+R(-1.4,-30,2.8,20,'#5A3A2A',1)+E(0,-32,2.6,3.4,'#5A3A2A')+SL('M-1 -26 V16 M1 -26 V16','#FFE8C8',.4)+hi(-4,-6,2,5,.3)}</g>`);
const guitarWall=(x,y,s,rot=12)=>T(x,y,s,`<g transform="rotate(${rot})">${E(0,14,15,13,'#F0A850')+E(0,-2,11,10,'#F0A850')+C(0,8,4,'#8A5A3A')+R(-2,-44,4,36,'#9A6A42',1)+R(-3.4,-52,6.8,9,'#7A4A2A',1.4)+R(-6,18,12,2.4,'#7A4A2A',1)+SL('M-1 -44 V20 M1 -44 V20','#FFF2DE',.4)+hi(-6,4,2.4,6,.3)}</g>`);
const trumpet=(x,y,s)=>T(x,y,s,R(-20,-4,26,5,'#F2C040',2)+P('M6 -6 L20 -12 L20 4 L6 -1Z','#F2C040')+R(-12,-10,3,6,'#E8B030',1)+R(-6,-10,3,6,'#E8B030',1)+R(0,-10,3,6,'#E8B030',1)+C(-22,-1.6,2.4,'#E8B030')+hi(-10,-3,6,1,.6));
const fluteCup=(x,y,s)=>T(x,y,s,shd(0,1,10,2)+R(-9,-16,18,16,'#7EC6F0',3)+[-5,-1,3,6].map((a,i)=>R(a,-46+i*3,2.6,32,'#D8B070',1.2)+[0,1,2,3].map(k=>C(a+1.3,-40+i*3+k*5,.6,'#8A6A3A')).join('')).join('')+hi(-6,-12,1.6,3,.4));
const musicStand=(x,y,s,c='#7A6AB8')=>T(x,y,s,shd(0,1,14,2)+SL('M-12 0 L0 -6 L12 0 M0 -6 V-44','none',0)+SL('M-12 0 L0 -8 L12 0 M0 -8 V-46',c,2.2)+P('M-18 -46 L18 -46 L16 -70 L-16 -70Z',c)+R(-15,-68,30,20,'#FFFFFF',1)+
 [0,1,2,3,4].map(i=>SL(`M-13 ${-65+i*3.4} H13`,'#C8C0D8',.5)).join('')+C(-8,-58,1.4,'#5A4A6A')+C(-2,-61,1.4,'#5A4A6A')+C(5,-56,1.4,'#5A4A6A')+SL('M-6.6 -58 v-6 M-.6 -61 v-6 M6.4 -56 v-6','#5A4A6A',.6));
const metronome=(x,y,s)=>T(x,y,s,shd(0,1,12,2)+P('M-11 0 L-5 -30 H5 L11 0Z','#C8925A')+R(-8,-12,16,8,'#E8C090',1)+`<g class="a31xmet" style="transform-box:view-box;transform-origin:0px -6px">${SL('M0 -6 L0 -34','#5A4A6A',1.4)+R(-2.4,-28,4.8,4,'#FFCB4D',1)}</g>`+hi(-6,-20,1.4,6,.3));
const pianoU=(x,y,s,c='#8A6AD8')=>T(x,y,s,shd(0,2,46,4)+R(-44,-70,88,70,c,5)+R(-44,-70,88,8,lt(c,.2),4)+R(-40,-58,80,14,dk(c,.12),2)+R(-38,-40,76,10,'#FFFFFF',1)+Array.from({length:14},(_,i)=>R(-37+i*5.4,-40,.6,10,'#C8C0D8')).join('')+[0,1,3,4,5,7,8,10,11,12].map(i=>R(-35+i*5.4,-40,3.2,6,'#3A2A5A',.6)).join('')+
 R(-42,-30,4,30,dk(c,.15))+R(38,-30,4,30,dk(c,.15))+R(-16,-82,32,12,'#FFFFFF',1)+[0,1,2].map(i=>SL(`M-14 ${-79+i*3} H14`,'#C8C0D8',.5)).join('')+hi(-34,-64,10,1.4,.4)+C(30,-76,5,'#FFCB4D')+P(star5(30,-76,3.4),'#FFFFFF'));
const tambWall=(x,y,s)=>T(x,y,s,C(0,0,9,'none',' stroke="#E8B060" stroke-width="3.4"')+C(0,0,7.4,'#FFF6E0')+[0,72,144,216,288].map(a=>C(9*Math.cos(a*D2R),9*Math.sin(a*D2R),1.8,'#FFD24D')).join('')+SL('M0 -9 V-14','#C8B8A8',1));
const triWall=(x,y,s)=>T(x,y,s,SL('M0 -10 V-16','#C8B8A8',1)+P('M-7 4 L7 4 L0 -9Z','none',' stroke="#C8C8D8" stroke-width="2"'));
// 掛樂器的洞洞板
const pegboard=(x,y,s,w,h)=>T(x,y,s,R(-w/2,-h,w,h,'#F2DEC0',4)+R(-w/2,-h,w,h,'none',4,' stroke="#D8B888" stroke-width="2"')+(()=>{let d='';for(let i=0;i<w/14;i++)for(let j=0;j<h/14;j++)d+=C(-w/2+8+i*14,-h+8+j*14,.9,'#D8B888');return d})());
// 樂器櫃（每一格有虛線輪廓＝放回原來的地方；有的已經放好）
const instCab=(x,y,s)=>{let d=shd(0,2,92,6)+R(-90,-118,180,118,'#C8925A',5)+R(-84,-112,168,106,'#FFF2DE',3)+R(-84,-62,168,5,'#C8925A')+R(-2,-112,4,106,'#C8925A');
 const sil=(cx,cy,art,full)=>full?T(cx,cy,1,art):`<g opacity=".55">${T(cx,cy,1,art).replace(/fill="#(?!FFFFFF)[0-9A-Fa-f]{6}"/g,'fill="none" stroke="#B8A4D8" stroke-width="1.6" stroke-dasharray="3 2"')}</g>`;
 d+=sil(-60,-72,R(-14,-12,28,14,'#E8504A',2)+E(0,-12,14,4,'#FFF8EC'),true)+sil(-22,-70,violinWall(0,0,.9,-80).replace(/^<g transform="translate\(0 0\)">/,'<g>'),false)+sil(22,-80,R(-20,-3,40,5,'#D8B070',2),true)+sil(62,-74,C(0,0,10,'#FFF6E0')+C(0,0,10,'none',' stroke="#E8B060" stroke-width="3"'),false);
 d+=sil(-58,-22,guitarWall(0,0,.62,70),false)+sil(-20,-20,trumpet(0,0,1.2),true)+sil(22,-24,P('M-10 6 L10 6 L0 -12Z','none',' stroke="#C8C8D8" stroke-width="2.4"'),true)+sil(62,-24,maraca(-6,8,-2,-6,'#FF8A80')+maraca(6,8,2,-6,'#FFCB4D'),false);
 return T(x,y,s,d+hi(-80,-108,30,2,.4))};
// 四個小樂隊的地墊（顏色＋圖示旗子）：k 0 敲(紅)、1 吹(藍)、2 拉(綠)、3 彈(黃)
const FAMC=['#FF8A80','#7EC6F0','#8ED27A','#FFCB4D'];
const famIcon=(k)=>[()=>R(-7,-3,14,8,'#E8504A',2)+E(0,-3,7,2.4,'#FFF8EC')+SL('M4 -6 L9 -12','#C8925A',1.4),()=>R(-9,-2,18,3,'#D8B070',1.2)+C(-4,-.5,.6,'#8A6A3A')+C(1,-.5,.6,'#8A6A3A')+C(5,-.5,.6,'#8A6A3A'),
 ()=>`<g transform="rotate(-30)">${E(0,2,4,5,'#C8702E')+E(0,-4,3,3.4,'#C8702E')+R(-.6,-12,1.2,8,'#5A3A2A')}</g>`+SL('M-8 6 L8 -8','#E8D8C0',1),()=>R(-9,-5,18,9,'#FFFFFF',1)+[0,1,2].map(i=>R(-6+i*5,-5,2.6,5,'#3A2A5A',.5)).join('')][k]();
const famMat=(x,y,s,k,w=120)=>T(x,y,s,E(0,0,w/2,w*.16,FAMC[k],' opacity=".85"')+E(0,0,w/2-6,w*.16-4,'none',` stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 5" opacity=".8"`)+
 R(w/2-14,-58,3,58,'#C8B8D8',1)+`<g class="a31xfl">${P(`M${w/2-11} -58 L${w/2+16} -50 L${w/2-11} -40Z`,FAMC[k])}</g>`+C(w/2+22,-62,11,'#FFFFFF')+T(w/2+22,-62,1,famIcon(k)));
// 坐墊（音樂會一排一排）
const cushion=(x,y,s,c)=>T(x,y,s,E(0,2,16,5,dk(c,.18))+E(0,0,16,5,c)+E(-4,-1.6,6,1.4,'#FFFFFF',' opacity=".4"'));
// 小舞台（矮平台＋布幕＋燈）
const miniStage=(x,y,s,w=260,c='#FF8FB8')=>T(x,y,s,shd(0,6,w/2+10,6)+R(-w/2,-14,w,16,'#C8925A',3)+R(-w/2,-14,w,4,'#E8B87A',2)+R(-w/2+10,2,w-20,10,'#A87444',2)+
 `<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7s">${P(`M${-w/2} -110 H${-w/2+40} Q${-w/2+24} -60 ${-w/2+32} -14 H${-w/2}Z`,c)}</g>`+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:7.6s">${P(`M${w/2} -110 H${w/2-40} Q${w/2-24} -60 ${w/2-32} -14 H${w/2}Z`,c)}</g>`+
 (()=>{let v=`M${-w/2} -110`;for(let xx=-w/2;xx<w/2;xx+=26)v+=` q13 12 26 0`;return R(-w/2,-122,w,12,dk(c,.1))+P(v+` V-122 H${-w/2}Z`,c)})()+R(-w/2,-124,w,3,'#FFCB4D'));
// 畫架（畫布上的畫 art：0 太陽房子、1 花、2 彩虹、3 獅子、4 草稿線條）
const ARTS=[()=>R(-18,-14,36,28,'#CDEBFF')+C(10,-6,5,'#FFCB4D')+R(-12,0,14,10,'#FF9AB8')+P('M-14 0 L-5 -8 L4 0Z','#E85A5A')+R(-18,10,36,4,'#8ED27A'),
 ()=>R(-18,-14,36,28,'#FFF6E8')+[0,72,144,216,288].map(a=>C(4*Math.cos(a*D2R),-2+4*Math.sin(a*D2R),4,'#FF8FB8')).join('')+C(0,-2,2.6,'#FFCB4D')+SL('M0 2 V12','#5DAA5A',1.6),
 ()=>R(-18,-14,36,28,'#EAF6FF')+[['#FF6A5A',14],['#FFCB4D',11],['#8ED27A',8],['#5AB4F0',5]].map(([c,r])=>P(`M${-r} 8 A${r} ${r} 0 0 1 ${r} 8`,'none',` stroke="${c}" stroke-width="2.6"`)).join(''),
 ()=>R(-18,-14,36,28,'#FFF2D8')+C(0,0,9,'#F2B23A')+C(0,0,6,'#FFD27A')+C(-2,-1,.9,'#3A2A2A')+C(2,-1,.9,'#3A2A2A')+R(-18,10,36,4,'#C8E890'),
 ()=>R(-18,-14,36,28,'#FFFFFF')+SL('M-12 6 L-4 -6 L4 6Z M6 -8 a5 5 0 1 0 .1 0 M-14 10 Q0 4 14 10','#B8B0C8',1,' stroke-dasharray="2 1.4"'),
 ()=>R(-19,-15,38,30,'#FFD8E8',2)+R(-15,-11,30,22,'#FFFFFF',1.4)+R(-11,-2,22,9,'#B8A4F4',1)+P('M-11 -2 Q0 -8 11 -2Z','#FF8FB8')+P(star5(0,-6,3),'#FFCB4D')+SL('M-9 -9 v-3 l3 -1 v3 M7 -9 v-3 l3 -1 v3','#7EC6F0',.8)+C(14,10,5,'#FF6A8A')+P(star5(14,10,3),'#FFE08A')];
const easel=(x,y,s,art=0)=>T(x,y,s,shd(0,2,20,3)+SL('M-14 0 L-4 -60 M14 0 L4 -60 M0 -4 L0 -54','#B8844E',3)+R(-16,-26,32,4,'#9A6A42',1.4)+T(0,-44,1,R(-21,-17,42,34,'#FFFFFF',2)+ARTS[art%ARTS.length]()));
const paintCans=(x,y,s)=>T(x,y,s,[['#FF6A5A',-18],['#FFCB4D',0],['#5AB4F0',18]].map(([c,a],i)=>shd(a,1,8,1.6)+R(a-7,-14+i,14,14-i,'#D8DEEA',2)+E(a,-14+i,7,2.4,c)+P(`M${a-7} ${-12+i} q2 6 3 0 q1 5 2 1 V${-14+i}Z`,c)+SL(`M${a+4} ${-14+i} L${a+10} ${-26+i}`,'#C8925A',1.4)).join(''));
const brushJar=(x,y,s)=>T(x,y,s,R(-6,-14,12,14,'#BFE6FA',3)+['#FF6A5A','#FFCB4D','#8ED27A','#B48CF0'].map((c,i)=>SL(`M${-3+i*2} -12 L${-6+i*4} -30`,'#E8C090',1.4)+C(-6+i*4,-31,1.6,c)).join('')+hi(-3,-10,1,3,.5));
// 大佈景板（左邊上好色、右邊還是草稿線）＋梯子
const backdrop=(x,y,s,w=260,h=130)=>{const g=uid('bk');return T(x,y,s,shd(0,2,w/2,6)+R(-w/2-6,-h-6,w+12,h+12,'#C8925A',3)+`<defs><clipPath id="${g}"><rect x="${-w/2}" y="${-h}" width="${w/2+10}" height="${h}"/></clipPath></defs>`+R(-w/2,-h,w,h,'#FFFFFF')+
 `<g clip-path="url(#${g})">${R(-w/2,-h,w,h,'#FFE0B8')+C(-w*.3,-h*.7,18,'#FFCB4D')+P(`M${-w/2} ${-h*.3} Q${-w*.3} ${-h*.6} ${-w*.1} ${-h*.35} Q${w*.1} ${-h*.55} ${w*.2} ${-h*.3} V0 H${-w/2}Z`,'#FF9A6A')+P(`M${-w/2} ${-h*.15} Q${-w*.2} ${-h*.35} ${w*.1} ${-h*.15} V0 H${-w/2}Z`,'#E8604E')}</g>`+
 SL(`M${10} ${-h*.3} Q${w*.2} ${-h*.55} ${w*.4} ${-h*.32} M10 ${-h*.15} Q${w*.25} ${-h*.3} ${w/2} ${-h*.14} M${w*.3} ${-h*.72} a14 14 0 1 0 .1 0`,'#9A90B8',1.4,' stroke-dasharray="4 3"')+P(`M${w*.12} ${-h*.6} l6 -10 l6 10 l-6 -4z`,'#7EC6F0',' opacity=".8"')+
 R(-w/2-10,-4,12,4,'#9A6A42')+R(w/2-2,-4,12,4,'#9A6A42'))};
const ladder=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-12 0 L-6 -90 M12 0 L6 -90','#C8925A',3)+[0,1,2,3,4].map(i=>SL(`M${-11+i*1.2} ${-14-i*17} H${11-i*1.2}`,'#C8925A',2.4)).join(''));
const sinkOut=(x,y,s)=>T(x,y,s,shd(0,1,22,3)+R(-20,-30,40,30,'#D8DEEA',4)+R(-22,-34,44,6,'#EEF2F8',3)+R(-2,-48,4,14,'#A8B4C8',1)+R(-2,-48,10,4,'#A8B4C8',1)+`<g class="rd4tw">${P('M7 -42 q2 4 0 6 q-2 -2 0 -6z','#7EC6F0')}</g>`+C(14,-36,3.6,'#FFE08A')+R(-14,-24,10,8,'#7EC6F0',2));
// 佈景工作室（木屋，門打開看得到紙板樹和雲）
const workshop=(x,y,s)=>T(x,y,s,shd(0,3,96,6)+R(-90,-100,180,100,'#E8C090',3)+[0,1,2,3,4,5].map(i=>R(-90,-96+i*16,180,1.4,'#C8985A')).join('')+P('M-100 -98 L0 -140 L100 -98Z','#C8604A')+R(-100,-100,200,6,'#A84A3A',2)+
 R(-50,-80,100,80,'#FFF2DE',2)+P('M-40 0 L-40 -40 Q-40 -54 -30 -54 Q-20 -54 -20 -40 L-20 0Z','#8ED27A')+R(-32,-14,4,14,'#9A6A42')+cloud(14,-54,.3)+P(star5(30,-30,9),'#FFCB4D')+R(-50,-80,100,6,'#C8985A')+
 R(-60,-84,10,84,'#B8844E')+R(50,-84,10,84,'#B8844E')+R(-88,-70,30,24,'#BFE6FA',2)+R(58,-70,30,24,'#BFE6FA',2)+SL('M-73 -70 V-46 M73 -70 V-46','#FFFFFF',2));
// 秋天的樹（橘黃葉子）
const autumnTree=(x,y,s,c1='#FFB84A',c2='#FF8A4A')=>bigTree(x,y,s,c1).replace(/#5DB866/g,c1)+T(x,y,s,`<g class="rd4sw" style="animation-duration:7s">${C(-30,-90,14,c2,' opacity=".85"')+C(24,-112,12,c2,' opacity=".8"')+C(8,-70,10,'#FFD27A',' opacity=".8"')}</g>`);
// 道具箱、服裝架、化妝鏡（燈泡會閃）、地上的電線（貼好膠帶）
const propBox=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+P('M-24 -36 L-30 -46 L-4 -50Z','#FFCB4D')+P(star5(-14,-46,6),'#FFE08A')+R(-28,-30,56,30,'#C8925A',3)+R(-28,-30,56,6,'#E8B87A',2)+SL('M-28 -16 H28','#A87444',2)+
 SL('M10 -30 L18 -52','#C8925A',2)+P(star5(18,-54,6),'#FFCB4D')+E(-2,-34,10,5,'#FF8FB8')+C(-10,-36,4,'#FFFFFF')+C(0,-38,3,'#FFFFFF'));
const costumeRack=(x,y,s)=>T(x,y,s,shd(0,1,46,3)+SL('M-44 0 V-92 M44 0 V-92 M-48 -92 H48','#A8B4C8',3)+SL('M-48 0 h10 M38 0 h10','#A8B4C8',3)+
 [['#FFCB4D',-30,'lion'],['#FF9AB8',-8,'dress'],['#7EC6F0',14,'cape'],['#8ED27A',34,'vest']].map(([c,a,k])=>SL(`M${a} -92 v6`,'#8A94A8',1.2)+(k==='lion'?C(a,-70,14,'#E8902A')+C(a,-70,10,'#F2B23A')+C(a,-70,5,'#FFD27A'):k==='dress'?P(`M${a-6} -86 H${a+6} L${a+12} -50 H${a-12}Z`,c)+P(star5(a,-66,3),'#FFFFFF'):k==='cape'?P(`M${a-8} -86 H${a+8} L${a+10} -44 Q${a} -40 ${a-10} -44Z`,c):P(`M${a-8} -86 H${a+8} V-58 H${a-8}Z`,c)+C(a,-76,1.4,'#FFCB4D')+C(a,-68,1.4,'#FFCB4D'))).join(''));
const vanity=(x,y,s)=>T(x,y,s,shd(0,1,30,3)+R(-30,-30,60,30,'#E8C090',3)+R(-26,-90,52,56,'#FFFFFF',4)+R(-22,-86,44,48,'#DCEEFA',3)+SL('M-14 -80 L-4 -70 M6 -84 L14 -76','#FFFFFF',2,' opacity=".8"')+
 [[-26,-88],[-26,-70],[-26,-52],[26,-88],[26,-70],[26,-52],[-10,-92],[10,-92]].map(([a,b],i)=>`<g class="rd4tw" style="animation-delay:-${i*.4}s;animation-duration:2.4s">${C(a,b,3.4,'#FFF2A8')}</g>`).join('')+R(-14,-34,8,4,'#FF8FB8',2)+C(12,-33,3,'#B8A4F4'));
const cableTaped=(x,y,s)=>T(x,y,s,SL('M-70 0 Q-40 -6 -10 0 T50 0 Q70 2 74 -6','#5A5A6A',2.4)+[-56,-24,8,40].map(a=>R(a-5,-4,10,7,'#FFCB4D',1)).join('')+C(76,-8,6,'none',' stroke="#5A5A6A" stroke-width="2.4"'));
// 舞台布景：草原（小獅子和小貓的戲）
const lionSet=(x,y,s,w=300,h=130)=>T(x,y,s,R(-w/2,-h,w,h,'#FFE8C0')+C(w*.28,-h*.7,18,'#FFCB4D')+C(w*.28,-h*.7,26,'#FFE08A',' opacity=".4"')+P(`M${-w/2} ${-h*.3} Q${-w*.2} ${-h*.5} 0 ${-h*.32} Q${w*.25} ${-h*.5} ${w/2} ${-h*.3} V0 H${-w/2}Z`,'#C8E080')+
 P(`M${-w*.3} ${-h*.32} Q${-w*.3} ${-h*.6} ${-w*.34} ${-h*.7} M${-w*.3} ${-h*.32} Q${-w*.28} ${-h*.6} ${-w*.24} ${-h*.7}`,'none',' stroke="#9A6A42" stroke-width="4"')+E(-w*.29,-h*.74,40,9,'#7CB85A')+cloud(-w*.08,-h*.8,.3));
// 戶外大舞台（桁架、彩色燈、星星背板、喇叭、彩帶）
const bigStage=(x,y,s,w=420)=>{let d=shd(0,8,w/2+20,10)+R(-w/2,-20,w,24,'#C8925A',4)+R(-w/2,-20,w,6,'#E8B87A',3)+R(-w/2+16,4,w-32,14,'#A87444',3);
 d+=R(-w/2+20,-200,w-40,180,'#FFF0F6')+P(`M${-w/2+20} -200 H${w/2-20} V-20 H${-w/2+20}Z`,'none',' stroke="#FFD8E8" stroke-width="2"')+[['#FF9AB8',150],['#FFCB4D',130],['#8ED27A',110],['#7EC6F0',90],['#B8A4F4',70]].map(([c,r])=>P(`M${-r} -20 A${r} ${r*.95} 0 0 1 ${r} -20 H${r-14} A${r-14} ${(r-14)*.95} 0 0 0 ${-r+14} -20Z`,c,' opacity=".85"')).join('')+P(star5(0,-120,22),'#FFFFFF',' opacity=".9"')+(()=>{let g='',v=`M${-w/2+20} -196`;for(let x=-w/2+20;x<w/2-20;x+=30)v+=` q15 16 30 0`;g+=SL(v,'#FFB8D8',3);for(let x=-w/2+35;x<w/2-20;x+=30)g+=[0,72,144,216,288].map(a=>C(x+3*Math.cos(a*D2R),-188+3*Math.sin(a*D2R),2.6,['#FF8FB8','#FFCB4D','#B8A4F4'][Math.abs(Math.round(x))%3])).join('')+C(x,-188,1.6,'#FFFFFF');
 [[-150,-160],[-110,-176],[110,-176],[150,-160],[-170,-120],[170,-120],[-60,-170],[60,-170]].forEach(([a,b],i)=>{g+=`<g class="rd4tw" style="animation-delay:-${i*.4}s">${i%3?P(star5(a,b,7),['#FFCB4D','#7EC6F0','#FF9AB8'][i%3]):SL(`M${a} ${b} v-9 l7 -2 v8`,'#B8A4F4',2)+C(a-2,b,2.6,'#B8A4F4')+C(a+5,b-2,2.6,'#B8A4F4')}</g>`});return g})();
 d+=SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#B8B0C8',8)+SL(`M${-w/2} -20 V-230 M${w/2} -20 V-230 M${-w/2-6} -230 H${w/2+6}`,'#D8D2E4',3);
 for(let i=0;i<11;i++){const lx=-w/2+20+i*(w-40)/10;d+=`<g class="rd4tw" style="animation-delay:-${(i*.35).toFixed(2)}s;animation-duration:1.8s">${C(lx,-222,5,['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4'][i%5])+C(lx,-222,9,'#FFFFFF',' opacity=".25"')}</g>`}
 const spk=(sx)=>R(sx-16,-60,32,60,'#4A4A6A',4)+C(sx,-42,9,'#6A6A8A')+C(sx,-42,4,'#8A8AA8')+C(sx,-16,6,'#6A6A8A');d+=spk(-w/2-26)+spk(w/2+26);
 for(let i=0;i<9;i++){const sx=-w/2+40+i*(w-80)/8;d+=`<g class="a31xfl" style="animation-delay:-${i*.3}s;animation-duration:${(2.4+i%3*.4).toFixed(1)}s">${SL(`M${sx} -230 q${i%2?6:-6} 20 0 40 q${i%2?-6:6} 18 0 34`,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5],3)}</g>`}
 return T(x,y,s,d)};
const balloonArch=(x,y,s,w=120,h=150,cols=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'])=>{let d='';for(let i=0;i<=14;i++){const t=i/14,a=Math.PI*t;const bx=-w/2*Math.cos(a),by=-h*Math.sin(a);d+=E(bx,by,9,10.6,cols[i%cols.length])+hi(bx-3,by-4,2.2,3,.5,-20)}return `<g class="rd4bob" style="animation-duration:5s">${T(x,y,s,d)}</g>`};
const picnicMat=(x,y,s,c1='#FF9AB8',c2='#FFFFFF',w=120)=>T(x,y,s,P(`M${-w/2} 0 L${-w/2+14} -26 H${w/2-14} L${w/2} 0Z`,c1)+[0,1,2,3,4].map(i=>P(`M${-w/2+i*w/5+(i?0:0)} 0 L${-w/2+14+i*(w-28)/5} -26 H${-w/2+14+(i+.5)*(w-28)/5} L${-w/2+(i+.5)*w/5} 0Z`,c2,' opacity=".55"')).join(''));
// 吊燈（暖光）、一串小燈泡、舞台腳燈
const pendant=(x,y,s,c='#FFCB4D')=>T(x,y,s,SL('M0 0 V40','#C8B8A8',1.4)+P('M-16 52 Q0 30 16 52Z',c)+E(0,52,16,3,dk(c,.12))+`<g class="rd4tw" style="animation-duration:5s">${C(0,56,10,'#FFF6C8',' opacity=".7"')+P('M-14 54 L-40 120 H40 L14 54Z','#FFF6C8',' opacity=".14"')}</g>`);
const stringLights=(x1,y1,x2,y2,sag,s,k=12)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#8A7AB8',1.2*s);for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2;
 d+=`<g class="rd4tw" style="animation-delay:-${(i*.37%2).toFixed(2)}s;animation-duration:2.2s">${C(x,y+5*s,3.6*s,['#FFE08A','#FFB8CC','#B8E4FF','#C8F0B0'][i%4])+C(x,y+5*s,7*s,'#FFFFFF',' opacity=".25"')}</g>`}return d};
const footLights=(x1,x2,y,s)=>{let d='';const k=Math.max(4,Math.round((x2-x1)/(40*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=R(x-6*s,y-6*s,12*s,7*s,'#5A4A6A',2*s)+`<g class="rd4tw" style="animation-delay:-${(i*.3).toFixed(1)}s;animation-duration:3s">${E(x,y-7*s,6*s,3*s,'#FFF2A8')+P(`M${n(x-6*s)} ${n(y-7*s)} L${n(x-14*s)} ${n(y-40*s)} H${n(x+14*s)} L${n(x+6*s)} ${n(y-7*s)}Z`,'#FFF6C8',' opacity=".2"')}</g>`}return d};
// 鼓組（小鼓、中鼓、銅鈸）
const drumKit=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+E(0,-14,22,20,'#5AB4F0')+E(0,-14,16,14,'#FFF8EC')+E(0,-14,5,4,'#E8E8F0')+R(-34,-34,20,16,'#5AB4F0',3)+E(-24,-34,10,3,'#FFF8EC')+R(16,-36,18,14,'#5AB4F0',3)+E(25,-36,9,3,'#FFF8EC')+
 SL('M-44 0 L-40 -60 M44 0 L40 -66','#B8B0C8',1.6)+`<g class="rd4sw" style="animation-duration:2s">${E(-40,-62,14,3,'#F2C860')+E(40,-68,12,3,'#F2C860')}</g>`+P(star5(0,-14,4),'#FFCB4D'));
// 樂器家族的牆上圓牌（只有圖示）
const famBadge=(x,y,s,k)=>T(x,y,s,C(0,0,18,FAMC[k])+C(0,0,14,'#FFFFFF')+T(0,2,1.3,famIcon(k))+C(0,-20,2,'#C8B8A8'));
// 懶骨頭椅、高盆栽
const beanBag=(x,y,s,c='#B8A4F4')=>T(x,y,s,shd(0,2,26,4)+P('M-24 0 Q-30 -26 -8 -30 Q10 -38 22 -22 Q30 -8 24 0Z',c)+P('M-14 -10 Q0 -22 16 -10','none',` stroke="${lt(c,.3)}" stroke-width="3" stroke-linecap="round"`)+hi(-10,-22,6,3,.35,-20));
const tallPlant=(x,y,s)=>T(x,y,s,shd(0,1,14,2)+P('M-12 0 Q-14 -16 -10 -22 H10 Q14 -16 12 0Z','#FF9A6A')+R(-13,-26,26,5,'#E8804A',2)+`<g class="rd4sw" style="animation-duration:6s">${[[-14,-60,-30],[12,-66,25],[-4,-80,-5],[16,-44,40],[-18,-40,-45]].map(([a,b,r])=>E(a,b,7,18,'#5DAA5A',` transform="rotate(${r} ${a} ${b})"`)+SL(`M${a*.3} -24 L${a} ${b}`,'#4E9A4E',1.2)).join('')}</g>`);
// 後台：吊桿繩子和沙包、腳架燈、星星門
const flyRail=(x,y,s)=>T(x,y,s,R(-4,-140,8,140,'#9A88B8',2)+[0,1,2,3].map(i=>SL(`M${-20+i*13} -150 V${-30-i*16}`,'#C8B8A8',1.6)+R(-26+i*13,-30-i*16,12,14,'#B8A078',3)).join('')+R(-30,-152,70,6,'#8A78A8',2));
const spotStand=(x,y,s)=>T(x,y,s,shd(0,1,16,2)+SL('M-14 0 L0 -54 L14 0 M0 0 V-54','#5A5A6A',2.4)+`<g class="rd4sw" style="animation-duration:5s">${R(-12,-70,24,18,'#4A4A6A',4)+E(12,-61,4,8,'#FFF2A8')+`<g class="rd4tw">${P('M14 -66 L60 -90 L60 -30 L14 -56Z','#FFF6C8',' opacity=".25"')}</g>`}</g>`);
const starDoor=(x,y,s)=>T(x,y,s,R(-26,-96,52,96,'#C8925A',4)+R(-22,-92,44,92,'#E8B87A',3)+P(star5(0,-62,12),'#FFCB4D')+C(16,-44,2.6,'#FFE08A')+R(-30,-100,60,6,'#A87444',2));
const benchBottles=(x,y,s)=>T(x,y,s,shd(0,1,40,3)+R(-38,-22,76,6,'#E8C090',2)+R(-34,-16,4,16,'#C8925A')+R(30,-16,4,16,'#C8925A')+['#8ED27A','#FF9AB8','#7EC6F0','#FFCB4D'].map((c,i)=>R(-30+i*14,-40,9,18,c,3)+R(-29+i*14,-43,7,4,dk(c,.15),1.4)).join('')+R(14,-28,26,6,'#FFFFFF',2));
// 天花板垂下來的彩帶
const ceilRibbons=(W,s,y,k,seed)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const x=-200+r()*(W+400);if(x>W*.3&&x<W*.7)continue;const c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];d+=`<g class="a31xfl" style="animation-delay:-${(r()*3).toFixed(1)}s;animation-duration:${(2.6+r()).toFixed(1)}s">${SL(`M${n(x)} ${n(y)} q${n(8*s)} ${n(20*s)} 0 ${n(40*s)} q${n(-8*s)} ${n(18*s)} 0 ${n(36*s)}`,c,3*s)}</g>`}return d};
// 天花板垂下來的紙星星（長短不一、慢慢晃）
const starMobile=(x,y,s,k=5,seed=1)=>{const r=rng(seed);let d='';for(let i=0;i<k;i++){const dx=(i-(k-1)/2)*22*s,len=(30+r()*60)*s,c=['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
 d+=`<g class="rd4sw" style="transform-box:view-box;transform-origin:${n(x+dx)}px ${n(y)}px;animation-duration:${(3+r()*2).toFixed(1)}s;animation-delay:-${(r()*3).toFixed(1)}s">${SL(`M${n(x+dx)} ${n(y)} V${n(y+len)}`,'#C8B8D8',1*s)+P(star5(x+dx,y+len+8*s,9*s),c)+P(star5(x+dx,y+len+8*s,4*s),'#FFFFFF',' opacity=".5"')}</g>`}return d};
// 藝術節海報（大舞台、星星、音符；沒有字）
const festPoster=(x,y,s,rot=0,c='#FFD8E8')=>T(x,y,s,`<g transform="rotate(${rot})">${R(-24,-32,48,64,'#FFFFFF',3)+R(-21,-29,42,58,c,2)+P('M-16 18 H16 V12 H-16Z','#C8925A')+P('M-14 12 V-6 Q0 -18 14 -6 V12Z','#B86AD8')+P('M-10 12 V-3 Q0 -12 10 -3 V12Z','#FFF6E0')+P(star5(0,-2,5),'#FFCB4D')+
 SL('M-14 -20 v-5 l4 -1 v4','#7EC6F0',1)+C(-15,-20,1.6,'#7EC6F0')+P(star5(13,-22,3.4),'#FF8A80')+C(-17,22,2,'#FF8A80')+C(0,24,2,'#8ED27A')+C(17,22,2,'#7EC6F0')+C(0,-31,2,'#FF6A8A')}</g>`);
// 照片框（小朋友的合照：圓圓的頭＋身體）
const photoFrame=(x,y,s,rot=0)=>T(x,y,s,`<g transform="rotate(${rot})">${R(-20,-16,40,32,'#E8B87A',3)+R(-16,-12,32,24,'#D8F0FF',1)+R(-16,4,32,8,'#BFE8A8')+[[-9,'#FFFFFF','#FF9AB8'],[0,'#FFC98A','#7EC6F0'],[9,'#C8946A','#FFCB4D']].map(([a,c,cl])=>E(a,6,4,4,cl)+C(a,-1,4,c)+C(a-1.4,-1.4,.6,'#2A1E36')+C(a+1.4,-1.4,.6,'#2A1E36')).join('')}</g>`);
// 掛勾小架子（帽子、彩帶、小鼓）
const hookShelf=(x,y,s)=>T(x,y,s,R(-40,-4,80,6,'#C8925A',2)+[-28,-8,12,30].map(a=>SL(`M${a} 2 v8 q0 3 3 3`,'#A87444',1.6)).join('')+P('M-34 10 Q-28 4 -22 10 L-24 20 H-32Z','#FFCB4D')+`<g class="a31xfl">${SL('M-8 13 q4 10 -1 18 q-4 8 1 14','#FF9AB8',2.4)}</g>`+R(6,12,12,10,'#E8504A',2)+E(12,12,6,2,'#FFF8EC')+C(33,18,5,'#7EC6F0')+
 R(-36,-22,14,18,'#7EC6F0',2)+R(-20,-18,10,14,'#FF8A80',2)+P(star5(8,-12,7),'#FFE08A')+C(26,-10,7,'#8ED27A')+hi(-34,-18,2,4,.4));
// 音符小彩旗
const noteFlags=(x1,y1,x2,y2,sag,s)=>{let d=SL(`M${n(x1)} ${n(y1)} Q${n((x1+x2)/2)} ${n((y1+y2)/2+sag)} ${n(x2)} ${n(y2)}`,'#C8B8E0',1.2*s);const k=Math.max(3,Math.round(Math.abs(x2-x1)/(34*s)));
 for(let i=1;i<k;i++){const t=i/k,x=(1-t)*(1-t)*x1+2*t*(1-t)*(x1+x2)/2+t*t*x2,y=(1-t)*(1-t)*y1+2*t*(1-t)*((y1+y2)/2+sag)+t*t*y2,c=['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'][i%5];
  d+=`<g class="a31xfl" style="animation-delay:-${i%4}s">${T(x,y,s,R(-8,0,16,18,c,2)+SL('M-1 13 v-8 l5 -1.4 v7','#FFFFFF',1.2)+C(-2,13,1.8,'#FFFFFF')+C(3,11.6,1.8,'#FFFFFF'))}</g>`}return d};
// 牆面佈置（左右兩邊；中間上方留給題目卡）
const wallDeco=(W,H,top,s,Pp,ch)=>{let d='';const X=(a,b)=>W*(Pp&&b!=null?b:a);
 if(ch===61){d+=noteFlags(X(.28,.06),H*(Pp?.13:.15),X(.44,.44),H*(Pp?.12:.14),18*s,s)+noteFlags(X(.56,.56),H*(Pp?.12:.14),X(.74,.94),H*(Pp?.13:.15),18*s,s)+
  festPoster(X(.3,.36),top-(Pp?190:165)*s,s*(Pp?1:1.05),-3)+photoFrame(X(.39,.6),top-(Pp?205:182)*s,s,4)+(Pp?'':photoFrame(X(.62),top-182*s,s,-4)+festPoster(X(.7),top-170*s,s,3,'#DCEEFF'))+hookShelf(X(.82,.78),top-(Pp?150:140)*s,s);
  [0,1,2].forEach(i=>{d+=frameArt(X(.06+i*.06,.08+i*.1),top-(Pp?230:200)*s+(i%2)*8*s,s*.9,i%2?5:-5)})}
 if(ch===62){d+=noteFlags(X(-.05,-.05),top-48*s,X(.36,.4),top-40*s,16*s,s)+noteFlags(X(.64,.6),top-40*s,X(1.05,1.05),top-48*s,16*s,s)+
  festPoster(X(.2,.2),top-(Pp?110:96)*s,s*.95,-3)+photoFrame(X(.3,.8),top-(Pp?118:104)*s,s,4)+(Pp?'':festPoster(X(.8),top-96*s,s*.95,3,'#E0F4D8')+photoFrame(X(.7),top-104*s,s,-4)+hookShelf(X(.08),top-80*s,s*.9))}
 return d};

/* ---- e_round：ROUND31——缺圓潤全身的動物（獅子、五種狗狗和小狗、海豹、鱷魚、貓頭鷹、變色龍）＋「推推車」「拿東西」動作 ---- */
const furHead=(cx,cy,r,c1,c2,k=14)=>{let g='';for(let i=0;i<k;i++){const a=i/k*Math.PI*2;g+=C(cx+r*Math.cos(a),cy+r*.92*Math.sin(a),r*.3,i%2?c1:c2)}return g};
const dogEar=(t,c)=>t==='point'?P('M35 26 L36 8 L47 20Z M65 26 L64 8 L53 20Z',c)+P('M37.4 22 L38 12 L44 19Z M62.6 22 L62 12 L56 19Z','#FFC0CC'):t==='big'?P('M34 28 L30 4 L48 18Z M66 28 L70 4 L52 18Z',c)+P('M36.4 23 L34 10 L44 18Z M63.6 23 L66 10 L56 18Z','#FFC0CC'):
 E(33,36,6,11,c,' transform="rotate(16 33 36)"')+E(67,36,6,11,c,' transform="rotate(-16 67 36)"');
const RK={
 lion:o=>MK('bear',Object.assign({c:'#F2B23A',cl:'#FF9AB8'},o,{under:furHead(50,36,22,'#E8902A','#D87A20',16),ear:C(36,22,5,'#F2B23A')+C(64,22,5,'#F2B23A'),tailX:SL('M62 84 Q78 86 76 72','#F2B23A',2.6)+C(76,70,4,'#D87A20')})),
 shiba:o=>MK('puppy',Object.assign({c:'#E8A060',cl:'#7EC6F0'},o,{ear:dogEar('point','#E8A060'),faceX:E(50,42,8,5.4,'#FFF4E6'),headX:E(50,40,2,1.4,'#3A2A2A'),tailX:SL('M62 82 Q74 76 70 68 Q66 64 64 70','#E8A060',3.4)})),
 corgi:o=>MK('puppy',Object.assign({c:'#F0A858',cl:'#8ED27A'},o,{ear:dogEar('big','#F0A858'),faceX:P('M50 22 L46 40 Q50 46 54 40Z','#FFFFFF',' opacity=".9"')+E(50,42,8,5.4,'#FFFFFF'),headX:E(50,40,2,1.4,'#3A2A2A'),tailX:C(64,84,3.4,'#F0A858')})),
 poodle:o=>MK('puppy',Object.assign({c:'#FFF0DC',cl:'#FF9AB8'},o,{ear:[[30,34],[30,42],[70,34],[70,42]].map(([x,y])=>C(x,y,5.4,'#F4E0C4')).join(''),under:furHead(50,24,10,'#FFF6EA','#F4E0C4',10),headX:E(50,40,2,1.4,'#5A3A3A'),tailX:C(66,80,4.6,'#FFF0DC')})),
 dachshund:o=>MK('puppy',Object.assign({c:'#B8743E',cl:'#FFCB4D'},o,{ear:E(32,40,6,13,'#8A5430',' transform="rotate(12 32 40)"')+E(68,40,6,13,'#8A5430',' transform="rotate(-12 68 40)"'),faceX:E(50,43,8,5,'#C88A5A'),headX:E(50,40,2.2,1.6,'#3A2A2A'),tailX:SL('M62 84 Q76 82 78 74','#B8743E',2.6)})),
 husky:o=>MK('puppy',Object.assign({c:'#A8B0C0',cl:'#FF8A80'},o,{ear:dogEar('point','#A8B0C0'),faceX:P('M41 40 Q50 37 59 40 Q59 49 50 49 Q41 49 41 40Z','#FFFFFF',' opacity=".95"')+P('M50 22 L47 32 L50 34 L53 32Z','#FFFFFF',' opacity=".9"'),headX:E(50,40,2.2,1.6,'#3A3040'),tailX:SL('M62 82 Q76 78 72 66','#A8B0C0',4.4)+SL('M72 70 Q74 66 72 64','#FFFFFF',3)})),
 fu:o=>MK('puppy',Object.assign({c:'#F2E0C0',cl:'#E8504A'},o,{ear:dogEar('floppy','#E0B070'),headX:E(50,40,2.2,1.6,'#3A2A2A')+C(50,56,3,'#FFCB4D')})),
 seal:o=>{let s=shd(50,96,26,3.4);const g=uid('se');s+=`<defs><radialGradient id="${g}" gradientUnits="userSpaceOnUse" cx="44" cy="30" r="66">${stops([[0,'#E4EAF4'],[.34,'#C6D0E0'],[1,'#94A2BA']])}</radialGradient></defs>`+
  P('M64 90 Q80 94 84 86 Q78 82 68 84Z','#98A6BE')+P('M36 90 Q20 94 16 86 Q22 82 32 84Z','#98A6BE')+P('M30 92 Q22 70 34 52 Q42 44 50 44 Q58 44 66 52 Q78 70 70 92Z',`url(#${g})`)+
  `<g class="a31xwv" style="transform-box:view-box;transform-origin:62px 66px;animation-duration:1.4s">${P('M62 66 Q76 62 80 72 Q72 74 62 72Z','#A8B4CA')}</g>`+P('M38 66 Q24 62 20 72 Q28 74 38 72Z','#A8B4CA')+E(50,78,10,9,'#E8EEF6',' opacity=".8"');
  let h=C(50,40,16,`url(#${g})`)+hi(44,32,4,2,.5,-20)+E(50,46,6.4,4.2,'#EEF2F8')+`<g class="blink" style="transform-box:fill-box;transform-origin:50% 50%">${eye(44,38,2.6,3.2)}${eye(56,38,2.6,3.2)}</g>`+E(50,44,2,1.4,'#3A3040')+SL('M44 46 l-8 -1 M44 48 l-8 1 M56 46 l8 -1 M56 48 l8 1','#7A8498',.7)+SL('M47.6 48.4 Q50 50.4 52.4 48.4','#5A5A6A',1)+cheek(40,44,2.4,.6)+cheek(60,44,2.4,.6);
  return s+`<g class="a31xhd" style="transform-box:fill-box;transform-origin:50% 100%">${h}</g>`},
 croc:o=>MK('bear',Object.assign({c:'#7CC46A',cl:'#FFCB4D'},o,{ear:C(42,22,4,'#6AB45A')+C(58,22,4,'#6AB45A'),headX:E(50,47,13,6,'#8CD47A')+C(46,46,1,'#3A5A3A')+C(54,46,1,'#3A5A3A')+SL('M40 50 Q50 54 60 50','#4A8A4A',1)+[42,46,50,54,58].map(x=>P(`M${x} 50 l1.4 2.4 l1.4 -2.4`,'#FFFFFF')).join(''),tailX:P('M60 84 Q80 88 86 78 Q78 80 62 78Z','#6AB45A')})),
 owl:o=>MK('chick',Object.assign({c:'#B8946A',cl:'#7EC6F0'},o,{ear:P('M36 24 L34 14 L42 20Z M64 24 L66 14 L58 20Z','#9A7650'),under:'',faceX:P('M37 38 Q37 27 50 27 Q63 27 63 38 Q61 47 50 47 Q39 47 37 38Z','#F2E2C8',' opacity=".7"'),headX:P('M48 40 L50 45 L52 40Z','#FFA03A')})),
 cham:o=>MK('bear',Object.assign({c:'#8ED27A',cl:'#FF9AB8'},o,{noEyes:1,ear:P('M38 24 Q40 12 50 9 Q60 12 62 24Z','#7CC46A')+[[42,15],[50,11],[58,15]].map(([x,y])=>C(x,y,3,'#6AB45A')).join(''),backX:[[58,17,3.6],[64,23,3.6],[67.6,31,3.4],[68.6,40,3.2],[68.4,48,3],[70.4,56,3],[72,64,2.8],[72.4,72,2.6]].map(([x,y,r])=>C(x,y,r,'#6AB45A')).join(''),headX:C(38.6,35,7,'#A8E094')+C(61.4,35,7,'#A8E094')+C(38.6,35,7,'none',' stroke="#7CC46A" stroke-width="1.2"')+C(61.4,35,7,'none',' stroke="#7CC46A" stroke-width="1.2"')+eye(39.4,35,3.1,3.5)+eye(60.6,35,3.1,3.5),tailX:SL('M62 84 Q78 86 78 76 Q78 68 70 70 Q66 74 70 76','#7CC46A',3.4)}))
};
const RMAP={lion:'lion',pupshiba:['shiba',.82],dogshiba:'shiba',pupcorgi:['corgi',.82],dogcorgi:'corgi',dogpoodle:'poodle',puppoodle:['poodle',.82],dogdach:'dachshund',pupdach:['dachshund',.82],doghusky:'husky',puphusky:['husky',.82],dogfu:'fu',pupfu:['fu',.82],seal:'seal',croc43:'croc',owl42:'owl',chameleon45:'cham'};
const ROUND31={
 list:()=>Object.keys(RMAP).concat(['kiwi30','gull30','bunny30','granny30','owl_teacher','alpaca61','raccoon62','zebra63','fox64']),
 has:k=>!!RMAP[k]||['kiwi30','gull30','bunny30','granny30','owl_teacher','alpaca61','raccoon62','zebra63','fox64'].includes(k),
 // pose：stand（預設）／wave／clap／push（推推車：兩手往前握把手）／hold（拿東西：o.item＝SVG 內容，畫在胸前，原點在手中間）／sit
 body:(k,pose,o={})=>{pose=pose||'stand';
  if(['kiwi30','gull30','bunny30','granny30'].includes(k)){try{return G.ART30?G.ART30.friend(k,pose==='wave'?'wave':'stand'):''}catch(e){return ''}}
  if(['owl_teacher','alpaca61','raccoon62','zebra63','fox64'].includes(k))return ART31.friend(k,pose==='wave'?'wave':'stand');
  if(window.CAST5&&CAST5.wired){const ck={croc43:'crocA',pupshiba:'dogshiba',pupcorgi:'dogcorgi',puppoodle:'dogpoodle',pupdach:'dogdach',puphusky:'doghusky',pupfu:'dogfu'}[k]||k;if(CAST5.has(ck)&&pose!=='sit')try{const q=Object.assign({},o,ck==='owl42'||ck==='chameleon45'?{}:{plain:['dogshiba','dogcorgi'].includes(ck)?1:0}),s=CAST5.inner(ck,pose,q);if(s)return svgW('0 0 100 100',/^pup/.test(k)?T(50*(1-.82),96*(1-.82),.82,s):s,'a31xfr g31round c5')}catch(e){console.log('r31 c5',k,e)}}
  const m=RMAP[k];if(!m)return '';const [kk,sz]=Array.isArray(m)?m:[m,1];const pz=['push','hold','wave','clap','sit','stand'].includes(pose)?pose:'stand';
  let inner=RK[kk](Object.assign({pose:pz},o));if(sz!==1)inner=T(50*(1-sz),96*(1-sz),sz,inner);return svgW('0 0 100 100',inner,'a31xfr g31round')}};
G.ROUND31=ROUND31;

/* ---- e_scenes：第 61～65 章主場景（BG61[key](W,H) → SVG 內容；左右各多畫 400；H>W 直放重排；上中留題目卡、中間答案卡、右下主角；沒有文字） ---- */
const X_=(W,Pp)=>(a,b)=>W*(Pp&&b!=null?b:a);
const wallBG=(W,H,c1,c2)=>{const g=uid('wl');return `<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,-10,W+800,H+20,`url(#${g})`)};
const floorWood=(W,H,fy,s,c1='#EECB98',c2='#DDB07A')=>{const g=uid('fw');let d=`<defs>${lg(g,[[0,c1],[1,c2]])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let y=fy+14*s,k=0;y<H;y+=18*s+k*3*s,k++)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,dk(c2,.06),1.2*s,' opacity=".5"');
 const r=rng(fy|0);for(let i=0;i<26;i++){const x=-300+r()*(W+600),y=fy+r()*(H-fy);d+=SL(`M${n(x)} ${n(y)} v${n(14*s)}`,dk(c2,.08),1*s,' opacity=".4"')}return d+R(-400,fy,W+800,4*s,'#FFFFFF',0,' opacity=".35"')};
const wallDots=(W,y0,y1,s,seed,c='#FFFFFF')=>{const r=rng(seed);let d='';for(let i=0;i<40;i++){const x=-380+r()*(W+760),y=y0+r()*(y1-y0);d+=i%3?C(x,y,2*s,c,' opacity=".5"'):P(star5(x,y,3.4*s),c,' opacity=".5"')}return d};
const BGS={
 /* 學校版（第 91～100 章用；3.1 不列出）
 * 61 參觀小學：早上的校園（大樓、鐘塔、國旗、大樹、走路上學的小朋友戴黃帽） */
 campus91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.5:.6);let d=skyBG(W,H,'#8ED0F6','#EAF6FF');
  d+=sunAt(X(.9,.84),H*(Pp?.07:.11),s)+clouds(W,H,s,611,5,.03,.2)+birds(X(.56,.3),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-24*s,s,'#C8EAB8',34,612)+treeRow(W,gy-6*s,s*.95,613,'#86CE78');
  d+=school(X(.36,.42),gy+4*s,s*(Pp?.92:1),{w:Pp?330:400});
  d+=flagpole(X(.7,.9),gy+8*s,s*(Pp?.9:1));
  d+=groundB(W,H,gy,'#B4E296','#8ECC72')+grassTex(W,H,gy,s,614,'#6DB85E');
  // 步道（淺紅磚，從大門口往前）
  const ex=X(.36,.42);d+=P(`M${n(ex-34*s)} ${n(gy)} L${n(ex+34*s)} ${n(gy)} L${n(X(.66,.86))} ${n(H+10)} L${n(X(.06,0))} ${n(H+10)}Z`,'#F6DCC4')+P(`M${n(ex-34*s)} ${n(gy)} L${n(ex-26*s)} ${n(gy)} L${n(X(.1,.04))} ${n(H+10)} L${n(X(.06,0))} ${n(H+10)}Z`,'#E8C4A4');
  for(let i=1;i<9;i++){const t=i/9,y=gy+(H-gy)*t;d+=SL(`M${n(ex-34*s+(X(.06,0)-ex+34*s)*t)} ${n(y)} L${n(ex+34*s+(X(.66,.86)-ex-34*s)*t)} ${n(y)}`,'#E8C4A4',1.4*s,' opacity=".7"')}
  // 花圃（大樓前面）
  d+=R(X(.36,.42)-210*s,gy-2*s,150*s,10*s,'#B8885A',3*s)+R(X(.36,.42)+60*s,gy-2*s,150*s,10*s,'#B8885A',3*s);
  for(let i=0;i<10;i++){d+=flower(X(.36,.42)-200*s+i*15*s,gy+2*s,s*1.1,['#FF9AB8','#FFCB4D','#FFFFFF','#B8A4F4'][i%4])+flower(X(.36,.42)+70*s+i*15*s,gy+2*s,s*1.1,['#FF8A80','#FFFFFF','#FFCB4D'][i%3])}
  // 大樹＋長椅（右邊），葉子飄下來
  d+=bigTree(X(.88,.84),gy+56*s,s*(Pp?1.1:1.05),'#5DB866',{nest:1})+leaves(X(.88,.84),gy-60*s,s,7,615)+bench(X(.8,.7),gy+70*s,s*1.1)+T(X(.8,.7)-6*s,gy+46*s,s*.5,sleepCat(0,0,1,'#C8C0D8'));
  // 走路上學的小朋友（戴黃色通學帽、背書包）
  d+=kid(X(.22,.2),gy+84*s,s,'bunny','#F4E0C8',{du:22})+kid(X(.44,.5),gy+118*s,s*1.05,'cat','#C8C0D8',{bag:'#7EC6F0',dl:6,du:20})+kid(X(.33,.4),gy+34*s,s*.8,'bear','#E8B88A',{bag:'#8ED27A',dl:11,du:24});
  d+=sparrow(X(.62,.7),gy+132*s,s*1.5,0)+sparrow(X(.68,.8),gy+150*s,s*1.3,1.1)+sparrow(X(.13,.12),gy+40*s,s*1.2,.6);
  d+=butterfly(X(.12,.1),gy-14*s,s,'#FFB8CC',1)+butterfly(X(.56,.62),gy+6*s,s,'#B8E4FF',3)+butterfly(X(.74,.6),gy+90*s,s,'#FFE08A',5);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A80','#FFCB4D','#FF9AB8'])},
 /* 62 自己整理書包：上學前一晚的書桌（暖暖的檯燈、課表圖示、窗外星星月亮、睡覺的小貓、金魚） */
 desk91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.7:.72);let d=wallBG(W,H,'#FFF4E8','#FFE6D6')+wallDots(W,0,fy-70*s,s,621,'#FFD0DC');
  d+=R(-400,fy-66*s,W+800,66*s,'#FFDCCB')+R(-400,fy-70*s,W+800,6*s,'#FFFFFF',0,' opacity=".7"')+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(i=>R(-380+i*(W+760)/16,fy-58*s,(W+760)/16-10*s,50*s,'none',3*s,' stroke="#FFC8B4" stroke-width="1.4"')).join('');
  d+=floorWood(W,H,fy,s);
  // 窗戶（晚上）＋窗簾
  const wx=X(.78,.72),wy=H*(Pp?.34:.5);d+=windowV(wx,wy,s*(Pp?.9:1.05),true,150,120)+curtains(wx,wy,s*(Pp?.9:1.05),150,120,'#FFB8CC');
  // 課表（圖示）＋小星星掛飾
  d+=timetable(X(.17,.2),H*(Pp?.2:.28),s*(Pp?1.1:1.3));
  d+=T(X(.36,.6),H*(Pp?.06:.08),s,SL('M-60 0 Q0 18 60 0','#C8B8E0',1.2)+[-44,-22,0,22,44].map((a,i)=>`<g class="rd4sw" style="animation-delay:-${i}s">${SL(`M${a} ${Math.abs(a)*-.12+8} v6`,'#C8B8E0',1)+P(star5(a,Math.abs(a)*-.12+20,6),['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i])}</g>`).join(''));
  d+=frameArt(wx-(Pp?0:118)*s,H*(Pp?.12:.2),s*1.2,-4)+frameArt(wx+(Pp?60:110)*s,H*(Pp?.13:.16),s,5);
  d+=T(X(.42,.5),H*.02,s,SL(`M${-W*.5} 10 Q0 ${30} ${W*.5} 10`,'#C8B8E0',1)) ;
  // 牆上的層架：書、金魚缸、盆栽
  const sx=Pp?X(0,.24):X(.3),sy=H*(Pp?.44:.36);d+=R(sx-70*s,sy,140*s,7*s,'#C8925A',2*s)+R(sx-70*s,sy+7*s,140*s,3*s,'#A87444')+[0,1,2,3].map(i=>R(sx-62*s+i*9*s,sy-30*s+(i%2)*4*s,8*s,30*s-(i%2)*4*s,['#FF8A80','#7EC6F0','#FFCB4D','#B8A4F4'][i],1.6*s)).join('')+fishBowl(sx+4*s,sy,s*.9)+plantPot(sx+44*s,sy,s);
  // 書桌（木頭）＋桌上的東西
  d+=bookcase(X(.05,.06),fy+40*s,s*(Pp?1.1:1.25));
  const dx=X(.38,.42),dy=fy+34*s,dw=Pp?300*s:380*s;d+=shd(dx,dy+66*s,dw*.5,6*s)+R(dx-dw/2,dy-12*s,dw,14*s,'#E8B87A',4*s)+R(dx-dw/2,dy+2*s,dw,6*s,'#C8925A',2*s)+R(dx-dw/2+8*s,dy+8*s,70*s,56*s,'#E0A868',3*s)+R(dx+dw/2-78*s,dy+8*s,70*s,56*s,'#E0A868',3*s)+
   [0,1].map(i=>R(dx-dw/2+18*s,dy+18*s+i*24*s,50*s,18*s,'#F0C088',2*s)+R(dx-dw/2+37*s,dy+25*s+i*24*s,12*s,4*s,'#B8885A',2*s)).join('')+R(dx-dw/2+8*s,dy-10*s,dw-16*s,3*s,'#FFFFFF',1,' opacity=".4"');
  d+=lamp(dx-dw/2+34*s,dy-12*s,s*1.1)+T(dx-dw/2+80*s,dy-12*s,s,[0,1,2].map(i=>R(-18+i*2,-10-i*9,36-i*4,9,['#7EC6F0','#FF9AB8','#8ED27A'][i],2)).join('')+R(-16,-37,30,8,'#FFCB4D',2))+
   T(dx-6*s,dy-12*s,s,R(-6,-18,12,18,'#B8A4F4',3)+SL('M-3 -18 l-2 -14 M1 -18 l1 -16 M4 -18 l3 -12','#FFCB4D',2.4)+C(-5,-32,1.6,'#FF8FB8')+C(2,-34,1.6,'#FF8FB8')+C(7,-30,1.6,'#FF8FB8'))+
   stickerSheet(dx+34*s,dy-18*s,s*1.1)+bottle(dx+70*s,dy-12*s,s*1.2)+alarm(dx+dw/2-40*s,dy-12*s,s*1.1)+T(dx+dw/2-84*s,dy-14*s,s,pcase(0,0,0));
  d+=deskChair(dx+20*s,dy+92*s,s*1.4,'#B8A4F4');
  // 椅子上的書包（打開，正在整理）
  d+=schoolBag(X(.68,.74),fy+64*s,s*1.6,'#FF8FB8',true)+T(X(.6,.62),fy+66*s,s,R(-10,-4,20,4,'#E8E0F0',1)+R(-8,-8,16,4,'#7EC6F0',1));
  // 地毯＋睡覺的小貓
  d+=E(X(.5,.5),H*(Pp?.9:.93),220*s,26*s,'#D8CCFA',' opacity=".7"')+E(X(.5,.5),H*(Pp?.9:.93),190*s,18*s,'none',' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity=".7"');
  d+=sleepCat(X(.14,.14),H*(Pp?.94:.95),s*1.5,'#F4C890');
  return d},
 /* 63 下課十分鐘：操場和走廊（溜滑梯排隊、盪鞦韆、跳格子、飲水機、大樹落葉、麻雀） */
 playground91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.5);let d=skyBG(W,H,'#94D2F6','#EEF8FF');
  d+=sunAt(X(.12,.12),H*(Pp?.06:.1),s)+clouds(W,H,s,631,5,.03,.18)+birds(X(.62,.6),H*.1,s,'#7A8AB8');
  // 走廊大樓（兩層，有欄杆、柱子、樓梯）
  const bx=X(.3,.4),bw=(Pp?360:560)*s,bh=118*s,by=gy+4*s;d+=shd(bx,by+2*s,bw/2+10*s,6*s)+R(bx-bw/2,by-bh,bw,bh,'#FFF2DE',3*s)+P(`M${n(bx-bw/2-12*s)} ${n(by-bh+2*s)} L${n(bx-bw/2+10*s)} ${n(by-bh-18*s)} H${n(bx+bw/2-10*s)} L${n(bx+bw/2+12*s)} ${n(by-bh+2*s)}Z`,'#E07A5A');
  for(let f=0;f<2;f++){const fy=by-bh+f*58*s;d+=R(bx-bw/2,fy+10*s,bw,40*s,'#FFE2C8');for(let x=bx-bw/2+16*s,i=0;x<bx+bw/2-30*s;x+=56*s,i++)d+=R(x,fy+16*s,22*s,32*s,['#FF9A8A','#7EC6F0','#8ED27A','#FFCB4D'][(i+f)%4],3*s)+C(x+18*s,fy+33*s,1.6*s,'#FFFFFF')+R(x+28*s,fy+18*s,20*s,16*s,'#BFE6FA',2*s);
   d+=R(bx-bw/2,fy+50*s,bw,4*s,'#E8896A')+R(bx-bw/2,fy+38*s,bw,3*s,'#FFFFFF');for(let x=bx-bw/2;x<bx+bw/2;x+=12*s)d+=R(x,fy+38*s,2*s,12*s,'#FFFFFF')}
  for(let x=bx-bw/2;x<=bx+bw/2;x+=bw/6)d+=R(x-3*s,by-bh,6*s,bh,'#F6DCC0');
  d+=T(bx-bw/2+bw/6,by-bh+28*s,s,C(0,0,7,'#FFCB4D')+C(0,0,4,'#F2B020')+C(-2,-2,1.4,'#FFFFFF'));
  // 走廊上慢慢走的小朋友（全身）

  // 樓梯（右邊，有扶手）
  const stx=bx+bw/2;d+=[0,1,2,3,4,5,6].map(i=>R(stx+i*8*s,by-(i+1)*8*s,12*s,(i+1)*8*s,i%2?'#E8D8C8':'#F2E4D4',1)).join('')+SL(`M${n(stx+4*s)} ${n(by-14*s)} L${n(stx+60*s)} ${n(by-70*s)}`,'#9A88E0',2.4*s);
  d+=groundB(W,H,gy,'#A8DC8A','#8ECC72')+grassTex(W,H,gy,s,632,'#6DB85E');
  d+=R(-400,gy,W+800,10*s,'#E8DCC8')+fountain(bx-bw/2+bw*.36,gy+8*s,s*1.2)+kid(bx-bw/2+bw*.36+18*s,gy+14*s,s*.8,'bunny','#FFFFFF',{bag:'',walk:false})+kid(bx+bw*.14,gy+12*s,s*.8,'cat','#F4D8A8',{bag:'',dl:8,du:30})+kid(bx+bw*.3,gy+14*s,s*.8,'bear','#C8A884',{bag:'',dl:3,du:24});
  // 跑道（紅色 PU、白線）
  d+=P(`M-400 ${n(gy+30*s)} Q${n(W/2)} ${n(gy+4*s)} ${n(W+400)} ${n(gy+30*s)} V${n(gy+64*s)} Q${n(W/2)} ${n(gy+38*s)} -400 ${n(gy+64*s)}Z`,'#F2A084')+[0,1,2].map(i=>SL(`M-400 ${n(gy+38*s+i*9*s)} Q${n(W/2)} ${n(gy+12*s+i*9*s)} ${n(W+400)} ${n(gy+38*s+i*9*s)}`,'#FFFFFF',1.4*s,' opacity=".85"')).join('');
  // 大樹（左），落葉
  d+=bigTree(X(.03,.06),gy+40*s,s*1.05,'#5DB866')+leaves(X(.03,.06),gy-70*s,s,6,633);
  // 盪鞦韆（左邊）、溜滑梯（右邊），排隊的小朋友
  d+=swingSet(X(.16,.2),gy+120*s,s*(Pp?.9:1),'#F4E0C8');
  const slx=X(.72,.68),sly=gy+130*s;d+=slide(slx,sly,s*(Pp?.9:1));
  d+=kid(slx-74*s,sly+4*s,s*.95,'cat','#C8C0D8',{walk:false})+kid(slx-100*s,sly+8*s,s*.95,'bunny','#F4E0C8',{walk:false,bag:'#7EC6F0'})+kid(slx-126*s,sly+12*s,s*.95,'bear','#E8B88A',{walk:false,bag:'#8ED27A'});
  d+=T(slx+34*s,sly-58*s,s*1.5,`<g transform="rotate(30)">${E(0,-6,6,6,'#FFE4D4')+C(0,-16,6.4,'#FFC8A0')+C(-4,-21,2.4,'#FFC8A0')+C(4,-21,2.4,'#FFC8A0')+C(-2.2,-16.6,.9,'#2A1E36')+C(2.2,-16.6,.9,'#2A1E36')+cheek(-3.6,-14,1.2,.7)+cheek(3.6,-14,1.2,.7)+P('M-6.4 -20 Q0 -26 6.4 -20Z','#FFD84A')+SL('M2 -2 l8 0 M2 2 l8 0','#FFC8A0',2.4)+openM(0,-13,1.8,1.6)}</g>`);
  d+=sandbox(X(.3,.18),gy+150*s,s*(Pp?.9:1.1))+kid(X(.3,.18)-30*s,gy+150*s,s*.9,'bunny','#F4E0C8',{walk:false,bag:''});
  // 跳格子（粉筆）＋沙包、麻雀、蝴蝶
  d+=hopGrid(X(.44,.5),H*(Pp?.96:.97),s*1.5);
  d+=sparrow(X(.56,.82),gy+96*s,s*1.4,.2)+sparrow(X(.6,.9),gy+104*s,s*1.2,.9)+sparrow(X(.3,.3),gy+150*s,s*1.3,.5);
  d+=butterfly(X(.36,.3),gy+40*s,s,'#FFB8CC',2)+butterfly(X(.86,.9),gy-30*s,s,'#FFE08A',4);
  return d+fgC(W,H,s,'#5DAA5A',['#FF9AB8','#FFFFFF','#FFCB4D'])},
 /* 64 營養午餐小幫手：教室（黑板、窗戶、打菜桌和熱湯、戴白帽口罩的小幫手、課桌上的餐盤、角落的倉鼠籠） */
 lunch91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.58);let d=wallBG(W,H,'#FFF8EC','#FFF0DC');
  d+=R(-400,fy-40*s,W+800,40*s,'#C8EAD8')+R(-400,fy-42*s,W+800,4*s,'#FFFFFF',0,' opacity=".7"');
  // 地板（淺色磁磚）
  const g=uid('tl');d+=`<defs>${lg(g,[[0,'#EEE8DA'],[1,'#DDD4C2']])}</defs>`+R(-400,fy,W+800,H-fy+10,`url(#${g})`);for(let x=-400;x<W+400;x+=48*s)d+=SL(`M${n(x)} ${n(fy)} L${n(W/2+(x-W/2)*1.6)} ${n(H+10)}`,'#D2C8B4',1*s,' opacity=".7"');for(let y=fy+20*s,k=1;y<H;y+=16*s*k,k+=.4)d+=SL(`M-400 ${n(y)} H${n(W+400)}`,'#D2C8B4',1*s,' opacity=".7"');
  d+=tubeLight(X(.3,.25),H*.01,s)+tubeLight(X(.7,.75),H*.01,s)+ceilingFan(X(.38,.3),-4*s,s*1.1)+ceilingFan(X(.62,.7),-4*s,s*1.1)+board(X(.48,.24),fy-74*s,s*(Pp?.8:.9));
  d+=chalkboard(X(.17,.26),H*(Pp?.24:.34),s*(Pp?.9:1),190,100)+wallClock(X(.5,.74),H*(Pp?.05:.09),s*1.1,12,0);
  // 窗戶（白天）＋窗簾、窗台的盆栽
  const w1=X(.74,.5),w2=X(.92,.86),wy=H*(Pp?.38:.4);d+=windowV(w1,wy,s,false,110,96)+curtains(w1,wy,s,110,96,'#B8E4C8')+windowV(w2,wy,s,false,110,96)+curtains(w2,wy,s,110,96,'#B8E4C8')+
   birds(w1-20*s,wy-70*s,s*.6,'#7A8AB8')+plantPot(w1-36*s,wy+8*s,s*.9)+plantPot(w2+30*s,wy+8*s,s*.9,'#7EC6F0');
  // 後面的書包櫃、倉鼠豆豆的籠子
  d+=cubbies(X(.48,.24),fy,s*(Pp?.8:.9),6,641)+R(X(.92,.84)-44*s,fy-36*s,88*s,36*s,'#E8C090',3*s)+hamCage(X(.92,.84),fy-36*s,s*(Pp?1:1.2));
  // 打菜桌：飯桶、湯桶（熱氣）、菜盤；兩位小幫手（白帽、口罩、圍裙）
  const tx=X(.24,.3),ty=fy+70*s;d+=shd(tx,ty+46*s,120*s,6*s)+R(tx-118*s,ty-8*s,236*s,10*s,'#E8C090',3*s)+R(tx-112*s,ty+2*s,224*s,44*s,'#F2D8B0',2*s)+R(tx-112*s,ty+2*s,224*s,6*s,'#D8B888')+
   souppot(tx-70*s,ty-8*s,s,'#FFFFFF')+souppot(tx+70*s,ty-8*s,s,'#FFD27A')+tray(tx,ty-8*s,s,C(-14,-14,5,'#8ED27A')+C(-4,-15,5,'#6CC46A')+C(8,-14,5,'#FFB84A')+C(16,-15,4,'#FF8A80'));
  d+=helperKid(tx-150*s,ty+50*s,s*1.3,'#F4E0C8','bunny')+helperKid(tx+150*s,ty+52*s,s*1.3,'#D8703E','bear');
  // 課桌（餐盤、水杯）
  d+=desk(X(.62,.36),fy+64*s,s*1.1,{tray:1})+desk(X(.84,.78),fy+60*s,s*1.1,{tray:1,cup:1})+desk(X(.5,.62),fy+124*s,s*1.25,{tray:1,cup:1})+chairB(X(.62,.36)-4*s,fy+92*s,s,'#7EC6F0')+chairB(X(.84,.78)-4*s,fy+88*s,s,'#FFCB4D')+desk(X(.73,.9),fy+104*s,s*1.15,{tray:1})+chairB(X(.73,.9)-4*s,fy+134*s,s*1.1,'#FF9AB8')+
   T(tx-100*s,ty+50*s,s,R(-14,-22,28,22,'#7EC6F0',4)+R(-16,-24,32,5,'#5AAEE0',2)+R(-8,-30,6,8,'#FFFFFF',1)+R(2,-28,6,6,'#E4E8F0',1));
  // 排隊拿午餐的小朋友（全身、捧著餐盤，不推擠）
  [[.08,.1,'bunny','#FFFFFF'],[.17,.24,'cat','#F4D8A8'],[.26,.38,'bear','#C8A884']].forEach(([a,b,k,c],i)=>{const qx=X(a,b),qy=H*(Pp?.86:.95);d+=kid(qx,qy,s*1.05,k,c,{bag:'',hat:'',walk:false})+T(qx,qy-24*s,s*1.6,R(-9,-2,18,4,'#E4E8F0',1.4)+C(-4,-3,2.4,'#FFFFFF')+C(2,-3,2,'#8ED27A'))});
  d+=butterfly(w2,wy-30*s,s*.7,'#FFE08A',2);
  return d},
 /* 65 開學典禮：禮堂（舞台布幕、沒有字的歡迎布條、氣球、聚光燈、彩色紙花、講台和花、一排排椅子） */
 hall91:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const sy=H*(Pp?.46:.56);let d=wallBG(W,H,'#FFF2F6','#FFE6EE')+wallDots(W,0,sy,s,651,'#FFC8DC');
  d+=spotlight(X(.3,.3),-10*s,s,'#FFF6C8',-14)+spotlight(X(.7,.7),-10*s,s,'#FFF6C8',14);
  // 舞台
  d+=R(X(.06,.02),sy-12*s,W*(Pp?.96:.88),12*s,'#E8C090')+R(X(.06,.02),sy,W*(Pp?.96:.88),34*s,'#C8925A')+R(X(.06,.02),sy,W*(Pp?.96:.88),5*s,'#E8B87A')+[0,1,2].map(i=>R(W*.44-i*8*s,sy+34*s+i*10*s,W*.12+i*16*s,10*s,i%2?'#D8A870':'#E8C090',2)).join('');
  d+=stageBack(W*.5,sy-12*s,s*(Pp?.9:1.1))+pianoS(X(.24,.14),sy-12*s,s*1.2)+flowerRowS(X(.14,.06),X(.86,.94),sy+30*s,s*1.1);
  d+=stageCurtain(W,H,s,H*(Pp?.06:.08),sy-H*(Pp?.06:.08)-12*s,'#B86AD8');
  d+=banner(W*.5,H*(Pp?.12:.15),s*(Pp?.9:1),Pp?260:320);
  d+=podium(X(.62,.72),sy-12*s,s*1.1)+plantPot(X(.3,.18),sy-12*s,s*1.4,'#B8A4F4')+plantPot(X(.7,.86),sy-12*s,s*1.4,'#FF9AB8');
  // 氣球、彩旗
  d+=balloons(X(.1,.08),sy+10*s,s*1.3,['#FF8A80','#FFCB4D','#7EC6F0','#B8A4F4'],0)+balloons(X(.92,.92),sy+6*s,s*1.3,['#8ED27A','#FF9AB8','#FFCB4D','#7EC6F0'],1.4);
  d+=bunting(-400,H*.04,W*.34,H*(Pp?.02:.03),30*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.66,H*(Pp?.02:.03),W+400,H*.04,30*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0']);
  d+=floorWood(W,H,sy+64*s,s,'#F2D4A8','#E0B882');
  // 從側門走進來的朋友（全身、拿小花）
  d+=kid(X(.04,.06),sy+110*s,s*1.1,'bunny','#FFFFFF',{bag:'',hat:'',du:20})+kid(X(.12,.16),sy+120*s,s*1.1,'cat','#F4D8A8',{bag:'',hat:'',dl:6,du:22});
  // 一排排椅子（背面，空的；有的綁了氣球）
  const rows=Pp?[[.64,5,.12],[.76,5,.06]]:[[.8,6,.14],[.95,6,.1]];rows.forEach(([ry,k,x0],j)=>{for(let i=0;i<k;i++){const cx=W*(x0+i*(Pp?.17:.1)),cy=H*ry;d+=chairB(cx,cy,s*(1.6+j*.25),['#B8A4F4','#FF9AB8','#7EC6F0','#FFCB4D'][(i+j)%4]);if((i+j)%3===0)d+=balloons(cx,cy-34*s,s*.5,[['#FF8A80','#FFCB4D','#8ED27A'][i%3]],i*.7)}});
  d+=confetti(W,H,s,46,652)+sparks(X(.5,.5),H*(Pp?.24:.3),s*1.4,8);
  return d}
};

/* ---- e_scenes2：第十一季「星光藝術節」場景（BG61[key](W,H)）。橫放：上中留題目卡、中間答案卡、右下留主角；直放（H>W）另外構圖：主角在下方中間偏右 ---- */
const kidsC=['#7EC6F0','#FF9AB8','#FFCB4D','#8ED27A','#B8A4F4','#FF8A80'];
// 牆上的小星星彩旗（左右兩段，中間留空）
const flagsTop=(W,H,s,y=.05)=>bunting(-400,H*y,W*.36,H*(y-.01),26*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A','#B8A4F4'])+bunting(W*.64,H*(y-.01),W+400,H*y,26*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A']);
const cabinetLow=(x,y,s,w=110,c='#E8C090')=>T(x,y,s,shd(0,2,w/2+4,4)+R(-w/2,-44,w,44,c,4)+R(-w/2,-44,w,6,lt(c,.2),3)+R(-w/2+6,-34,w/2-9,28,lt(c,.15),2)+R(3,-34,w/2-9,28,lt(c,.15),2)+C(-4,-20,1.6,'#9A6A42')+C(4,-20,1.6,'#9A6A42'));
const toyCorner=(x,y,s)=>T(x,y,s,shd(0,1,36,3)+R(-34,-14,16,14,'#FF8A80',2)+R(-18,-14,16,14,'#7EC6F0',2)+R(-26,-28,16,14,'#FFCB4D',2)+P(star5(-18,-21,3),'#FFFFFF')+C(14,-10,10,'#8ED27A')+SL('M4 -10 Q14 -4 24 -10','#FFFFFF',1.6)+
 T(30,0,.42,E(0,-8,8,8,'#C8946A')+C(-6,-24,4,'#C8946A')+C(6,-24,4,'#C8946A')+C(0,-18,9,'#C8946A')+C(-3,-19,1.2,'#2A1E36')+C(3,-19,1.2,'#2A1E36')+E(0,-15,3,2,'#E8C8A8')));
const roundTable=(x,y,s,c='#FFE0A8')=>T(x,y,s,shd(0,2,46,6)+R(-3,-26,6,26,'#C8925A')+E(0,-28,46,11,dk(c,.1))+E(0,-31,46,11,c)+R(-24,-38,18,12,'#FFFFFF',1,' transform="rotate(-8 -15 -32)"')+R(4,-40,20,13,'#FFF6D8',1,' transform="rotate(6 14 -34)"')+
 ['#FF6A5A','#FFCB4D','#5AB4F0','#8ED27A'].map((cc,i)=>R(-6+i*5,-34+i%2,3.4,9,cc,1,` transform="rotate(${70+i*6} ${-4+i*5} -30)"`)).join('')+P(star5(14,-35,3),'#FF9AB8'));
const kidChair=(x,y,s,c)=>T(x,y,s,shd(0,1,11,2)+R(-10,-30,20,16,c,4)+R(-11,-16,22,5,dk(c,.12),2)+R(-9,-12,3,12,'#B8B0C8',1)+R(6,-12,3,12,'#B8B0C8',1));
Object.assign(BGS,{
 /* 61-1 星星班教室：收到藝術節的邀請卡（開場） */
 class61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.52:.6);let d=roomWall(W,H,fy,s,'#FFF7EC','#FFEBD8','#CDEEDD',611)+planks(W,H,fy,s,'#F4D8A8','#E2B880',612);
  const wx=X(.14,.22),wy=fy-58*s;d+=windowV(wx,wy,s*1.05,false,128,112)+curtains(wx,wy,s*1.05,128,112,'#FFC8D8')+T(wx+30*s,wy-80*s,s*.8,bird(0,0,1.4,'#7A8AB8'));
  d+=beam([[wx-60*s,wy-110*s],[wx+64*s,wy-110*s],[wx+(Pp?150:300)*s,H],[wx+(Pp?10:60)*s,H]],.15)+dustSpk(wx,wy-40*s,(Pp?120:220)*s,H-wy,s,613,10);
  d+=flagsTop(W,H,s)+board(X(.36,.66),fy-118*s,s*(Pp?.9:1.05))+cubbies(X(.54,.5),fy+2*s,s*(Pp?.82:.95),6,614)+(Pp?'':frameArt(X(.66),fy-112*s,s*1.2,-4)+frameArt(X(.73),fy-126*s,s,5))+pendant(X(.24,.12),-6*s,s*.9)+pendant(X(.78,.88),-6*s,s*.9,'#FF9AB8')+starMobile(X(.08,.1),-4*s,s,4,617)+starMobile(X(.92,.9),-4*s,s,4,618)+wallDeco(W,H,fy,s,Pp,61);
  d+=P(`M${n(wx-30*s)} ${n(fy+20*s)} L${n(wx+60*s)} ${n(fy+20*s)} L${n(wx+(Pp?120:170)*s)} ${n(fy+(Pp?110:90)*s)} L${n(wx+(Pp?10:40)*s)} ${n(fy+(Pp?110:90)*s)}Z`,'#FFFBE8',' opacity=".55"')+SL(`M${n(wx+15*s)} ${n(fy+20*s)} L${n(wx+(Pp?65:105)*s)} ${n(fy+(Pp?110:90)*s)}`,'#F2D0A0',3*s,' opacity=".5"');
  d+=cabinetLow(X(.88,.84),fy+6*s,s*(Pp?1:1.15),110)+hamCage(X(.86,.8),fy-38*s,s*(Pp?.95:1.15))+fishBowl(X(.96,.95),fy-40*s,s*.9)+plantPot(X(.78,.94),fy+10*s,s*1.4);
  d+=E(X(.48,.48),H*(Pp?.82:.86),(Pp?160:260)*s,(Pp?36:44)*s,'#FFD8E8',' opacity=".85"')+[0,1,2,3,4,5,6].map(i=>P(star5(X(.48,.48)+Math.cos(i*.9)*(Pp?110:170)*s,H*(Pp?.82:.86)+Math.sin(i*.9)*22*s,6*s),'#FFFFFF',' opacity=".8"')).join('');
  d+=tallPlant(X(.985,.04),fy+(Pp?60:40)*s,s*1.3)+beanBag(X(.06,.86),fy+(Pp?100:104)*s,s*1.3)+toyCorner(X(.05,.1),fy+(Pp?190:56)*s,s*1.2)+roundTable(X(.3,.28),fy+(Pp?110:82)*s,s*1.1)+kidChair(X(.21,.12),fy+(Pp?126:98)*s,s,'#FF9AB8')+kidChair(X(.39,.44),fy+(Pp?126:98)*s,s,'#7EC6F0');
  d+=easel(X(.68,.7),fy+(Pp?100:96)*s,s*(Pp?1.6:2),5)+`<g class="rd4tw">${P(star5(X(.66,.7)+30*s,fy-30*s,5*s),'#FFE08A')}</g>`;
  const K=Pp?1.25:1.05;
  d+=kidM(X(.15,.16),fy+(Pp?250:130)*s,s*K,'cat',{pose:'wave',cl:kidsC[0],pat:'star'})+kidM(X(.57,.58),fy+(Pp?172:118)*s,s*K,'bunny',{pose:'play',prop:'card',cl:kidsC[1],happy:1})+
   kidM(X(.42,.4),fy+(Pp?268:142)*s,s*K,'puppy',{pose:'sit',cl:kidsC[2],happy:1})+kidM(X(.29,.3),fy+(Pp?170:76)*s,s*K*.9,'chick',{pose:'clap',cl:kidsC[3]});
  return d},
 /* 61-2 樂器教室（主場景）：大鼓、鑼、鋼琴、譜架、木琴、大提琴、牆上的吉他小提琴笛子 */
 music61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.48:.58);let d=roomWall(W,H,fy,s,'#FFF5E8','#FFE9D4','#E8C8A0',621)+planks(W,H,fy,s,'#EFC690','#D8A66C',622);
  const wx=X(.86,.84),wy=fy-62*s;d+=windowV(wx,wy,s,false,116,104)+curtains(wx,wy,s,116,104,'#FFD27A')+beam([[wx-58*s,wy-104*s],[wx+58*s,wy-104*s],[wx-(Pp?60:20)*s,H],[wx-(Pp?220:300)*s,H]],.14)+dustSpk(wx-200*s,wy,200*s,H-wy,s,623,9);
  const px=X(.36,.36),py=fy-30*s;d+=pegboard(px,py,s*(Pp?.9:1.15),220,112)+T(px,py,s*(Pp?.9:1.15),guitarWall(-80,-58,.9,10)+violinWall(-40,-64,.85,-16)+violinWall(-16,-62,.75,14)+tambWall(16,-82,1)+tambWall(40,-60,.9)+triWall(66,-84,1.1)+R(4,-36,96,5,'#C8925A',2)+trumpet(30,-38,1.2)+fluteCup(80,-38,1));
  d+=flagsTop(W,H,s)+notesUp(X(.5,.5),fy-90*s,s*1.2,8,624);
  d+=gong(X(.12,.16),fy+(Pp?30:22)*s,s*(Pp?1.1:1.15))+bigDrum(X(.2,.3),fy+(Pp?120:92)*s,s*(Pp?1.15:1.1));
  d+=pianoU(X(.6,.62),fy+14*s,s*(Pp?.9:1.05))+metronome(X(.6,.62)+28*s,fy+14*s-74*s*(Pp?.9:1.05),s*.9)+cello(X(.94,.9),fy+(Pp?120:34)*s,s*(Pp?.9:1));
  d+=E(X(.5,.52),H*(Pp?.78:.84),(Pp?150:220)*s,(Pp?30:34)*s,'#B8E0D0',' opacity=".7"')+E(X(.5,.52),H*(Pp?.78:.84),(Pp?130:196)*s,(Pp?22:26)*s,'none',' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity=".7"');
  d+=drumKit(X(.8,.84),fy+(Pp?70:60)*s,s*(Pp?.9:1))+stringLights(-200,H*.1,X(.3,.4),H*.08,20*s,s,8)+stringLights(X(.7,.6),H*.08,W+200,H*.1,20*s,s,8)+pendant(X(.5,.5),-8*s,s*.8);
  d+=musicStand(X(.44,.5),fy+(Pp?70:58)*s,s*1.1)+musicStand(X(.74,.78),fy+(Pp?64:56)*s,s,'#E87A9A')+xylo(X(.36,.62),fy+(Pp?150:124)*s,s*(Pp?1.1:1.2));
  const K=Pp?1.2:1;
  d+=kidM(X(.08,.12),fy+(Pp?290:160)*s,s*K,'bear',{pose:'play',prop:'drum',cl:kidsC[3]})+kidM(X(.5,.44),fy+(Pp?196:132)*s,s*K,'piglet',{pose:'play',prop:'violin',cl:kidsC[4],skirt:'#FF9AB8'})+
   kidM(X(.66,.84),fy+(Pp?214:110)*s,s*K,'mouse',{pose:'play',prop:'guitar',cl:kidsC[5]})+kidM(X(.27,.36),fy+(Pp?300:168)*s,s*K,'puppy',{pose:'play',prop:'tri',cl:kidsC[0]});
  return d},
 /* 61-3 四個小樂隊：敲的（紅）、吹的（藍）、拉的（綠）、彈的（黃）地墊，後面樂器櫃（虛線＝放回原來的地方） */
 bands61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.42:.5);let d=roomWall(W,H,fy,s,'#FFF6F0','#FFE8E0','#D8E4FA',631)+planks(W,H,fy,s,'#F2D4A4','#DEB27A',632);
  const wx=X(.1,.14),wy=fy-50*s;d+=windowV(wx,wy,s*.9,false,104,96)+beam([[wx-50*s,wy-96*s],[wx+50*s,wy-96*s],[wx+(Pp?140:240)*s,H],[wx+20*s,H]],.13);
  d+=flagsTop(W,H,s,.04)+instCab(X(.5,.5),fy+4*s,s*(Pp?.95:1.3))+(Pp?'':[0,1,2,3].map(k=>famBadge(W*(.25+k*.5/3)+(k<2?-1:1)*0,fy-150*s,s,k)).join(''))+benchBottles(X(.2,.86),fy+10*s,s*.9)+pendant(X(.08,.1),-6*s,s*.8)+pendant(X(.92,.9),-6*s,s*.8,'#7EC6F0')+starMobile(X(.26,.3),-4*s,s,3,637)+starMobile(X(.74,.7),-4*s,s,3,638)+plantPot(X(.82,.9),fy+6*s,s*1.5)+T(X(.92,.94),fy-70*s,s,wallClock(0,0,1,10,10));
  const M=Pp?[[.26,.6],[.74,.6],[.26,.8],[.74,.8]]:[[.13,.7],[.38,.86],[.62,.86],[.87,.7]];const mw=Pp?150:150;
  M.forEach(([a,b],k)=>{const mx=W*a,my=H*b;d+=famMat(mx,my,s*(Pp?.95:1),k,mw)});
  const on=(k,dx,dy,art)=>T(W*M[k][0]+dx*s,H*M[k][1]+dy*s,s,art);
  d+=on(0,-30,0,R(-12,-10,24,12,'#E8504A',2)+E(0,-10,12,3.4,'#FFF8EC'))+on(0,10,2,tambWall(0,-6,1.1))+on(0,32,-2,P('M-7 4 L7 4 L0 -9Z','none',' stroke="#C8C8D8" stroke-width="2"'));
  d+=on(1,-26,0,R(-16,-3,32,4,'#D8B070',2))+on(1,14,0,trumpet(0,0,1.3));
  d+=on(2,-24,2,violinWall(0,-8,1,70))+on(2,24,4,T(0,0,.5,cello(0,0,1).replace('<g transform','<g transform')));
  d+=on(3,-20,4,guitarWall(0,-10,.8,70))+on(3,26,0,R(-18,-12,36,12,'#FFFFFF',2)+[0,1,2,3,4,5].map(i=>R(-16+i*6,-12,5,12,'#F4F0FA',1)).join('')+[0,1,3,4].map(i=>R(-12.6+i*6,-12,3,7,'#3A2A5A',.6)).join('')+R(-18,-15,36,4,'#FF9AB8',2));
  const K=Pp?1.15:.95;
  d+=kidM(X(.26,.12),H*(Pp?.98:.97),s*K,'cat',{pose:'play',prop:'tamb',cl:kidsC[1],walk:1,du:18})+kidM(X(.5,.5),H*(Pp?.7:.74),s*K,'bunny',{pose:'stand',hold:'flower',cl:kidsC[0],happy:1})+
   kidM(X(.74,.62),H*(Pp?.98:.99),s*K,'bear',{pose:'play',prop:'guitar',cl:kidsC[2],walk:1,du:24,dl:6})+kidM(X(.27,.8),H*(Pp?.72:.62),s*K*.9,'puppy',{pose:'play',prop:'flute',cl:kidsC[4]})+kidM(X(.74,.5),H*(Pp?.88:.62),s*K*.9,'mouse',{pose:'stand',hold:'star',cl:kidsC[5],happy:1});
  return d},
 /* 61-4 小小音樂會：小舞台上四個小樂隊演奏，台下一排一排坐好（安靜聽，結束才拍手） */
 concert61:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.52);let d=roomWall(W,H,fy,s,'#FFF2F6','#FFE4EE','#F2D0E0',641)+planks(W,H,fy,s,'#F0CE9C','#D8A872',642);
  d+=stringLights(-200,H*.06,X(.36,.3),H*.04,24*s,s,9)+stringLights(X(.64,.7),H*.04,W+200,H*.06,24*s,s,9)+tallPlant(X(.06,.06),fy+20*s,s*1.2)+tallPlant(X(.94,.94),fy+20*s,s*1.2)+ceilRibbons(W,s,0,10,645);
  const sx=X(.5,.5),sy=fy+(Pp?40:36)*s,ss=s*(Pp?1.05:1.3),sw=Pp?300:340;d+=beam([[sx-150*s,-10],[sx-120*s,-10],[sx-60*s,sy],[sx-170*s,sy]],.2,'#FFF6C8',4)+beam([[sx+120*s,-10],[sx+150*s,-10],[sx+170*s,sy],[sx+60*s,sy]],.2,'#FFF6C8',5)+miniStage(sx,sy,ss,sw,'#B86AD8');
  const pk=[['bear','drum',kidsC[3]],['puppy','flute',kidsC[2]],['piglet','violin',kidsC[4]],['mouse','guitar',kidsC[5]]];pk.forEach(([k,p,c],i)=>{d+=kidM(sx+(-1.5+i)*sw*.22*ss,sy-14*ss,ss*.82,k,{pose:'play',prop:p,cl:c})});d+=footLights(sx-sw*.46*ss,sx+sw*.46*ss,sy+2*ss,s);
  d+=musicStand(sx-sw*.42*ss,sy-12*ss,ss*.7)+musicStand(sx+sw*.42*ss,sy-12*ss,ss*.7,'#E87A9A')+notesUp(sx,sy-150*s,s,7,643);
  // 後面站著的大人（爸媽、老師），氣球、彩帶、小橫布條（沒有字）
  const AD=Pp?[[.08,'bear','#8ED27A'],[.92,'bunny','#B8A4F4']]:[[.05,'bear','#8ED27A'],[.14,'puppy','#FFCB4D'],[.86,'bunny','#B8A4F4'],[.95,'cat','#7EC6F0']];
  AD.forEach(([a,k,c],i)=>{d+=kidM(W*a,fy+(Pp?70:56)*s,s*(Pp?1.4:1.35),k,{pose:i%2?'clap':'stand',cl:c,happy:i%2===0,look:a<.5?1:-1})});
  d+=balloons(sx-sw*.56*ss,sy-20*s,s*1.1,['#FF8A80','#FFCB4D','#7EC6F0'],0)+balloons(sx+sw*.56*ss,sy-20*s,s*1.1,['#8ED27A','#FF9AB8','#B8A4F4'],1.2);
  d+=T(sx,sy-132*ss,s*(Pp?.8:1),R(-90,-14,180,26,'#FFF6E0',4)+P('M-90 -14 l-14 13 l14 13Z M90 -14 l14 13 l-14 13Z','#FF9AB8')+[-60,-30,0,30,60].map((a,i)=>i===2?P(star5(a,-1,9),'#FFCB4D'):P(heartP(a,-1,6),['#FF8A80','#7EC6F0','','#8ED27A','#B8A4F4'][i])).join(''));
  // 台下：三排（第幾排第幾個），左右兩邊斜斜地看舞台；有人轉頭看鏡頭笑、揮手、拍手；有空位
  const kinds=['bunny','cat','bear','lamb','chick','mouse','puppy','piglet'];let n0=0;
  const rows=Pp?[[.66,[.08,.24,.76,.92]],[.78,[.06,.22,.78,.94]],[.9,[.1,.28]]]:[[.72,[.05,.13,.21,.29,.71,.79,.87,.95]],[.84,[.04,.13,.22,.31,.4]],[.97,[.07,.18,.29,.4]]];
  rows.forEach(([ry,xs],j)=>{const cy=H*ry,k=s*(Pp?1.05+j*.12:.86+j*.14);[xs.filter(a=>a<.5),xs.filter(a=>a>=.5)].forEach(g=>{if(!g.length)return;const a0=Math.min(...g),a1=Math.max(...g);d+=benchSeat(W*(a0+a1)/2,cy+2*s,(W*(a1-a0)+70*s)/s,s,'#E8B87A')});
   xs.forEach((a,i)=>{const side=a<.5?1:-1;if((i+j*3)%7===5)return;d+=audM(W*a,cy,k,kinds[(n0++)%kinds.length],kidsC[(i+2*j+1)%6],side,(i+j)%4)})});
  return d},
 /* 62 一起打拍子：排練教室（鏡子牆、扶手桿、高窗的光落在木地板上、地上一圈站位圓點、節拍器、樂器籃） */
 rehearsal62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.44:.5);let d=wallBG(W,H,'#FFF6EE','#FFEADC');
  // 高窗
  for(let i=0;i<5;i++){const wx=X(.1+i*.2,.1+i*.4),wy=H*(Pp?.1:.13);if(Pp&&i>2)break;d+=T(wx,wy,s,R(-40,-26,80,52,'#FFFFFF',4)+R(-36,-22,72,44,'#CDEBFF',2)+SL('M0 -22 V22','#FFFFFF',3)+cloud(-8,0,.18)+C(20,-8,5,'#FFF2B8'))}
  // 鏡子牆＋扶手桿
  const mg=uid('mr');d+=`<defs>${lg(mg,[[0,'#E8F4FB'],[1,'#CFE4F2']])}</defs>`+R(-400,fy-(Pp?150:126)*s,W+800,(Pp?142:118)*s,`url(#${mg})`)+R(-400,fy-(Pp?154:130)*s,W+800,5*s,'#FFFFFF');
  for(let x=-380;x<W+380;x+=170*s)d+=R(x,fy-(Pp?150:126)*s,3*s,(Pp?142:118)*s,'#FFFFFF')+SL(`M${n(x+30*s)} ${n(fy-100*s)} l${n(40*s)} ${n(-30*s)} M${n(x+60*s)} ${n(fy-70*s)} l${n(50*s)} ${n(-40*s)}`,'#FFFFFF',3*s,' opacity=".7"');
  d+=SL(`M-400 ${n(fy-46*s)} H${n(W+400)}`,'#C8925A',5*s)+SL(`M-400 ${n(fy-47*s)} H${n(W+400)}`,'#E8C090',2*s)+[0.06,.3,.54,.78,.98].map(a=>R(W*a-3*s,fy-46*s,6*s,40*s,'#C8B8D0',2)).join('')+R(-400,fy-8*s,W+800,8*s,'#E8D0C0');
  d+=wallDeco(W,H,fy-(Pp?150:126)*s+6*s,s,Pp,62);
  d+=planks(W,H,fy,s,'#F2C890','#DCA668',625);
  // 窗光落在地板上（亮亮的斜塊）
  for(let i=0;i<(Pp?2:4);i++){const lx=X(.14+i*.22,.2+i*.46),ly=fy+(Pp?60:40)*s;d+=beam([[lx-30*s,ly],[lx+40*s,ly],[lx+90*s,ly+(Pp?160:120)*s],[lx+10*s,ly+(Pp?160:120)*s]],.28,'#FFF8DC',6+i)}
  d+=dustSpk(X(.1,.05),H*.2,W*.8,H*.5,s,626,12);
  // 地上的站位圓點（一圈）
  const cx=X(.5,.5),cy=fy+(Pp?150:116)*s,rx=(Pp?150:260)*s,ry=(Pp?70:66)*s;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;d+=E(cx+rx*Math.cos(a),cy+ry*Math.sin(a),12*s,4*s,kidsC[i%6],' opacity=".85"')}
  d+=T(X(.9,.86),fy+(Pp?50:30)*s,s,shd(0,1,16,2)+R(-14,-30,28,6,'#E8C090',2)+R(-12,-24,4,24,'#C8925A')+R(8,-24,4,24,'#C8925A'))+metronome(X(.9,.86),fy+(Pp?20:0)*s,s*1.2);
  d+=pianoU(X(.07,.14),fy+(Pp?40:30)*s,s*(Pp?.8:.95),'#7EC6F0')+wallClock(X(.5,.5),fy-(Pp?175:150)*s,s*1.1,10,10);
  d+=T(X(.06,.1),fy+(Pp?330:200)*s,s*1.2,shd(0,1,28,3)+P('M-26 0 L-30 -26 H30 L26 0Z','#E8B87A')+SL('M-28 -18 H28 M-27 -9 H27','#C8925A',1.4)+R(-20,-38,16,12,'#E8504A',2)+E(-12,-38,8,2.6,'#FFF8EC')+maraca(4,-26,8,-40,'#FFCB4D')+maraca(14,-26,20,-36,'#FF8A80')+tambWall(-4,-48,.9));
  // 圍成一圈的小朋友（後面那一半）
  d+=benchBottles(X(.76,.86),fy+(Pp?40:24)*s,s)+tallPlant(X(.97,.95),fy+(Pp?50:30)*s,s*1.1)+ceilRibbons(W,s,0,12,627);
  const K=Pp?1.15:1.08,kk=[['bunny','clap',0],['bear','drum',3],['chick','maracas',2],['mouse','clap',5],['lamb','tamb',4]];
  kk.forEach(([k,p,ci],i)=>{const a=Math.PI*(1.12+i*.19);d+=kidM(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s*K,k,{pose:p==='clap'?'clap':'play',prop:p,cl:kidsC[ci]})});
  d+=kidM(X(.2,.16),H*(Pp?.86:.93),s*K*1.12,'puppy',{pose:'clap',cl:kidsC[1]})+kidM(X(.36,.4),H*(Pp?.9:.97),s*K*1.12,'cat',{pose:'play',prop:'drum',cl:kidsC[0]});
  return d},
 /* 63 畫舞台佈景：戶外寫生花園＋佈景工作室（秋天的樹、大佈景板一半上色一半草稿、畫架、顏料、洗手台、晾畫的繩子、跳格子） */
 garden63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.44:.5);let d=skyBG(W,H,'#94D0F4','#FFF1DC');
  d+=sunAt(X(.12,.14),H*(Pp?.06:.1),s)+clouds(W,H,s,631,5,.03,.18)+birds(X(.58,.62),H*.1,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D8E8B0',32,632)+treeRow(W,gy-8*s,s*.9,633,'#E8B860');
  d+=workshop(X(.82,.7),gy+10*s,s*(Pp?.8:.95));
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,634,'#6DB85E');
  // 石頭小路
  const r=rng(635);for(let i=0;i<14;i++){const t=i/14;d+=E(X(.82,.7)-(t*(Pp?120:260))*s,gy+20*s+t*(H-gy-20*s),(10+t*14)*s,(4+t*5)*s,'#E8E0D2')}
  d+=autumnTree(X(.05,.08),gy+46*s,s*(Pp?1:1.1))+leaves(X(.05,.08),gy-80*s,s,8,636,['#FFB84A','#FF8A4A','#FFD27A']);
  // 晾畫的繩子（畫會飄）
  const l1=X(.12,.12),l2=X(.62,.88),ly=gy-(Pp?20:40)*s;d+=SL(`M${n(l1)} ${n(ly)} Q${n((l1+l2)/2)} ${n(ly+24*s)} ${n(l2)} ${n(ly)}`,'#C8B8A8',1.4*s);
  for(let i=1;i<5;i++){const t=i/5,px=l1+(l2-l1)*t,py=ly+24*s*4*t*(1-t)*.5+4*s;d+=`<g class="a31xfl" style="animation-delay:-${i*.6}s;animation-duration:3s">${T(px,py,s*.9,R(-12,0,24,20,'#FFFFFF',1)+ARTS[i%4]().replace(/^/,'<g transform="translate(0 10) scale(.6)">')+'</g>'+R(-2,-3,4,6,'#FF9AB8',1))}</g>`}
  // 大佈景板＋梯子
  d+=backdrop(X(.44,.44),gy+(Pp?40:30)*s,s*(Pp?.95:1),Pp?240:280,Pp?120:130)+ladder(X(.66,.86),gy+(Pp?60:44)*s,s*.9)+T(X(.66,.86)+2*s,gy+(Pp?60:44)*s-48*s,s*.9,R(-8,-12,16,12,'#D8DEEA',2)+E(0,-12,8,2.4,'#5AB4F0'));
  // 畫架、顏料桌
  d+=easel(X(.14,.16),gy+(Pp?170:104)*s,s*(Pp?1.4:1.3),0)+easel(X(.3,.62),gy+(Pp?180:126)*s,s*(Pp?1.4:1.3),2);
  d+=T(X(.58,.4),gy+(Pp?110:110)*s,s,shd(0,2,40,4)+R(-38,-30,76,6,'#E8C090',2)+R(-34,-24,4,24,'#C8925A')+R(30,-24,4,24,'#C8925A'))+paintCans(X(.56,.38),gy+(Pp?80:80)*s,s)+brushJar(X(.62,.44),gy+(Pp?80:80)*s,s)+palette(X(.52,.34)-14*s,gy+77*s,0);
  d+=sinkOut(X(.94,.92),gy+(Pp?100:70)*s,s);
  // 粉筆跳格子（院子一角）
  d+=hopGrid(X(.08,.12),H*.99,s*1.2,'#FFFFFF');
  const K=Pp?1.15:1;
  d+=kidM(X(.21,.3),gy+(Pp?180:118)*s,s*K,'lamb',{pose:'paint',prop:'brush',cl:kidsC[2],hat:'beret'})+kidM(X(.38,.72),gy+(Pp?196:142)*s,s*K,'cat',{pose:'paint',prop:'brush',cl:kidsC[1]})+kidM(X(.56,.24),gy+(Pp?280:160)*s,s*K,'piglet',{pose:'wave',cl:kidsC[0],skirt:'#FF9AB8'});
  d+=butterfly(X(.3,.3),gy-10*s,s,'#FFB8CC',1)+butterfly(X(.7,.6),gy+60*s,s,'#FFE08A',3)+sparrow(X(.48,.5),gy+(Pp?330:200)*s,s*1.5,.4)+sparrow(X(.66,.56),gy+(Pp?350:210)*s,s*1.3,1);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 64 小劇場演戲：舞台上草原佈景（小獅子和小貓）、聚光燈、後台（服裝架、化妝鏡、道具箱、貼好的電線）、台下坐好的觀眾 */
 theater64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const sy=H*(Pp?.46:.56);let d=wallBG(W,H,'#F8EAF4','#EEDCF0')+wallDots(W,0,sy,s,641,'#FFFFFF');
  const st0=X(.04,.02),st1=X(.72,.98);
  d+=T(0,0,1,R(st0,sy-(Pp?200:200)*s,st1-st0,(Pp?200:200)*s,'#FFF6EC'))+T((st0+st1)/2,sy,s*(Pp?.9:1),lionSet(0,0,1,(st1-st0)/(s*(Pp?.9:1))-20,Pp?190:190));
  d+=beam([[X(.2,.2),-10],[X(.26,.3),-10],[X(.34,.44),sy],[X(.14,.1),sy]],.24,'#FFF6C8',4)+beam([[X(.5,.7),-10],[X(.56,.8),-10],[X(.62,.92),sy],[X(.42,.56),sy]],.22,'#FFE8F4',5);
  // 舞台地板
  d+=R(st0,sy-4*s,st1-st0,10*s,'#E8B87A')+R(st0,sy+6*s,st1-st0,30*s,'#C8925A')+R(st0,sy+6*s,st1-st0,4*s,'#A87444')+R((st0+st1)/2-60*s,sy+36*s,120*s,12*s,'#D8A870',2)+R((st0+st1)/2-80*s,sy+48*s,160*s,12*s,'#E8C090',2);
  // 布幕（左右、上面）
  const cg=uid('cu');d+=`<defs>${lg(cg,[[0,'#E8607A'],[.5,'#D84A68'],[1,'#B83A58']],1,0)}</defs>`;
  d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M${n(st0-10*s)} 0 H${n(st0+70*s)} Q${n(st0+30*s)} ${n(sy*.5)} ${n(st0+50*s)} ${n(sy)} H${n(st0-10*s)}Z`,`url(#${cg})`)+C(st0+46*s,sy*.55,6*s,'#FFCB4D')}</g>`;
  d+=`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8.6s">${P(`M${n(st1+10*s)} 0 H${n(st1-70*s)} Q${n(st1-30*s)} ${n(sy*.5)} ${n(st1-50*s)} ${n(sy)} H${n(st1+10*s)}Z`,`url(#${cg})`)+C(st1-46*s,sy*.55,6*s,'#FFCB4D')}</g>`;
  let v=`M${n(st0)} ${n(30*s)}`;for(let x=st0;x<st1;x+=40*s)v+=` q${n(20*s)} ${n(20*s)} ${n(40*s)} 0`;d+=R(st0,-10,st1-st0,40*s,'#C8405E')+P(v+` V-10 H${n(st0)}Z`,'#E8607A')+R(st0,28*s,st1-st0,3*s,'#FFCB4D');
  // 舞台上的道具：紙板石頭、草叢，演小貓的小朋友（拿台詞）
  d+=footLights(st0+20*s,st1-20*s,sy+10*s,s)+T(X(.2,.2),sy,s,E(0,-10,26,14,'#B8B0C8')+E(-8,-16,10,5,'#D0C8DC')+shd(0,0,28,3))+T(X(.6,.82),sy,s,`<g class="rd4sw">${P('M-24 0 Q-26 -26 -12 -22 Q-8 -40 4 -28 Q14 -38 20 -20 Q30 -22 26 0Z','#8ED27A')}</g>`)+kidM(X(.44,.5),sy-2*s,s*(Pp?1.05:.95),'bunny',{pose:'play',prop:'script',cl:'#3A3A4A',hat:'ears',happy:1});
  // 後台（右邊）：服裝架、化妝鏡、道具箱、貼好膠帶的電線；直放時放到下面左邊
  if(!Pp){d+=R(st1,0,W+400-st1,H,'#F2E6F4')+R(st1,sy-6*s,W+400-st1,H,'#E2D0E4')+planks(W,H,sy-6*s,s,'#E8D2E8','#D4BCD8',646).replace(/<rect x="-400"/,'<rect x="'+n(st1)+'"')+starDoor(X(.9),sy-6*s,s*1.05)+flyRail(X(.76),sy-6*s,s*.9)+spotStand(X(.99),sy+60*s,s)+costumeRack(X(.84),sy+56*s,s*1.05)+propBox(X(.78),sy+110*s,s*1.1)+cableTaped(X(.86),sy+132*s,s*.8)+vanity(X(1.02),sy+120*s,s)}
  else{d+=planks(W,H,sy+48*s,s,'#E8D2E8','#D4BCD8',647)+starDoor(X(0,.84),sy+150*s,s)+flyRail(X(0,.62),sy+150*s,s*.8)+costumeRack(X(0,.24),sy+190*s,s)+spotStand(X(0,.08),sy+250*s,s*.9)+propBox(X(0,.66),sy+236*s,s*1.1)+cableTaped(X(0,.4),sy+262*s,s*.6)+vanity(X(0,.92),sy+250*s,s*.85)}
  d+=dustSpk(X(.2,.1),H*.1,W*.5,sy*.8,s,642,10)+starsTw(W,H*.18,s*.8,643,6,1);
  // 台下的觀眾（坐好、不踢前面的椅子）：斜側面看舞台，有人轉頭看鏡頭笑、拍手
  if(!Pp){d+=benchSeat(W*.3,H*.99,(W*.56)/s,s,'#D84A68');[.06,.17,.28,.42,.54].forEach((a,i)=>{if(i===2)return;d+=audM(W*a,H*.98,s*.9,['cat','bear','lamb','puppy','mouse'][i],kidsC[i],1,i%4)})}
  else{d+=benchSeat(W*.74,H*.995,(W*.44)/s,s,'#D84A68');[.62,.86].forEach((a,i)=>{d+=audM(W*a,H*.99,s*.95,['cat','bear'][i],kidsC[i+1],-1,i?2:1)})}
  return d},
 /* 65 藝術節大舞台：戶外（傍晚暖光、桁架舞台、彩色燈、彩帶、氣球拱門、草地上的朋友揮手拍手、紙花） */
 stage65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.46:.56);let d=skyBG(W,H,'#8ACCF2','#FFE4C4','#FFD2B0');
  d+=`<g class="rd4tw" style="animation-duration:6s">${C(X(.9,.86),H*(Pp?.12:.16),70*s,'#FFE8B0',' opacity=".45"')}</g>`+C(X(.9,.86),H*(Pp?.12:.16),28*s,'#FFD890')+clouds(W,H,s,651,4,.02,.16)+birds(X(.2,.2),H*.08,s,'#8A7AB8');
  d+=hills(W,gy-36*s,s,'#E0E8B8',30,652)+treeRow(W,gy-10*s,s,653,'#F0B860');
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,654,'#6DB85E');
  const sx=X(.5,.5),ss=s*(Pp?.68:.9);d+=bigStage(sx,gy+10*s,ss,Pp?440:440)+balloonArch(sx-(Pp?175:225)*s,gy+10*s,s*(Pp?.6:.8),80,170)+balloonArch(sx+(Pp?175:225)*s,gy+10*s,s*(Pp?.6:.8),80,170);
  d+=autumnTree(X(.03,-.04),gy+30*s,s*1.05)+autumnTree(X(.98,1.04),gy+26*s,s*1.05,'#FFCB6A','#FF9A4A')+leaves(X(.03,.04),gy-80*s,s,6,655,['#FFB84A','#FF8A4A','#FFD27A']);
  d+=bunting(-400,H*.03,W*.3,H*.06,30*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+bunting(W*.7,H*.06,W+400,H*.03,30*s,s,['#B8A4F4','#FFCB4D','#FF9AB8','#7EC6F0']);
  // 舞台上跳舞的小朋友
  [['bunny','ribbon',1],['cat','star',2],['chick','ribbon',0]].forEach(([k,p,ci],i)=>{d+=kidM(sx+(-1+i)*90*ss,gy-8*s,ss*.95,k,{pose:'play',prop:p,cl:kidsC[ci],happy:1,skirt:i%2?'':'#FFB8D8'})});
  // 野餐墊和來看表演的朋友（背面、揮手）；兩邊站著的朋友（正面、拿花和小旗子）
  d+=picnicMat(X(.18,.26),H*(Pp?.74:.8),s*(Pp?1.4:1.6),'#FF9AB8')+picnicMat(X(.5,.72),H*(Pp?.86:.92),s*(Pp?1.4:1.6),'#7EC6F0');
  const aud=Pp?[[.16,.76,'bear'],[.34,.76,'bunny'],[.62,.88,'lamb'],[.8,.88,'piglet']]:[[.1,.82,'bear'],[.22,.82,'bunny'],[.42,.94,'lamb'],[.56,.94,'piglet'],[.32,.82,'mouse']];
  aud.forEach(([a,b,k],i)=>{d+=audM(W*a,H*b,s*(Pp?1.15:1.1),k,kidsC[i%6],a<.5?1:-1,i%4)});
  d+=kidM(X(.07,.1),gy+(Pp?64:50)*s,s*(Pp?1:1.05),'puppy',{pose:'wave',cl:kidsC[3]})+kidM(X(.16,.26),gy+(Pp?70:56)*s,s*(Pp?.95:1),'chick',{pose:'stand',hold:'star',cl:kidsC[1],happy:1})+kidM(X(.9,.9),gy+(Pp?64:48)*s,s*(Pp?1:1.05),'mouse',{pose:'stand',hold:'flower',cl:kidsC[4],happy:1})+(Pp?'':kidM(X(.81),gy+56*s,s,'cat',{pose:'clap',cl:kidsC[0]}));
  d+=footLights(sx-200*ss,sx+200*ss,gy+12*s,s*.9);
  d+=confetti(W,H,s,40,656)+sparks(sx,gy-120*s,s*1.2,8);
  return d}
});

/* ---- e_scenes3：第 62～65 章其他場景（每章再 2 張；直放另外構圖） ---- */
const fenceRow=(W,y,s,c='#FFFFFF')=>{let d=R(-400,y-24*s,W+800,4*s,c)+R(-400,y-12*s,W+800,4*s,c);for(let x=-400;x<W+400;x+=22*s)d+=P(`M${n(x)} ${n(y)} V${n(y-30*s)} L${n(x+5*s)} ${n(y-36*s)} L${n(x+10*s)} ${n(y-30*s)} V${n(y)}Z`,c);return d+R(-400,y-2*s,W+800,3*s,'#E8E0EA',0,' opacity=".6"')};
const chimes=(x,y,s)=>T(x,y,s,SL('M-14 0 H14','#9A6A42',2)+[-10,-4,2,8].map((a,i)=>`<g class="rd4sw" style="transform-box:view-box;transform-origin:${a}px 0px;animation-duration:${(2+i*.3).toFixed(1)}s">${SL(`M${a} 0 V${10+i*4}`,'#C8B8A8',.8)+R(a-1.4,10+i*4,2.8,12,['#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A'][i],1.2)}</g>`).join(''));
const chalkArt=(x,y,s,k)=>T(x,y,s,`<g transform="scale(1 .55)" opacity=".9">${[()=>C(0,0,14,'none',' stroke="#FFE08A" stroke-width="3"')+[0,45,90,135,180,225,270,315].map(a=>SL(`M${n(18*Math.cos(a*D2R))} ${n(18*Math.sin(a*D2R))} l${n(6*Math.cos(a*D2R))} ${n(6*Math.sin(a*D2R))}`,'#FFE08A',3)).join(''),
 ()=>[0,72,144,216,288].map(a=>C(8*Math.cos(a*D2R),8*Math.sin(a*D2R),7,'none',' stroke="#FF9AB8" stroke-width="3"')).join('')+C(0,0,4,'#FFE08A'),
 ()=>P(star5(0,0,16),'none',' stroke="#7EC6F0" stroke-width="3"'),()=>P(heartP(0,0,12),'none',' stroke="#FF8A80" stroke-width="3"'),
 ()=>SL('M-20 6 L-8 -10 L4 6 Z M4 6 L14 -6 L24 6','#8ED27A',3)+SL('M-24 10 H28','#8ED27A',3)][k%5]()}</g>`);
const rhythmChart=(x,y,s)=>T(x,y,s,shd(0,2,40,4)+SL('M-30 0 L-18 -110 M30 0 L18 -110 M0 -4 V-100','#B8844E',3)+R(-60,-112,120,62,'#FFFFFF',4)+R(-56,-108,112,54,'#FFF6E8',2)+
 [0,1,2,3].map(i=>{const cx=-40+i*27;return i===2?C(cx,-81,11,'#DCE6FA')+P(`M${cx+4} -88 a8 8 0 1 0 2 12 a6 6 0 1 1 -2 -12z`,'#FFE08A')+SL(`M${cx-6} -70 h4 l-4 4 h4`,'#8A7AD8',1.2):C(cx,-81,11,['#FF8A80','#FFCB4D','','#8ED27A'][i])+SL(`M${cx-4} -84 v8 M${cx+3} -84 v8`,'#FFFFFF',2)}).join('')+SL('M-50 -62 H50','#C8B8E0',1.4,' stroke-dasharray="3 3"'));
const handDrum=(x,y,s,c='#FF8A80')=>T(x,y,s,shd(0,1,10,2)+P('M-9 -20 L-6 0 H6 L9 -20Z',c)+E(0,-20,9,3,'#FFF8EC')+SL('M-8 -14 L8 -6 M-8 -6 L8 -14','#FFFFFF',1,' opacity=".6"'));
const workbench=(x,y,s,w=160)=>T(x,y,s,shd(0,2,w/2+6,5)+R(-w/2,-44,w,8,'#C8925A',2)+R(-w/2+6,-36,6,36,'#A87444')+R(w/2-12,-36,6,36,'#A87444')+R(-w/2+6,-12,w-12,4,'#A87444'));
const cutouts=(x,y,s)=>T(x,y,s,P('M-40 0 L-40 -30 Q-40 -46 -28 -46 Q-16 -46 -16 -30 L-16 0Z','#8ED27A')+R(-31,-10,6,10,'#9A6A42')+cloud(10,-30,.3)+P(star5(36,-22,12),'#FFCB4D')+C(-6,-50,10,'#FFB84A')+SL('M-46 -20 l4 4','#C8B8A8',1,' stroke-dasharray="2 2"'));
const scissorCup=(x,y,s)=>T(x,y,s,R(-8,-16,16,16,'#7EC6F0',3)+C(-3,-24,3,'none',' stroke="#FF8A80" stroke-width="2"')+C(3,-24,3,'none',' stroke="#FF8A80" stroke-width="2"')+SL('M-1 -21 L-2 -10 M1 -21 L2 -10','#A8B4C8',1.4)+R(-6,-30,3,14,'#FFCB4D',1)+hi(-4,-12,1,3,.5));
const jarShelf=(x,y,s,w=140)=>T(x,y,s,R(-w/2,0,w,6,'#C8925A',2)+R(-w/2,-50,w,6,'#C8925A',2)+['#FF4A4A','#FF8A3A','#FFCB4D','#8ED27A','#4AB4F0','#7A6AE8','#C88AF0'].map((c,i)=>R(-w/2+8+i*18,-20,13,20,'#F4F8FC',3)+R(-w/2+8+i*18,-14,13,14,c,3)+R(-w/2+7+i*18,-23,15,4,'#B8C0D0',1)).join('')+
 ['#FFFFFF','#FFD8D8','#D8ECFF'].map((c,i)=>R(-w/2+12+i*26,-70,20,20,c,3)+R(-w/2+12+i*26,-72,20,4,'#B8C0D0',1)).join(''));
const sinkIn=(x,y,s)=>T(x,y,s,shd(0,1,26,3)+R(-24,-40,48,40,'#E8E0EA',4)+R(-26,-46,52,8,'#F4F8FC',3)+R(-3,-60,6,16,'#A8B4C8',1)+R(-3,-60,14,5,'#A8B4C8',1)+`<g class="rd4tw">${P('M10 -54 q2 4 0 6 q-2 -2 0 -6z','#7EC6F0')}</g>`+C(-14,-48,4,'#FFE08A')+[[12,-48,5],[18,-52,3]].map(([a,b,r])=>`<g class="rd4up" style="animation-duration:4s">${C(a,b,r,'#FFFFFF',' opacity=".85" stroke="#B8E0F8" stroke-width=".8"')}</g>`).join(''));
const lionStand=(x,y,s)=>T(x,y,s,shd(0,1,12,2)+R(-2,-40,4,40,'#A8B4C8')+E(0,-2,10,3,'#A8B4C8')+(()=>{let g='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;g+=C(14*Math.cos(a),-56+14*Math.sin(a),6,i%2?'#E8902A':'#F2B23A')}return g})()+C(0,-56,9,'#FFE0B0')+C(-6,-66,4,'#F2B23A')+C(6,-66,4,'#F2B23A'));
const exitDoor=(x,y,s)=>T(x,y,s,R(-24,-80,48,80,'#8ED27A',3)+R(-20,-76,40,76,'#A8E09A',2)+C(12,-36,2.4,'#FFE08A')+R(-14,-96,28,12,'#5DAA5A',3)+P(star5(0,-90,4),'#FFFFFF'));
const seatRow=(x1,x2,y,s,c='#D84A68')=>{let d='';const k=Math.max(2,Math.round((x2-x1)/(46*s)));for(let i=0;i<=k;i++){const x=x1+(x2-x1)*i/k;d+=T(x,y,s,shd(0,1,18,2)+R(-18,-44,36,24,c,6)+R(-16,-42,32,5,lt(c,.25),3)+R(-20,-22,40,10,dk(c,.12),3)+R(-14,-12,4,12,'#8A7A9A')+R(10,-12,4,12,'#8A7A9A'))}return d};
const waterTable=(x,y,s)=>T(x,y,s,shd(0,2,34,4)+R(-34,-30,68,6,'#E8C090',2)+R(-30,-24,4,24,'#C8925A')+R(26,-24,4,24,'#C8925A')+['#7EC6F0','#FF9AB8','#8ED27A','#FFCB4D'].map((c,i)=>R(-26+i*14,-46,10,16,c,3)+R(-25+i*14,-49,8,4,dk(c,.15),1.4)).join(''));
const bouquet=(x,y,s)=>T(x,y,s,P('M-6 0 L0 -16 L6 0Z','#B8E4FF')+[[-5,-20,'#FF8FB8'],[3,-22,'#FFCB4D'],[-1,-27,'#FF8A80'],[6,-17,'#B8A4F4']].map(([a,b,c])=>C(a,b,4,c)+C(a,b,1.4,'#FFFFFF')).join(''));
Object.assign(BGS,{
 /* 62-2 身體也是樂器：幼兒園院子，地上畫一個大圓圈，大家拍手、踏腳；樹上的風鈴會晃 */
 stomp62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.44:.5);let d=skyBG(W,H,'#96D2F6','#FFF2DE');
  d+=sunAt(X(.86,.84),H*(Pp?.06:.1),s)+clouds(W,H,s,661,5,.03,.18)+birds(X(.3,.3),H*.12,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D0E8B0',30,662)+treeRow(W,gy-8*s,s*.9,663,'#E8C060');
  d+=T(X(.66,.6),gy+4*s,s*(Pp?.8:.95),R(-110,-90,220,90,'#FFF2DE',4)+P('M-122 -88 L0 -132 L122 -88Z','#FF9A6A')+R(-122,-92,244,6,'#E8804A',2)+[-80,-40,40,80].map(a=>R(a-14,-74,28,28,'#BFE6FA',3)+SL(`M${a} -74 V-46`,'#FFFFFF',2)).join('')+R(-16,-50,32,50,'#FFCB4D',4)+C(8,-24,2,'#C8925A')+P(star5(0,-108,8),'#FFE08A'));
  d+=groundB(W,H,gy,'#F2E2C8','#E4CFAE')+fenceRow(W,gy+6*s,s);
  const r=rng(664);for(let i=0;i<30;i++){d+=C(-300+r()*(W+600),gy+16*s+r()*(H-gy),(1+r()*1.6)*s,'#D8C4A0',' opacity=".6"')}
  d+=autumnTree(X(.08,.1),gy+40*s,s*(Pp?1:1.1))+chimes(X(.08,.1)+28*s,gy-76*s,s*1.2)+leaves(X(.08,.1),gy-80*s,s,7,665,['#FFB84A','#FF8A4A','#FFD27A']);
  const cx=X(.5,.5),cy=H*(Pp?.72:.78),rx=(Pp?160:300)*s,ry=(Pp?60:70)*s;d+=E(cx,cy,rx,ry,'none',` stroke="#FFFFFF" stroke-width="${n(5*s)}" stroke-dasharray="${n(16*s)} ${n(8*s)}" opacity=".95"`);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;d+=T(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s,i%2?E(-4,0,5,3,'#FF9AB8')+E(4,-2,5,3,'#FF9AB8'):`<g transform="scale(1 .5)">${P(heartP(0,0,6),'#7EC6F0')}</g>`)}
  d+=T(X(.86,.88),gy+40*s,s,shd(0,1,16,2)+SL('M-10 0 L0 -30 L10 0','#9A6A42',2.4)+R(-14,-44,28,16,'#E8504A',3)+E(0,-44,14,4,'#FFF8EC'));
  const K=Pp?1.15:1.05,P5=[['bunny','clap',0],['bear','stretch',3],['cat','clap',1],['chick','stand',2],['mouse','clap',5],['lamb','stretch',4],['puppy','clap',2]];
  P5.forEach(([k,p,ci],i)=>{const a=Math.PI*(1.06+i*.15);if(!Pp&&i>4)return;d+=kidM(cx+rx*Math.cos(a),cy+ry*Math.sin(a),s*K,k,{pose:p,cl:kidsC[ci],happy:i%2===0,look:i<3?1:-1})});
  d+=kidM(X(.18,.2),H*(Pp?.97:.98),s*K*1.1,'puppy',{pose:'clap',cl:kidsC[2],happy:1})+kidM(X(.34,.44),H*(Pp?.99:.99),s*K*1.1,'piglet',{pose:'stretch',cl:kidsC[1],skirt:'#FFB8D8'});
  d+=butterfly(X(.3,.3),gy-20*s,s,'#FFB8CC',1)+sparrow(X(.6,.7),gy+30*s,s*1.4,.3)+sparrow(X(.64,.8),gy+34*s,s*1.2,1);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 62-3 休息的那一拍：拍子圖（三個有聲的圓、一個睡覺的月亮＝休息）、手鼓一排、節拍器 */
 rest62:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.54);let d=roomWall(W,H,fy,s,'#FFF5EC','#FFE8DA','#DCE4FA',671)+planks(W,H,fy,s,'#F0CC98','#DAA870',672);
  d+=wallDeco(W,H,fy,s,Pp,61).replace(/ch===62/,'');
  const wx=X(.88,.86),wy=fy-60*s;d+=windowV(wx,wy,s*.95,false,110,96)+curtains(wx,wy,s*.95,110,96,'#B8E4C8')+beam([[wx-55*s,wy-96*s],[wx+55*s,wy-96*s],[wx-(Pp?40:20)*s,H],[wx-(Pp?200:280)*s,H]],.14);
  d+=rhythmChart(X(.5,.5),fy+(Pp?40:30)*s,s*(Pp?1.1:1.25))+metronome(X(.66,.76),fy+(Pp?40:30)*s,s*1.3)+pianoU(X(.12,.16),fy+20*s,s*(Pp?.8:.95),'#FFB0C8');
  const K=Pp?1.15:1;const xs=Pp?[.16,.38,.62,.84]:[.18,.34,.5,.66];
  xs.forEach((a,i)=>{const y=H*(Pp?.86:.9);d+=handDrum(W*a+16*s,y,s*1.4,kidsC[i])+kidM(W*a,y,s*K,['bear','bunny','cat','mouse'][i],{pose:i===2?'stand':'clap',cl:kidsC[(i+2)%6],happy:i!==2,look:i<2?1:-1})});
  d+=T(X(.5,.5),H*(Pp?.86:.9)-(Pp?118:104)*s,s,`<g class="a31xst">${SL('M-4 0 h4 l-4 5 h4','#8A7AD8',1.6)}</g>`);
  d+=notesUp(X(.3,.3),fy-40*s,s,5,673)+tallPlant(X(.97,.95),fy+40*s,s*1.1);
  return d},
 /* 63-2 佈景工作室（室內）：工作桌、紙板樹和雲、剪刀尖尖朝下放在杯子裡、顏料罐一排（暖色到冷色）、洗手台 */
 studio63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.46:.54);let d=roomWall(W,H,fy,s,'#FFF6E6','#FFEAD0','#E8D8B8',681)+planks(W,H,fy,s,'#E8C496','#D0A06C',682);
  d+=jarShelf(X(.24,.28),fy-90*s,s*(Pp?.95:1.1))+festPoster(X(.5,.56),fy-130*s,s,-2)+hookShelf(X(.72,.84),fy-110*s,s)+(Pp?'':photoFrame(X(.6),fy-140*s,s,4)+frameArt(X(.88),fy-130*s,s,-4));
  d+=backdrop(X(.58,.5),fy+(Pp?60:44)*s,s*(Pp?.75:.85),260,120)+ladder(X(.84,.86),fy+(Pp?70:56)*s,s*.9);
  d+=workbench(X(.24,.3),fy+(Pp?140:120)*s,s*(Pp?1:1.1))+T(X(.24,.3),fy+(Pp?96:76)*s,s*(Pp?.8:.9),cutouts(0,0,1))+scissorCup(X(.12,.12),fy+(Pp?96:76)*s,s*1.2)+paintCans(X(.36,.5),fy+(Pp?96:76)*s,s)+brushJar(X(.42,.6),fy+(Pp?96:76)*s,s);
  d+=sinkIn(X(.92,.9),fy+(Pp?220:110)*s,s*1.1);
  const K=Pp?1.15:1;
  d+=kidM(X(.46,.3),H*(Pp?.86:.92),s*K,'lamb',{pose:'paint',prop:'brush',cl:kidsC[2],hat:'beret'})+kidM(X(.62,.56),H*(Pp?.9:.95),s*K,'cat',{pose:'play',prop:'card',cl:kidsC[1],look:-1})+kidM(X(.1,.84),H*(Pp?.8:.96),s*K,'bear',{pose:'stand',cl:kidsC[3],happy:1,look:1});
  return d},
 /* 63-3 院子裡的粉筆畫：地上畫滿太陽、花、星星、愛心和跳格子，大家拿粉筆畫 */
 chalk63:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.4:.46);let d=skyBG(W,H,'#96D2F6','#FFF2DE');
  d+=sunAt(X(.14,.14),H*(Pp?.06:.1),s)+clouds(W,H,s,691,5,.03,.18)+birds(X(.6,.6),H*.1,s,'#7A8AB8');
  d+=hills(W,gy-30*s,s,'#D0E8B0',30,692)+treeRow(W,gy-8*s,s*.9,693,'#E8C060');
  d+=groundB(W,H,gy,'#ECE4D8','#DCD2C2')+fenceRow(W,gy+6*s,s,'#FFF6E8');
  for(let i=0;i<12;i++){const t=i/12;d+=SL(`M-400 ${n(gy+20*s+t*(H-gy))} H${n(W+400)}`,'#D4C8B4',1*s,' opacity=".35"')}
  d+=autumnTree(X(.92,.9),gy+30*s,s)+leaves(X(.92,.9),gy-80*s,s,6,694,['#FFB84A','#FF8A4A','#FFD27A'])+slide(X(.8,.7),gy+60*s,s*(Pp?.7:.8));
  const ar=Pp?[[.2,.58],[.5,.62],[.8,.6],[.3,.72],[.72,.74],[.16,.86]]:[[.12,.62],[.3,.7],[.52,.64],[.7,.86],[.16,.84],[.42,.92]];ar.forEach(([a,b],i)=>{d+=chalkArt(W*a,H*b,s*(Pp?1.2:1.5),i)});
  d+=hopGrid(X(.6,.5),H*(Pp?.96:.98),s*(Pp?1.6:1.8));
  d+=T(X(.22,.36),H*(Pp?.8:.78),s,[0,1,2,3].map(i=>R(-12+i*7,-3,5,10,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i],2,` transform="rotate(${-20+i*12} ${-10+i*7} 2)"`)).join(''));
  const K=Pp?1.15:1;
  d+=kidM(X(.26,.2),H*(Pp?.7:.76),s*K,'zebra'==='x'?'bear':'bunny',{pose:'chalk',cl:kidsC[1],chalk:'#FFCB4D',happy:1})+kidM(X(.42,.66),H*(Pp?.84:.86),s*K,'puppy',{pose:'chalk',cl:kidsC[3],chalk:'#7EC6F0'})+kidM(X(.08,.84),H*(Pp?.9:.97),s*K,'cat',{pose:'wave',cl:kidsC[0],happy:1,look:1});
  d+=butterfly(X(.36,.3),gy-10*s,s,'#FFB8CC',1)+sparrow(X(.54,.5),gy+40*s,s*1.4,.4);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 64-2 後台：化妝鏡、服裝架、獅子頭套架、道具箱、貼好的電線、布幕邊邊（不拉不扯、不靠近舞台邊） */
 backstage64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.5:.58);let d=wallBG(W,H,'#F4E8F6','#E8D8EE')+wallDots(W,0,fy,s,701,'#FFFFFF');
  d+=planks(W,H,fy,s,'#E6D0E6','#D2BAD6',702);
  const cg=uid('cu');d+=`<defs>${lg(cg,[[0,'#E8607A'],[1,'#B83A58']],1,0)}</defs>`+`<g class="rd4sw" style="transform-box:fill-box;transform-origin:50% 0%;animation-duration:8s">${P(`M-400 0 H${n(X(.14,.1))} Q${n(X(.1,.06))} ${n(fy*.6)} ${n(X(.13,.09))} ${n(fy+20*s)} H-400Z`,`url(#${cg})`)}</g>`+beam([[X(.14,.1),fy*.2],[X(.18,.14),fy*.2],[X(.3,.3),H],[X(.14,.1),H]],.2,'#FFF6C8',4);
  d+=noteFlags(X(.2,.2),H*.08,X(.95,.98),H*.1,20*s,s)+festPoster(X(.4,.5),fy-130*s,s,-3)+photoFrame(X(.5,.66),fy-150*s,s,4)+starDoor(X(.64,.86),fy+4*s,s);
  d+=vanity(X(.8,.62),fy+40*s,s*(Pp?1.1:1.3))+costumeRack(X(.34,.36),fy+40*s,s*(Pp?1:1.15))+lionStand(X(.52,.2),fy+(Pp?120:60)*s,s*1.1)+propBox(X(.24,.62),fy+(Pp?150:120)*s,s*1.1)+cableTaped(X(.5,.5),fy+(Pp?190:150)*s,s*.9)+waterTable(X(.94,.86),fy+(Pp?150:60)*s,s)+flyRail(X(.2,.9),fy+6*s,s*.9);
  const K=Pp?1.15:1;
  d+=kidM(X(.62,.3),H*(Pp?.9:.94),s*K,'bunny',{pose:'play',prop:'script',cl:'#3A3A4A',hat:'ears',look:-1})+kidM(X(.42,.52),H*(Pp?.98:.98),s*K,'mouse',{pose:'stretch',cl:kidsC[4],happy:1})+kidM(X(.08,.12),H*(Pp?.96:.96),s*K,'chick',{pose:'stand',hold:'star',cl:kidsC[2],look:1});
  return d},
 /* 64-3 觀眾席：從舞台看下去，一排排紅色座位，觀眾坐好拍手、有人轉頭笑；出口小門 */
 seats64:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const fy=H*(Pp?.34:.36);let d=wallBG(W,H,'#F6E8F2','#EAD6EA')+wallDots(W,0,fy,s,711,'#FFFFFF');
  for(let i=0;i<5;i++)d+=`<g class="rd4tw" style="animation-delay:-${i*.6}s;animation-duration:3s">${C(X(.1+i*.2,.1+i*.2),H*.05,8*s,'#FFF2A8')+C(X(.1+i*.2,.1+i*.2),H*.05,16*s,'#FFFFFF',' opacity=".3"')}</g>`;
  d+=exitDoor(X(.06,.08),fy+6*s,s)+exitDoor(X(.94,.92),fy+6*s,s)+noteFlags(X(.14,.18),H*.12,X(.86,.82),H*.12,30*s,s);
  d+=planks(W,H,fy,s,'#C8A0B8','#B08AA4',712);
  const rows=Pp?[.48,.6,.72,.84,.96]:[.5,.62,.74,.87,1];const kinds=['bunny','cat','bear','lamb','chick','mouse','puppy','piglet'];let n0=0;
  rows.forEach((ry,j)=>{const y=H*ry,k=s*(.7+j*.14),x0=X(.04,.04)-j*12*s,x1=X(.96,.96)+j*12*s;const cnt=Math.max(3,Math.round((x1-x0)/(60*k)));
   for(let i=0;i<=cnt;i++){const x=x0+(x1-x0)*i/cnt;d+=T(x,y,k,shd(0,1,22,2)+R(-22,-38,44,26,'#D84A68',8)+R(-20,-36,40,5,'#E8708A',3)+R(-24,-14,48,10,'#B83A58',3));if((i*3+j)%5===4||(!Pp&&j>=3&&x>W*.62))continue;
    d+=audM(x,y-8*k,k*.95,kinds[(n0++)%kinds.length],kidsC[(i+j)%6],x<W/2?1:-1,(i+j)%4)}});
  return d},
 /* 65-2 跳舞前先暖身：大舞台旁的草地（拉拉手、伸伸腰、綁好鞋帶、喝水） */
 warmup65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.42:.48);let d=skyBG(W,H,'#8ACCF2','#FFE8CC');
  d+=sunAt(X(.86,.86),H*(Pp?.07:.12),s)+clouds(W,H,s,721,4,.02,.16)+birds(X(.3,.3),H*.08,s,'#8A7AB8');
  d+=hills(W,gy-30*s,s,'#E0E8B8',30,722)+treeRow(W,gy-8*s,s,723,'#F0B860');
  d+=T(X(.78,.7),gy+6*s,s*(Pp?.5:.6),bigStage(0,0,1,380).replace(/^<g transform="translate\(0 0\)">/,'<g>'));
  d+=groundB(W,H,gy,'#B8E096','#94CC74')+grassTex(W,H,gy,s,724,'#6DB85E');
  d+=bunting(-400,H*.04,W*.4,H*.06,28*s,s,['#FF8A80','#FFCB4D','#7EC6F0','#8ED27A'])+balloonArch(X(.5,.5),gy+10*s,s*(Pp?.6:.7),120,150);
  d+=waterTable(X(.12,.16),gy+60*s,s*1.2)+autumnTree(X(.02,-.02),gy+30*s,s)+leaves(X(.02,.04),gy-80*s,s,5,725,['#FFB84A','#FF8A4A','#FFD27A']);
  const K=Pp?1.15:1.05,ps=Pp?[[.2,.7,'bunny','stretch'],[.5,.74,'cat','stretch'],[.8,.7,'bear','clap'],[.3,.86,'lamb','stretch'],[.66,.9,'chick','stand']]:[[.24,.74,'bunny','stretch'],[.38,.7,'cat','stretch'],[.52,.74,'bear','stretch'],[.3,.92,'lamb','clap'],[.46,.94,'chick','stretch'],[.66,.72,'mouse','stretch']];
  ps.forEach(([a,b,k,p],i)=>{d+=kidM(W*a,H*b,s*K,k,{pose:p,cl:kidsC[i%6],happy:i%2===0,look:a<.5?1:-1,skirt:i%3===1?'#FFB8D8':''})});
  d+=T(X(.12,.12),H*(Pp?.96:.96),s*1.3,E(0,-4,10,4,'#FF9AB8')+SL('M-6 -6 q4 -6 8 0 M0 -6 q4 -6 8 0','#FFFFFF',1.4));
  d+=confetti(W,H*.6,s,16,726);
  return d+fgC(W,H,s,'#5DAA5A',['#FF8A4A','#FFCB4D','#FF9AB8'])},
 /* 65-3 謝幕（季末 BG61_FIN）：大家站在大舞台上一起鞠躬，花束、紙花、聚光燈 */
 bow65:(W,H)=>{const {Pp,s}=sc(W,H);const X=X_(W,Pp);const gy=H*(Pp?.6:.7);let d=skyBG(W,H,'#8ACCF2','#FFE0C0','#FFCFA8');
  d+=`<g class="rd4tw" style="animation-duration:6s">${C(X(.88,.84),H*.14,70*s,'#FFE8B0',' opacity=".45"')}</g>`+C(X(.88,.84),H*.14,28*s,'#FFD890')+clouds(W,H,s,731,4,.02,.14);
  d+=hills(W,gy-120*s,s,'#E0E8B8',30,732)+treeRow(W,gy-100*s,s,733,'#F0B860');
  d+=T(X(.5,.5),gy,s*(Pp?.82:1.15),bigStage(0,0,1,Pp?440:520).replace(/^<g transform="translate\(0 0\)">/,'<g>'));
  d+=spotlight(X(.3,.3),-10*s,s,'#FFF6C8',-12)+spotlight(X(.7,.7),-10*s,s,'#FFE8F4',12);
  d+=groundB(W,H,gy+30*s,'#B8E096','#94CC74');
  const n0=Pp?5:7,sw=(Pp?.86:.7)*W;for(let i=0;i<n0;i++){const x=X(.5,.5)-sw/2+sw*i/(n0-1),k=['bunny','cat','bear','lamb','chick','mouse','puppy'][i];d+=kidM(x,gy-14*s,s*(Pp?.95:1),k,{pose:'stand',cl:kidsC[i%6],happy:1,bow:1,skirt:i%2?'#FFB8D8':''})}
  d+=picnicMat(X(.22,.3),H*(Pp?.9:.94),s*1.6,'#FF9AB8')+[[.08,.9,'bear'],[.2,.94,'bunny'],[.32,.9,'puppy'],[.44,.96,'piglet']].map(([a,b,k],i)=>Pp&&i>1?'':audM(X(a,a+.04),H*(Pp?b-.02:b),s*(Pp?1.1:1.05),k,kidsC[(i+3)%6],1,(i+1)%4)).join('');
  [[.58,.98],[.9,.9]].forEach(([a,b],i)=>{if(Pp&&i)return;d+=bouquet(W*a,H*b,s*2)});
  d+=confetti(W,H,s,46,734)+sparks(X(.5,.5),H*.2,s*1.4,10);
  return d}
});

/* ---- f_hero：小學運動服（公主 gym31、王子 b_gym31）、黃色通學帽 cap31。照第九季 S51 的 JK／PAT／BOOT／BJ／BS 表掛法 ---- */
const GYM={w:'#FAFCFF',w2:'#E4EAF6',b:'#4A78D8',nv:'#3E5AB8',st:'#FFD24D'};
const S61DRESS={gym31:{shape:'short',c:'#4E70D2',l:'#86A4EC',dk:'#3652A8',pat:'s61gym',pc:'#FFFFFF',idol:{s51:'gym31',sl:GYM.w,se:GYM.b,sh:'#FFFFFF'}}};
const S61BOY={b_gym31:{n:'小學運動服',k:'tee',shorts:1,c:'#FFFFFF',l:'#FFFFFF',p:GYM.nv,s:'#FFFFFF',s51:{t:'gym31'},chapter:61}};
S61BOY.gym31=Object.assign({},S61BOY.b_gym31);
const S61PAT={s61gym:(x,y,c,i)=>{if(i!==0)return '';return SL('M45 110 L41.6 136 M60 111 V139 M75 110 L78.4 136','#3652A8',1.1,' opacity=".55"')+SL('M31.4 127.6 Q60 135.6 88.6 127.6','#FFFFFF',2.4)+SL('M30.6 132.6 Q60 140.8 89.4 132.6','#FFFFFF',1.4,' opacity=".9"')}};
const gymStar=(x,y,r)=>P(star5(x,y,r),GYM.st)+C(x,y,r*.32,'#FFFFFF',' opacity=".8"');
const S61JK={gym31:(g,D,J)=>{
 let o=P('M47 76.6 Q35 76 30.6 89.6 L39.6 95.4 Q41 89 46.6 86Z M73 76.6 Q85 76 89.4 89.6 L80.4 95.4 Q79 89 73.4 86Z',GYM.w)+P('M33 84 Q36 79 42 78','none',' stroke="#E4EAF6" stroke-width="1.4"')+SL('M31 90 L39.6 95.2 M89 90 L80.4 95.2',GYM.b,2);
 o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',GYM.w)+P('M44 98 Q60 101 76 98 L76 104 H44Z',GYM.w2,' opacity=".6"');
 o+=SL('M53 77.6 Q60 83.4 67 77.6',GYM.b,2.2)+SL('M46.4 82 Q45 92 45.4 103 M73.6 82 Q75 92 74.6 103',GYM.b,1,' opacity=".7"')+SL('M44.4 103.2 H75.6',GYM.b,1.6);
 return o+gymStar(67,89,3.4)+SL('M48 84 Q47 90 48 96','#FFFFFF',1.4,' opacity=".8"')}};
const S61BOOT={gym31:J=>{const fy=166;return [52,66].map(x=>R(x-4.4,fy-13,8.8,9,'#FFFFFF',2)+SL(`M${x-4.4} ${fy-12} H${x+4.4}`,GYM.b,1.2)+
 P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,'#FFFFFF')+
 SL(`M${x-5.4} ${fy+1.8} H${x+9.6}`,'#D4DAEA',1.4)+R(x-3.6,fy-4.6,9.6,2.6,'#7EC6F0',1.2)).join('')}};
const S61BJ={gym31:(g,F,J)=>SL('M52 76.6 Q60 83 68 76.6',GYM.b,2.6)+SL('M43 81 Q41.6 100 41.4 120 M77 81 Q78.4 100 78.6 120',GYM.b,1.1,' opacity=".6"')+
 P('M39.4 116.6 Q60 121.6 80.6 116.6 L81 122 Q60 127 39 122Z',GYM.b)+gymStar(69,90,4)+SL('M46 84 Q44.6 92 45.6 100','#FFFFFF',1.6,' opacity=".6"')+
 R(45.4,155,13.2,3,'#7EC6F0',1.4)+R(61.4,155,13.2,3,'#7EC6F0',1.4)};
const S61BS={gym31:J=>''};
// 黃色通學帽（公主 120×172 座標；王子往下 3）：圓圓的帽子＋一圈短帽沿＋反光帶＋小星星
const capIn=(dy=0)=>{const g=uid('cp');return `<g class="s61hat" transform="translate(0 ${dy})"><defs>${rg(g,[[0,'#FFF2A0'],[.55,'#FFD84A'],[1,'#F2B420']],.38,.25,.9)}</defs>`+
 P('M25 31 Q60 43 95 31 Q98 36 90 38.6 Q60 47 30 38.6 Q22 36 25 31Z','#F0B828')+P('M26.6 30.4 Q60 41.4 93.4 30.4 Q91.6 34 86.6 35.4 Q60 42.6 33.4 35.4 Q28.4 34 26.6 30.4Z','#FFD43C')+
 P('M31 32 Q28 5 60 3 Q92 5 89 32 Q60 39 31 32Z',`url(#${g})`)+
 P('M30.2 24.6 Q60 31.4 89.8 24.6 L90 30 Q60 37 30 30Z','#F2F4FA')+P('M30.2 24.6 Q60 31.4 89.8 24.6 L89.9 26.2 Q60 33 30.1 26.2Z','#FFFFFF',' opacity=".8"')+
 SL('M44 6.4 Q41 16 42 25 M76 6.4 Q79 16 78 25','#E8A820',1,' opacity=".5"')+C(60,3.6,2.6,'#F0B020')+P(star5(73,16,4),'#FFFFFF',' opacity=".95"')+
 SL('M38 19 Q40 9 50 6','#FFFFFF',2.2,' opacity=".55"')+'</g>'};
const S61X={DRESS:S61DRESS,BOY:S61BOY,DRESS_NAME:{gym31:'小學運動服',b_gym31:'小學運動服'},HEAD:{cap31:{c:'#FFD84A',name:'黃色通學帽'}},
 HAT:{cap31:capIn},ICON:{get cap31(){return `<svg viewBox="14 -4 92 54" aria-hidden="true">${capIn(0)}</svg>`}},
 PAT:S61PAT,JK:S61JK,BOOT:S61BOOT,BJ:S61BJ,BS:S61BS};
const insTop61=(s,add)=>{let i=s.lastIndexOf('</g>');const secs=s.match(/data-rs="([a-z]+)"/g);if(secs&&secs[secs.length-1]==='data-rs="head"')i=s.lastIndexOf('</g>',i-1);return i>0?s.slice(0,i)+add+s.slice(i):s};
S61X.wrapPrincess=fn=>function(look){const s=fn.apply(this,arguments);if(!look||look.head!=='cap31')return s;return insTop61(s,capIn(0))};
S61X.wrapBoy=fn=>function(look){const s=fn.apply(this,arguments);if(!look||look.head!=='cap31')return s;return insTop61(s,capIn(3))};
// 掛進遊戲：衣服登記到 DRESS／BFIT、畫法加進 S51 的表（S51 的掛勾已經是動態查表）、帽子包一層 princess／boySVG。可以重複呼叫。
S61X.hook=function(){const E=G.__ev;if(typeof E!=='function')return false;
 try{const S51=G.S51;if(S51){if(typeof S51.hook==='function')S51.hook(true);['PAT','JK','BOOT','BJ','BS'].forEach(k=>{if(!S51[k])S51[k]={}});Object.assign(S51.PAT,S61PAT);Object.assign(S51.JK,S61JK);Object.assign(S51.BOOT,S61BOOT);Object.assign(S51.BJ,S61BJ);Object.assign(S51.BS,S61BS)}}catch(e){console.log('s61 tables',e)}
 try{const DR=E('DRESS'),BF=E('BFIT');Object.keys(S61DRESS).forEach(k=>{DR[k]=Object.assign({},S61DRESS[k])});Object.keys(S61BOY).forEach(k=>{BF[k]=Object.assign({},S61BOY[k])})}catch(e){console.log('s61 reg',e)}
 if(G.__s61hat)return true;G.__s61hat=1;
 try{E('princess=window.S61.wrapPrincess(princess);boySVG=window.S61.wrapBoy(boySVG)');if(G.RIG&&G.RIG.girl){G.RIG.girl=S61X.wrapPrincess(G.RIG.girl);if(G.RIG.boy)G.RIG.boy=S61X.wrapBoy(G.RIG.boy)}}catch(e){console.log('s61 hat',e)}
 return true};

/* ---- f_hero2：藝術節衣服——小指揮家禮服 cond31／b_cond31（附指揮棒）、舞衣 dance31／b_dance31。公主王子同一套顏色和花樣 ---- */
const CD={c:'#4A4AA8',l:'#7878D8',dk:'#33337E',sh:'#3A3460',gd:'#FFCB4D',rd:'#E84A6A',wt:'#FFFFFF'};
const DN={pk:'#FF9AC8',pl:'#FFE2F0',li:'#B8A4F4',ld:'#9A84E4',wt:'#FFFFFF',gd:'#FFD24D'};
const baton=(hx,hy,tx,ty)=>SL(`M${hx} ${hy} L${tx} ${ty}`,'#A89878',2.8)+SL(`M${hx} ${hy} L${tx} ${ty}`,'#FFFDF2',1.6)+SL(`M${hx} ${hy} L${n(hx+(tx-hx)*.22)} ${n(hy+(ty-hy)*.22)}`,'#C8925A',3.2)+C(tx,ty,1.1,'#FFF2A8');
const noteS=(x,y,c)=>SL(`M${x} ${y} v-6 l4 -1.4 v5`,c,1.1)+C(x-1,y,1.4,c)+C(x+3,y-1.4,1.4,c);
const bowTie=(x,y,k=1)=>P(`M${x} ${y} L${x-5*k} ${y-3*k} Q${x-6*k} ${y} ${x-5*k} ${y+3*k}Z M${x} ${y} L${x+5*k} ${y-3*k} Q${x+6*k} ${y} ${x+5*k} ${y+3*k}Z`,CD.rd)+C(x,y,1.5*k,'#FF7A90');
Object.assign(S61DRESS,{
 cond31:{shape:'short',c:CD.c,l:CD.l,dk:CD.dk,pat:'s61cond',pc:CD.gd,idol:{s51:'cond31',sl:CD.c,se:CD.dk,sh:CD.sh}},
 dance31:{shape:'tutu',c:DN.pk,l:DN.pl,pat:'s61dance',pc:DN.wt,idol:{s51:'dance31',sl:DN.pk,se:DN.li,sh:DN.pk}}});
Object.assign(S61BOY,{
 b_cond31:{n:'小指揮家禮服',k:'jacket',c:CD.c,l:CD.l,p:'#36366A',s:CD.sh,s51:{t:'cond31'},chapter:61},
 b_dance31:{n:'舞衣',k:'jacket',c:'#FFFFFF',l:'#FFFFFF',p:'#EDE6FF',s:DN.pk,s51:{t:'dance31'},chapter:63}});
S61BOY.cond31=Object.assign({},S61BOY.b_cond31);S61BOY.dance31=Object.assign({},S61BOY.b_dance31);
Object.assign(S61X.DRESS_NAME,{cond31:'小指揮家禮服',b_cond31:'小指揮家禮服',dance31:'舞衣',b_dance31:'舞衣'});
Object.assign(S61PAT,{
 s61cond:(x,y,c,i)=>{if(i!==0)return '';return SL('M30.6 131 Q60 139.6 89.4 131',CD.gd,2.2)+[[38,122],[52,128],[68,127],[82,121]].map(([a,b],k)=>k%2?noteS(a,b,CD.gd):P(star5(a,b,2.4),CD.gd)).join('')},
 s61dance:(x,y,c,i)=>{if(i!==0)return '';return [[36,118],[48,126],[60,120],[72,127],[84,118],[42,132],[78,133]].map(([a,b],k)=>P(star5(a,b,k%2?1.8:2.4),k%3?DN.wt:DN.gd)).join('')+SL('M30 126 Q60 134 90 126',DN.li,1.4,' opacity=".7"')}});
Object.assign(S61JK,{
 // 公主指揮家：短燕尾外套（後面兩片燕尾從裙子兩邊垂下來）、白襯衫、紅領結、金釦子；右手拿指揮棒（在手的下面一層，手會握住）
 cond31:(g,D,J)=>{let o=P('M44 100 Q40 116 44 132 L49 128 Q47 114 48 102Z M76 100 Q80 116 76 132 L71 128 Q73 114 72 102Z',CD.dk);
  o+=P('M47 76.6 Q36 77 31.6 88 L39 94 Q41 88 46.6 85Z M73 76.6 Q84 77 88.4 88 L81 94 Q79 88 73.4 85Z',CD.c)+SL('M32 88.6 L39 93.6 M88 88.6 L81 93.6',CD.gd,1.8);
  o+=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',CD.c)+P('M53 77.6 L60 96 L67 77.6 Q60 80 53 77.6Z',CD.wt)+P('M52 77.4 L58 95 L51 92 L46.4 80Z M68 77.4 L62 95 L69 92 L73.6 80Z',CD.l);
  o+=bowTie(60,80.6,.9)+[86,91,96].map(y=>C(56.6,y,1.1,CD.gd)+C(63.4,y,1.1,CD.gd)).join('')+SL('M44.2 103.4 H75.8',CD.gd,1.4)+P(star5(70,86,2.2),CD.gd)+SL('M47.6 84 Q46.6 90 47.6 96','#FFFFFF',1.2,' opacity=".35"');
  return o+baton(84,112,101,92)},
 // 公主舞衣：粉紅舞衣上身、紫色緞帶斜過、星星亮片、肩上一朵小花
 dance31:(g,D,J)=>{let o=P('M44.6 78 Q60 82 75.4 78 Q78 90 76 104 H44 Q42 90 44.6 78Z',DN.pk)+P('M44.6 78 Q60 82 75.4 78 L75 82 Q60 86 45 82Z',DN.pl,' opacity=".8"');
  o+=P('M45 98 L74 80 L76 85 L47 103Z',DN.li)+[[52,88],[66,94],[58,100],[70,86]].map(([a,b],k)=>P(star5(a,b,k%2?1.4:2),k%2?DN.wt:DN.gd)).join('')+SL('M44.2 103.4 H75.8',DN.li,1.6);
  return o+[0,72,144,216,288].map(a=>C(74+3*Math.cos(a*D2R),79+3*Math.sin(a*D2R),2.2,'#FFFFFF')).join('')+C(74,79,1.6,DN.gd)}});
Object.assign(S61BOOT,{
 cond31:J=>{const fy=166;return [52,66].map(x=>R(x-4.2,fy-12,8.4,8,'#FFFFFF',2)+P(`M${x-5} ${fy-5.4} H${x+4.6} V${fy-3} H${x+7} Q${x+9.6} ${fy-3} ${x+9.6} ${fy+.6} Q${x+9.6} ${fy+3.2} ${x+7} ${fy+3.2} H${x-4.6} Q${x-5.6} ${fy+3.2} ${x-5.4} ${fy}Z`,CD.sh)+R(x-2,fy-5,5,2.4,CD.gd,1)+hi(x+3,fy-2,2.4,.8,.5)).join('')},
 dance31:J=>{const fy=166;return [52,66].map(x=>SL(`M${x-4} ${fy-4} L${x+3} ${fy-12} M${x+3} ${fy-4} L${x-4} ${fy-12}`,DN.li,1.2)+P(`M${x-5} ${fy-4.4} Q${x+2} ${fy-6} ${x+8.6} ${fy-2} Q${x+10} ${fy+2.6} ${x+5} ${fy+3.2} H${x-4.6} Q${x-6} ${fy+1} ${x-5} ${fy-4.4}Z`,DN.pk)+C(x+1,fy-4.6,1.6,DN.li)).join('')}});
Object.assign(S61BJ,{
 cond31:(g,F,J)=>P('M43 112 Q39 126 41 140 L47 136 Q45 124 47 114Z M77 112 Q81 126 79 140 L73 136 Q75 124 73 114Z',CD.dk)+P('M52 76.6 L60 102 L68 76.6 Q60 80 52 76.6Z',CD.wt)+P('M51 76.4 L58.6 100 L49 96 L43.6 80Z M69 76.4 L61.4 100 L71 96 L76.4 80Z',CD.l)+
  bowTie(60,80.6,1.05)+[88,95,102,109].map(y=>C(56,y,1.3,CD.gd)+C(64,y,1.3,CD.gd)).join('')+P(star5(71,88,2.6),CD.gd)+SL('M39.4 120 Q60 125 80.6 120',CD.gd,1.6)+SL('M46 84 Q44.6 92 45.6 100','#FFFFFF',1.4,' opacity=".3"')+baton(85,118,103,96),
 dance31:(g,F,J)=>P('M42.6 77 L52 75.6 Q53.6 96 52.6 118 H40.4 Q39 96 42.6 77Z M77.4 77 L68 75.6 Q66.4 96 67.4 118 H79.6 Q81 96 77.4 77Z',DN.pk)+P('M44 112 L76 82 L78.6 87 L47 116Z',DN.li)+
  [[46,90],[74,100],[48,106],[73,112]].map(([a,b],k)=>P(star5(a,b,k%2?1.6:2.2),k%2?DN.wt:DN.gd)).join('')+P('M54 77 Q60 82 66 77 L64 84 Q60 86 56 84Z','#FFE8F4')+[0,72,144,216,288].map(a=>C(73+3*Math.cos(a*D2R),80+3*Math.sin(a*D2R),2.2,'#FFFFFF')).join('')+C(73,80,1.6,DN.gd)+
  SL('M39.4 120 Q60 125 80.6 120',DN.li,1.8)});
Object.assign(S61BS,{
 cond31:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',CD.wt)+SL('M31 110.4 Q35 108.6 39.4 110.4 M81 110.4 Q85 108.6 89.4 110.4',CD.gd,1),
 dance31:J=>P('M30.4 110.6 Q35 108.6 39.6 110.6 L39.2 115.4 Q35 113.6 30.8 115.4Z M80.4 110.6 Q85 108.6 89.6 110.6 L89.2 115.4 Q85 113.6 80.8 115.4Z',DN.pk)});

/* ---- f_room：房間佈置（62 小木鼓樂器角 drum31、65 小舞台背景 stage31）、徽章展示板 S61.tr31Board ---- */
const ROOM61={
 // 小木鼓樂器角（地上；100×100）：小木鼓、小木琴、沙鈴籃、譜架、圓地墊
 drum31:()=>{const g=uid('dr');return E(50,90,46,8,'#FFD8E8')+E(50,90,40,5.4,'none',' stroke="#FFFFFF" stroke-width="1.6" stroke-dasharray="4 4"')+
  T(26,84,.62,musicStand(0,0,1,'#B8A4F4'))+T(70,88,.7,xylo(0,0,1))+
  `<defs>${lg(g,[[0,'#E8B87A'],[1,'#C8925A']],1,0)}</defs>`+T(44,92,1,shd(0,0,18,3)+R(-16,-30,32,28,`url(#${g})`,4)+[-10,-3,4,11].map(a=>SL(`M${a} -28 V-4`,'#A87444',1.2,' opacity=".6"')).join('')+E(0,-30,16,5,'#FFF6E0')+E(0,-30,12,3.4,'#F2E2C4')+R(-16,-10,32,3,'#E8504A',1)+R(-16,-24,32,3,'#E8504A',1)+SL('M10 -36 L22 -50','#C8925A',2)+C(22,-50,2.6,'#FF8A80'))+
  T(84,72,1,R(-9,-8,18,10,'#E8C090',3)+maraca(-3,-6,-6,-16,'#FFCB4D')+maraca(3,-6,6,-16,'#FF8A80'))},
 // 小舞台背景（掛在牆上；100×100）：小布幕、星星背板、彩旗
 stage31:()=>{const g=uid('sg');return `<defs>${lg(g,[[0,'#E8607A'],[1,'#B83A58']],1,0)}</defs>`+R(6,10,88,80,'#FFF0F6',4)+P('M14 80 A36 32 0 0 1 86 80','none',' stroke="#FFCB4D" stroke-width="5"')+P('M22 80 A28 25 0 0 1 78 80','none',' stroke="#8ED27A" stroke-width="5"')+P('M30 80 A20 18 0 0 1 70 80','none',' stroke="#7EC6F0" stroke-width="5"')+P(star5(50,46,10),'#FFCB4D')+
  P(`M6 10 H28 Q18 46 24 90 H6Z`,`url(#${g})`)+P(`M94 10 H72 Q82 46 76 90 H94Z`,`url(#${g})`)+(()=>{let v='M6 10';for(let x=6;x<94;x+=11)v+=' q5.5 7 11 0';return P(v+' V2 H6Z','#D84A68')})()+R(4,2,92,4,'#FFCB4D',2)+R(2,88,96,8,'#C8925A',2)+
  [16,32,48,64,80].map((x,i)=>P(`M${x-5} 6 L${x+5} 6 L${x} 14Z`,['#FFCB4D','#7EC6F0','#FF9AB8','#8ED27A','#B8A4F4'][i])).join('')}};
const ROOM61_NAME={drum31:'小木鼓樂器角',stage31:'小舞台背景',tr31board:'徽章展示板'};
const ROOMPOS61={drum31:[612,258,112],stage31:[392,16,112],tr31board:[214,118,100]};
S61X.ROOM=ROOM61;S61X.ROOM_NAME=ROOM61_NAME;S61X.ROOMPOS=ROOMPOS61;
S61X.roomPlace=(id,x,y,w)=>{const f=ROOM61[id];if(!f)return '';const p=ROOMPOS61[id]||[0,0,100];x=x!=null?x:p[0];y=y!=null?y:p[1];w=w!=null?w:p[2];
 return `<svg class="s61rm s11rm s11rm-${id}" data-id="${id}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(w)}" viewBox="0 0 100 100" overflow="visible">${f()}</svg>`};
S61X.roomThumb=id=>{const f=ROOM61[id];return f?`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#FFF4E8"/>${f()}</svg>`:''};
// 徽章展示板（房間座標 svg；lv 1～6，badges＝章號陣列；徽章圖用 TR31.badge(c)）
S61X.tr31Board=(lv,list)=>{lv=Math.max(1,Math.min(6,lv|0));list=Array.isArray(list)?list:[];const p=ROOMPOS61.tr31board;const g=uid('tb');
 const FR=['#C8925A','#B8B8C8','#F2C040','#8ED27A','#7EC6F0','#B48CF0'];const fc=FR[lv-1];const cap=Math.min(list.length,lv*10);const L=list.slice(-Math.min(30,cap));
 const cols=10,rows=Math.max(1,Math.ceil(L.length/cols));const cw=12,chh=15;const W=140,H=36+rows*chh+12;
 let b='';const TR=G.TR31;L.forEach((c,k)=>{let s='';try{s=TR&&TR.badge?TR.badge(c):''}catch(e){}const x=10+(k%cols)*cw,y=30+Math.floor(k/cols)*chh;
  s=String(s||'');const m=s.match(/^\s*<svg[^>]*viewBox="([^"]+)"/);b+=s&&m?`<svg x="${x}" y="${y}" width="${cw-1}" height="${chh-1}" viewBox="${m[1]}">${s.replace(/^\s*<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'')}</svg>`:P(star5(x+5.5,y+7,5),'#FFCB4D')});
 const stars=Array.from({length:lv},(_,k)=>P(star5(W/2-(lv-1)*6+k*12,15,4.6),'#FFE27A')).join('');
 return `<svg class="tr31rm s61board" x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${n(p[2]*H/W)}" viewBox="0 0 ${W} ${H}" overflow="visible"><defs>${lg(g,[[0,'#FFF2DC'],[1,'#F2D8B0']])}</defs>`+
  R(2,4,W-4,H-4,dk(fc,.15),8)+R(0,0,W-4,H-6,fc,8)+R(5,24,W-14,H-36,`url(#${g})`,5)+R(W/2-34,4,64,18,'#FFFFFF',9)+stars+b+
  SL(`M14 ${H-12} H${W-18}`,'#FFFFFF',2,' opacity=".6"')+C(10,6,3,'#FF8A80')+C(W-14,6,3,'#FF8A80')+`</svg>`};

/* ---- g_cards：phonics 圖卡 ART31.card(word)（17 個字；100×100；沒有字） ---- */
const hair=(c='#6A4A3A',hy=36,o={})=>P(`M34 ${hy-2} Q33 ${hy-20} 50 ${hy-19} Q67 ${hy-20} 66 ${hy-2} Q62 ${hy-12} 54 ${hy-12} Q50 ${hy-8} 44 ${hy-13} Q38 ${hy-10} 34 ${hy-2}Z`,c)+(o.pony?C(67,hy-10,5,c):'')+hi(42,hy-16,5,1.6,.35,-10);
const human=(k,o={})=>MK('human',Object.assign({cl:'#7EC6F0',hairS:o.pony?'pony':'boy'},o));
const CARDBG=c=>C(50,50,48,c,' opacity=".55"');
const CARD31={
 sat:()=>CARDBG('#FFF0D8')+T(50,0,1,R(-24,40,48,8,'#C8925A',3)+R(-20,24,40,18,'#E8B87A',4)+R(-22,48,5,40,'#A87444')+R(17,48,5,40,'#A87444')).replace(/translate\(50 0\)/,'translate(50 4)')+T(14,6,.72,MK('bunny',{pose:'sit',cl:'#FF9AB8',happy:1})),
 pat:()=>CARDBG('#E8F4FF')+T(-6,4,.8,human('pat',{pose:'pat',cl:'#FF9AB8',hairS:'twin',happy:1,patTo:[84,70]}))+T(36,45.4,.56,MK('puppy',{pose:'sit',cl:'#FFCB4D',happy:1}))+`<g class="a31xst">${P(heartP(70,40,4),'#FF8FB8')}</g>`+SL('M80 50 q3 -3 6 -1 M82 56 q4 -1 6 1','#FFCB4D',1.4),
 tap:()=>CARDBG('#E4F6FF')+R(14,26,22,14,'#B8C4D8',4)+R(30,30,40,10,'#C8D2E2',5)+R(60,30,10,26,'#C8D2E2',4)+R(54,52,22,6,'#A8B4C8',3)+R(36,16,10,14,'#A8B4C8',3)+R(28,12,26,6,'#FF8A80',3)+hi(40,32,14,2,.6)+
  `<g class="rd4up" style="animation-duration:2.4s">${P('M65 62 q5 9 0 14 q-5 -5 0 -14z','#7EC6F0')}</g>`+E(65,90,16,4,'#BFE6FA'),
 nap:()=>CARDBG('#E8E4FF')+R(10,70,80,10,'#B8A4F4',4)+R(10,66,24,8,'#FFFFFF',4)+T(54,76,1,`<g transform="rotate(-90)">${T(-50*.6,-94*.6,.6,MK('cat',{pose:'stand',cl:'#FF9AB8',happy:1}))}</g>`)+`<g class="a31xst">${SL('M70 28 h7 l-7 8 h7 M82 16 h5 l-5 6 h5','#8A7AD8',1.8)}</g>`+P('M14 30 a10 10 0 1 0 8 14 a8 8 0 1 1 -8 -14z','#FFE08A'),
 pan:()=>CARDBG('#FFF2E0')+SL('M66 54 L94 40','#8A5A3A',7)+E(42,58,30,14,'#5A5A6A')+E(42,55,26,11,'#7A7A8A')+E(40,55,14,8,'#FFFFFF')+C(42,54,5,'#FFCB4D')+hi(36,52,2,1.2,.7)+`<g class="rd4up" style="animation-duration:3s">${SL('M30 38 q-4 -6 0 -12 M50 36 q4 -6 0 -12','#FFFFFF',2,' opacity=".9"')}</g>`,
 man:()=>CARDBG('#E4F4E8')+T(3,0,.94,human('man',{pose:'wave',cl:'#7EC6F0',hc:'#5A3A2A',adult:1,hairS:'boy'})),
 mat:()=>CARDBG('#FFEFF4')+P('M14 72 L30 40 H86 L76 72Z','#FF9AB8')+[0,1,2,3].map(i=>P(`M${n(20+i*15)} 72 L${n(34+i*13)} 40 H${n(40+i*13)} L${n(27+i*15)} 72Z`,'#FFFFFF',' opacity=".55"')).join('')+SL('M14 74 L76 74','#E8789A',3)+[18,26,34,42,50,58,66,74].map(x=>SL(`M${x} 74 v6`,'#E8789A',1.6)).join(''),
 map:()=>CARDBG('#FFF6E0')+P('M14 26 L36 18 L62 26 L86 18 V74 L62 82 L36 74 L14 82Z','#FFF2C8')+P('M36 18 L36 74 L14 82 L14 26Z','#F2E0A8')+P('M62 26 L86 18 V74 L62 82Z','#F2E0A8')+P('M20 40 Q30 30 44 40 Q54 50 60 40 Q70 30 78 44 L80 60 Q66 62 60 56 Q48 66 36 60 Q26 66 20 60Z','#B8E090',' opacity=".8"')+
  SL('M24 66 Q40 50 54 58 T76 34','#FF6A5A',1.8,' stroke-dasharray="3 3"')+P(star5(76,32,6),'#FF6A5A')+C(24,66,3,'#7EC6F0'),
 dad:()=>CARDBG('#E8F4FF')+T(-6,-2,1,human('dad',{pose:'stand',cl:'#5AB4F0',hc:'#5A3A2A',adult:1,hairS:'boy2'}))+T(44,36,.62,human('kid',{pose:'wave',cl:'#FF9AB8',hc:'#7A5A3A',hairS:'twin',happy:1}))+P(heartP(76,20,6),'#FF8FB8'),
 sad:()=>CARDBG('#E4ECFA')+T(3,0,.94,human('sad',{pose:'stand',cl:'#B8A4F4',hc:'#7A5A3A',mouth:'sad',tear:1,pony:1}))+cloud(76,24,.22,'#C8D4EA'),
 pin:()=>CARDBG('#FFF0F0')+R(18,60,64,26,'#C8925A',3)+R(22,64,56,18,'#E8C090',2)+SL('M50 44 L50 70','#B8C0D0',3)+C(50,34,14,'#FF6A5A')+E(50,46,10,4,'#E8504A')+hi(45,29,4,2.4,.6,-20),
 pig:()=>CARDBG('#FFF0F4')+T(2,2,.96,MK('piglet',{pose:'wave',cl:'#7EC6F0',happy:1})),
 dig:()=>CARDBG('#FFF4E4')+E(70,86,26,10,'#C8985A')+E(70,82,20,7,'#D8A868')+[[62,80],[74,78],[80,84]].map(([x,y])=>C(x,y,2,'#A87444')).join('')+T(-8,0,.9,MK('bear',{pose:'hold',cl:'#8ED27A',happy:1,item:SL('M2 -2 L22 22','#9A6A42',2.6)+P('M18 18 L30 24 L24 32 L16 26Z','#A8B4C8')})),
 sit:()=>CARDBG('#E4F6EC')+T(4,4,.92,MK('puppy',{pose:'sit',cl:'#FF8A80'}))+E(50,95,30,3,'#8ED27A',' opacity=".5"'),
 tin:()=>CARDBG('#F2F2FA')+R(28,26,44,58,'#C8D0DC',6)+E(50,26,22,6,'#E4E8F0')+E(50,26,17,4,'#C8D0DC')+R(28,40,44,30,'#FF8A80')+P(star5(50,55,8),'#FFFFFF')+E(50,84,22,6,'#A8B4C8')+hi(34,46,3,16,.45),
 sip:()=>CARDBG('#FFF2F8')+T(-2,2,.96,human('sip',{pose:'hold',cl:'#FFCB4D',hc:'#6A4A3A',pony:1,mouth:'o',item:P('M-7 -14 H7 L5 6 H-5Z','#FF9AB8')+R(-6,-10,12,5,'#FFFFFF',1,' opacity=".6"')+SL('M2 -14 L4 -30','#7EC6F0',2)})),
 tag:()=>CARDBG('#E8F8F0')+SL('M28 24 Q20 14 30 10','#C8925A',2)+P('M30 30 L44 18 H84 V58 H44Z','#FFE08A')+C(40,30,4,'#FFFFFF')+P(star5(64,38,9),'#FF9AB8')+R(52,50,26,3,'#E8C060',1.4)};
const card31=w=>{w=String(w||'').toLowerCase();const f=CARD31[w];return f?svgW('0 0 100 100',f(),'a31xcard a31xcard-'+w):''};

/* ---- g_items：藝術節小物件（100×100）、小客人禮物（64×64，G25ART 用）、塗色頁線稿 ---- */
const I100=(c,cls='a31xitem')=>svgW('0 0 100 100',c,cls);
const W64=(inner)=>svgW('0 0 64 64',E(32,60.5,20,2.6,'#3A2A5A',' opacity=".16"')+inner+`<g class="g22fx">${P(star5(54,12,4),'#FFE27A')+C(9,14,2,'#FFB3D1')}</g>`,'g25art');
const bellIcon=(x,y,k,c='#FFCB4D')=>T(x,y,k,P('M-9 6 Q-10 -8 0 -10 Q10 -8 9 6 L12 9 H-12Z',c)+C(0,11,2.6,dk(c,.2))+C(0,-12,2.4,dk(c,.15))+hi(-4,-3,2,4,.5));
const ITEMF={
 invite:()=>I100(shd(50,90,30,3)+`<g transform="rotate(-6 50 52)">${R(18,24,64,52,'#FFD8E8',4)+P('M18 28 L50 54 L82 28','none',' stroke="#FF9AB8" stroke-width="2.4"')+R(26,40,48,30,'#FFFFFF',3)+R(34,52,32,14,'#B8A4F4',2)+P('M34 52 Q50 42 66 52Z','#FF8FB8')+P(star5(50,48,5),'#FFCB4D')+C(70,70,8,'#FF6A8A')+P(star5(70,70,5),'#FFE08A')}</g>`),
 sticks:()=>I100(shd(50,88,32,3.4)+`<g transform="rotate(-38 50 52)">${R(16,45,66,9,'#D8A060',4.5)+C(84,49.5,7.4,'#FFE08A')+R(19,46.4,44,2.2,'#FFFFFF',1,' opacity=".45"')}</g>`+`<g transform="rotate(-12 50 60)">${R(14,57,66,9,'#C8904E',4.5)+C(82,61.5,7.4,'#FFE08A')+R(17,58.4,44,2.2,'#FFFFFF',1,' opacity=".45"')}</g>`+C(78,30,2,'#FFCB4D')+SL('M70 22 l4 4 M86 24 l-3 4','#FFCB4D',1.6)),   // 鼓棒一對
 drum:()=>I100(shd(50,90,28,3)+T(50,70,2.2,R(-11,-5,22,12,'#E8504A',2)+E(0,-5,11,3.4,'#FFF8EC')+E(0,7,11,3,'#C8403A')+[-7,-2,3,8].map(a=>SL(`M${a} -3 L${a+2} 6`,'#FFE08A',1)).join(''))+SL('M30 40 L46 52','#E8C090',3)+SL('M70 38 L56 52','#E8C090',3)+C(30,40,3,'#FFF2DE')+C(70,38,3,'#FFF2DE')),
 bell:()=>I100(shd(50,90,22,3)+bellIcon(50,52,2.6)+`<g class="a31xst">${SL('M74 34 q6 4 4 10 M80 28 q8 6 6 16','#FFCB4D',2)}</g>`),
 bells:()=>I100(SL('M18 20 Q50 34 82 20','#C8925A',2.4)+[24,38,52,66,80].map((x,i)=>SL(`M${x} ${22+Math.sin(i)*3} V${44+(i%2)*10}`,'#C8B8A8',1.2)+bellIcon(x,54+(i%2)*10,1.1,['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4'][i])).join('')+P(heartP(50,24,6),'#FF8FB8')),
 maracas:()=>I100(shd(50,90,26,3)+T(50,90,2.2,maraca(-6,0,-12,-24,'#FF8A80')+maraca(6,0,12,-24,'#FFCB4D'))),
 clap:()=>I100(T(50,50,1,E(-10,4,14,18,'#FFE4D4',' transform="rotate(-20 -10 4)"')+E(10,4,14,18,'#FFE4D4',' transform="rotate(20 10 4)"')+SL('M-24 -22 l-6 -6 M24 -22 l6 -6 M0 -30 v-8','#FFCB4D',2.6))),
 palette:()=>I100(shd(50,90,30,3)+T(50,52,3,palette(0,0,-10).replace(/^<g transform="translate\(0 0\) rotate\(-10\)">/,'<g transform="rotate(-10)">'))+brushB(64,78,84,40,'#FF6A5A')),
 scissors:()=>I100(shd(50,90,20,3)+T(50,84,2.4,scissorCup(0,0,1))),
 chalk:()=>I100(shd(50,90,30,3)+[0,1,2,3].map(i=>R(26+i*12,46,9,30,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i],3,` transform="rotate(${-14+i*9} ${30+i*12} 61)"`)).join('')),
 script:()=>I100(shd(50,90,26,3)+`<g transform="rotate(-6 50 50)">${R(26,20,48,62,'#FFFFFF',3)+R(26,20,48,10,'#FFD8E8',3)+[36,44,52,60,68].map(y=>SL(`M32 ${y} H${y%16?66:58}`,'#C8C0D8',2)).join('')+P(star5(66,26,4),'#FFCB4D')}</g>`),
 lionmask:()=>I100(shd(50,92,30,3)+T(50,52,1.5,(()=>{let g='';for(let i=0;i<16;i++){const a=i/16*Math.PI*2;g+=C(22*Math.cos(a),22*Math.sin(a),8,i%2?'#E8902A':'#F2B23A')}return g})()+C(0,0,16,'#FFD8A0')+C(-12,-16,5,'#F2B23A')+C(12,-16,5,'#F2B23A')+C(-5,-3,2,'#3A2A2A')+C(5,-3,2,'#3A2A2A')+E(0,4,3,2,'#8A5A3A')+SL('M-4 9 Q0 12 4 9','#8A5A3A',1.4))),
 bouquet:()=>I100(shd(50,92,20,3)+T(50,88,3,bouquet(0,0,1))),
 poster:()=>I100(T(50,52,1.25,festPoster(0,0,1,-4))),
 ribbon:()=>I100(SL('M40 86 L50 40','#C8925A',3)+`<g class="a31xfl">${SL('M50 40 Q70 24 60 14 Q48 6 70 2','#FF7A9A',4)+SL('M50 40 Q30 30 36 18','#B8A4F4',3)}</g>`),
 star:()=>I100(shd(50,90,20,3)+P(star5(50,48,30),'#FFCB4D')+P(star5(50,48,14),'#FFE89A')+hi(40,34,6,3,.6,-20)),
 trumpet:()=>I100(T(50,56,2.4,trumpet(0,0,1))),
 wheel:()=>I100(shd(50,90,26,3)+C(50,50,30,'none',' stroke="#FFB84A" stroke-width="5"')+SL('M20 50 H80 M50 20 V80 M29 29 L71 71 M71 29 L29 71','#FFB84A',2)+R(46,78,8,12,'#C8925A')),
 water:()=>I100(shd(50,90,22,3)+P('M30 40 H70 L66 84 Q50 90 34 84Z','#BFE6FA')+P('M33 56 H67 L65 82 Q50 88 35 82Z','#7EC6F0')+hi(40,62,3,10,.5)),
 nest:()=>I100(shd(50,90,34,3)+E(50,70,32,14,'#E8C090')+[0,1,2,3,4,5].map(i=>SL(`M${24+i*9} 62 q4 6 8 0`,'#C8985A',2)).join('')+E(50,64,24,6,'#FFF2C8')),
 chart:()=>I100(R(20,16,60,70,'#FFFFFF',4)+R(20,16,60,14,'#B8E4C8',4)+[0,1,2,3].map(i=>C(32,42+i*12,4,['#FF9AB8','#FFCB4D','#7EC6F0','#8ED27A'][i])+SL(`M40 ${42+i*12} H70`,'#C8C0D8',2)+(i<2?P(star5(72,42+i*12,4),'#FFCB4D'):'')).join('')),
 heart:()=>I100(P(heartP(50,48,28),'#FF8FB8')+hi(38,38,6,3,.55,-20)),
 cup:()=>I100(shd(50,90,22,3)+P('M30 30 H70 L66 82 Q50 88 34 82Z','#FFCB4D')+E(50,30,20,5,'#FFE89A')+hi(38,46,3,10,.4))
};
// 小客人禮物（64×64）
const G31ART={
 rm31_bells:()=>W64(T(32,30,.62,ITEMF.bells().replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'')).replace('translate(32 30)','translate(1 4)')),
 cr31_shaker:()=>W64(R(22,22,20,34,'#DFF4FF',7,' opacity=".95"')+[[28,46],[34,50],[30,52],[37,44],[26,52],[36,54]].map(([x,y],i)=>E(x,y,2.6,2,['#C8783A','#E8B04A','#8A5A3A'][i%3])).join('')+R(20,14,24,10,'#FF8A80',3)+R(20,14,24,4,'#FFB0A8',2)+P(star5(32,36,4),'#FFCB4D')+hi(26,30,1.6,6,.6)),
 col31_63:()=>'',
 bt31_sponge:()=>W64(T(32,34,1,(()=>{let g='';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g+=C(16*Math.cos(a),16*Math.sin(a),6,i%2?'#F2B23A':'#FFD27A')}return g})()+C(0,0,12,'#FFE89A')+C(-4,-2,1.6,'#3A2A2A')+C(4,-2,1.6,'#3A2A2A')+E(0,3,2.4,1.6,'#C8783A')+SL('M-3 6 Q0 8 3 6','#C8783A',1.2)+[[-8,8],[8,8],[0,-8]].map(([a,b])=>C(a,b,1.2,'#F2C860',' opacity=".8"')).join(''))+[[50,14,4],[56,24,3],[12,42,3]].map(([x,y,r])=>C(x,y,r,'#E8F8FF',' stroke="#9AD8F2" stroke-width=".8"')).join('')),
 rm31_poster:()=>W64(T(32,32,.8,festPoster(0,0,1,-4)))
};
// 塗色頁 col31_63「院子裡的粉筆畫」（200×200）
const CINK='#4A3A6A';const cdl=(d,w=2)=>SL(d,CINK,w);const ceye=(x,y,r=2)=>C(x,y,r,CINK)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const COL31={id:'col31_63',n:'院子裡的粉筆畫',ch:63,g25:1,lv47:3,lw43:5,r:[
 ['rect','x="0" y="0" width="200" height="200"'],                          // 0 天空
 ['path','d="M0 92 H200 V200 H0Z"'],                                        // 1 院子地上
 ['circle','cx="166" cy="30" r="15"'],                                      // 2 太陽
 ['path','d="M0 70 H200 V92 H0Z"'],                                         // 3 圍牆
 ['ellipse','cx="30" cy="44" rx="26" ry="22"'],                             // 4 樹冠
 ['path','d="M26 62 L24 94 H36 L34 62Z"'],                                  // 5 樹幹
 ['path','d="M86 186 L94 150 H130 L126 186Z"'],                             // 6 跳格子 1
 ['path','d="M96 148 L102 120 H134 L132 148Z"'],                            // 7 跳格子 2
 ['path','d="M104 118 L108 96 H136 L136 118Z"'],                            // 8 跳格子 3
 ['circle','cx="40" cy="132" r="14"'],                                      // 9 粉筆太陽
 ['path','d="M170 140 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"'], // 10 粉筆星星
 ['path','d="M44 176 Q36 166 44 160 Q50 156 54 164 Q58 156 64 160 Q72 166 64 176 L54 186Z"'], // 11 粉筆愛心
 ['path','d="M148 120 Q140 106 150 98 H170 Q180 106 172 120 V140 H148Z"'], // 12 小朋友的衣服
 ['circle','cx="160" cy="88" r="13"'],                                      // 13 小朋友的頭
 ['ellipse','cx="152" cy="74" rx="4" ry="9"'],                              // 14 耳朵 1
 ['ellipse','cx="168" cy="74" rx="4" ry="9"'],                              // 15 耳朵 2
 ['path','d="M100 30 Q102 20 114 22 Q120 14 130 20 Q140 18 140 28 Q142 34 134 34 H106 Q98 34 100 30Z"']], // 16 雲
 deco43:ceye(155,87,1.6)+ceye(165,87,1.6)+cdl('M156 94 Q160 97 164 94',1.6)+cdl('M148 128 L142 140 M172 128 L176 136',3)+R(174,134,4,10,CINK,1)+cdl('M40 112 v-6 M40 152 v6 M20 132 h-6 M60 132 h6 M26 118 l-4 -4 M54 118 l4 -4 M26 146 l-4 4 M54 146 l4 4',2)+
  cdl('M166 8 v-4 M186 30 h6 M182 14 l4 -4',2)+cdl('M0 80 H200',1.4)+[16,48,80,112,144,176].map(x=>cdl(`M${x} 70 V92`,1.4)).join('')+cdl('M100 170 q6 -4 12 0 M112 138 q5 -4 10 0',1.6)};
const COL31DEMO=['#BFE6FF','#EDE4D6','#FFD24D','#FFF2E0','#FFB84A','#C8925A','#FF9AB8','#FFCB4D','#7EC6F0','#FFE08A','#8ED27A','#FF8A80','#B8A4F4','#FFFFFF','#FFFFFF','#FFFFFF','#FFFFFF'];
const colMini31=()=>COL31.r.map(([t,a],k)=>`<${t} ${a} fill="${COL31DEMO[k]||'#FFFFFF'}" stroke="${CINK}" stroke-width="5" stroke-linejoin="round"/>`).join('')+COL31.deco43;
G31ART.col31_63=()=>{const u=uid('bc');return svgW('0 0 64 64',`<defs>${lg(u+'p',[[0,'#FFFFFF'],[1,'#F3ECFF']])}<clipPath id="${u}c"><rect x="12" y="11" width="36" height="40" rx="2"/></clipPath></defs>`+E(33,60,24,2.6,'#3A2A5A',' opacity=".16"')+`<g transform="rotate(-6 30 32)"><rect x="9" y="8" width="42" height="47" rx="5" fill="url(#${u}p)"/><g clip-path="url(#${u}c)"><svg x="12" y="11" width="36" height="40" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${colMini31()}</svg></g><rect x="22" y="4.6" width="16" height="7" rx="1.6" fill="#FFE27A" opacity=".9"/></g>`,'g25art')};
// 手作沙鈴（m9zj 手作格式 200×200）：小瓶子裝豆子、蓋子、貼紙
const SHK='M72 60 Q72 50 82 50 H118 Q128 50 128 60 V170 Q128 182 116 182 H84 Q72 182 72 170Z';
const NEWCR31={shaker31:{n:'手作沙鈴',gift:'cr31_shaker',piece:SHK,cut:[SHK.replace(/Z$/,'')],anim:'sway',org:[100,30],vb:[50,10,100,180],hang:0,
 over:(u,c)=>`<path d="M82 60 V172" stroke="#FFFFFF" stroke-width="4" opacity=".45" stroke-linecap="round"/>`,
 parts:{lid:{at:[100,40],z:'front',box:[70,24,60,30],d:u=>`<rect x="70" y="26" width="60" height="26" rx="8" fill="#FF8A80"/><rect x="70" y="26" width="60" height="8" rx="4" fill="#FFB0A8"/>`},
  beans:{at:[100,150],z:'front',box:[76,124,48,52],d:u=>[[86,160],[98,166],[110,158],[92,150],[106,148],[100,172],[116,170],[84,172]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4.4" fill="${['#C8783A','#E8B04A','#8A5A3A'][i%3]}"/>`).join('')},
  star:{at:[100,100],z:'front',box:[80,80,40,40],d:u=>`<path d="${star5(100,100,16)}" fill="#FFD86A"/><circle cx="95" cy="95" r="2.4" fill="#FFFFFF" opacity=".8"/>`}}}};
const NEWSAMPLE31={shaker31:{k:'shaker31',c:3,s:[],t:[]}};

/* ---- g_color：塗色圖集「藝術節」6 張線稿（200×200，格式同 COL25：r＝可以塗的區塊、deco43＝線條和五官） ---- */
const cr=(t,a)=>[t,a];const ck=(x,y,r=2)=>C(x,y,r,CINK)+C(x+r*.35,y-r*.4,r*.35,'#FFFFFF');
const kidR=(x,y,k=1)=>[cr('path',`d="M${x-14*k} ${y+40*k} Q${x-16*k} ${y+14*k} ${x} ${y+12*k} Q${x+16*k} ${y+14*k} ${x+14*k} ${y+40*k}Z"`),cr('circle',`cx="${x}" cy="${y}" r="${14*k}"`)];
const kidD=(x,y,k=1)=>ck(x-5*k,y-1*k,1.8*k)+ck(x+5*k,y-1*k,1.8*k)+cdl(`M${x-4*k} ${y+6*k} Q${x} ${y+9*k} ${x+4*k} ${y+6*k}`,1.6);
const ALB31={fest:[
 {id:'af31_drum',n:'小鼓手',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 150 H200 V200 H0Z"'),cr('path','d="M62 120 H138 V168 Q100 180 62 168Z"'),cr('ellipse','cx="100" cy="120" rx="38" ry="10"'),
  ...kidR(100,46),cr('circle','cx="88" cy="32" r="6"'),cr('circle','cx="112" cy="32" r="6"'),cr('path','d="M30 40 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"'),cr('path','d="M164 30 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2Z"')],
  deco43:kidD(100,46)+cdl('M80 100 L96 116 M120 100 L104 116',3)+cdl('M62 136 L80 164 M100 140 V172 M138 136 L120 164',2)+cdl('M40 100 v-12 l10 -3 v11 M160 104 v-12 l10 -3 v11',2)},
 {id:'af31_piano',n:'彈鋼琴',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),cr('path','d="M30 60 H170 V160 H30Z"'),cr('path','d="M38 104 H162 V122 H38Z"'),...kidR(100,60,.9),cr('circle','cx="150" cy="40" r="12"')],
  deco43:kidD(100,60,.9)+[50,62,74,86,98,110,122,134,146].map(x=>cdl(`M${x} 104 V122`,1.4)).join('')+[56,68,92,104,116,140].map(x=>`<rect x="${x-2}" y="104" width="5" height="10" fill="${CINK}"/>`).join('')+cdl('M146 30 v-8 l8 -2 v8',2)},
 {id:'af31_paint',n:'畫舞台佈景',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 150 H200 V200 H0Z"'),cr('path','d="M96 30 H184 V110 H96Z"'),cr('circle','cx="160" cy="56" r="12"'),cr('path','d="M96 110 Q130 80 184 96 V110Z"'),
  ...kidR(52,80),cr('path','d="M20 140 Q16 126 30 122 Q50 120 54 130 Q58 140 46 142 Q42 136 36 140 Q28 146 20 140Z"')],
  deco43:kidD(52,80)+cdl('M110 110 L104 170 M170 110 L176 170 M140 110 V170',3)+cdl('M66 104 L92 70',2.4)+[[28,130],[38,128],[46,134]].map(([x,y])=>C(x,y,3,'none',` stroke="${CINK}" stroke-width="1.6"`)).join('')},
 {id:'af31_stage',n:'大舞台',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 0 H50 Q30 90 44 170 H0Z"'),cr('path','d="M200 0 H150 Q170 90 156 170 H200Z"'),cr('path','d="M0 170 H200 V200 H0Z"'),cr('path','d="M100 56 l12 24 26 4 -19 18 5 26 -24 -12 -24 12 5 -26 -19 -18 26 -4Z"'),
  cr('path','d="M50 0 H150 V20 Q125 34 100 20 Q75 34 50 20Z"'),cr('circle','cx="70" cy="150" r="10"'),cr('circle','cx="130" cy="150" r="10"')],
  deco43:cdl('M60 170 L70 160 M140 170 L130 160',2)+cdl('M70 40 L50 150 M130 40 L150 150',1.4)},
 {id:'af31_lion',n:'小獅子演戲',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),cr('circle','cx="100" cy="74" r="46"'),cr('circle','cx="100" cy="74" r="28"'),cr('path','d="M74 168 Q70 118 100 112 Q130 118 126 168Z"'),cr('circle','cx="78" cy="42" r="9"'),cr('circle','cx="122" cy="42" r="9"'),cr('path','d="M126 150 Q160 150 162 128 Q164 116 154 118"')],
  deco43:ck(90,70,2.4)+ck(110,70,2.4)+`<ellipse cx="100" cy="82" rx="5" ry="3.4" fill="${CINK}"/>`+cdl('M92 90 Q100 96 108 90',1.8)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>cdl(`M${n(100+30*Math.cos(a*D2R))} ${n(74+30*Math.sin(a*D2R))} L${n(100+44*Math.cos(a*D2R))} ${n(74+44*Math.sin(a*D2R))}`,1.4)).join('')},
 {id:'af31_dance',n:'一起跳舞',r:[cr('rect','x="0" y="0" width="200" height="200"'),cr('path','d="M0 160 H200 V200 H0Z"'),...kidR(64,70),cr('path','d="M48 106 Q64 98 80 106 L92 132 H36Z"'),...kidR(136,70),cr('path','d="M120 106 Q136 98 152 106 L164 132 H108Z"'),cr('path','d="M94 40 Q100 20 116 24 Q106 34 112 44 Q100 50 94 40Z"')],
  deco43:kidD(64,70)+kidD(136,70)+cdl('M78 96 Q100 104 122 96',2.4)+cdl('M56 132 V156 M72 132 V156 M128 132 V156 M144 132 V156',3)+cdl('M50 96 L34 76 M150 96 L166 76',2.4)+cdl('M30 40 v-10 l8 -2 v9 M170 36 v-10 l8 -2 v9',2)}]};
const ALBDEMO31=['#FFF2E0','#F2D2A0','#FF8A80','#FFF8EC','#7EC6F0','#FFE4D4','#FFE4D4','#FFCB4D','#B8A4F4','#FF9AB8','#8ED27A','#FFD24D'];
ALB31.fest.forEach(P=>{P.ch=61;P.alb='fest31';P.lv47=3;P.lw43=5});

/* ---- g_items3：塗色圖集「我的家」「我的寵物」各 6 張線稿（200×200，格式同 ALB31.fest／COL25）—— 2026-12-15 星光工作室 Starlight Studio ---- */
const pt5=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;d+=(i?'L':'M')+(x+q*Math.cos(a)).toFixed(1)+' '+(y+q*Math.sin(a)).toFixed(1)+' '}return `d="${d}Z"`};
const hrt=(x,y,s)=>`d="M${x} ${y+s*.9} C${x-s*1.3} ${y} ${x-s*.9} ${y-s*.9} ${x} ${y-s*.35} C${x+s*.9} ${y-s*.9} ${x+s*1.3} ${y} ${x} ${y+s*.9}Z"`;
const flw=(x,y,r)=>[0,72,144,216,288].map(t=>cr('circle',`cx="${(x+r*1.1*Math.cos(t*D2R)).toFixed(1)}" cy="${(y+r*1.1*Math.sin(t*D2R)).toFixed(1)}" r="${r}"`)).concat([cr('circle',`cx="${x}" cy="${y}" r="${r*.8}"`)]);
const BG=[cr('rect','x="0" y="0" width="200" height="200"')];
ALB31.home=[
 {id:'ah31_sofa',n:'客廳沙發',r:[...BG,cr('path','d="M0 152 H200 V200 H0Z"'),cr('rect','x="122" y="20" width="60" height="50" rx="6"'),cr('circle','cx="56" cy="42" r="16"'),
  cr('path','d="M30 98 Q30 80 48 80 H152 Q170 80 170 98 V124 H30Z"'),...kidR(100,72,.8),cr('rect','x="36" y="118" width="128" height="24" rx="10"'),
  cr('path','d="M18 104 Q18 92 30 92 Q42 92 42 104 V148 H18Z"'),cr('path','d="M158 104 Q158 92 170 92 Q182 92 182 104 V148 H158Z"'),cr('path',hrt(70,100,8)),cr('path',pt5(130,100,9))],
  deco43:kidD(100,72,.8)+cdl('M152 20 V70 M122 45 H182',2)+cdl('M100 120 V140',2)+cdl('M30 148 v8 M170 148 v8',3)+cdl('M48 42 q8 -10 16 0',2)},
 {id:'ah31_bed',n:'晚安小床',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('path','d="M130 20 H180 V72 H130Z"'),cr('circle','cx="160" cy="40" r="10"'),cr('path','d="M16 64 Q16 50 30 50 Q44 50 44 64 V156 H16Z"'),
  cr('rect','x="30" y="112" width="156" height="30" rx="8"'),cr('ellipse','cx="64" cy="106" rx="22" ry="10"'),cr('circle','cx="64" cy="94" r="14"'),cr('path','d="M84 102 H178 Q188 102 188 112 V142 H84Z"'),cr('path',pt5(134,122,10)),cr('path',pt5(60,24,7)),cr('path',pt5(96,36,5))],
  deco43:cdl('M56 95 q3 3 6 0 M66 95 q3 3 6 0',1.8)+cdl('M60 102 q4 2 8 0',1.4)+cdl('M155 20 V72 M130 46 H180',2)+cdl('M36 142 v14 M180 142 v14',3)+cdl('M50 84 q14 -10 28 0',2)},
 {id:'ah31_bath',n:'洗澎澎',r:[...BG,cr('path','d="M0 170 H200 V200 H0Z"'),cr('path','d="M26 112 H174 Q174 160 138 164 H62 Q26 160 26 112Z"'),cr('circle','cx="100" cy="92" r="17"'),
  cr('rect','x="18" y="104" width="164" height="12" rx="6"'),cr('circle','cx="64" cy="94" r="11"'),cr('circle','cx="80" cy="82" r="7"'),cr('circle','cx="132" cy="90" r="12"'),cr('circle','cx="146" cy="74" r="7"'),
  cr('ellipse','cx="166" cy="98" rx="12" ry="8"'),cr('circle','cx="172" cy="86" r="7"'),cr('circle','cx="56" cy="170" r="7"'),cr('circle','cx="144" cy="170" r="7"'),cr('path','d="M30 20 Q30 10 40 10 H54 V30 H30Z"')],
  deco43:ceye(94,90,2)+ceye(106,90,2)+cdl('M95 98 Q100 102 105 98',1.6)+ceye(174,85,1.4)+cdl('M178 87 l6 1 -6 3',1.6)+cdl('M42 30 v12 M36 30 v8 M48 30 v8',1.6)+cdl('M0 60 H200 M50 0 V60 M100 0 V60 M150 0 V60',1.2)},
 {id:'ah31_study',n:'書房看書',r:[...BG,cr('path','d="M0 156 H200 V200 H0Z"'),cr('rect','x="20" y="20" width="56" height="44" rx="6"'),cr('rect','x="132" y="16" width="52" height="84" rx="4"'),
  ...kidR(92,74,.8),cr('rect','x="24" y="110" width="152" height="10" rx="4"'),cr('rect','x="32" y="120" width="10" height="38"'),cr('rect','x="158" y="120" width="10" height="38"'),
  cr('path','d="M70 110 L80 96 H104 L114 110Z"'),cr('circle','cx="150" cy="96" r="12"'),cr('path','d="M44 110 V92 L36 84 Q42 74 52 80 L48 92 V110Z"')],
  deco43:kidD(92,74,.8)+cdl('M92 96 V110',1.6)+cdl('M132 44 H184 M132 72 H184',2)+[140,150,160,170].map(x=>cdl(`M${x} 20 V42 M${x+2} 48 V70`,1.4)).join('')+cdl('M144 88 q6 8 12 0 M150 84 V108',1.4)+cdl('M48 30 l6 6 l12 -12',2)},
 {id:'ah31_house',n:'我的家',r:[...BG,cr('path','d="M0 150 H200 V200 H0Z"'),cr('circle','cx="172" cy="32" r="14"'),cr('rect','x="122" y="36" width="12" height="30"'),cr('rect','x="52" y="80" width="96" height="78"'),
  cr('path','d="M40 86 L100 36 L160 86Z"'),cr('path','d="M88 158 V130 Q100 116 112 130 V158Z"'),cr('rect','x="62" y="96" width="20" height="20" rx="3"'),cr('rect','x="118" y="96" width="20" height="20" rx="3"'),
  cr('circle','cx="22" cy="104" r="20"'),cr('rect','x="18" y="122" width="8" height="32"'),...flw(160,170,4),...flw(36,172,4),cr('path',hrt(100,64,6))],
  deco43:cdl('M72 96 V116 M62 106 H82 M128 96 V116 M118 106 H138',1.6)+C(106,144,2,CINK)+cdl('M172 10 v-6 M190 32 h6 M186 18 l4 -4 M154 18 l-4 -4',2)},
 {id:'ah31_farm',n:'小小農場',r:[...BG,cr('path','d="M0 140 H200 V200 H0Z"'),cr('circle','cx="30" cy="30" r="14"'),cr('rect','x="20" y="70" width="10" height="70"'),cr('rect','x="60" y="70" width="10" height="70"'),cr('rect','x="100" y="70" width="10" height="70"'),
  cr('rect','x="14" y="86" width="112" height="8"'),cr('rect','x="20" y="140" width="110" height="26" rx="5"'),cr('path','d="M40 140 L46 116 L52 140Z"'),cr('path','d="M70 140 L76 116 L82 140Z"'),cr('path','d="M100 140 L106 116 L112 140Z"'),
  ...flw(160,62,8),cr('rect','x="157" y="76" width="6" height="74"'),cr('path','d="M150 170 H184 L178 192 H156Z"')],
  deco43:cdl('M46 116 l-4 -8 M46 116 l4 -8 M76 116 l-4 -8 M76 116 l4 -8 M106 116 l-4 -8 M106 116 l4 -8',2)+cdl('M163 110 q10 -8 18 -2 M157 124 q-10 -8 -18 -2',2)+cdl('M30 10 v-6 M48 30 h6 M42 18 l4 -4',2)+cdl('M180 176 L194 164',5)}];
ALB31.pet=[
 {id:'ap31_bee',n:'蜜蜂嗡嗡',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('rect','x="67" y="124" width="6" height="36" rx="3"'),...flw(70,116,11),cr('ellipse','cx="116" cy="44" rx="16" ry="11"'),cr('ellipse','cx="138" cy="40" rx="14" ry="10"'),
  cr('ellipse','cx="126" cy="74" rx="30" ry="22"'),cr('circle','cx="158" cy="64" r="16"')],
  deco43:cdl('M112 56 Q108 74 112 92 M126 52 Q122 74 126 96 M140 56 Q136 74 140 92',4)+ceye(154,62,2.4)+ceye(164,62,2.4)+cdl('M155 70 Q159 74 163 70',1.6)+cdl('M152 50 Q148 38 142 34 M162 50 Q166 38 172 34',2)+C(142,34,3,CINK)+C(172,34,3,CINK)+cdl('M96 74 l-8 0',3)},
 {id:'ap31_ham',n:'倉鼠豆豆',r:[...BG,cr('path','d="M0 160 H200 V200 H0Z"'),cr('circle','cx="70" cy="82" r="12"'),cr('circle','cx="130" cy="82" r="12"'),cr('ellipse','cx="100" cy="120" rx="48" ry="42"'),
  cr('ellipse','cx="100" cy="134" rx="28" ry="24"'),cr('ellipse','cx="78" cy="118" rx="9" ry="6"'),cr('ellipse','cx="122" cy="118" rx="9" ry="6"'),cr('ellipse','cx="100" cy="134" rx="8" ry="11"'),cr('ellipse','cx="80" cy="160" rx="10" ry="5"'),cr('ellipse','cx="120" cy="160" rx="10" ry="5"'),cr('path',hrt(40,40,9)),cr('path',hrt(166,52,7))],
  deco43:ceye(86,104,3)+ceye(114,104,3)+C(100,112,2.4,CINK)+cdl('M94 116 Q100 120 106 116',1.6)+cdl('M100 126 V142',1.4)+cdl('M60 110 l-12 -2 M60 116 l-12 2 M140 110 l12 -2 M140 116 l12 2',1.4)},
 {id:'ap31_pup',n:'小狗玩球',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('path','d="M126 122 Q144 116 142 98 Q148 92 153 98 Q156 126 130 134Z"'),cr('ellipse','cx="96" cy="132" rx="36" ry="26"'),cr('circle','cx="92" cy="86" r="30"'),
  cr('path','d="M66 70 Q50 74 54 102 Q62 108 68 96Z"'),cr('path','d="M118 70 Q134 74 130 102 Q122 108 116 96Z"'),cr('ellipse','cx="92" cy="100" rx="14" ry="10"'),cr('ellipse','cx="76" cy="156" rx="10" ry="6"'),cr('ellipse','cx="114" cy="156" rx="10" ry="6"'),cr('circle','cx="164" cy="148" r="16"')],
  deco43:ceye(82,82,3)+ceye(102,82,3)+C(92,96,3.4,CINK)+cdl('M86 104 Q92 108 98 104',1.6)+cdl('M150 140 Q164 152 178 140 M164 132 V164',1.6)},
 {id:'ap31_cat',n:'小貓毛線球',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('path','d="M118 136 Q150 140 146 104 Q144 92 154 86 Q164 90 156 100 Q160 148 120 148Z"'),cr('ellipse','cx="96" cy="132" rx="34" ry="26"'),
  cr('path','d="M66 72 L64 46 L84 60Z"'),cr('path','d="M118 72 L120 46 L100 60Z"'),cr('circle','cx="92" cy="86" r="28"'),cr('ellipse','cx="78" cy="156" rx="10" ry="6"'),cr('ellipse','cx="112" cy="156" rx="10" ry="6"'),cr('circle','cx="40" cy="150" r="16"')],
  deco43:ceye(82,84,3)+ceye(102,84,3)+cdl('M89 94 l3 3 l3 -3',1.6)+cdl('M92 97 q-4 5 -8 2 M92 97 q4 5 8 2',1.4)+cdl('M70 92 l-14 -2 M70 98 l-14 4 M114 92 l14 -2 M114 98 l14 4',1.2)+cdl('M28 142 Q40 156 54 144 M30 156 Q42 142 52 158',1.4)+cdl('M56 150 Q66 160 78 152',1.4)},
 {id:'ap31_bun',n:'小兔胡蘿蔔',r:[...BG,cr('path','d="M0 158 H200 V200 H0Z"'),cr('ellipse','cx="80" cy="48" rx="10" ry="28"'),cr('ellipse','cx="108" cy="48" rx="10" ry="28"'),cr('ellipse','cx="94" cy="132" rx="34" ry="28"'),
  cr('circle','cx="94" cy="90" r="27"'),cr('circle','cx="128" cy="140" r="9"'),cr('ellipse','cx="78" cy="158" rx="11" ry="6"'),cr('ellipse','cx="110" cy="158" rx="11" ry="6"'),cr('path','d="M150 120 L176 160 Q166 168 156 162 Z"'),cr('path','d="M160 122 Q150 104 158 100 Q164 110 162 120Z"')],
  deco43:ceye(84,88,3)+ceye(104,88,3)+C(94,98,2.6,CINK)+cdl('M88 104 Q94 108 100 104',1.6)+cdl('M80 32 V64 M108 32 V64',1.4)+cdl('M158 132 l6 -2 M164 144 l6 -2',1.6)},
 {id:'ap31_hut',n:'寵物小屋',r:[...BG,cr('path','d="M0 156 H200 V200 H0Z"'),cr('rect','x="46" y="80" width="108" height="78"'),cr('path','d="M34 86 L100 34 L166 86Z"'),cr('path','d="M78 158 V124 Q100 100 122 124 V158Z"'),
  cr('path',hrt(100,62,9)),cr('path','d="M20 170 Q20 158 36 158 H58 Q74 158 74 170Z"'),cr('ellipse','cx="164" cy="170" rx="18" ry="6"'),cr('circle','cx="150" cy="168" r="5"'),cr('circle','cx="178" cy="168" r="5"'),cr('circle','cx="24" cy="40" r="12"')],
  deco43:cdl('M30 164 h36',1.6)+cdl('M60 92 v20 M140 92 v20',1.4)+cdl('M24 20 v-6 M40 40 h6 M36 28 l4 -4',2)}];
['home','pet'].forEach(k=>ALB31[k].forEach(P=>{P.ch=0;P.alb=k+'31';P.lv47=3;P.lw43=5}));

/* ---- h_living：我的家「客廳」「書房」背景和家具（800×450；家具 100×100） ---- */
const LIVF={
 sofa:()=>shd(50,92,46,5)+R(6,38,88,34,'#FF9AB8',14)+R(10,30,80,24,'#FFB8CC',12)+R(2,46,18,40,'#F27EA4',9)+R(80,46,18,40,'#F27EA4',9)+R(16,58,68,22,'#FFC8D8',8)+SL('M50 60 V78','#F2A0BC',1.6)+R(10,84,6,8,'#C8925A',2)+R(84,84,6,8,'#C8925A',2)+
  E(32,48,10,8,'#FFE08A')+P(star5(32,48,4),'#FFFFFF')+E(68,48,10,8,'#B8E4FF')+P(heartP(68,48,4),'#FFFFFF')+hi(22,36,14,3,.4),
 toybox:()=>shd(50,92,40,5)+R(12,42,76,48,'#7EC6F0',8)+R(12,42,76,10,'#A8DCF8',6)+P('M10 40 Q50 22 90 40 L88 46 H12Z','#5AAEE0')+P(star5(50,66,9),'#FFE08A')+C(26,36,7,'#FF8A80')+R(60,24,12,16,'#8ED27A',3)+P('M40 34 l6 -12 l6 12z','#FFCB4D')+hi(20,50,6,2,.4),
 tent:()=>shd(50,93,44,5)+P('M50 8 L92 90 H8Z','#FFCB4D')+P('M50 8 L70 90 H30Z','#FFE08A')+P('M50 40 L62 90 H38Z','#7A5A4A',' opacity=".55"')+SL('M50 8 L50 2','#C8925A',2)+P('M50 2 l10 3 l-10 3z','#FF8A80')+[20,35,65,80].map(x=>C(x,90-(Math.abs(x-50))*.3,2,'#FF9AB8')).join('')+hi(36,40,3,10,.35,20),
 piano:()=>shd(50,93,44,5)+R(8,24,84,62,'#B8A4F4',6)+R(8,24,84,10,'#D0C2FA',5)+R(12,40,76,16,'#9A88E0',2)+R(12,58,76,12,'#FFFFFF',1)+Array.from({length:12},(_,i)=>R(13+i*6.3,58,.6,12,'#C8C0D8')).join('')+[0,1,3,4,5,7,8,10].map(i=>R(15.4+i*6.3,58,3.6,7,'#3A2A5A',.6)).join('')+R(10,72,5,18,'#9A88E0')+R(85,72,5,18,'#9A88E0')+C(80,32,4,'#FFCB4D')+SL('M24 30 v-8 l6 -2 v7','#FF9AB8',1.6),
 frame:(k)=>R(4,4,92,72,['#E8B87A','#FF9AB8','#7EC6F0'][k%3],8)+R(12,12,76,56,'#FFFFFF',4)+[[8,8],[92,8],[8,72],[92,72]].map(([x,y])=>P(star5(x,y,4),'#FFE08A')).join(''),
 fruit:()=>shd(50,90,30,4)+E(50,78,34,10,'#FFFFFF')+E(50,76,30,8,'#F2F4FA')+C(36,66,10,'#FF6A5A')+SL('M36 56 q2 -4 6 -4','#5DAA5A',1.6)+C(56,64,11,'#FFCB4D')+E(48,70,8,7,'#8ED27A')+[[66,66],[70,60],[63,58]].map(([x,y])=>C(x,y,4,'#B48CF0')).join('')+hi(32,62,2.4,3,.6),
 vase:()=>shd(50,92,20,4)+P('M38 92 Q30 74 40 58 Q44 52 42 46 H58 Q56 52 60 58 Q70 74 62 92Z','#7EC6F0')+R(40,42,20,6,'#5AAEE0',3)+P(star5(50,74,6),'#FFFFFF',' opacity=".8"')+
  `<g class="rd4sw">${[[-10,-24,'#FF9AB8'],[0,-34,'#FFCB4D'],[10,-26,'#FF8A80'],[-4,-16,'#B8A4F4'],[8,-14,'#FFFFFF']].map(([a,b,c])=>SL(`M50 44 Q${50+a*.5} ${44+b*.5} ${50+a} ${44+b}`,'#5DAA5A',1.6)+[0,72,144,216,288].map(t=>C(50+a+3.4*Math.cos(t*D2R),44+b+3.4*Math.sin(t*D2R),3,c)).join('')+C(50+a,44+b,2,'#FFE08A')).join('')}</g>`,
 cert:(k)=>R(4,8,92,68,'#FFF6E0',4)+R(4,8,92,68,'none',4,` stroke="${['#FFCB4D','#FF9AB8','#7EC6F0','#8ED27A','#B8A4F4','#FF8A80','#F2B840'][k%7]}" stroke-width="5"`)+P(star5(50,36,14),'#FFCB4D')+R(28,56,44,4,'#E8D8C0',2)+R(34,64,32,3,'#E8D8C0',1.5)+C(78,62,7,'#FF6A8A')+P('M74 66 l-3 12 l7 -5 l7 5 l-3 -12','#FF6A8A'),
 star65:()=>{const cs=['#FF8A80','#FFCB4D','#8ED27A','#7EC6F0','#B8A4F4','#FF9AB8'];let g=P('M38 58 L30 92 L40 86 L46 96 L50 62Z','#7EC6F0')+P('M62 58 L70 92 L60 86 L54 96 L50 62Z','#FF9AB8');   // 星光小藝術家：彩虹花瓣徽章＋調色盤
  for(let i=0;i<12;i++){const a=i*Math.PI/6;g+=E(50+24*Math.cos(a),42+24*Math.sin(a),9,7,cs[i%6],` transform="rotate(${i*30} ${(50+24*Math.cos(a)).toFixed(1)} ${(42+24*Math.sin(a)).toFixed(1)})"`)}
  return g+C(50,42,22,'#FFF6E0')+C(50,42,18,'none',' stroke="#FFCB4D" stroke-width="2.4"')+P('M38 44 Q38 32 50 32 Q62 32 62 39 Q62 43 58 42 Q54 42 55 45 Q56 50 48 50 Q38 50 38 44Z','#F2D8B0')+[[43,39,'#FF6A5A'],[49,36,'#FFCB4D'],[55,37,'#5AB4F0'],[44,45,'#8ED27A']].map(([x,y,c])=>C(x,y,2.2,c)).join('')+P(star5(50,22,5),'#FFE08A')+hi(42,30,4,2,.5)},
 trophy:()=>T(50,50,1.3,P('M-14 -26 H14 Q14 0 0 8 Q-14 0 -14 -26Z','#FFCB4D')+SL('M-14 -22 Q-24 -22 -22 -12 Q-20 -4 -10 -2 M14 -22 Q24 -22 22 -12 Q20 -4 10 -2','#F2B840',3)+R(-4,6,8,10,'#F2B840')+R(-12,16,24,8,'#B8A4F4',2)+P(star5(0,-14,6),'#FFFFFF')),
 shelf6:()=>R(0,0,100,6,'#C8925A',2)+R(0,46,100,6,'#C8925A',2)+R(0,92,100,6,'#C8925A',2)+R(0,0,4,98,'#A87444')+R(96,0,4,98,'#A87444'),
 studyDoor:()=>R(8,6,84,192,'#C8925A',10)+R(15,13,70,185,'#E8B87A',7)+R(22,22,56,52,'#BFE6FA',5)+SL('M50 22 V74 M22 48 H78','#FFFFFF',2.4)+E(36,34,8,4,'#FFFFFF',' opacity=".6"')+R(24,88,52,46,'#F2C890',5)+P(star5(50,111,11),'#FFE08A')+R(24,144,52,44,'#F2C890',5)+C(74,126,4,'#FFCB4D')+E(74,124,1.6,1,'#FFFFFF')+
  P('M30 160 h40 M30 170 h40','none',' stroke="#E0B07A" stroke-width="3" stroke-linecap="round"')+R(14,194,72,6,'#A87444',3),
 desk:()=>shd(50,93,44,5)+R(6,44,88,8,'#C8925A',3)+R(10,52,6,40,'#A87444')+R(84,52,6,40,'#A87444')+R(60,52,24,24,'#E8B87A',3)+C(72,64,2,'#A87444')+T(24,44,.5,lamp(0,0,1))+[0,1,2].map(i=>R(40+i*2,30-i*5,18-i*2,5,['#7EC6F0','#FF9AB8','#8ED27A'][i],1.6)).join('')+R(66,32,14,12,'#FFFFFF',1)+SL('M68 36 h10 M68 40 h8','#C8C0D8',1),
 globe:()=>shd(50,92,20,4)+R(44,80,12,10,'#C8925A',3)+SL('M50 80 V70','#C8925A',3)+P('M24 46 A28 28 0 0 1 76 46','none',' stroke="#F2C040" stroke-width="3"')+`<g class="a31xspin" style="animation-duration:20s">${C(50,46,22,'#7EC6F0')+P('M34 36 Q44 30 50 38 Q48 48 40 50 Q32 46 34 36Z M54 46 Q64 42 68 50 Q62 60 54 58Z M48 26 Q56 24 60 30 Q54 32 48 30Z','#8ED27A')}</g>`+hi(42,38,5,3,.5,-20),
 bookcase:()=>R(6,4,88,92,'#C8925A',5)+R(10,8,80,84,'#F2D8B0',3)+[34,62].map(y=>R(10,y,80,4,'#C8925A')).join('')+[[12,10],[12,38],[12,66]].map(([x,y],r)=>Array.from({length:8},(_,i)=>R(x+i*9.6,y+4+(i%3)*2,8,22-(i%3)*2,['#FF8A80','#7EC6F0','#FFCB4D','#8ED27A','#B8A4F4','#FF9AB8'][(i+r)%6],1.4)).join('')).join(''),
 board:()=>R(4,6,92,60,'#C8925A',4)+R(8,10,84,52,'#3E7A5E',2)+P(star5(28,30,7),'#FFF2A8')+SL('M44 24 h30 M44 34 h24 M20 48 q10 -8 20 0 q10 -8 20 0','#FFFFFF',1.6,' opacity=".8"')+R(8,66,84,5,'#B07A4A',2)
};
const livSil=(f,a='',w=100,h=100)=>`<g opacity=".5">${f.replace(/fill="(?!none)[^"]*"/g,'fill="#E8DEF8"').replace(/stroke="(?!none)[^"]*"/g,'stroke="#C8B8E8"').replace(/url\(#[^)]*\)/g,'#E8DEF8')}</g>`+R(2,2,w-4,h-4,'none',14,' stroke="#B8A4F4" stroke-width="2.4" stroke-dasharray="6 5"');
BGS.living31=(W,H)=>{const {Pp,s}=sc(W,H);const fy=H*(Pp?.62:.66);let d=roomWall(W,H,fy,s,'#FFF7EC','#FFEDDC','#E8D4F4',741)+planks(W,H,fy,s,'#F0CE9C','#D8A872',742);
 d+=windowV(W*.5,H*.3,s,false,140,110)+curtains(W*.5,H*.3,s,140,110,'#FFD27A')+beam([[W*.5-70*s,H*.3-110*s],[W*.5+70*s,H*.3-110*s],[W*.5+160*s,H],[W*.5-20*s,H]],.14);
 d+=noteFlags(W*.02,H*.018,W*.4,H*.026,11*s,s)+noteFlags(W*.6,H*.026,W*.98,H*.018,11*s,s);   // 彩旗高一點、小一點，不壓到畫框和獎狀
 d+=E(W*.42,H*.88,240*s,40*s,'#FFD8E8',' opacity=".8"')+E(W*.42,H*.88,210*s,30*s,'none',' stroke="#FFFFFF" stroke-width="2" stroke-dasharray="7 7"');
 return d};
BGS.study31=(W,H)=>{const {Pp,s}=sc(W,H);const fy=H*(Pp?.62:.66);let d=roomWall(W,H,fy,s,'#F2F6FF','#E4ECFA','#D8E8D4',751)+planks(W,H,fy,s,'#E8C496','#D0A06C',752);
 d+=windowV(W*.5,H*.3,s,false,110,96)+curtains(W*.5,H*.3,s,110,96,'#B8E4C8')+beam([[W*.5-55*s,H*.3-96*s],[W*.5+55*s,H*.3-96*s],[W*.62,H],[W*.4,H]],.12)+tallPlant(W*.93,fy+30*s,s*1.15);
 d+=E(W*.45,H*.9,220*s,34*s,'#D8E8FF',' opacity=".8"')+stringLights(-100,H*.06,W+100,H*.06,20*s,s,12);
 return d};
G.LIV31={F:LIVF,sil:livSil};

/* ---- y_export：掛到 window（ART31、BG61、CH61、PET61、S61） ---- */
const _has=(o,k)=>!!o&&Object.prototype.hasOwnProperty.call(o,k);
const CSS31=CSS31B+`
.a31xleaf{animation:a31xLeaf 10s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a31xLeaf{0%{transform:translate(0,-10px) rotate(0deg);opacity:0}10%{opacity:1}50%{transform:translate(18px,70px) rotate(140deg)}90%{opacity:1}100%{transform:translate(-6px,150px) rotate(280deg);opacity:0}}
.a31xconf{animation:a31xConf 9s linear infinite;transform-box:fill-box;transform-origin:50% 50%}
@keyframes a31xConf{0%{transform:translate(0,-40px) rotate(0deg);opacity:0}8%{opacity:1}100%{transform:translate(14px,260px) rotate(320deg);opacity:0}}
.a31xmet{animation:a31xMet 1.2s ease-in-out infinite}@keyframes a31xMet{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(22deg)}}
.a31xclap{animation:a31xClap .9s ease-in-out infinite}.a31xclap2{animation-name:a31xClap2}@keyframes a31xClap{0%,100%{transform:rotate(0)}50%{transform:rotate(-14deg)}}@keyframes a31xClap2{0%,100%{transform:rotate(0)}50%{transform:rotate(14deg)}}
.a31xmar{animation:a31xMar .45s ease-in-out infinite}@keyframes a31xMar{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
.a31xcond{animation:a31xCond 1.6s ease-in-out infinite}@keyframes a31xCond{0%,100%{transform:rotate(-6deg)}30%{transform:rotate(10deg)}60%{transform:rotate(-2deg)}}
@media (prefers-reduced-motion:reduce){.a31xleaf,.a31xconf,.a31xmet,.a31xclap,.a31xmar,.a31xcond{animation:none!important}}
body.lite .a31xleaf,body.lite .a31xconf{animation:none!important;opacity:.8}body.lite .a31xmet,body.lite .a31xclap,body.lite .a31xmar,body.lite .a31xcond{animation:none!important}`;
const SCENE_NAME={class61:'星星班教室（收到邀請卡）',music61:'樂器教室',bands61:'四個小樂隊',concert61:'小小音樂會',rehearsal62:'排練教室',garden63:'寫生花園和佈景工作室',theater64:'小劇場和後台',stage65:'藝術節大舞台',stomp62:'身體也是樂器（院子）',rest62:'休息的那一拍',studio63:'佈景工作室',chalk63:'院子裡的粉筆畫',backstage64:'後台',seats64:'觀眾席',warmup65:'跳舞前暖身',bow65:'謝幕',
 campus91:'小學校園',desk91:'家裡書桌',playground91:'操場和走廊',lunch91:'教室午餐',hall91:'學校禮堂'};
const fid=id=>_has(FR,id)?id:(FR_ALIAS[id]||id);
const fpose=(k,p)=>{p=p||'stand';if(POSES.includes(p))return p;if(k==='owl_teacher'&&(p==='card'||p==='conduct'))return p;return 'stand'};
const ITEM31={
 cap31:()=>S61X.ICON.cap31,
 gym31:()=>svgW('0 0 100 100',(()=>{const g=uid('gy');return `<defs>${lg(g,[[0,'#FFFFFF'],[1,'#E4EAF6']])}</defs>`+shd(50,90,34,3.4)+P('M26 34 L40 24 Q50 30 60 24 L74 34 L82 48 L70 52 V84 H30 V52 L18 48Z',`url(#${g})`)+SL('M40 24 Q50 34 60 24','#4A78D8',3)+SL('M18 48 L26 34 M82 48 L74 34','#4A78D8',2.4)+SL('M30 82 H70','#4A78D8',3)+P(star5(60,44,5),'#FFD24D')+hi(36,40,4,10,.35)})(),'a31xitem'),
 b_gym31:()=>ITEM31.gym31(),
 bag:()=>svgW('0 0 100 100',T(50,88,1.6,schoolBag(0,0,1,'#FF8FB8',true)),'a31xitem'),
 pencilcase:()=>svgW('0 0 100 100',T(50,60,2.4,pcase(0,0,0)),'a31xitem'),
 beanbag:()=>svgW('0 0 100 100',T(50,52,4,beanbag(0,0,10)),'a31xitem'),
 timetable:()=>svgW('0 0 100 100',T(50,52,1,timetable(0,0,1)),'a31xitem'),
 sticker:()=>svgW('0 0 100 100',T(50,52,2,stickerSheet(0,0,1,-8)),'a31xitem'),
 honey:()=>svgW('0 0 100 100',T(50,62,3,honeyPot(0,0,1)),'a31xitem'),
 hamster31:()=>PET61.hamster31(),bee31:()=>PET61.bee31()};
Object.keys(ITEMF).forEach(k=>{if(!ITEM31[k])ITEM31[k]=ITEMF[k]});
const ART31={
 scene:(k,W,H)=>{W=W||800;H=H||450;if(!_has(BGS,k))return '';let d;SHR31={};try{d=BGS[k](W,H)}finally{SHR31=null}return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" class="a31xscene" aria-hidden="true">${d}</svg>`},
 friend:(id,pose)=>{const k=fid(id);return _has(FR,k)?svgW('0 0 100 100',FR[k](fpose(k,pose)),'a31xfr a31x-'+k):''},
 friendIn:(id,pose)=>{const k=fid(id);return _has(FR,k)?FR[k](fpose(k,pose)):''},
 item:id=>_has(ITEM31,id)?ITEM31[id]():'',
 card:w=>card31(w),   // phonics 圖卡 17 個字
 list:()=>({scenes:Object.keys(BGS).filter(k=>!/91$/.test(k)),friends:Object.keys(FR).filter(k=>!/_school$/.test(k)),poses:POSES.concat(['card','conduct']),items:Object.keys(ITEM31),cards:Object.keys(CARD31),pets:['bee31','hamster31']}),
 FRIEND_NAME:FR_NAME,SCENE_NAME,ALIAS:FR_ALIAS
};
G.ART31=ART31;
G.BG61=Object.assign(G.BG61||{});Object.keys(BGS).forEach(k=>{G.BG61[k]=function(W,H){let d;SHR31={};try{d=BGS[k](W,H)}finally{SHR31=null}try{if(typeof G.__b31scan==='function'){const r=G.__b31scan(k,d,W,H);if(typeof r==='string')d=r}}catch(e){}return d}});   // 場景升級（n31d4）在這裡記下每一層的位置
G.BG61_CH={61:'music61',62:'rehearsal62',63:'garden63',64:'theater64',65:'stage65'};
// 章的故事頁（A31 的 pgBg）：第 1 頁用 BG61_OPEN，第 2～4 頁輪流用 BG61_STORY，最後一頁用主場景；照每一頁的文字配（12/15 審查後對過一次）
G.BG61_OPEN={61:'class61',62:'rehearsal62',63:'studio63',64:'theater64',65:'stage65'};
G.BG61_STORY={61:['class61','music61','bands61'],62:['stomp62','rest62','rehearsal62'],63:['studio63','garden63','garden63'],64:['backstage64','backstage64','theater64'],65:['stage65','warmup65','warmup65']};G.BG61_FIN='bow65';
G.BG91_SCHOOL={91:'campus91',92:'desk91',93:'playground91',94:'lunch91',95:'hall91'};
{const CH=G.CH61||{};Object.keys(FR).filter(k=>!/_school$/.test(k)).forEach(k=>{CH[k]={f:e=>FR[k](e==='talk'?'talk':'happy'),svg:(a,e)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" ${a||''} aria-hidden="true">${FR[k](e==='talk'?'talk':'happy')}</svg>`}});G.CH61=CH;
 G.CH61_NAME={owl_teacher:'博博老師',alpaca61:'蹦蹦',raccoon62:'收收',zebra63:'條條',fox64:'毛毛'}}
G.PET61=PET61;G.PET61_NAME={bee31:'小蜜蜂嗡嗡',hamster31:'小倉鼠豆豆'};
const S61=G.S61||{};S61.LIVE=true;Object.assign(S61,S61X);G.S61=S61;
if(typeof document!=='undefined'){try{if(!document.getElementById('a31xcss')){const st=document.createElement('style');st.id='a31xcss';st.textContent=CSS31;(document.head||document.documentElement).appendChild(st)}}catch(e){}}

G.__MK31=(kind,o)=>svgW('0 0 100 100',MK(kind,o));

G.G31ART=G31ART;G.COL31={P:COL31,DEMO:COL31DEMO};G.CR31={NEWCR:NEWCR31,NEWSAMPLE:NEWSAMPLE31,GIFTK:{cr31_shaker:'shaker31'}};
G.ALB31={fest:ALB31.fest,home:ALB31.home,pet:ALB31.pet,DEMO:ALBDEMO31,NAME:{fest31:'藝術節',home31:'我的家',pet31:'我的寵物'},thumb:(P,size)=>svgW('0 0 200 200',P.r.map(([t,a],k)=>`<${t} ${a} fill="${ALBDEMO31[k%ALBDEMO31.length]}" stroke="${CINK}" stroke-width="4" stroke-linejoin="round"/>`).join('')+P.deco43)};

}catch(e){try{console.log("n31e_art",e)}catch(_){}}})(typeof window!=="undefined"?window:globalThis);
